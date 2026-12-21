@echo off
setlocal
cd /d "%~dp0"
py -3.12 -c "import sys" >nul 2>&1
if errorlevel 1 goto pythonfallback
py -3.12 scripts\launch.py %*
goto finish
:pythonfallback
python -c "import sys; assert sys.version_info[:2]==(3,12)" >nul 2>&1
if errorlevel 1 goto missing
python scripts\launch.py %*
goto finish
:missing
echo Install Python 3.12 x64 from python.org. Enable the Python launcher or add Python to PATH.
pause
exit /b 1
:finish
if errorlevel 1 (
  pause
  exit /b 1
)
exit /b 0
