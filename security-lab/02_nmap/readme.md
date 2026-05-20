# ABC_PI_02 — Reconocimiento activo con Nmap
 
**Autor:** Nicolás Monroy Chaparro
**Curso:** Ciberseguridad — Universidad Santo Tomás, Tunja
**Fecha:** 19 de mayo de 2026
**Herramienta:** Nmap 7.99
**Target:** `127.0.0.1` (entorno local de desarrollo)
 
---
 
## 1. Objetivo
 
Realizar el reconocimiento activo de la superficie de ataque expuesta por el proyecto académico **Colombia Comparte** en su entorno de desarrollo local, identificando puertos abiertos, servicios en ejecución, versiones de software y posibles vulnerabilidades automatizadas mediante scripts NSE.
 
## 2. Alcance
 
- Las pruebas se ejecutan **exclusivamente** sobre `127.0.0.1` (la máquina del desarrollador).
- No se escanea ningún sistema externo ni en producción.
- El entorno local contiene los siguientes componentes levantados al momento del escaneo:
  - Frontend Next.js (`localhost:3000`)
  - Backend Node.js Express (`localhost:4000`)
  - Base de datos PostgreSQL (`localhost:5432`)
  - API RAG en FastAPI/Uvicorn (`localhost:8000`)
## 3. Metodología
 
Se ejecutaron cinco escaneos progresivos, siguiendo la metodología clásica de reconocimiento activo:
 
| # | Tipo de escaneo | Archivo de evidencia |
|---|---|---|
| 1 | Descubrimiento completo de puertos (1-65535) | `nmap_01_puertos_completo.txt` |
| 2 | Fingerprint de servicios y versiones (`-sV -A`) | `nmap_02_fingerprint_servicios.txt` |
| 3 | Enumeración HTTP (headers, métodos, CORS, dirs) | `nmap_03_http_enum.txt` |
| 4 | Auditoría específica de PostgreSQL | `nmap_04_postgres.txt` |
| 5 | Scripts NSE de vulnerabilidades | `nmap_05_vulns.txt` |
 
### Comandos ejecutados
 
```powershell
# Scan 1 — Descubrimiento completo de puertos
nmap -p- -T4 127.0.0.1 -oN nmap_01_puertos_completo.txt
 
# Scan 2 — Fingerprint de servicios y detección de SO
nmap -sV -A -p 3000,4000,5432,8000 127.0.0.1 -oN nmap_02_fingerprint_servicios.txt
 
# Scan 3 — Enumeración HTTP
nmap -sV --script "http-headers,http-methods,http-enum,http-security-headers,http-cors" `
  -p 3000,4000,8000 127.0.0.1 -oN nmap_03_http_enum.txt
 
# Scan 4 — Auditoría de PostgreSQL
nmap -sV --script "pgsql-brute,ssl-enum-ciphers" -p 5432 127.0.0.1 -oN nmap_04_postgres.txt
 
# Scan 5 — Vulnerabilidades NSE
nmap -sV --script vuln -p 3000,4000,8000 127.0.0.1 -oN nmap_05_vulns.txt
```
 
## 4. Hallazgos principales
 
### 4.1 Servicios expuestos del proyecto
 
| Puerto | Servicio identificado | Componente | Observación |
|---|---|---|---|
| 3000/tcp | Next.js (HTTP) | Frontend | Banner `X-Powered-By: Next.js` |
| 4000/tcp | Node.js Express | Backend API | CORS habilitado para múltiples métodos |
| 5432/tcp | PostgreSQL (locale español) | Base de datos | Puerto accesible localmente |
| 8000/tcp | Uvicorn (FastAPI) | API RAG (Alma) | Banner `server: uvicorn` |
 
### 4.2 Sistema operativo del host
 
- **Detectado:** Microsoft Windows 11 24H2 - 25H2
- **CPE:** `cpe:/o:microsoft:windows_11`
### 4.3 Vulnerabilidades y debilidades identificadas
 
#### H1 — Information Disclosure vía banners HTTP
- **Componentes afectados:** Next.js (3000), Uvicorn/FastAPI (8000)
- **Evidencia:**
  - Header `X-Powered-By: Next.js` en respuestas del frontend.
  - Header `server: uvicorn` en respuestas del RAG.
- **CWE:** CWE-200 — Exposure of Sensitive Information.
- **Severidad:** Baja.
- **Impacto:** Un atacante puede identificar fácilmente el stack tecnológico utilizado y buscar CVEs específicos del framework.
#### H2 — Política CORS permisiva en backend
- **Componente afectado:** Express (4000)
- **Evidencia:** `http-cors: HEAD GET POST PUT DELETE PATCH`
- **CWE:** CWE-942 — Permissive Cross-domain Policy with Untrusted Domains.
- **Severidad:** Media.
- **Impacto:** Si el header `Access-Control-Allow-Origin` se encuentra mal configurado, podría permitir ataques CSRF desde orígenes no autorizados.
#### H3 — Ausencia de título en endpoints de API
- **Componentes afectados:** Express (4000), FastAPI (8000)
- **Evidencia:** `Site doesn't have a title` en respuestas JSON.
- **Severidad:** Informativa.
- **Observación:** Comportamiento esperado en APIs REST, no constituye vulnerabilidad pero confirma la naturaleza de los endpoints.
#### H4 — Falso positivo en identificación de puerto 3000
- **Observación:** Nmap identificó inicialmente el puerto como `ppp` con base en su archivo de servicios IANA, pero el fingerprinting con `-sV` confirmó que se trata de un servidor HTTP Next.js. Esto demuestra la importancia de usar detección de versiones (`-sV`) en lugar de confiar únicamente en el mapeo estándar de puertos.
## 5. Recomendaciones de remediación
 
### R1 — Ocultar banners de framework
 
**Next.js** (`next.config.js`):
```javascript
module.exports = {
  poweredByHeader: false,
  // ...resto de la configuración
};
```
 
**FastAPI/Uvicorn** — ejecutar con header personalizado:
```bash
uvicorn main:app --port 8000 --header "server:CC-API"
```
 
O eliminarlo completamente mediante middleware en FastAPI:
```python
from fastapi import FastAPI
from starlette.middleware.base import BaseHTTPMiddleware
 
class RemoveServerHeader(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        response = await call_next(request)
        response.headers.pop("server", None)
        return response
 
app.add_middleware(RemoveServerHeader)
```
 
### R2 — Restringir CORS en Express
 
```javascript
const cors = require('cors');
 
app.use(cors({
  origin: ['http://localhost:3000'],   // solo orígenes permitidos
  methods: ['GET', 'POST'],            // solo métodos necesarios
  credentials: true
}));
```
 
### R3 — Agregar headers de seguridad (Helmet)
 
```bash
npm install helmet
```
 
```javascript
const helmet = require('helmet');
app.use(helmet());
```
 
Esto agrega automáticamente: `Content-Security-Policy`, `X-Frame-Options`, `Strict-Transport-Security`, `X-Content-Type-Options`, entre otros.
 
### R4 — Configuración de PostgreSQL
 
Para entornos productivos:
- Habilitar autenticación SCRAM-SHA-256 en `pg_hba.conf`.
- Restringir conexiones a interfaces específicas en `postgresql.conf` (`listen_addresses = 'localhost'`).
- Forzar conexiones SSL.
## 6. Conclusiones
 
El escaneo confirmó que el stack de Colombia Comparte expone cuatro servicios principales en el entorno local: un frontend en Next.js, una API en Express, una base de datos PostgreSQL y un servicio de inferencia RAG en FastAPI. Aunque el entorno es local y por tanto no accesible externamente, los hallazgos identificados (banners informativos, CORS permisivo, ausencia de headers de seguridad) representan debilidades que se replicarían al desplegar la aplicación en un entorno productivo. La aplicación de las recomendaciones propuestas eleva significativamente la postura de seguridad sin afectar la funcionalidad.
 
El uso de Nmap como herramienta de reconocimiento activo permitió, en pocos minutos, construir un mapa completo de la superficie de ataque y priorizar pruebas posteriores con herramientas más especializadas (OWASP ZAP, Nessus, Burp Suite).
 
## 7. Referencias
 
- Nmap Reference Guide — https://nmap.org/book/man.html
- Nmap NSE Scripts — https://nmap.org/nsedoc/
- CWE-200 — https://cwe.mitre.org/data/definitions/200.html
- CWE-942 — https://cwe.mitre.org/data/definitions/942.html
- OWASP Secure Headers Project — https://owasp.org/www-project-secure-headers/
- Helmet.js — https://helmetjs.github.io/
## 8. Evidencias
 
Los archivos crudos generados por Nmap se encuentran en esta misma carpeta:
 
- `nmap_01_puertos_completo.txt`
- `nmap_02_fingerprint_servicios.txt`
- `nmap_03_http_enum.txt`
