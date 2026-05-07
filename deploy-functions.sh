#!/bin/bash

echo "========================================"
echo "  Despliegue de Cloud Functions"
echo "  TM Imports"
echo "========================================"
echo ""

echo "[1/5] Verificando Firebase CLI..."
if ! command -v firebase &> /dev/null; then
    echo "❌ ERROR: Firebase CLI no está instalado"
    echo "Instalar con: npm install -g firebase-tools"
    exit 1
fi
echo "✅ OK: Firebase CLI instalado"
echo ""

echo "[2/5] Verificando proyecto..."
if ! firebase use &> /dev/null; then
    echo "❌ ERROR: No hay proyecto seleccionado"
    echo "Ejecutar: firebase use tm-imports"
    exit 1
fi
echo "✅ OK: Proyecto configurado"
echo ""

echo "[3/5] Instalando dependencias..."
cd functions
if ! npm install; then
    echo "❌ ERROR: Falló al instalar dependencias"
    cd ..
    exit 1
fi
cd ..
echo "✅ OK: Dependencias instaladas"
echo ""

echo "[4/5] Desplegando Cloud Functions..."
if ! firebase deploy --only functions; then
    echo "❌ ERROR: Falló al desplegar functions"
    echo ""
    echo "Posibles causas:"
    echo "- No estás en el plan Blaze de Firebase"
    echo "- No tienes permisos en el proyecto"
    echo "- Hay errores en el código de functions"
    exit 1
fi
echo "✅ OK: Functions desplegadas"
echo ""

echo "[5/5] Verificando despliegue..."
firebase functions:list
echo ""

echo "========================================"
echo "  ✅ Despliegue Completado!"
echo "========================================"
echo ""
echo "Funciones desplegadas:"
echo "- setAdminRole"
echo "- removeAdminRole"
echo "- onUserCreate"
echo ""
echo "Siguiente paso:"
echo "1. Ir a /setup-admin en tu app"
echo "2. Ingresar secret key: TM_IMPORTS_ADMIN_2024_SECRET"
echo "3. Configurar tu primer admin"
echo ""
