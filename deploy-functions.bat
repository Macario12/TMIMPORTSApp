@echo off
echo ========================================
echo   Despliegue de Cloud Functions
echo   TM Imports
echo ========================================
echo.

echo [1/5] Verificando Firebase CLI...
firebase --version
if errorlevel 1 (
    echo ERROR: Firebase CLI no esta instalado
    echo Instalar con: npm install -g firebase-tools
    pause
    exit /b 1
)
echo OK: Firebase CLI instalado
echo.

echo [2/5] Verificando proyecto...
firebase use
if errorlevel 1 (
    echo ERROR: No hay proyecto seleccionado
    echo Ejecutar: firebase use tm-imports
    pause
    exit /b 1
)
echo OK: Proyecto configurado
echo.

echo [3/5] Instalando dependencias...
cd functions
call npm install
if errorlevel 1 (
    echo ERROR: Fallo al instalar dependencias
    cd ..
    pause
    exit /b 1
)
cd ..
echo OK: Dependencias instaladas
echo.

echo [4/5] Desplegando Cloud Functions...
firebase deploy --only functions
if errorlevel 1 (
    echo ERROR: Fallo al desplegar functions
    echo.
    echo Posibles causas:
    echo - No estas en el plan Blaze de Firebase
    echo - No tienes permisos en el proyecto
    echo - Hay errores en el codigo de functions
    pause
    exit /b 1
)
echo OK: Functions desplegadas
echo.

echo [5/5] Verificando despliegue...
firebase functions:list
echo.

echo ========================================
echo   Despliegue Completado!
echo ========================================
echo.
echo Funciones desplegadas:
echo - setAdminRole
echo - removeAdminRole
echo - onUserCreate
echo.
echo Siguiente paso:
echo 1. Ir a /setup-admin en tu app
echo 2. Ingresar secret key: TM_IMPORTS_ADMIN_2024_SECRET
echo 3. Configurar tu primer admin
echo.
pause
