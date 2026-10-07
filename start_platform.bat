@echo off
REM ==============================================================================
REM TEAM VARION — Full Platform One-Click Launcher (Microsoft Hackathon)
REM Starts Layer 2 (Port 8001), Layer 3 (Port 8000), and replays sample PCAP
REM ==============================================================================

echo ==============================================================================
echo             TEAM VARION - MULTI-LAYER CYBER DEFENSE PLATFORM
echo ==============================================================================

where uv >nul 2>nul
if %ERRORLEVEL% equ 0 (
    uv run --project ml python scripts/start_varion_platform.py --replay-sample
) else (
    "%USERPROFILE%\.local\bin\uv.exe" run --project ml python scripts/start_varion_platform.py --replay-sample
)

pause
