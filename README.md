# Legal Service Abogados y Asesores — Web Corporativa

Aplicación web estática multilingüe para el despacho jurídico **Legal Service Abogados y Asesores** (Bilbao, Bizkaia).

## Características
- Diseño corporativo en azul marino (`#0F172A`), dorado/bronce (`#C5A059`), blanco (`#FFFFFF`) y gris suave (`#F8FAFC`).
- Soporte completo en **4 idiomas** con cambio dinámico en cliente:
  - Español (`ES`)
  - Inglés (`EN`)
  - Árabe estándar (`AR`) con modo **RTL** (`dir="rtl"`) y tipografía `Cairo`
  - Francés (`FR`)
- Formulario previo de consulta por WhatsApp con validación y enlace `wa.me/34653149817` codificado con `encodeURIComponent`.
- Textos legales completos traducidos (Aviso Legal, Política de Privacidad y Política de Cookies) adaptados a la normativa española (LSSI-CE y RGPD).
- Ubicación interactiva con Google Maps (`Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia`).

## Archivos
- `index.html` — Estructura HTML5 semántica y accesible
- `styles.css` — Estilos responsivos con propiedades lógicas CSS para RTL
- `app.js` — Internacionalización, modales y lógica interactiva
- `assets/hero-bilbao.jpg` — Fotografía editorial de cabecera

## Pendiente antes de publicar
Sustituir los placeholders `[Nombre/Razón Social]` y `[NIF/CIF]` en los textos legales de `app.js`.
