@echo off
call "%~dp0START.cmd" --setup
if errorlevel 1 exit /b 1
echo Setup complete. Run START.cmd to launch Prism.
pause
