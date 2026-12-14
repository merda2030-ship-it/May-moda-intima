// Volta do GitHub: troca o código pelo acesso e entrega só ao painel deste site
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const state = (request.headers.get("Cookie") || "").match(/may_state=([^;]+)/)?.[1];
  if (!state || state !== url.searchParams.get("state")) return new Response("Login expirado. Feche e tente de novo.", { status: 403 });
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code: url.searchParams.get("code") })
  });
  const data = await res.json();
  if (!data.access_token) return new Response("O GitHub recusou o login. Confira o Client ID e o Secret.", { status: 401 });
  const msg = "authorization:github:success:" + JSON.stringify({ token: data.access_token, provider: "github" });
  const html = `<!doctype html><meta charset="utf-8"><p>Entrando...</p><script>
const origin=${JSON.stringify(url.origin)};
addEventListener("message",e=>{if(e.origin===origin&&e.source===opener)opener.postMessage(${JSON.stringify(msg).replace(/</g,"\\u003c")},origin)});
opener.postMessage("authorizing:github",origin);
</script>`;
  return new Response(html, { headers: {
    "Content-Type": "text/html;charset=utf-8", "Cache-Control": "no-store",
    "Set-Cookie": "may_state=; Path=/api; Max-Age=0; Secure; HttpOnly"
  }});
}
