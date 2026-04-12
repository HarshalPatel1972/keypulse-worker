# KeyPulse Worker 🌐

**The secure neural bridge for the KeyPulse ecosystem.**

KeyPulse Worker is a high-performance, stateless proxy designed to facilitate secure communication between the [KeyPulse](https://github.com/HarshalPatel1972/keypulse) client and CORS-restricted AI providers. Built on the ultra-lightweight **Hono** framework and deployed at the **Cloudflare Edge**, it ensures sub-millisecond latency with absolute privacy.

---

## 🔒 Security Architecture

The architecture is founded on the principle of **Pure Statelessness**.

- **Zero-Persistence**: This worker does not utilize KV, D1, or any database. 
- **Non-Loggable State**: No request bodies or API keys are ever logged. The worker acts as a transparent, radioactive pass-through.
- **Header Sanitization**: Only specific, essential authorization headers (e.g., `Authorization`, `x-api-key`) are white-labeled and forwarded to upstream providers.
- **Request Enforcement**: 
  - Restricts payload sizes to <5KB.
  - Enforces a strictly-defined allowlist of intelligence domains.
  - Supports only `GET` methods for upstream model/identity verification.

---

## 🧩 Intelligence Allowlist

KeyPulse Worker is hardcoded to only bridge requests to the following trusted domains:

- `https://api.mistral.ai`
- `https://api.cohere.com`
- `https://api.perplexity.ai`
- `https://api.together.xyz`
- `https://api.elevenlabs.io`

---

## 🛠️ Technical Specifications

- **Framework**: [Hono](https://hono.dev/) (The ultra-fast web framework for the Edge)
- **Runtime**: [Cloudflare Workers](https://workers.cloudflare.com/)
- **Protocol**: HTTPS-only
- **Type Safety**: Full TypeScript integration

---

## 🚀 Deployment

### Prerequisites

- **pnpm** (Package manager)
- **Cloudflare Account**
- **Wrangler CLI**

### Local Setup & Deploy

1. **Initialize**:
   ```bash
   git clone https://github.com/HarshalPatel1972/keypulse-worker.git
   cd keypulse-worker
   ```

2. **Sync Dependencies**:
   ```bash
   pnpm install
   ```

3. **Deploy to Edge**:
   ```bash
   pnpm run deploy
   ```

Set your deployed URL as `NEXT_PUBLIC_CF_WORKER_URL` in your main KeyPulse application environment.

---

## 🌐 Connect & Contribute

KeyPulse Worker is a boutique project maintained by **Harshal Patel**.

[**Portfolio**](http://harshal-patel-chi.vercel.app/) | [**LinkedIn**](https://www.linkedin.com/in/harshal-patel-59b9a5278/) | [**Instagram**](https://www.instagram.com/harshalpatel2819) | [**Sponsor**](https://www.chai4.me/harshalpatel)

---

## 📄 License

Distributed under the **MIT License**.

© 2026 **Harshal Patel**. All Rights Reserved.
