// Início do login do painel: manda para o GitHub
export function onRequestGet({ request, env }) {
  const state = crypto.randomUUID();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.search = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: new URL("/api/callback", request.url).href,
    scope: "repo",
    state
  });
  return new Response(null, { status: 302, headers: {
    Location: url.href,
    "Set-Cookie": `may_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600`
  }});
}
