@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Eventovnia - podglad strony

where node >nul 2>nul
if errorlevel 1 goto brak
node -e "const [a,b,c]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&(b>23||(b===23&&c>=4)))?0:1)"
if errorlevel 1 goto brak

if not exist node_modules (
  echo Pierwsze uruchomienie: pobieram potrzebne pliki, to potrwa kilka minut.
  call npm install --no-audit --no-fund
  if errorlevel 1 goto blad
)

echo.
echo Strona: http://localhost:4321    Panel: http://localhost:4321/admin/
echo Zeby zakonczyc, zamknij to okno.
echo.
call npm run dev -- --open
pause
exit /b

:brak
echo Potrzebny jest Node.js w wersji 22.23.4 lub nowszej.
echo Pobierz wersje LTS ze strony https://nodejs.org i uruchom ten plik jeszcze raz.
pause
exit /b 1

:blad
echo Nie udalo sie pobrac plikow. Sprawdz polaczenie z internetem i sprobuj ponownie.
pause
exit /b 1
