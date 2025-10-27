# BotGeorgie 🤖

Aplicación de automatización para enviar tu CV a empresas en LinkedIn de forma inteligente y personalizada.

## 🚀 Características

- **Upload de CV**: Sube tu CV en PDF o DOCX y el sistema lo analiza automáticamente
- **Automatización LinkedIn**: Bot inteligente que busca y aplica a ofertas de trabajo
- **Cover Letters con IA**: Genera cover letters personalizadas usando OpenAI GPT-4
- **Adaptación de CV**: Ajusta tu CV sutilmente para cada oferta sin mentir
- **Rate Limiting**: Límite de 100 aplicaciones diarias para evitar bloqueos
- **Dashboard**: Estadísticas en tiempo real de tus aplicaciones
- **Historial completo**: Revisa todas las aplicaciones enviadas

## 📋 Requisitos

- Node.js 18+ 
- npm o yarn
- Cuenta de LinkedIn
- API Key de OpenAI (opcional pero recomendado)

## 🛠️ Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/VOLTEAinc/botgeorgie.git
cd botgeorgie
```

2. Instala las dependencias:
```bash
npm install
```

3. Crea un archivo `.env` (opcional):
```bash
cp .env.example .env
```

4. Configura tu API Key de OpenAI en `.env` (opcional):
```
OPENAI_API_KEY=sk-tu-api-key-aqui
```

## 🚀 Uso

1. Inicia el servidor de desarrollo:
```bash
npm run dev
```

2. Abre tu navegador en `http://localhost:3000`

3. Sigue estos pasos:
   - **Configuración**: Sube tu CV y configura tus credenciales de LinkedIn
   - **API Key**: Configura tu API Key de OpenAI para personalización con IA
   - **Preferencias**: Define las palabras clave y ubicación de búsqueda
   - **Buscar**: Busca ofertas de trabajo en LinkedIn
   - **Aplicar**: Aplica automáticamente con cover letters personalizadas

## 📁 Estructura del Proyecto

```
botgeorgie/
├── app/                    # Páginas y rutas de Next.js
│   ├── api/               # API Routes
│   │   ├── stats/         # Estadísticas
│   │   ├── config/        # Configuración
│   │   ├── upload-cv/     # Upload de CV
│   │   ├── search-jobs/   # Búsqueda de trabajos
│   │   ├── apply-jobs/    # Aplicación automática
│   │   └── applications/  # Historial
│   ├── config/            # Página de configuración
│   ├── applications/      # Página de historial
│   ├── search/            # Página de búsqueda
│   └── page.tsx           # Dashboard principal
├── lib/                   # Lógica de negocio
│   ├── database.ts        # SQLite operations
│   ├── cv-parser.ts       # Parser de CV
│   ├── linkedin-bot.ts    # Bot de LinkedIn
│   └── ai-adapter.ts      # Integración con OpenAI
├── data/                  # Datos locales
│   ├── botgeorgie.db      # Base de datos SQLite
│   └── uploads/           # CVs subidos
└── components/            # Componentes React
```

## ⚙️ Tecnologías

- **Frontend**: Next.js 14, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Base de Datos**: SQLite (better-sqlite3)
- **Automatización**: Puppeteer
- **IA**: OpenAI GPT-4
- **Parsing**: pdf-parse, mammoth

## ⚠️ Advertencias Importantes

1. **Términos de Servicio**: La automatización de LinkedIn puede violar sus términos de servicio. Usa esta herramienta bajo tu propio riesgo.

2. **Rate Limiting**: El sistema limita a 100 aplicaciones diarias para reducir el riesgo de detección.

3. **Credenciales**: Tus credenciales se guardan encriptadas localmente, pero asegúrate de mantener tu sistema seguro.

4. **Supervisión**: Revisa periódicamente las aplicaciones enviadas para asegurarte de que todo funciona correctamente.

## 🔒 Seguridad

- Las credenciales de LinkedIn se almacenan encriptadas en la base de datos local
- La API Key de OpenAI se guarda en el archivo `.env`
- No se envía información a servidores externos (excepto LinkedIn y OpenAI)
- Todos los datos se almacenan localmente en tu máquina

## 🐛 Solución de Problemas

### El bot no puede iniciar sesión en LinkedIn
- Verifica tus credenciales
- LinkedIn puede requerir verificación adicional (2FA)
- Intenta iniciar sesión manualmente primero

### Error al generar cover letters
- Verifica que tu API Key de OpenAI sea válida
- Asegúrate de tener créditos en tu cuenta de OpenAI
- Revisa los logs en la consola

### Error al parsear CV
- Asegúrate de que tu CV esté en formato PDF o DOCX
- Verifica que el archivo no esté corrupto
- Intenta con un formato más simple

## 📝 Build para Producción

```bash
npm run build
npm start
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

ISC

## 👤 Autor

BotGeorgie - Automatización inteligente de aplicaciones de trabajo

---

**Nota**: Esta herramienta es para uso educativo y personal. El autor no se hace responsable del uso indebido o de cualquier consecuencia derivada del uso de esta aplicación.
