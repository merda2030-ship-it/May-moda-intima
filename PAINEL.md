# Como ligar o painel de produtos
1. Crie uma conta no GitHub, um repositório `may-moda-intima` e envie todos estes arquivos.
2. Em `admin/config.yml`, troque `SEU-USUARIO` pelo seu usuário.
3. No Netlify, crie um site importando esse repositório.
4. No GitHub: Settings > Developer settings > OAuth Apps > New. Callback URL: `https://api.netlify.com/auth/done`.
5. No Netlify: Project configuration > Access & security > OAuth > Install provider > GitHub. Cole o Client ID e o Secret.
6. Abra `seusite.netlify.app/admin/`, entre com o GitHub, edite e clique em Publicar. O site atualiza em cerca de um minuto.
