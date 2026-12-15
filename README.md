# Pack-it-flawlessly Frontend

Angular application for managing packages and consulting their history and PDF documents. Sign-in supports the configured Cognito Hosted UI with OAuth 2.0 Authorization Code + PKCE and OpenID Connect. The frontend reads `cognito:groups` from the access token: `ADMIN` sees package management actions; `SUPERVISOR` has read-only access. Spring services validate the same token and enforce authorization.

## Run locally

```bash
npm ci
npm start
npm test -- --watch=false
npm run build
```

Open `http://localhost:4200/?api=local` to call local Paquetes (`8080`), Historial (`8082`) and Documentos (`8083`). Start the Kafka/PostgreSQL/API stack from `pack-it-flawlessly-packages-main` with `docker compose up -d --build` first. In local mode the panel signs in as `ADMIN` without Cognito and sends requests without a JWT. Open `http://localhost:4200/?api=gateway` only to switch back to the configured API Gateway stage, which uses Cognito.

For the cloud frontend, `API_GATEWAY_BASE_URL` is injected at container start, so the Angular bundle can call the same API Gateway base for Paquetes, Historial, Documentos and Administrador. Set the Cognito callback and sign-out URLs to the public HTTPS frontend origin. Cognito accepts HTTP callbacks only for loopback addresses; the cloud deployment therefore serves the frontend through HTTPS (CloudFront) before using the Hosted UI OAuth flow.

## Main files

- `src/app/app.ts` and `app.html`: session, role-aware package panel, and navigation.
- `src/app/api-endpoints.ts`: local/Gateway API roots.
- `src/app/packages-api.ts`, `history-api.ts`, `documents-api.ts`: REST contracts.
- `src/app/history-page.*`, `documents-page.*`: read-only views and PDF download.
- `src/main.ts`: Cognito and OAuth configuration.

Do not commit tokens, `.env.local`, or AWS private keys.
