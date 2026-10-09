@echo off
REM ==============================================================================
REM PROJECT VARION — ENTERPRISE LAUNCHER (Microsoft Innovate 2026 | Team ID: 422)
REM Full Orchestration of Layer 1 Telemetry, Layer 2 ML Engine, Layer 3 SOC Console
REM ==============================================================================

echo ==============================================================================
echo             PROJECT VARION - ENTERPRISE CYBER COMMAND LAUNCHER
echo                 Microsoft Innovate 2026 | Team ID: 422
echo ==============================================================================

where uv >nul 2>nul
if %ERRORLEVEL% equ 0 (
    uv run --project ml python scripts/run_varion_enterprise.py %*
) else (
    if exist "%USERPROFILE%\.local\bin\uv.exe" (
        "%USERPROFILE%\.local\bin\uv.exe" run --project ml python scripts/run_varion_enterprise.py %*
    ) else (
        python scripts/run_varion_enterprise.py %*
    )
)

pause
