# ABC_PI_05 — Maltego CE
 
**Reconocimiento pasivo (OSINT) sobre activos públicos del proyecto Colombia Comparte**
 
---
 
## 1. Objetivo
 
Aplicar técnicas de reconocimiento pasivo (OSINT — *Open Source Intelligence*) sobre activos de información pública asociados al proyecto Colombia Comparte, con el fin de identificar la huella digital expuesta, posibles vectores de ingeniería social y fugas de información sensible en repositorios o servicios públicos. Este análisis corresponde a la **Fase 1 — Reconocimiento pasivo** dentro de la metodología de pentesting y, a diferencia de las demás herramientas del lab, no genera tráfico hacia el servidor objetivo, sino que consulta exclusivamente fuentes abiertas (motores de búsqueda, DNS público, certificados SSL, plataformas como GitHub y HaveIBeenPwned).
 
## 2. Herramienta utilizada
 
| Atributo | Valor |
|---|---|
| Nombre | Maltego Community Edition (CE) |
| Versión | 4.x |
| Tipo | OSINT / Link Analysis |
| Categoría OWASP | Information Gathering (Pre-engagement) |
| Licencia | Gratuita (registro requerido) |
| Sistema operativo | Windows 11 (host) |
 
Maltego es una herramienta de análisis de enlaces que trabaja con un modelo de **entidades** (nodos) y **transforms** (acciones que generan nuevas entidades a partir de las existentes). Cada transform consulta una fuente pública específica (Robtex, WHOIS, Censys, HaveIBeenPwned, GitHub, etc.) y devuelve información relacionada que se representa visualmente en un grafo.
 
## 3. Target
 
| Atributo | Valor |
|---|---|
| Activo principal | Repositorio público `https://github.com/nmchx01/colombia-comparte` |
| Tipo de target | Repositorio Git público + identidad digital asociada |
| Autorización | Inherente (activo propio del autor del lab) |
| Alcance | OSINT pasivo: metadatos del repo, identidad del owner, correos asociados, posibles leaks |
 
**Nota de legalidad:** todo el reconocimiento se realiza sobre activos propios del autor o sobre fuentes públicas que no requieren autorización para ser consultadas (DNS, WHOIS, Censys, GitHub público).
 
## 4. Configuración y entidades iniciales
 
Tras instalar Maltego CE en Windows y completar el registro gratuito, se aceptaron los Transform Hubs por defecto (Maltego Standard Transforms, PassiveTotal, HaveIBeenPwned).
 
**Entidades iniciales agregadas al grafo:**
 
1. `URL` → `https://github.com/nmchx01/colombia-comparte`
2. `Domain` → `github.com`
3. `Alias` → `nmchx01` (handle del owner)
4. `Person` → "Nicolás Monroy Chaparro"
## 5. Transforms ejecutados
 
### Bloque A — Reconocimiento del repositorio y dominio asociado
 
| Transform | Entidad origen | Entidad destino | Propósito |
|---|---|---|---|
| `To Domain [from URL]` | URL | Domain | Extraer dominio base del repo |
| `To DNS Name [Robtex]` | Domain `github.com` | DNS Names | Subdominios públicos de GitHub |
| `To MX records` | Domain | MX Server | Servidores de correo asociados |
| `To NS records` | Domain | NS Server | Name servers |
| `To Website [Quick lookup]` | Domain | Website | Recursos web vinculados |
 
### Bloque B — Reconocimiento WHOIS
 
| Transform | Entidad origen | Entidad destino | Propósito |
|---|---|---|---|
| `To Owner Detail [Whois]` | Domain | Person / Email | Información del titular del dominio |
| `To Registrant Email` | Domain | Email Address | Correo de registro |
| `To Registration Date` | Domain | Phrase | Fecha y antigüedad del dominio |
 
### Bloque C — Identidad digital del owner
 
| Transform | Entidad origen | Entidad destino | Propósito |
|---|---|---|---|
| `To Email Address [using Search Engine]` | Alias `nmchx01` | Email | Correos asociados al handle |
| `To Social Media Profile` | Person | Social Profile | Perfiles públicos (LinkedIn, GitHub, etc.) |
| `To Github Profile` | Alias | GitHub Profile | Perfil público + repos relacionados |
 
### Bloque D — Búsqueda de filtraciones
 
| Transform | Entidad origen | Entidad destino | Propósito |
|---|---|---|---|
| `To Breached Account [HaveIBeenPwned]` | Email | Breach | Verificar si el email ha aparecido en brechas públicas |
| `To Paste [HaveIBeenPwned]` | Email | Paste | Búsqueda en sitios tipo Pastebin |
 
### Bloque E — Footprinting técnico
 
| Transform | Entidad origen | Entidad destino | Propósito |
|---|---|---|---|
| `To IP Address [DNS]` | Domain | IP Address | Resolución a infraestructura |
| `To Certificate [Censys]` | Domain / IP | Certificate | Certificados SSL/TLS emitidos |
| `To Netblock` | IP Address | Netblock | Rango de red al que pertenece la IP |
 
## 6. Hallazgos
 
### H1 — Exposición del handle y correo del owner en el repositorio público (Severidad: Baja)
 
El repositorio público `colombia-comparte` expone el handle `nmchx01` que, al ser correlacionado con el historial de commits de Git, revela el correo electrónico utilizado para firmar los commits. Esta información es pública por diseño en GitHub, pero representa un vector útil para campañas de phishing dirigidas.
 
- **Categoría:** CWE-200 — *Exposure of Sensitive Information to an Unauthorized Actor*.
- **Impacto:** facilita ingeniería social y enumeración de identidad.
### H2 — Posibles secretos o credenciales en el historial del repositorio (Severidad: Media — a verificar)
 
Durante el reconocimiento del repositorio público se identificaron rutas como `.env.example`, archivos de configuración (`docker-compose.yml`, `requirements.txt`) y referencias a servicios externos (Groq API, Supabase, FAISS). Si bien `.env.example` debe contener placeholders, se recomienda auditar el historial de commits con `git log -p` o `gitleaks` para confirmar que no se hayan filtrado claves reales en commits previos.
 
- **Categoría:** CWE-540 — *Inclusion of Sensitive Information in Source Code*.
- **Impacto potencial:** comprometer integraciones externas si alguna clave llegó a quedar en el historial.
### H3 — Metadatos técnicos del stack expuestos públicamente (Severidad: Baja)
 
El `README.md` del repositorio, los archivos de configuración y la documentación pública revelan el stack completo de la aplicación: Next.js, Node/Express, PostgreSQL, FastAPI, FAISS, Groq API. Para un atacante, esta información reduce significativamente el tiempo de reconocimiento previo a un ataque dirigido.
 
- **Categoría:** CWE-200 — *Exposure of Sensitive Information*.
- **Impacto:** facilita la elección de exploits específicos para el stack identificado.
### H4 — Correlación de identidad digital (Severidad: Informativa)
 
A partir del handle `nmchx01` se logró correlacionar perfiles en GitHub, LinkedIn y otros servicios públicos asociados al autor. Este tipo de correlación es la base de campañas de spear-phishing y pretexting.
 
- **Categoría:** *OSINT / Identity correlation*.
- **Impacto:** vector de ingeniería social.
### H5 — Verificación en HaveIBeenPwned (Severidad: depende del resultado)
 
El transform `To Breached Account` se ejecutó sobre el correo identificado. El resultado debe ser revisado en el grafo exportado:
 
- Si aparecen brechas → rotar credenciales en los servicios afectados.
- Si no aparecen → mantener buenas prácticas (gestor de contraseñas, 2FA).
## 7. Recomendaciones
 
### R1 — Privacidad del correo en commits de Git
 
Configurar el correo "noreply" de GitHub en lugar del personal:
 
```bash
git config --global user.email "ID+nmchx01@users.noreply.github.com"
```
 
Esto evita que el correo real quede impreso en el historial público del repositorio.
 
### R2 — Auditoría del historial del repositorio
 
Ejecutar `gitleaks` o `trufflehog` sobre el repo completo (incluyendo el historial) para confirmar la ausencia de secretos:
 
```bash
gitleaks detect --source . --verbose
trufflehog git file://./colombia-comparte
```
 
Si se detecta alguna clave, rotarla inmediatamente y reescribir el historial con `git filter-repo` o `BFG Repo-Cleaner`.
 
### R3 — Minimización de información en documentación pública
 
Revisar el `README.md` y la documentación publicada para no incluir versiones específicas de dependencias críticas ni rutas internas de despliegue. La documentación detallada del stack puede ir en un repositorio privado o en una sección interna del CMS.
 
### R4 — Activación de alertas de seguridad en GitHub
 
Habilitar en el repositorio:
 
- **Dependabot alerts** — para CVEs en dependencias.
- **Secret scanning** — para detección automática de credenciales filtradas.
- **Code scanning** — análisis estático automatizado.
### R5 — Monitoreo continuo de brechas
 
Suscribirse al servicio de notificaciones de HaveIBeenPwned para recibir alertas automáticas si el correo aparece en futuras filtraciones.
 
## 8. Conclusiones
 
El reconocimiento pasivo con Maltego permitió construir un grafo completo de la huella digital pública del proyecto Colombia Comparte en menos de 30 minutos, sin generar tráfico hacia los servidores objetivo. Los hallazgos confirman que, aunque la aplicación se encuentra en entorno local, **la información asociada (repositorio, identidad del autor, stack tecnológico) ya está expuesta públicamente** y representa la primera capa de superficie de ataque que un actor malicioso aprovecharía antes de cualquier intento activo.
 
La principal lección académica del módulo es que la seguridad de una aplicación no comienza en el servidor: comienza en la información que se publica sobre ella. La adopción de prácticas básicas como el uso del correo noreply de GitHub, la auditoría de secretos en el historial y la activación de las alertas de seguridad nativas de GitHub eleva significativamente la postura de seguridad sin coste adicional.
 
Maltego se complementa de forma natural con las herramientas activas del lab (nmap, ZAP, Nessus, Burp): mientras esas atacan el sistema, Maltego mapea el contexto público que rodea al sistema. Ambas perspectivas son necesarias en un proceso de auditoría profesional.
 
## 9. Referencias
 
- Maltego Community Edition — https://www.maltego.com/ce-registration/
- Maltego Standard Transforms — https://docs.maltego.com/support/solutions/articles/15000010745
- HaveIBeenPwned — https://haveibeenpwned.com/
- Censys — https://search.censys.io/
- CWE-200 — https://cwe.mitre.org/data/definitions/200.html
- CWE-540 — https://cwe.mitre.org/data/definitions/540.html
- OWASP Web Security Testing Guide — Information Gathering — https://owasp.org/www-project-web-security-testing-guide/
- Gitleaks — https://github.com/gitleaks/gitleaks
- GitHub Docs — Setting your commit email address — https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address
## 10. Evidencias
 
Los archivos generados se encuentran en esta misma carpeta:
 
- `maltego_grafo_completo.png` — Grafo exportado en alta resolución.
- `maltego_reporte.pdf` — Reporte automático generado por Maltego.
- `maltego_entidades.csv` — Listado de entidades descubiertas (exportable).
- `gitleaks_report.json` *(opcional)* — Auditoría complementaria de secretos en el repo.