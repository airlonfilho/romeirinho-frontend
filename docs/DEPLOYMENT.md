# Guia de Deployment - Romeirinho PWA Mobile-Only

## ✅ Configurações Realizadas

Seu projeto foi configurado como uma **PWA Mobile-Only** com as seguintes características:

### 1. Service Worker
- ✅ `@angular/service-worker` instalado
- ✅ `ngsw-config.json` configurado
- ✅ Cache strategy otimizado
- ✅ Atualização automática a cada hora

### 2. Manifest PWA
- ✅ `manifest.json` criado e configurado
- ✅ Display mode: `standalone` (sem barra do navegador)
- ✅ Orientação: `portrait-primary` (mobile)
- ✅ Icons para todos os tamanhos (72x72 até 512x512)
- ✅ Suporta maskable icons

### 3. HTML/Meta Tags (Mobile-Only)
- ✅ Viewport otimizado para mobile
- ✅ Desabilita zoom e double-tap (`user-scalable=no`)
- ✅ Status bar styling para iOS (black-translucent)
- ✅ Safe area support para notches
- ✅ Manifest e icons declarados

### 4. Estilos Globais
- ✅ Responsivo apenas para mobile
- ✅ Bloqueia acesso em desktop (width > 768px)
- ✅ Desabilita seleção indesejada
- ✅ Otimizado para touch
- ✅ Suporta modo escuro (prefers-color-scheme)

### 5. Serviços PWA
- ✅ `PwaService`: Gerencia Service Worker
- ✅ `PwaUtils`: Funções utilitárias
- ✅ Componente `PwaInstallComponent`: Botão de instalação
- ✅ Detecção de acesso em desktop

## 📦 Instalação de Icons

Para que o app funcione corretamente, você precisa adicionar os icons. Crie a pasta:

```bash
mkdir -p /src/public/assets/icons
```

Você precisa fazer o upload dos seguintes ícones (use uma ferramenta como PWA Icon Generator):

### Ícones Obrigatórios
```
assets/icons/
├── icon-72x72.png         (favicon pequeno)
├── icon-96x96.png
├── icon-128x128.png
├── icon-144x144.png
├── icon-152x152.png
├── icon-192x192.png       (Android homescreen)
├── icon-384x384.png
├── icon-512x512.png       (Splash screen)
├── icon-maskable-192x192.png  (Forma adaptativa)
└── icon-maskable-512x512.png  (Forma adaptativa)
```

### Screenshots (Opcional) 
```
assets/screenshots/
├── screenshot-540x720.png  (Mobile vertical)
└── screenshot-1280x720.png (Tablet horizontal)
```

### Como Gerar Icons Automaticamente

1. Use **PWA Icon Generator** (https://www.pwabuilder.com/imageGenerator)
2. Ou **Realfavicongenerator** (https://realfavicongenerator.net/)
3. Faça upload de uma imagem 512x512px PNG
4. Baixe e coloque na pasta `public/assets/icons/`

## 🚀 Deployment

### Pré-requisitos
- ✅ HTTPS obrigatório (PWA não funciona em HTTP)
- ✅ Certificado SSL/TLS válido
- ✅ Domain configurado corretamente
- ✅ Service Worker habilitado

### Deploy para Produção

1. **Build para produção:**
```bash
npm run build
```

2. **Resultado em:**
```
dist/romeirinho-frontend/
```

3. **Upload dos arquivos para seu servidor**

4. **Certifique-se de:**
   - Redirecionar HTTP → HTTPS
   - Headers CORS configurados corretamente
   - Cache headers apropriados

### Configuração de Servidor Recomendada

#### Nginx
```nginx
server {
  listen 443 ssl http2;
  server_name seu-dominio.com;

  ssl_certificate /path/to/cert.pem;
  ssl_certificate_key /path/to/key.pem;

  # Service Worker e assets com cache long-lived
  location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webmanifest)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }

  # index.html sem cache (importante para atualizações)
  location = /index.html {
    add_header Cache-Control "no-cache, no-store, must-revalidate";
    add_header Pragma "no-cache";
  }

  # Service Worker sem cache
  location = /ngsw-worker.js {
    add_header Cache-Control "no-cache, no-store, must-revalidate";
    add_header Service-Worker-Allowed "/";
  }

  # SPA routing - serve index.html para rotas não encontradas
  location / {
    try_files $uri $uri/ /index.html;
    add_header Cache-Control "no-cache, no-store, must-revalidate";
  }

  # Redirecionar HTTP para HTTPS
  error_page 497 https://$server_name$request_uri;
}

server {
  listen 80;
  server_name seu-dominio.com;
  return 301 https://$server_name$request_uri;
}
```

#### Apache
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On

  # Redirecionar HTTP para HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # SPA routing
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>

# Cache headers
<FilesMatch "\.(js|css|png|jpg|gif|ico|svg|webmanifest)$">
  Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>

# Service Worker e index.html sem cache
<FilesMatch "(index.html|ngsw-worker.js)$">
  Header set Cache-Control "no-cache, no-store, must-revalidate"
  Header set Pragma "no-cache"
</FilesMatch>
```

### Plataformas Recomendadas

- **Netlify**: Deploy automático, HTTPS gratuito
- **Vercel**: Otimizado para frameworks web
- **Firebase Hosting**: Rápido e integrado
- **CloudFlare Pages**: Edge computing, cache global
- **AWS Amplify**: Integração com serviços AWS

## 🔍 Verificação Pós-Deploy

Após fazer deploy, verifique:

### 1. Teste no Chrome DevTools
```
Chrome DevTools → Application → Manifest
```
- ✅ Manifest carrega sem erros
- ✅ Icons aparecem corretamente
- ✅ Display mode: standalone

### 2. Teste do Service Worker
```
Chrome DevTools → Application → Service Workers
```
- ✅ Service Worker está ativo
- ✅ Status: "activated and running"
- ✅ Atualização automática funciona

### 3. Teste Offline
```
DevTools → Application → Service Workers → Offline
```
- ✅ App carrega offline
- ✅ Assets em cache
- ✅ Mensagem de offline é exibida

### 4. Teste de Instalação
- ✅ Prompt de instalação aparece
- ✅ App instala corretamente
- ✅ Ícone aparece na tela inicial

### 5. Ferramentas Online
- https://www.pwabuilder.com/analysis
- https://web.dev/measure/
- https://developers.google.com/web/tools/lighthouse

## 📱 Testando em Dispositivos Reais

### iOS (iPhone/iPad)
1. Abra em Safari
2. Toque em "Compartilhar"
3. Selecione "Adicionar à Tela de Início"
4. Verifique se funciona offline

### Android
1. Abra em Chrome/Samsung Internet
2. Aguarde prompt de instalação
3. Ou toque menu (⋮) → "Instalar app"
4. Verifique funcionalidade offline

## 🐛 Troubleshooting

### Service Worker não registra
```bash
# Limpar cache
rm -rf dist/
npm run build
```

### Manifest.json não encontrado
- Verifique se está em `src/manifest.json`
- Verifique `angular.json` assets
- Rebuild: `npm run build`

### App não funciona offline
- Verificar `ngsw-config.json`
- Ver console do navegador
- Limpar cache do SW

### Instalação não aparece
- Testar em HTTPS válido
- Testar em mobile real
- Verificar manifest.json completo

## 📚 Próximos Passos

1. **Adicionar icons**: Gere e coloque em `public/assets/icons/`
2. **Customizar tema**: Edite cores em `manifest.json`
3. **Adicionar features**: Use `PwaService` e `PwaUtils`
4. **Deploy**: Escolha sua plataforma
5. **Monitor**: Use Google Analytics para PWA

## 🔗 Recursos Úteis

- [Angular PWA Guide](https://angular.io/guide/service-worker-intro)
- [Web.dev PWA](https://web.dev/progressive-web-apps/)
- [PWA Checklist](https://web.dev/pwa-checklist/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
