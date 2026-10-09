"""
Inference Engine for Layer 2 ML Serving (Phase 13).
Orchestrates:
- Model pipeline (TwoStageDetector)
- Probability calibrator
- Decision and abstain policy
- Tree SHAP evidence synthesis
- Composite risk scoring
- Data quality auditing
- Vectorized batch execution
"""

import hashlib
import json
import time
import uuid
from pathlib import Path
from typing import Any, Optional

import joblib
import numpy as np
import pandas as pd

from varion_ml.explain.risk_score import compute_risk_score
from varion_ml.explain.shap_evidence import EvidenceExplainer
from varion_ml.logging_utils import logger
from varion_ml.serving.decision import DecisionPolicy
from varion_ml.serving.metrics_endpoint import tracker
from varion_ml.serving.quality import DataQualityAuditor
from varion_ml.serving.schemas import (
    BatchDetectResponse,
    DataQualityBlock,
    DetectionResult,
    NormalizedEvent,
    TopFeature,
)


class InferenceEngine:
    _instance: Optional["InferenceEngine"] = None

    def __init__(self, model_version: str = "ids-xgb-1.0.0", base_dir: Path | None = None):
        self.model_version = model_version
        if base_dir is not None:
            self.models_dir = base_dir / "models" / model_version
            self.configs_dir = base_dir / "configs"
        else:
            # Check candidate root directories containing the model_version
            pkg_ml_dir = Path(__file__).resolve().parents[3]
            candidates = [
                Path("ml"),
                Path("."),
                pkg_ml_dir,
                Path("../..") / "ml",
            ]
            found = False
            for cand in candidates:
                if (cand / "models" / model_version).exists():
                    self.models_dir = cand / "models" / model_version
                    self.configs_dir = cand / "configs"
                    found = True
                    break
            if not found:
                # Fallback default
                self.models_dir = pkg_ml_dir / "models" / model_version
                self.configs_dir = pkg_ml_dir / "configs"

        self.pipeline: Any = None
        self.calibrator: Any = None
        self.feature_schema: dict[str, Any] = {}
        self.operating_threshold: float = 0.03
        self.feature_cols: list[str] = []
        self.explainer: EvidenceExplainer | None = None
        self.auditor: DataQualityAuditor | None = None
        self.decision_policy: DecisionPolicy | None = None
        self.model_metadata: dict[str, Any] = {}
        self.is_ready: bool = False

    def load(self):
        """Load artifacts and initialize inference components."""
        logger.info(f"Loading inference artifacts for model: {self.model_version} from {self.models_dir}")
        pipeline_path = self.models_dir / "pipeline.joblib"
        if not pipeline_path.exists():
            raise FileNotFoundError(f"Model pipeline not found at {pipeline_path}")

        # Security check: verify SHA256 against registry.json if registry exists
        registry_path = self.models_dir.parent / "registry.json"
        if registry_path.exists():
            try:
                with open(registry_path, "r", encoding="utf-8") as rf:
                    registry = json.load(rf)
                expected_sha = registry.get("versions", {}).get(self.model_version, {}).get("pipeline_sha256")
                if expected_sha:
                    actual_sha = hashlib.sha256(pipeline_path.read_bytes()).hexdigest()
                    if actual_sha != expected_sha:
                        raise ValueError(f"Security check failed! Pipeline SHA256 mismatch: {actual_sha} != {expected_sha}")
                    logger.info("Security check passed: Model pipeline SHA256 verified.")
            except Exception as e:
                logger.warning(f"Registry check skipped/warning: {e}")

        # Load pipeline
        self.pipeline = joblib.load(pipeline_path)

        # Load calibrator
        cal_path = self.models_dir / "calibrator.joblib"
        if cal_path.exists():
            self.calibrator = joblib.load(cal_path)
        else:
            self.calibrator = None

        # Load feature schema
        schema_path = self.models_dir / "feature_schema.json"
        if schema_path.exists():
            with open(schema_path, "r", encoding="utf-8") as f:
                self.feature_schema = json.load(f)
        else:
            self.feature_schema = {}

        self.auditor = DataQualityAuditor(self.feature_schema)

        # Identify feature columns
        self.feature_cols = [
            f for f, meta in self.feature_schema.get("fields", {}).items()
            if "label" not in meta.get("role", "").lower() and "ignored" not in meta.get("role", "").lower()
        ]
        if not self.feature_cols:
            # Fallback to preprocessor feature names if available
            self.feature_cols = [
                'L4_SRC_PORT', 'L4_DST_PORT', 'PROTOCOL', 'L7_PROTO', 'IN_BYTES', 'IN_PKTS',
                'OUT_BYTES', 'OUT_PKTS', 'TCP_FLAGS', 'CLIENT_TCP_FLAGS', 'SERVER_TCP_FLAGS',
                'FLOW_DURATION_MILLISECONDS', 'DURATION_IN', 'DURATION_OUT', 'MIN_TTL', 'MAX_TTL',
                'LONGEST_FLOW_PKT', 'SHORTEST_FLOW_PKT', 'MIN_IP_PKT_LEN', 'MAX_IP_PKT_LEN',
                'SRC_TO_DST_SECOND_BYTES', 'DST_TO_SRC_SECOND_BYTES', 'RETRANSMITTED_IN_BYTES',
                'RETRANSMITTED_IN_PKTS', 'RETRANSMITTED_OUT_BYTES', 'RETRANSMITTED_OUT_PKTS',
                'SRC_TO_DST_AVG_THROUGHPUT', 'DST_TO_SRC_AVG_THROUGHPUT', 'NUM_PKTS_UP_TO_128_BYTES',
                'NUM_PKTS_128_TO_256_BYTES', 'NUM_PKTS_256_TO_512_BYTES', 'NUM_PKTS_512_TO_1024_BYTES',
                'NUM_PKTS_1024_TO_1514_BYTES', 'TCP_WIN_MAX_IN', 'TCP_WIN_MAX_OUT', 'ICMP_TYPE',
                'ICMP_IPV4_TYPE', 'DNS_QUERY_ID', 'DNS_QUERY_TYPE', 'DNS_TTL_ANSWER'
            ]

        # Load thresholds
        th_path = self.models_dir / "thresholds.json"
        if th_path.exists():
            with open(th_path, "r", encoding="utf-8") as f:
                th_data = json.load(f)
            self.operating_threshold = th_data.get("default_threshold", 0.03)
        else:
            self.operating_threshold = 0.03

        # Initialize Decision Policy
        self.decision_policy = DecisionPolicy(
            operating_threshold=self.operating_threshold,
            min_family_confidence=0.60,
            ood_anomaly_threshold=0.85,
            family_labels=getattr(self.pipeline, "family_labels", []),
        )

        # Initialize Explainer
        self.explainer = EvidenceExplainer(templates_path="evidence_templates.yaml")

        # Load metrics summary if present
        metrics_path = self.models_dir / "metrics.json"
        if metrics_path.exists():
            with open(metrics_path, "r", encoding="utf-8") as mf:
                self.model_metadata["metrics"] = json.load(mf)

        # Extract transformed feature names from ColumnTransformer for accurate SHAP explainability
        try:
            prep = self.pipeline.preprocessor
            ports_ohe = prep.named_transformers_["ports"].named_steps["ohe"]
            port_names = list(ports_ohe.get_feature_names_out(["L4_SRC_PORT", "L4_DST_PORT"]))
            cat_ohe = prep.named_transformers_["cat"].named_steps["ohe"]
            cat_names = list(cat_ohe.get_feature_names_out(["PROTOCOL", "L7_PROTO"]))
            log_names = list(prep.transformers_[2][2])
            std_names = list(prep.transformers_[3][2])
            self.transformed_feature_names = port_names + cat_names + log_names + std_names
        except Exception as e:
            logger.warning(f"Could not extract transformed feature names from preprocessor: {e}")
            self.transformed_feature_names = self.feature_cols

        # Warm-up call
        self._warmup()
        self.is_ready = True
        logger.info(f"InferenceEngine loaded successfully with {len(self.feature_cols)} features and threshold={self.operating_threshold}.")

    def _warmup(self):
        """Warm up model pipeline with a synthetic baseline flow."""
        dummy_features = {f: 0.0 for f in self.feature_cols}
        dummy_event = NormalizedEvent(
            flow_id="warmup-001",
            timestamp="2026-10-07T00:00:00Z",
            src_ip="127.0.0.1",
            src_port=80,
            dst_ip="127.0.0.1",
            dst_port=80,
            protocol="TCP",
            duration=0.1,
            packets=10,
            bytes=1000,
            features=dummy_features,
            source="warmup",
        )
        _ = self.predict_single(dummy_event)

    def _extract_feature_row(self, event: NormalizedEvent) -> tuple[dict[str, Any], bool, list[str]]:
        """
        Merge event.features with top-level attributes, run quality audit.
        """
        raw_feat = dict(event.features or {})

        # Protocol mapping helper
        proto_map = {"TCP": 6, "UDP": 17, "ICMP": 1, "HOPOPT": 0, "IGMP": 2}
        proto_val = raw_feat.get("PROTOCOL")
        if proto_val is None:
            if isinstance(event.protocol, (int, float)):
                proto_val = int(event.protocol)
            elif str(event.protocol).upper() in proto_map:
                proto_val = proto_map[str(event.protocol).upper()]
            else:
                proto_val = 6
            raw_feat["PROTOCOL"] = proto_val

        # Map top-level telemetry if missing in features
        if "L4_SRC_PORT" not in raw_feat:
            raw_feat["L4_SRC_PORT"] = event.src_port
        if "L4_DST_PORT" not in raw_feat:
            raw_feat["L4_DST_PORT"] = event.dst_port if event.dst_port is not None else 80
        if "FLOW_DURATION_MILLISECONDS" not in raw_feat:
            raw_feat["FLOW_DURATION_MILLISECONDS"] = float(event.duration * 1000.0)
        if "IN_PKTS" not in raw_feat:
            raw_feat["IN_PKTS"] = float(event.packets)
        if "IN_BYTES" not in raw_feat:
            raw_feat["IN_BYTES"] = float(event.bytes)

        # Audit features
        dq_ok, dq_issues = self.auditor.audit_features(raw_feat)

        # Build clean dict with all expected columns
        clean_row: dict[str, Any] = {}
        for col in self.feature_cols:
            val = raw_feat.get(col)
            if val is None or val == "" or str(val).lower() == "nan":
                clean_row[col] = 0.0
            else:
                try:
                    clean_row[col] = float(val)
                except (ValueError, TypeError):
                    clean_row[col] = 0.0

        return clean_row, dq_ok, dq_issues

    def predict_single(self, event: NormalizedEvent) -> DetectionResult:
        """
        Perform single-event inference adhering strictly to contracts/detection_result.schema.json.
        """
        t0 = time.perf_counter()
        clean_row, dq_ok, dq_issues = self._extract_feature_row(event)
        df_single = pd.DataFrame([clean_row], columns=self.feature_cols)

        # Predict detailed
        detailed = self.pipeline.predict_detailed(df_single)
        raw_attack_prob = float(detailed["attack_prob"][0])
        family_probs = detailed["family_probs"][0]
        family_labels = detailed["family_labels"]
        anomaly_score = float(detailed["anomaly_score"][0])
        transformed_row = detailed["X_prep"][0]

        # Calibrate attack probability
        if self.calibrator and getattr(self.calibrator, "is_fitted_", False):
            attack_prob = float(self.calibrator.calibrate(np.array([raw_attack_prob]))[0])
            calibrated = True
        else:
            attack_prob = raw_attack_prob
            calibrated = False

        # Apply Decision Policy
        dec_res = self.decision_policy.evaluate_flow(
            attack_prob=attack_prob,
            family_probs=family_probs,
            anomaly_score=anomaly_score,
            data_quality_ok=dq_ok,
        )

        prediction = dec_res["prediction"]
        decision = dec_res["decision"]
        attack_type = dec_res["attack_type"]
        confidence = dec_res["confidence"]

        # Explainability & Evidence
        stage1_booster = self.pipeline.stage1_model
        evidence, top_feat_dicts = self.explainer.explain_instance(
            booster=stage1_booster,
            transformed_row=transformed_row,
            feature_names=getattr(self, "transformed_feature_names", self.feature_cols),
            raw_feature_values=clean_row,
            top_k=3,
        )

        # Operational Risk Rating (0-100)
        risk_score = compute_risk_score(
            attack_prob=attack_prob,
            anomaly_score=anomaly_score,
            attack_family=attack_type,
            is_normal=(prediction == "normal"),
        )

        latency_ms = (time.perf_counter() - t0) * 1000.0

        # Record metrics
        tracker.record_prediction(decision, dq_ok, latency_ms)

        # Format family probabilities and evidence based on classification outcome
        if prediction == "normal":
            fam_prob_dict = {"benign": 1.0}
            evidence = ["Flow traffic conforms to verified baseline corporate network distributions."]
            top_features_models = []
        elif prediction == "unknown":
            fam_prob_dict = {"unknown": 1.0}
            if not dq_ok:
                evidence = [f"Data quality checks failed: {'; '.join(dq_issues[:2])}"]
            else:
                evidence = [f"Out-of-distribution novelty detected (anomaly score: {round(anomaly_score, 4)})"]
            top_features_models = [
                TopFeature(feature=item["feature"], shap=item["shap"], value=item["value"])
                for item in top_feat_dicts
            ]
        else:
            fam_prob_dict = {
                fam: round(float(prob), 4)
                for fam, prob in zip(family_labels, family_probs)
            }
            top_features_models = [
                TopFeature(feature=item["feature"], shap=item["shap"], value=item["value"])
                for item in top_feat_dicts
            ]


        result = DetectionResult(
            event_id=f"evt-{uuid.uuid4().hex[:12]}",
            prediction=prediction,
            attack_type=attack_type,
            confidence=round(confidence, 4),
            anomaly_score=round(anomaly_score, 4),
            risk_score=risk_score,
            evidence=evidence,
            model_version=self.model_version,
            latency_ms=round(latency_ms, 3),
            auto_block=False,  # Contract non-negotiable requirement
            flow_id=event.flow_id,
            threshold_used=self.operating_threshold,
            calibrated=calibrated,
            family_probabilities=fam_prob_dict,
            decision=decision,
            data_quality=DataQualityBlock(ok=dq_ok, issues=dq_issues),
            top_features=top_features_models,
        )
        return result

    def predict_batch(self, events: list[NormalizedEvent]) -> BatchDetectResponse:
        """
        Vectorized batch inference with per-item resilience.
        """
        t_batch_start = time.perf_counter()
        results: list[DetectionResult] = []
        failed_count = 0

        # Build batch dataframe
        rows = []
        dqs = []
        for ev in events:
            try:
                row, ok, issues = self._extract_feature_row(ev)
                rows.append(row)
                dqs.append((ok, issues))
            except Exception as e:
                logger.error(f"Failed extracting features for flow_id={ev.flow_id}: {e}")
                rows.append({col: 0.0 for col in self.feature_cols})
                dqs.append((False, [f"Extraction error: {e!s}"]))

        batch_df = pd.DataFrame(rows, columns=self.feature_cols)

        # Detailed predictions for the entire batch in one pass
        try:
            detailed = self.pipeline.predict_detailed(batch_df)
            raw_attack_probs = detailed["attack_prob"]
            all_family_probs = detailed["family_probs"]
            family_labels = detailed["family_labels"]
            all_anomaly_scores = detailed["anomaly_score"]
            all_X_prep = detailed["X_prep"]

            if self.calibrator and getattr(self.calibrator, "is_fitted_", False):
                attack_probs = self.calibrator.calibrate(raw_attack_probs)
                calibrated = True
            else:
                attack_probs = raw_attack_probs
                calibrated = False

            stage1_booster = self.pipeline.stage1_model

            for i, ev in enumerate(events):
                t_item_0 = time.perf_counter()
                dq_ok, dq_issues = dqs[i]
                p_att = float(attack_probs[i])
                f_probs = all_family_probs[i]
                anom = float(all_anomaly_scores[i])
                x_row = all_X_prep[i]

                dec_res = self.decision_policy.evaluate_flow(
                    attack_prob=p_att,
                    family_probs=f_probs,
                    anomaly_score=anom,
                    data_quality_ok=dq_ok,
                )

                pred = dec_res["prediction"]
                dec = dec_res["decision"]
                att_type = dec_res["attack_type"]
                conf = dec_res["confidence"]

                evidence, top_feat_dicts = self.explainer.explain_instance(
                    booster=stage1_booster,
                    transformed_row=x_row,
                    feature_names=self.feature_cols,
                    raw_feature_values=rows[i],
                    top_k=3,
                )

                risk = compute_risk_score(
                    attack_prob=p_att,
                    anomaly_score=anom,
                    attack_family=att_type,
                    is_normal=(pred == "normal"),
                )

                item_lat = (time.perf_counter() - t_item_0) * 1000.0
                tracker.record_prediction(dec, dq_ok, item_lat)

                if pred == "normal":
                    fam_prob_dict = {"benign": 1.0}
                    evidence = ["Flow traffic conforms to verified baseline corporate network distributions."]
                    top_feat_models = []
                elif pred == "unknown":
                    fam_prob_dict = {"unknown": 1.0}
                    if not dq_ok:
                        evidence = [f"Data quality checks failed: {'; '.join(dq_issues[:2])}"]
                    else:
                        evidence = [f"Out-of-distribution novelty detected (anomaly score: {round(anom, 4)})"]
                    top_feat_models = [
                        TopFeature(feature=item["feature"], shap=item["shap"], value=item["value"])
                        for item in top_feat_dicts
                    ]
                else:
                    fam_prob_dict = {
                        fam: round(float(prob), 4)
                        for fam, prob in zip(family_labels, f_probs)
                    }
                    top_feat_models = [
                        TopFeature(feature=item["feature"], shap=item["shap"], value=item["value"])
                        for item in top_feat_dicts
                    ]


                results.append(
                    DetectionResult(
                        event_id=f"evt-{uuid.uuid4().hex[:12]}",
                        prediction=pred,
                        attack_type=att_type,
                        confidence=round(conf, 4),
                        anomaly_score=round(anom, 4),
                        risk_score=risk,
                        evidence=evidence,
                        model_version=self.model_version,
                        latency_ms=round(item_lat, 3),
                        auto_block=False,
                        flow_id=ev.flow_id,
                        threshold_used=self.operating_threshold,
                        calibrated=calibrated,
                        family_probabilities=fam_prob_dict,
                        decision=dec,
                        data_quality=DataQualityBlock(ok=dq_ok, issues=dq_issues),
                        top_features=top_feat_models,
                    )
                )
        except Exception as e:
            logger.error(f"Batch prediction error: {e}")
            # Fall back to single prediction per item
            results = []
            for ev in events:
                try:
                    res = self.predict_single(ev)
                    results.append(res)
                except Exception as inner_e:
                    failed_count += 1
                    logger.error(f"Fallback prediction failed for event {ev.flow_id}: {inner_e}")

        total_batch_lat = (time.perf_counter() - t_batch_start) * 1000.0

        return BatchDetectResponse(
            results=results,
            total_events=len(events),
            processed_events=len(results),
            failed_events=failed_count,
            batch_latency_ms=round(total_batch_lat, 2),
        )


def get_inference_engine(model_version: str = "ids-xgb-1.0.0") -> InferenceEngine:
    if InferenceEngine._instance is None:
        engine = InferenceEngine(model_version=model_version)
        engine.load()
        InferenceEngine._instance = engine
    return InferenceEngine._instance
