# n8n Chat Web (Next.js 15 + Edge Proxy)

Interfaz web mínima tipo ChatGPT con **Next.js 15 (App Router)**, **TailwindCSS** y un **proxy Edge** hacia tu webhook de n8n.
Incluye **streaming**, **rate-limit** (Upstash Redis) y manejo de errores.

## Requisitos

- Node.js 18+
- Cuenta en Upstash (Redis REST) o desactiva el rate-limit temporalmente
- Endpoint webhook de n8n para el chat

## Configuración

1. Copia `.env.example` a `.env.local` y completa valores:
```bash
cp .env.example .env.local
```
2. Instala dependencias:
```bash
npm i
```
3. Ejecuta en desarrollo:
```bash
npm run dev
```
4. Abre http://localhost:3000

## Variables de entorno

- `N8N_WEBHOOK_URL` → URL privada de tu webhook n8n para el proceso de chat
- `N8N_SECRET` → token compartido (el mismo que validarás en n8n)
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` → credenciales de Upstash Redis

> Si no usarás rate-limit ahora, elimina el uso de Upstash en `app/api/chat/route.ts`
> y las dependencias de `@upstash/ratelimit` y `@upstash/redis`.

## Notas n8n

Configura tu workflow del chat para responder al webhook (`Respond to Webhook`). 
Si tu versión no soporta streaming, el proxy funcionará igualmente devolviendo el texto completo.
Valida el `secret` que enviamos desde el proxy en el primer nodo del workflow.

## Deploy

- **Vercel** o **Cloudflare** (funciona en runtime Edge).
- Asegúrate de definir las variables de entorno en el proveedor.

