@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 本地预览已启动：http://localhost:8799/
echo 看完后关掉这个黑色窗口即可停止。
start "" http://localhost:8799/
python -m http.server 8799 --bind 127.0.0.1
pause
