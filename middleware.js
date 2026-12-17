// Roteamento por país do IP SOMENTE no clique (Vercel Edge Middleware):
// A presell (/) nunca redireciona ao carregar. Os botões de acesso abrem /go e só então:
// - IP do Brasil: tela privacy na mesma URL base (perfil.html)
// - IP de qualquer outro país (ou sem identificação): página em inglês (ofmillyrodrigues)
// A query string (?utm_* / ?melo=...) é preservada para não perder a atribuição do clique.

export const config = {
  matcher: ['/go'],
};

export default function middleware(request) {
  const country =
    (request.geo && request.geo.country) ||
    request.headers.get('x-vercel-ip-country') ||
    '';

  const destino = country === 'BR'
    ? 'https://privmillyrodrigues.vercel.app/perfil.html'
    : 'https://ofmillyrodrigues.vercel.app/';

  const url = new URL(destino);
  url.search = new URL(request.url).search;

  return Response.redirect(url.toString(), 302);
}
