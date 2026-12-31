@echo off
title Telegram Relay
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0telegram-server.ps1"
pause
