#!/bin/bash

# Script de instalación y configuración para Blofin Autopilot
# Compatible con macOS y Node.js v22.20.0

echo "🚀 Configurando Blofin Autopilot..."

# 1. Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# 2. Verificar instalación
echo "✅ Verificando instalación..."
npm list --depth=0

# 3. Ejecutar build de prueba
echo "🔨 Construyendo aplicación..."
npm run build

# 4. Crear ZIP para deployment
echo "📦 Creando archivo ZIP para Hostinger..."
cd dist
zip -r ../blofin-autopilot-dist.zip . -x "*.DS_Store"
cd ..

echo "✨ Instalación completada!"
echo ""
echo "📋 Comandos disponibles:"
echo "  npm run dev     - Ejecutar en desarrollo (http://localhost:5173)"
echo "  npm run build   - Construir para producción"  
echo "  npm run preview - Previsualizar build (http://localhost:3000)"
echo ""
echo "🌐 Para deployment en Hostinger:"
echo "  1. Subir contenido de 'dist/' a 'public_html'"
echo "  2. Subir '.htaccess' a 'public_html'"
echo "  3. O usar el archivo 'blofin-autopilot-dist.zip' generado"
