Caching strategy for production (hashed assets long-lived, HTML short-lived)

Overview
- Vite outputs hashed filenames for JS/CSS/assets. Safe to cache for 30+ days.
- index.html should not be long-cached (no hash) to allow rapid deployments.

Recommended headers

Netlify (_headers)
/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

/assets/*
  Cache-Control: public, max-age=2592000, immutable

/*.js
  Cache-Control: public, max-age=2592000, immutable

/*.css
  Cache-Control: public, max-age=2592000, immutable

/index.html
  Cache-Control: no-cache

Vercel (vercel.json)
{
  "headers": [
    { "source": "/(.*)\\.js", "headers": [{"key":"Cache-Control","value":"public, max-age=2592000, immutable"}] },
    { "source": "/(.*)\\.css", "headers": [{"key":"Cache-Control","value":"public, max-age=2592000, immutable"}] },
    { "source": "/assets/(.*)", "headers": [{"key":"Cache-Control","value":"public, max-age=2592000, immutable"}] },
    { "source": "/index.html", "headers": [{"key":"Cache-Control","value":"no-cache"}] }
  ]
}

Nginx
location ~* \.(?:js|css|png|jpg|jpeg|gif|webp|avif|svg|ico)$ {
  add_header Cache-Control "public, max-age=2592000, immutable";
}
location = /index.html {
  add_header Cache-Control "no-cache";
}

Apache (.htaccess)
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/javascript "access plus 30 days"
  ExpiresByType text/css "access plus 30 days"
  ExpiresByType image/webp "access plus 30 days"
  ExpiresByType image/avif "access plus 30 days"
  ExpiresByType image/jpeg "access plus 30 days"
  ExpiresByType image/png "access plus 30 days"
  ExpiresByType image/svg+xml "access plus 30 days"
</IfModule>
<FilesMatch "^index.html$">
  Header set Cache-Control "no-cache"
</FilesMatch>

Notes
- When deploying behind a CDN, enable compression (Brotli + Gzip) and HTTP/2/3.
- If you use a service worker or prerender, adjust caching accordingly.
