# 📖 Instrucciones de Uso - BotGeorgie

## 🚀 Inicio Rápido

### 1. Instalación y Configuración Inicial

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre tu navegador en `http://localhost:3000`

### 2. Configuración Paso a Paso

#### Paso 1: Subir tu CV
1. Ve a la página de **Configuración** (menú superior)
2. En la sección "CV", haz clic en "Elegir archivo"
3. Selecciona tu CV en formato PDF o DOCX
4. Haz clic en "Subir CV"
5. El sistema analizará automáticamente tu CV y extraerá:
   - Nombre y datos de contacto
   - Habilidades técnicas
   - Experiencia laboral
   - Educación

#### Paso 2: Configurar LinkedIn
1. En la sección "LinkedIn" de Configuración
2. Ingresa tu email de LinkedIn
3. Ingresa tu contraseña de LinkedIn
4. Haz clic en "Guardar Credenciales"
5. ⚠️ **Importante**: Tus credenciales se guardan encriptadas localmente

#### Paso 3: Configurar OpenAI (Recomendado)
1. Ve a [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Crea una nueva API Key
3. Copia la API Key (empieza con `sk-`)
4. En la sección "OpenAI API" de Configuración, pega tu API Key
5. Haz clic en "Guardar API Key"

**¿Por qué OpenAI?**
- Genera cover letters personalizadas para cada oferta
- Adapta tu CV para destacar habilidades relevantes
- Aumenta tus posibilidades de éxito

#### Paso 4: Definir Preferencias de Búsqueda
1. En la sección "Preferencias de Búsqueda"
2. Ingresa palabras clave (ej: "Software Engineer", "Full Stack Developer")
3. Ingresa ubicación (opcional, ej: "Remote", "Madrid, España")
4. Haz clic en "Guardar Preferencias"

### 3. Buscar y Aplicar a Trabajos

#### Opción A: Búsqueda Manual
1. Ve a la página **Buscar Trabajos**
2. Ingresa palabras clave y ubicación
3. Haz clic en "Buscar Trabajos"
4. Revisa los resultados
5. Opciones:
   - **Aplicar a Todos**: Aplica automáticamente a todos los trabajos encontrados
   - **Aplicar** (individual): Aplica solo a un trabajo específico

#### Opción B: Desde el Dashboard
1. Una vez configurado, verás un botón "Buscar Trabajos" en el Dashboard
2. Usa las preferencias guardadas para buscar automáticamente

### 4. Monitorear Progreso

#### Dashboard
- **Total Aplicaciones**: Número total de aplicaciones enviadas
- **Exitosas**: Aplicaciones completadas con éxito
- **Hoy**: Aplicaciones enviadas hoy (máximo 100/día)
- **Tasa de Éxito**: Porcentaje de aplicaciones exitosas

#### Historial
1. Ve a la página **Historial**
2. Filtra por estado:
   - **Todas**: Ver todas las aplicaciones
   - **Exitosas**: Solo aplicaciones completadas
   - **Fallidas**: Aplicaciones que no se pudieron completar
   - **Pendientes**: Aplicaciones en proceso
3. Revisa detalles de cada aplicación:
   - Puesto y empresa
   - Estado
   - Fecha de aplicación
   - Mensaje de error (si aplica)

## 🎯 Mejores Prácticas

### Para Mejores Resultados

1. **CV Optimizado**
   - Usa un formato limpio y profesional
   - Incluye palabras clave relevantes
   - Destaca logros cuantificables
   - Mantén el CV actualizado

2. **Palabras Clave Efectivas**
   - Sé específico con el puesto que buscas
   - Usa términos de la industria
   - Combina múltiples términos (ej: "React Developer" + "TypeScript")

3. **Ubicación**
   - Si buscas trabajo remoto, usa "Remote"
   - Para ubicaciones específicas, usa el formato de LinkedIn (ej: "Madrid, Community of Madrid, Spain")
   - Deja en blanco para búsqueda global

4. **Rate Limiting**
   - El sistema limita a 100 aplicaciones por día
   - Esto ayuda a evitar detección por LinkedIn
   - Planifica tus búsquedas en consecuencia

5. **Supervisión Regular**
   - Revisa el historial diariamente
   - Verifica que las aplicaciones se envíen correctamente
   - Ajusta tus preferencias según los resultados

### Seguridad

1. **Credenciales**
   - Nunca compartas tus credenciales
   - Cambia tu contraseña periódicamente
   - Usa una contraseña fuerte

2. **API Keys**
   - Mantén tu API Key de OpenAI privada
   - No la compartas en repositorios públicos
   - Monitorea el uso en tu cuenta de OpenAI

3. **Datos Locales**
   - Todos los datos se guardan localmente en `/data`
   - Haz backups regulares si es importante
   - No elimines la carpeta `/data` sin respaldo

## ⚠️ Solución de Problemas Comunes

### "No se pudo iniciar sesión en LinkedIn"
**Causas posibles:**
- Credenciales incorrectas
- LinkedIn requiere verificación 2FA
- LinkedIn detectó actividad inusual

**Soluciones:**
1. Verifica tus credenciales en Configuración
2. Inicia sesión manualmente en LinkedIn primero
3. Desactiva 2FA temporalmente (no recomendado)
4. Espera unas horas e intenta de nuevo

### "Error al generar cover letter"
**Causas posibles:**
- API Key de OpenAI inválida
- Sin créditos en cuenta de OpenAI
- Límite de rate de OpenAI alcanzado

**Soluciones:**
1. Verifica tu API Key en Configuración
2. Revisa tu saldo en [OpenAI Platform](https://platform.openai.com/usage)
3. Espera unos minutos e intenta de nuevo
4. Considera actualizar tu plan de OpenAI

### "Error al parsear CV"
**Causas posibles:**
- Formato de archivo no soportado
- Archivo corrupto
- CV con formato complejo

**Soluciones:**
1. Asegúrate de usar PDF o DOCX
2. Intenta con un formato más simple
3. Exporta tu CV de nuevo desde el editor
4. Usa un CV con texto seleccionable (no imagen)

### "Has alcanzado el límite diario"
**Causa:**
- Ya enviaste 100 aplicaciones hoy

**Solución:**
- Espera hasta mañana para continuar
- El límite se reinicia a medianoche

### "Easy Apply no disponible"
**Causa:**
- El trabajo no tiene la opción "Easy Apply"

**Solución:**
- El bot solo puede aplicar a trabajos con "Easy Apply"
- Estos trabajos se marcarán como "fallidos"
- Puedes aplicar manualmente desde LinkedIn

## 📊 Entendiendo los Estados

### Estados de Aplicación

- **success** (Exitosa): La aplicación se envió correctamente
- **failed** (Fallida): No se pudo completar la aplicación
- **pending** (Pendiente): Aplicación en proceso (raro)

### Razones Comunes de Fallo

1. **No Easy Apply**: El trabajo requiere aplicación externa
2. **Formulario complejo**: Requiere información adicional no disponible
3. **Error de red**: Problema de conexión temporal
4. **Detección de bot**: LinkedIn detectó automatización

## 🔧 Configuración Avanzada

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# OpenAI API Key
OPENAI_API_KEY=sk-tu-api-key-aqui

# Clave de encriptación personalizada (opcional)
ENCRYPTION_KEY=tu-clave-secreta-aqui
```

### Límites Personalizados

Para cambiar el límite diario de aplicaciones, edita:
- Archivo: `/lib/database.ts`
- Función: `getTodayApplicationCount()`
- Cambia el valor `100` por tu límite deseado

⚠️ **Advertencia**: Límites más altos aumentan el riesgo de detección

## 📞 Soporte

Si encuentras problemas:

1. Revisa esta guía de solución de problemas
2. Consulta los logs en la consola del navegador (F12)
3. Revisa el archivo `data/botgeorgie.db` (tabla `logs`)
4. Abre un issue en GitHub con detalles del error

## 🎓 Consejos Profesionales

1. **Calidad sobre Cantidad**: Es mejor aplicar a 20 trabajos relevantes que a 100 irrelevantes
2. **Personalización**: Aunque el bot personaliza, revisa manualmente las aplicaciones importantes
3. **Seguimiento**: Haz seguimiento manual de las aplicaciones más prometedoras
4. **Networking**: Complementa con networking en LinkedIn
5. **Perfil LinkedIn**: Mantén tu perfil actualizado y profesional

---

**¡Buena suerte en tu búsqueda de empleo! 🚀**
