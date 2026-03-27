# Romeirinho - PWA Mobile-Only

Este é um Progressive Web App (PWA) otimizado exclusivamente para dispositivos móveis.

## 🎯 Características

- ✅ **Mobile-Only**: Otimizado exclusivamente para smartphones e tablets
- 📱 **PWA**: Funciona offline com Service Worker
- ⚡ **Performance**: Carregamento rápido e otimizado
- 🔄 **Atualizações Automáticas**: Notificações quando novas versões estão disponíveis
- 📲 **Instalável**: Pode ser instalado como aplicativo nativo
- 🛡️ **Seguro**: HTTPS obrigatório

## 🚀 Como Executar

### Desenvolvimento
```bash
npm start
```
O app rodará em `http://localhost:4200`

### Build Production

Para build com Service Worker habilitado:
```bash
npm run build
```

Isso criará a pasta `dist/` com:
- Aplicação compilada
- Service Worker configurado
- Manifest.json para PWA
- Assets otimizados

## 📦 Estrutura de Pastas

```
src/
├── app/
│   ├── services/
│   │   └── pwa.service.ts        # Serviço PWA
│   ├── app.ts                    # Componente root
│   └── app.html
├── index.html                     # HTML Principal (Mobile-Only)
├── styles.scss                    # Estilos globais
└── manifest.json                  # Configuração PWA

ngsw-config.json                   # Configuração do Service Worker
```

## 🔧 Configurações Mobile-Only

### HTML Meta Tags
- `viewport`: `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no`
- `apple-mobile-web-app-capable`: `yes`
- `apple-mobile-web-app-status-bar-style`: `black-translucent`

### CSS
- Desabilita zoom (`user-scalable=no`)
- Remove scrollbar horizontal
- Usa `100dvh` (Dynamic Viewport Height) para suport notches
- Força layout mobile em qualquer tamanho

### PWA Service
- Registra Service Worker automaticamente
- Verifica atualizações a cada hora
- Bloqueia acesso em desktop (largura > 1200px)
- Suporta instalação de app

## 📱 Instalação em Dispositivos

### iOS (iPhone/iPad)
1. Abra o app no Safari
2. Toque em "Compartilhar"
3. Selecione "Adicionar à Tela de Início"

### Android
1. Abra o app no Chrome
2. Toque no menu (⋮)
3. Selecione "Instalar app"
5. Ou aguarde a notificação de instalação

## 🔄 Atualizações

O Service Worker verifica automaticamente atualizações:
- A cada hora
- Ao mudar de abas
- Quando voltam da background

Quando uma atualização é encontrada, a página recarrega automaticamente.

## 🎨 Temas e Cores

As cores padrão podem ser customizadas em:
- `manifest.json`: `theme_color` e `background_color`
- `index.html`: Meta tag `theme-color`
- `src/styles.scss`: Variáveis de cor

## 🚫 Desktop Block

Se alguém tentar acessar em desktop (largura > 1200px):
- Um overlay é mostrado
- Acesso é bloqueado
- Mensagem informativa é exibida

Isso garante que a experiência seja sempre mobile.

## 📊 Performance

- Bundle size otimizado
- Assets lazy-loaded
- Service Worker cache strategy: Performance first
- Suporta modo offline

## 🔐 HTTPS Required

PWAs requerem HTTPS em produção. Certifique-se de:
- Usar SSL/TLS válido
- Redirecionar HTTP para HTTPS
- Certificado válido e confiável

## 🛠️ Troubleshooting

### Service Worker não está registrando
- Certifique-se de estar em HTTPS
- Verificar console do navegador
- Limpar cache do browser

### App não funciona offline
- Verificar `ngsw-config.json`
- Rebuild a aplicação
- Limpar cache do Service Worker

### Instalação não aparece
- Verificar `manifest.json`
- Certifique-se de estar em HTTPS
- Testar em devices diferentes

## 📚 Referências

- [Angular Service Worker](https://angular.io/guide/service-worker-intro)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [PWA Documentation](https://web.dev/progressive-web-apps/)
