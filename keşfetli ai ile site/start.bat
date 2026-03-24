@echo off
TITLE Rukiye Ekinci AI Learning Platform - SuperServer
color 0B

echo ===================================================
echo [🚀] RUKIYE EKINCI AI SYSTEM BASLATILIYOR...
echo ===================================================
echo.

echo [1/3] Bagimliliklar Kontrol Ediliyor (npm install)...
call npm install
echo.

echo [2/3] Veritabani (Prisma) Altyapisi Hazirlaniyor...
cd packages\database
call npx prisma generate
cd ..\..
echo.

echo [3/3] Local Swarm Engine ve Next.js Ayaga Kaldiriliyor...
echo Lutfen tarayicidan http://localhost:3000 adresine gidin.
echo.
echo Cikis yapmak icin pencereyi kapatabilir veya CTRL+C basabilirsiniz.
echo ===================================================
echo.

:: Next.js uygulamasını baslat (Workspace kullanarak)
call npm run dev --workspace=web

pause
