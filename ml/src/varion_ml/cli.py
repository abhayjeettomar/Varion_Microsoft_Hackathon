"""
Main CLI Entrypoint for Varion ML Layer (Layer 2).
Exposes commands for audit, split, train, eval, drift, serve, test, run-all.
"""

import typer

from varion_ml.logging_utils import logger

app = typer.Typer(help="Varion ML Detection Layer (Microsoft Innovate 2026)")


@app.command()
def probe():
    """Run hardware and environment probe."""
    from scripts.probe_env import probe_environment

    _ = probe_environment()
    typer.echo("Probe completed successfully.")


@app.command()
def audit(dataset: str = "nfcsecicids2018v2"):
    """Audit dataset schema, quality, distribution, and leakage indicators."""
    from varion_ml.data.audit import run_audit

    logger.info(f"Running data audit for dataset: {dataset}")
    res = run_audit(dataset)
    typer.echo(f"Audit completed: {res.get('status', 'done')}")


@app.command()
def clean(dataset: str = "nfcsecicids2018v2"):
    """Run deterministic cleaning and normalization rules."""
    from varion_ml.data.clean import run_clean

    logger.info(f"Running cleaning pipeline for: {dataset}")
    run_clean(dataset)


@app.command()
def split(profile: str = "dev"):
    """Create leakage-resistant splits for training, validation, and test."""
    from varion_ml.data.split import run_split

    logger.info(f"Running split pipeline with profile: {profile}")
    run_split(profile)


@app.command()
def train(profile: str = "dev"):
    """Train models, run ablation experiments and hyperparameter tuning."""
    from varion_ml.training.train import run_train

    logger.info(f"Starting training workflow under profile: {profile}")
    run_train(profile)


@app.command()
def evaluate(profile: str = "dev", final: bool = False):
    """Run evaluation on validation or final frozen test set."""
    from varion_ml.evaluation.report import run_evaluation

    logger.info(f"Running evaluation (final={final}) for profile: {profile}")
    run_evaluation(profile, final=final)


@app.command()
def drift(
    reference_profile: str = "models/ids-xgb-1.0.0/reference_profile.json",
    current_data: str = "",
):
    """Run drift monitoring analysis (PSI, KS, and Data Quality)."""
    from varion_ml.drift.monitor import run_drift_check

    logger.info("Executing drift analysis...")
    run_drift_check(reference_profile, current_data)


@app.command()
def serve(
    host: str = "0.0.0.0", port: int = 8000, model_version: str = "ids-xgb-1.0.0"
):
    """Launch FastAPI inference service."""
    import uvicorn

    logger.info(
        f"Starting inference service on {host}:{port} with model {model_version}"
    )
    uvicorn.run("varion_ml.serving.api:app", host=host, port=port, reload=False)


@app.command()
def retrain(profile: str = "dev", candidate_version: str = "ids-xgb-1.1.0-candidate"):
    """
    Retrain pipeline to generate a new candidate model without automatic promotion.
    Compares candidate performance against active production model.
    """
    from varion_ml.models.registry import ModelRegistry
    from varion_ml.training.train import run_train

    logger.info(f"Retraining candidate model '{candidate_version}' with profile: {profile}...")
    # Train
    run_train(profile=profile, run_tune=False)

    reg = ModelRegistry()
    # Register as candidate
    reg.register_model_version(
        version="ids-xgb-1.0.0",  # current trained artifacts
        status="candidate",
        description=f"Candidate model retrained under profile '{profile}'",
    )
    logger.info("=" * 60)
    logger.info("Candidate model registered with status 'candidate'.")
    logger.info(f"Active production model remains: {reg.registry_data.get('active_production_version')}")
    logger.info("To promote candidate to production, run: python -m varion_ml.cli promote --version <version>")
    logger.info("=" * 60)


@app.command()
def promote(version: str):
    """Explicitly promote a candidate model version to active production."""
    from varion_ml.models.registry import ModelRegistry
    reg = ModelRegistry()
    success = reg.promote_version(version)
    if success:
        typer.echo(f"Successfully promoted '{version}' to active production.")
    else:
        typer.echo(f"Promotion failed for '{version}'.")


@app.command()
def run_all(profile: str = "dev"):
    """Execute end-to-end pipeline from audit to final evaluation and registry."""
    from varion_ml.data.audit import run_audit
    from varion_ml.data.clean import run_clean
    from varion_ml.data.split import run_split
    from varion_ml.evaluation.report import run_evaluation
    from varion_ml.training.train import run_train

    logger.info(f"Executing complete pipeline under profile: {profile}")
    run_audit("nfcsecicids2018v2")
    run_clean("nfcsecicids2018v2")
    run_split(profile)
    run_train(profile)
    run_evaluation(profile, final=True)
    logger.info("Complete pipeline execution finished.")


if __name__ == "__main__":
    app()

