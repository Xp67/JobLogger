@echo off
setlocal

:: Trova il percorso in cui è contenuto il docker-compose (directory corrente dello script)
cd /d "%~dp0"

:: Controlla se il container è avviato. Se non genera output, significa che è fermo
FOR /F "tokens=*" %%g IN ('docker-compose ps -q joblogger') do (SET CONTAINER_ID=%%g)

if "%CONTAINER_ID%"=="" (
    echo Avvio il container Docker, un momento...
    docker-compose up -d
    :: Aspetta 3 secondi per permettere a Node di accendersi internamente
    timeout /t 3 /nobreak > NUL
)

:: Apre l'url nel browser di default
start http://localhost:4000
exit
