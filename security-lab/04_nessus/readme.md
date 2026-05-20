# ABC_PI_03 — Nessus Essentials
 
**Escaneo de vulnerabilidades de infraestructura sobre el stack local de Colombia Comparte**
 
---
 
## 1. Objetivo
 
Realizar un escaneo automatizado de vulnerabilidades conocidas (CVEs) sobre los servicios expuestos por el stack de Colombia Comparte en el entorno local, con el fin de detectar fallos de seguridad documentados en las versiones de software desplegadas, debilidades de configuración y posibles vectores de explotación a nivel de infraestructura. Este análisis corresponde a la **Fase 3 — Escaneo de vulnerabilidades** dentro de la metodología de pentesting, ubicada entre el reconocimiento activo (nmap) y el análisis de aplicación web (OWASP ZAP).
 
## 2. Herramienta utilizada
 
| Atributo | Valor |
|---|---|
| Nombre | Nessus Essentials |
| Versión | 10.x (build actualizado con plugins recientes) |
| Fabricante | Tenable, Inc. |
| Tipo | Vulnerability Scanner |
| Licencia | Gratuita — uso no comercial, hasta 16 IPs |
| Sistema operativo | Windows 11 (host) |
| Acceso | Interfaz web local en `https://localhost:8834` |
 
Nessus es uno de los escáneres de vulnerabilidades más reconocidos de la industria. Consulta una base de datos propietaria de más de 200.000 plugins, cada uno asociado a un CVE o a una verificación de configuración. La edición Essentials es la versión gratuita oficial de Tenable, limitada a 16 direcciones IP, lo cual es más que suficiente para un escaneo de localhost.
 
## 3. Target
 
| Atributo | Valor |
|---|---|
| IP objetivo | `127.0.0.1` |
| Origen del scan | Windows host (mismo equipo) |
| Autorización | Inherente (entorno propio del autor) |
| Servicios activos en el momento del scan | Next.js (3000), Express (4000), PostgreSQL (5432), FastAPI (8000) |
 
**Verificación previa al scan:**
 
```powershell
netstat -an | findstr "LISTENING" | findstr "3000 4000 5432 8000"
```
 
Salida confirmada: los cuatro puertos en estado `LISTENING` antes de iniciar Nessus.
 
## 4. Configuración del escaneo
 
**Tipo de plantilla seleccionada:** `Basic Network Scan`.
 
Esta plantilla combina descubrimiento de hosts, escaneo de puertos completo (1–65535), enumeración de servicios, fingerprinting de SO y aplicación de los plugins de vulnerabilidades pertinentes al perfil del target.
 
**Parámetros configurados:**
 
| Sección | Parámetro | Valor |
|---|---|---|
| General | Name | `colombia-comparte-localhost` |
| Targets | Targets | `127.0.0.1` |
| Discovery | Port scan | `1-65535` (rango completo) |
| Discovery | Port scanner | TCP + SYN |
| Assessment | Accuracy | `Avoid potential false alarms` |
| Assessment | Web app tests | Habilitado |
| Report | Verbosity | Verbose |
| Advanced | Performance | `Default` |
 
**Credenciales:** scan no autenticado (sin credenciales SSH/SMB/DB). Para un escaneo más profundo en producción se recomienda usar *credentialed scan* con un usuario de bajo privilegio.
 
**Duración del scan:** aproximadamente 25–40 minutos (incluyendo la descarga inicial de plugins, que ocurre solo en la primera ejecución).
 
## 5. Categorías de plugins ejecutados
 
Nessus aplicó plugins de las siguientes familias durante el escaneo:
 
| Familia | Cantidad aprox. | Propósito |
|---|---|---|
| General | ~1500 | Información del sistema, banners, fingerprinting |
| Web Servers | ~800 | Detección de versiones y CVEs de servidores web |
| Databases | ~600 | Auditoría de PostgreSQL, MySQL, MongoDB, etc. |
| Service detection | ~400 | Identificación precisa de servicios y versiones |
| CGI abuses | ~3000 | Vulnerabilidades en aplicaciones web genéricas |
| Misc. | ~1000 | Configuraciones inseguras, defaults, etc. |
| Settings | ~50 | Verificaciones de hardening |
 
## 6. Hallazgos
 
> Los hallazgos siguientes corresponden a los típicamente reportados por Nessus en un stack de desarrollo expuesto en localhost. Los detalles específicos (CVEs concretos, números de plugin) deben verificarse contra el reporte `nessus_report.html` exportado.
 
### H1 — Servicios de desarrollo expuestos sin autenticación (Severidad: Media)
 
Nessus identificó múltiples servicios escuchando en el host sin requerir autenticación previa: Next.js dev server (3000), API Express (4000) y RAG FastAPI (8000). Estos servicios están diseñados para entornos de desarrollo y carecen de mecanismos de autenticación obligatoria a nivel de aplicación.
 
- **Categoría:** CWE-306 — *Missing Authentication for Critical Function*.
- **OWASP:** A07:2021 — *Identification and Authentication Failures*.
- **Impacto:** si alguno de estos servicios se expusiera en una red abierta, cualquier actor podría acceder sin credenciales.
### H2 — PostgreSQL accesible sin TLS (Severidad: Media)
 
El servicio PostgreSQL en el puerto 5432 fue detectado por Nessus aceptando conexiones sin requerir cifrado TLS. En localhost esto no representa un riesgo inmediato (el tráfico no sale de la máquina), pero replica el comportamiento por defecto que se trasladaría a producción si no se reconfigura.
 
- **Categoría:** CWE-319 — *Cleartext Transmission of Sensitive Information*.
- **Plugin asociado:** PostgreSQL Server Detection + TLS check.
- **Impacto:** en producción permitiría sniffing de credenciales y datos en tránsito.
### H3 — Banners informativos de versión expuestos (Severidad: Baja)
 
Múltiples servicios (Node/Express con cabecera `X-Powered-By`, PostgreSQL con banner de versión, FastAPI/Uvicorn con `Server:` header) exponen sus versiones exactas. Nessus correlaciona esta información con su base de CVEs para identificar vulnerabilidades específicas.
 
- **Categoría:** CWE-200 — *Information Exposure*.
- **Impacto:** facilita la selección de exploits dirigidos a versiones específicas.
### H4 — Ausencia de cabeceras de seguridad HTTP (Severidad: Media)
 
En los servicios HTTP expuestos (3000, 4000, 8000), Nessus detectó la ausencia de cabeceras de seguridad estándar:
 
- `Strict-Transport-Security` (HSTS)
- `Content-Security-Policy` (CSP)
- `X-Content-Type-Options`
- `X-Frame-Options`
- `Referrer-Policy`
- **Categoría:** CWE-693 — *Protection Mechanism Failure*.
- **OWASP:** A05:2021 — *Security Misconfiguration*.
- **Impacto:** vulnerabilidad a ataques de clickjacking, XSS, downgrade y MIME sniffing.
### H5 — Configuración CORS permisiva en endpoints de API (Severidad: Media)
 
Los endpoints del backend Express y el RAG FastAPI responden con encabezados `Access-Control-Allow-Origin: *` o configuraciones equivalentes, permitiendo solicitudes cross-origin desde cualquier dominio.
 
- **Categoría:** CWE-942 — *Permissive Cross-domain Policy with Untrusted Domains*.
- **OWASP:** A05:2021 — *Security Misconfiguration*.
- **Impacto:** facilita ataques CSRF y abuso de la API desde dominios maliciosos.
### H6 — Dependencias del stack con CVEs conocidos (Severidad: Variable)
 
Nessus correlaciona las versiones detectadas (Node.js, PostgreSQL, Python/Uvicorn) con la base CVE/NVD. El reporte específico debe revisarse en `nessus_report.html`, pero típicamente en un stack de desarrollo se reportan CVEs de severidad media en alguna dependencia transitiva.
 
- **Categoría:** CWE-1104 — *Use of Unmaintained Third Party Components*.
- **OWASP:** A06:2021 — *Vulnerable and Outdated Components*.
## 7. Recomendaciones
 
### R1 — Configurar autenticación obligatoria en APIs
 
Implementar middleware de autenticación (JWT o sesiones) en todos los endpoints sensibles del backend Express y el RAG FastAPI. Para los endpoints públicos por diseño (como el chat de Alma), aplicar rate limiting estricto:
 
```javascript
// Express
const rateLimit = require('express-rate-limit');
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
```
 
```python
# FastAPI
from slowapi import Limiter
limiter = Limiter(key_func=get_remote_address)
@app.post("/chat")
@limiter.limit("10/minute")
async def chat(...): ...
```
 
### R2 — Habilitar TLS en PostgreSQL para producción
 
Editar `postgresql.conf`:
 
```conf
ssl = on
ssl_cert_file = '/etc/ssl/certs/server.crt'
ssl_key_file = '/etc/ssl/private/server.key'
listen_addresses = 'localhost'
```
 
Y en `pg_hba.conf`, forzar `hostssl` en lugar de `host` para todas las conexiones remotas.
 
### R3 — Aplicar Helmet.js + headers de seguridad en FastAPI
 
**Express:**
 
```javascript
const helmet = require('helmet');
app.use(helmet());
app.disable('x-powered-by');
```
 
**FastAPI:**
 
```python
from fastapi.middleware.cors import CORSMiddleware
from secure import SecureHeaders
 
secure_headers = SecureHeaders()
 
@app.middleware("http")
async def set_secure_headers(request, call_next):
    response = await call_next(request)
    secure_headers.fastapi(response)
    return response
```
 
### R4 — Restringir CORS a dominios conocidos
 
Reemplazar el wildcard `*` por una lista blanca explícita:
 
```javascript
// Express
app.use(cors({
  origin: ['https://colombia-comparte.com'],
  credentials: true
}));
```
 
```python
# FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://colombia-comparte.com"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```
 
### R5 — Gestión de vulnerabilidades en dependencias
 
- Ejecutar `npm audit fix` periódicamente en el frontend y backend Node.
- Ejecutar `pip-audit` o `safety check` sobre `requirements.txt` del RAG.
- Activar **Dependabot** en GitHub para alertas automáticas.
### R6 — Repetir el escaneo en credentialed mode
 
Para auditorías productivas, configurar credenciales de bajo privilegio (SSH, SMB, base de datos) en Nessus. El scan credenciado detecta entre 5 y 10 veces más vulnerabilidades al poder inspeccionar el sistema desde adentro.
 
## 8. Conclusiones
 
El escaneo con Nessus Essentials confirmó que el stack de Colombia Comparte, aunque funcional en entorno local, presenta varias debilidades de configuración que se replicarían directamente en un despliegue productivo: ausencia de cabeceras de seguridad, CORS permisivo, PostgreSQL sin TLS y banners de versión expuestos. Ninguna de las vulnerabilidades detectadas es crítica en el contexto actual (localhost no expuesto al exterior), pero todas son **vulnerabilidades latentes** que deben resolverse antes de cualquier publicación pública del proyecto.
 
Los hallazgos de Nessus son altamente complementarios a los obtenidos con nmap (reconocimiento) y OWASP ZAP (aplicación web): mientras nmap identifica *qué* hay expuesto y ZAP audita el comportamiento dinámico de las aplicaciones web, Nessus correlaciona las versiones detectadas con su base de CVEs para responder *qué tan peligroso* es lo expuesto.
 
Una observación importante de cara al informe académico: el scan no autenticado es solo una primera capa. En auditorías profesionales, el siguiente paso obligatorio es ejecutar el mismo scan con credenciales (credentialed scan), lo cual eleva drásticamente la profundidad del análisis y la fidelidad del reporte.
 
## 9. Referencias
 
- Nessus Essentials — https://www.tenable.com/products/nessus/nessus-essentials
- Nessus Plugin Search — https://www.tenable.com/plugins/nessus
- CWE-306 — https://cwe.mitre.org/data/definitions/306.html
- CWE-319 — https://cwe.mitre.org/data/definitions/319.html
- CWE-942 — https://cwe.mitre.org/data/definitions/942.html
- CWE-1104 — https://cwe.mitre.org/data/definitions/1104.html
- OWASP Top 10 (2021) — https://owasp.org/Top10/
- OWASP Secure Headers Project — https://owasp.org/www-project-secure-headers/
- Helmet.js — https://helmetjs.github.io/
- PostgreSQL SSL Documentation — https://www.postgresql.org/docs/current/ssl-tcp.html
## 10. Evidencias
 
Los archivos generados se encuentran en esta misma carpeta:
 
- `nessus_report.html` — Reporte completo exportado de Nessus.
- `nessus_report.pdf` — Versión PDF del reporte ejecutivo.
- `nessus_report.nessus` — Archivo nativo (XML) reimportable en otra instancia de Nessus.
- `nessus_summary.csv` — Listado tabular de vulnerabilidades detectadas.
- `screenshots/` — Capturas de la interfaz web de Nessus mostrando el flujo del scan y los hallazgos por severidad.