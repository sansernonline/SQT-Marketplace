@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0.." || exit /b 1

call node scripts\install\update-all-plugins.mjs %*
set EXIT_CODE=%ERRORLEVEL%

if "%~1"=="" (
  setlocal EnableDelayedExpansion
  if /i not "!CMDCMDLINE:/c=!"=="!CMDCMDLINE!" pause
  endlocal
)
exit /b %EXIT_CODE%
