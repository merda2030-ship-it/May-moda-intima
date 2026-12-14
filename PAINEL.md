# Publicar no Cloudflare Pages
1. Envie todos os arquivos (inclusive a pasta `functions`) para o repositório no GitHub.
2. Cloudflare > Workers & Pages > Create application > Pages > Connect to Git. Escolha o repositório.
3. Build command: `node build.js` | Build output directory: `/` (a raiz). Publique e copie o endereço `.pages.dev`.
4. Em `admin/config.yml`, troque `SEU-USUARIO` (repo) e `SEU-SITE.pages.dev` (base_url).
5. GitHub (https://github.com/settings/developers) > OAuth App: Homepage = endereço do site; Callback = `https://SEU-SITE.pages.dev/api/callback`.
6. Cloudflare > seu projeto > Settings > Variables and Secrets (Production): crie `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` (este como Secret).
7. Em Deployments, refaça a última publicação. Depois entre em `/admin/`.

Quem for editar precisa ser Collaborator do repositório.
Se algo quebrar: Deployments > versão anterior > Rollback.
