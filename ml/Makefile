# Makefile for Varion ML Layer (Layer 2)
PYTHON = .venv/Scripts/python.exe
PYTEST = .venv/Scripts/pytest.exe
RUFF = .venv/Scripts/ruff.exe

.PHONY: setup audit smoke train eval drift serve test report all clean

setup:
	uv venv --python 3.11 .venv
	uv pip install -e ".[dev]"
	$(PYTHON) scripts/probe_env.py

audit:
	$(PYTHON) -m varion_ml.cli audit

smoke:
	$(PYTHON) -m varion_ml.cli run-all --profile smoke

train:
	$(PYTHON) -m varion_ml.cli train --profile dev

eval:
	$(PYTHON) -m varion_ml.cli evaluate --profile dev --final

drift:
	$(PYTHON) -m varion_ml.cli drift

serve:
	$(PYTHON) -m varion_ml.cli serve

test:
	$(PYTEST) tests/ -v
	$(RUFF) check src/ tests/

report:
	$(PYTHON) scripts/make_report.py

all: smoke
