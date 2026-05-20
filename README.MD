# Latinoamerica Comparte

Plataforma fullstack de contenido latinoamericano con CMS, REST API y chatbot RAG (Alma).

## Servicios

| Servicio  | Tecnología           | Puerto |
|-----------|----------------------|--------|
| Frontend  | Next.js 15 + TS      | 3000   |
| Backend   | Node.js + Express 5  | 4000   |
| RAG       | FastAPI + FAISS       | 8000   |

## Requisitos previos

| Herramienta | Versión mínima | Descarga |
|-------------|----------------|----------|
| Git         | cualquiera     | https://git-scm.com |
| Node.js     | 18             | https://nodejs.org |
| Python      | 3.10           | https://python.org |

Además necesitas una cuenta gratuita en **Supabase** (https://supabase.com) para obtener la URL y la clave anónima del proyecto.

---

## 1. Clonar el repositorio

```bash
git clone https://github.com/<usuario>/latinoamerica-comparte.git
cd latinoamerica-comparte
```

## 2. Configurar variables de entorno

Copia el archivo de ejemplo y edita los valores:

```bash
cp .env.example .env
```

Abre `.env` y rellena:

```
SUPABASE_URL=https://<tu-proyecto>.supabase.co
SUPABASE_KEY=<tu-anon-key>
JWT_SECRET=<cualquier-cadena-segura>
```

Los valores de `SUPABASE_URL` y `SUPABASE_KEY` los encuentras en el panel de tu proyecto en Supabase → **Project Settings → API**.

## 3. Instalar dependencias e iniciar cada servicio

### Backend (Node.js)

```bash
cd services/backend
npm install
npm run dev
```

Disponible en http://localhost:4000

### Frontend (Next.js)

```bash
cd services/frontend
npm install
npm run dev
```

Disponible en http://localhost:3000

### RAG — Chatbot Alma (Python)

**Primera vez:** crea el entorno virtual e indexa los documentos.

```bash
cd services/rag

# Crear entorno virtual
python -m venv .venv

# Activar (Windows)
.venv\Scripts\activate
# Activar (macOS / Linux)
source .venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Construir la base de conocimiento (solo la primera vez)
python scripts/build_knowledge_base.py
```

**Cada vez que quieras levantar el servicio:**

```bash
cd services/rag
.venv\Scripts\activate        # o source .venv/bin/activate en macOS/Linux
python main.py
```

Disponible en http://localhost:8000

---

## Atajo para Windows

Si usas Windows, puedes levantar los tres servicios de una sola vez ejecutando desde la raíz del proyecto:

```powershell
.\start.ps1
```

El script abre tres terminales independientes, una por servicio.

---

## Estructura del proyecto

```
latinoamerica-comparte/
├── .env.example          # variables de entorno — copia a .env
├── start.ps1             # script de arranque rápido (Windows)
├── services/
│   ├── backend/          # API REST — Node.js + Express
│   ├── frontend/         # Interfaz — Next.js + TypeScript
│   └── rag/              # Chatbot Alma — FastAPI + FAISS
└── docs/
```
