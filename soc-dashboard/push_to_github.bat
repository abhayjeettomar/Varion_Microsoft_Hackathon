@echo off
title Push Team VARION SOC Layer to GitHub
echo ========================================================
echo  Team VARION - Push Person 3 SOC Dashboard to GitHub
echo ========================================================
cd /d "c:\microsoft hackathon\soc-dashboard"
set "PATH=c:\microsoft hackathon\mingit\cmd;%PATH%"
echo.
echo Pushing branch 'main' to origin...
echo Repository: https://github.com/abhayjeettomar/varion.git
echo.
echo Note: If this is your first push, your browser will open
echo for 1-click GitHub authorization.
echo.
git push -u origin main
echo.
if %ERRORLEVEL% EQU 0 (
    echo ========================================================
    echo  SUCCESS: Pushed to origin/main successfully!
    echo ========================================================
) else (
    echo.
    echo If the repository does not exist yet on GitHub, please create
    echo a new repository named 'varion' at https://github.com/new
    echo and re-run this script.
)
echo.
pause
