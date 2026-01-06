# 🚀 Deploy Instructions

## 📋 Pré-requisitos

1. **Criar repositório no GitHub**:
   - Acesse https://github.com/sergiodeplus/proa
   - Clique em "Create repository"
   - Deixe público (public)
   - **Não** adicione README, .gitignore ou license

## 🔄 Push Manual para GitHub

```bash
# Configure suas credenciais GitHub (se necessário)
git config --global user.name "sergiodeplus"
git config --global user.email "seu-email@example.com"

# Se o push acima falhou, use token:
# 1. Vá para Settings > Developer settings > Personal access tokens
# 2. Crie token com 'repo' permissions
# 3. Use: git push https://TOKEN@github.com/sergiodeplus/proa.git main
```

## 🚀 Opções de Deploy

### 1. **Vercel** (Recomendado)
```bash
# Instale Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### 2. **Netlify**
```bash
# Build
npm run build

# Faça upload da pasta 'dist' para Netlify
# Ou conecte seu repositório GitHub
```

### 3. **GitHub Pages**
```bash
# Adicione ao vite.config.js:
# base: '/proa/'

# Build e deploy
npm run build
# Upload da pasta 'dist' para gh-pages branch
```

## 🔗 URLs de Deploy

- **Vercel**: https://proa.vercel.app
- **Netlify**: https://proa.netlify.app  
- **GitHub Pages**: https://sergiodeplus.github.io/proa

## 📱 PWA Requirements

O deploy **precisa** ser em **HTTPS** para:
- ✅ Instalação no celular
- ✅ Service Worker funcional
- ✅ Cache offline completo