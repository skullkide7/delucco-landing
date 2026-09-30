# delucco.cl — sitio corporativo

Este repo (**no** `deluccoapp`) es el sitio de venta público de Delucco, `https://delucco.cl`.
`deluccoapp/CLAUDE.md` todavía dice "WordPress + tema Avada, desarrollado por ibicus.cl" — eso
describe el sitio VIEJO; el real hoy es este repo. Corregir esa línea la próxima vez que se
edite `deluccoapp/CLAUDE.md` de fondo.

`deluccoapp` (el portal de clientes, `portal.delucco.cl`) es un proyecto totalmente aparte —
Firebase, RUT por cliente, contabilidad — que este sitio solo enlaza (el botón "Iniciar
sesión" del Hero apunta al login del portal). No comparten backend ni base de código.

## Stack

React + Vite (`client/`) · TypeScript · Tailwind v4 (`@tailwindcss/vite`, sin config.js
aparte, temas por variables CSS) · Radix UI + shadcn (`client/src/components/ui/`) · wouter
para ruteo (`client/src/App.tsx`) · esbuild empaqueta un `server/index.ts` Node mínimo para
producción (`npm run build` && `npm start`). `npm run dev` sirve con Vite.

Repo con remoto real (`origin`, Cloudflare) — a diferencia de `deluccoapp`. Rama única `main`,
sin ramas de feature vivas ahora mismo (la de la paleta de colores se probó y se borró, ver
abajo).

## Páginas actuales

`client/src/App.tsx`: `/` (Home), `/privacidad` (Política de privacidad), `/404`, fallback a
NotFound. **`/terminos-y-condiciones` no existe todavía** — si algún link o footer lo
referencia, es un hueco pendiente, no algo ya resuelto.

- `Home.tsx` — la landing completa: Hero (con la caja de video de Deluquito que lleva a
  iniciar sesión en el portal), y el resto de las secciones de venta.
- `Privacidad.tsx` — agregada en esta sesión: genérica a propósito en cómo funciona Deluquito
  y qué proveedores usa (sin listar proveedores específicos ni detalle técnico interno), y
  aclara que no se comparten datos con terceros sin autorización.
- Footer: el link "Políticas de privacidad" ya apunta a `/privacidad` (antes no tenía
  destino o apuntaba mal).

## Colores — paleta actual, y una exploración que NO prosperó

Paleta real hoy (grep sobre todo `client/src`): morado principal `#3C3D9F` (el más usado con
diferencia), azul secundario `#7F8BCB`, tono intermedio `#6670a4`, blancos, y una familia de
morados claros para fondos (`#d9dcf1`, `#c7ccef`, `#eef0ff`, `#30318b`). Hay un beige cálido
suelto (`#d9d2c8`, 5 usos) que no calza con el resto de la paleta morado/azul — inconsistencia
heredada, no tocada. `client/src/components/ManusDialog.tsx` tiene sus propios grises
(`#1a1a19` etc.) pero es scaffolding de vendor sin usar en ninguna página — no forma parte de
la paleta real del sitio.

**Se probó una propuesta de rediseño de colores basada en la paleta dorado/navy del PDF
"Delucco — Programa de Vendedores"** (rama `feature/paleta-mueva`, deployada a un canal de
preview de Firebase Hosting para revisión, nunca a producción). El usuario la rechazó
explícitamente ("no me gusta elimina esta rama, y volvamos a la otra vista") — la rama, los
cambios de working tree y el canal de preview se borraron por completo; `main` quedó intacto,
con la paleta morado/azul de siempre. **No volver a proponer una dirección dorado/navy** sin
que el usuario lo pida de nuevo — ya se mostró y no gustó.

## Estilo de trabajo

Mismo criterio que `deluccoapp`: responder en español, explicaciones directas. Cualquier
cambio de diseño visual grande (paleta, layout) se prueba primero en una rama + canal de
preview de Firebase Hosting, nunca directo a producción, y se pide aprobación antes de mezclar
a `main`.
