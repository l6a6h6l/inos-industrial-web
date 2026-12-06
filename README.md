# INOS Industrial — Sitio web + CV de Carlos Veloz Muñoz

Borrador de sitio web de una página para **INOS Industrial** (consultoría en ingeniería, optimización y sistemas de gestión) que integra el perfil profesional / CV de su fundador, Ing. Carlos Veloz Muñoz.

## Secciones
- **Inicio**: propuesta de valor, indicadores clave y tarjeta del fundador
- **Quiénes somos**: brechas operativas que se atienden
- **Servicios**: 5 líneas (Optimization, Management, Digital, Process, Partner) con rangos de precio
- **Paquetes**: Diagnóstico, Optimización y Partner + condiciones comerciales
- **Metodología**: 5 fases y compromiso ético
- **Perfil**: CV interactivo (experiencia, formación, habilidades, software, idiomas, logros, cursos)
- **Contacto**: formulario (abre el correo con el mensaje armado), WhatsApp y LinkedIn

## Tecnología
El sitio publicado está en `web/`: Vite + React + TypeScript + Tailwind CSS v4 (estructura shadcn).
Los archivos `index.html`, `css/` y `js/` de la raíz son la versión estática anterior y ya no se publican.

## Ver en local
```bash
cd web
npm install
npm run dev
```

## Publicar con GitHub Pages
Cada push a `main` compila `web/` y lo publica con la GitHub Action `.github/workflows/deploy.yml`.
En Settings → Pages, Source debe estar en `GitHub Actions`.

## Pendientes sugeridos
- Dominio propio (ej. `inosindustrial.com`)
- Formulario con backend (Formspree, Netlify Forms, etc.)
- Casos de éxito / testimonios de clientes
- Versión en inglés
- CV descargable en PDF (sin datos de referencias)
