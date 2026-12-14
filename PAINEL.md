# Publicar no Cloudflare Workers
1. Envie os arquivos para o GitHub e apague a pasta `functions`, se existir.
2. No Cloudflare (Workers & Pages), o projeto importado do repositório usa:
3. Build command: `node build.js` | Deploy command: `npx wrangler deploy`. Copie o endereço `.workers.dev`.
4. Em `admin/config.yml`, troque `SEU-USUARIO` (repo) e `SEU-ENDERECO.workers.dev` (base_url).
5. GitHub (https://github.com/settings/developers) > OAuth App: Homepage = endereço do site; Callback = `https://SEU-ENDERECO.workers.dev/api/callback`.
6. Cloudflare > seu projeto > Settings > Variables and Secrets (Production): crie `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` (este como Secret).
7. Em Deployments, refaça a última publicação. Depois entre em `/admin/`.

Quem for editar precisa ser Collaborator do repositório.
Se algo quebrar: Deployments > versão anterior > Rollback.
