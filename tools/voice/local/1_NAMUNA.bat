@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Matematika - ovoz namunalari
echo ===== %date% %time% BAT MODE=sample ===== >> log.txt
nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv >> log.txt 2>&1
set GPU=--gpus all
nvidia-smi >nul 2>&1 || set GPU=
docker version --format "docker {{.Server.Version}}" >> log.txt 2>&1
if errorlevel 1 (
  echo Docker Desktop ishlamayapti. Uni ochib, to'liq yuklangach shu faylni qayta ishga tushiring.
  echo DOCKER_YOQ >> log.txt
  pause
  exit /b 1
)
echo Ovozlar yaratilmoqda. Bu oynani YOPMANG. Jarayon log.txt fayliga yoziladi.
docker run --rm %GPU% --shm-size 2g -e MODE=sample -v m3ovoz:/data -v "%CD%":/work -w /work pytorch/pytorch:2.3.1-cuda12.1-cudnn8-runtime bash /work/run.sh
echo ===== %date% %time% BAT TUGADI (kod %errorlevel%) ===== >> log.txt
echo.
echo Tayyor. Oynani yopishingiz mumkin.
pause
