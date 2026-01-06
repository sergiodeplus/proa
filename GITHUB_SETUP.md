# 🚀 Como Criar o Repositório GitHub Manualmente

## 📋 Passo a Passo Detalhado

### 1. **Acessar GitHub**
- Abra o navegador e acesse: https://github.com
- Faça login com suas credenciais (sergiodeplus)

### 2. **Criar Novo Repositório**
- No canto superior direito, clique no **"+"** → **"New repository"**
- URL direta: https://github.com/new (depois de logar)

### 3. **Configurar o Repositório**
Preencha exatamente assim:

**Repository name:** `proa`

**Description:** `PROA - Prática de Orientação na Alfabetização. PWA para diagnóstico psicogenético e intervenções didáticas.`

**Visibility:** ☑️ **Public** (marcado)

**⚠️ IMPORTANTE:** Deixe DESMARCADAS estas opções:
- ☐ Add a README file
- ☐ Add .gitignore  
- ☐ Choose a license

### 4. **Criar Repositório**
- Clique em **"Create repository"**

### 5. **Copiar URL do Repositório**
- Após criar, copie a URL HTTPS que aparecerá
- Será algo como: `https://github.com/sergiodeplus/proa.git`

### 6. **Fazer Push do Código**

**Opção A: Se já estiver na pasta /home/sergio/proa**

```bash
# Verifique se está na pasta correta
pwd
# Deve mostrar: /home/sergio/proa

# Se o remote já foi configurado, atualize:
git remote set-url origin https://github.com/sergiodeplus/proa.git

# Se não tiver remote, adicione:
git remote add origin https://github.com/sergiodeplus/proa.git

# Faça o push:
git push -u origin main
```

**Opção B: Via HTTPS direto**
```bash
# Substitua SEU_USERNAME por sergiodeplus
git push https://sergiodeplus@github.com/sergiodeplus/proa.git main
```

### 7. **Se Pedir Credenciais**

Quando pedir:
- **Username:** `sergiodeplus`
- **Password:** Use **Personal Access Token**, não sua senha normal

**Como criar Personal Access Token:**
1. Vá para: https://github.com/settings/tokens
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Dê um nome: `PROA Project`
4. Expiration: `90 days`
5. **Scope:** Marque ☑️ **repo** (todas as sub-opções de repo)
6. Clique em **"Generate token"**
7. **Copie o token** (ele não aparece novamente!)

## 🎯 **Após Push Bem-Sucedido**

O repositório estará disponível em:
**https://github.com/sergiodeplus/proa**

## 🚀 **Próximo Passo: Deploy**

Após o push, você pode fazer deploy no Vercel:
```bash
npm i -g vercel
vercel --prod
```

---

## 🆘 **Troubleshooting**

**Se der "Repository not found":**
- Verifique se você está logado com o usuário correto
- Verifique se o nome do repositório está exatamente `proa`
- Verifique se o repositório está público

**Se der "Authentication failed":**
- Use Personal Access Token em vez da senha
- Verifique se o token tem permissão `repo`

**Se der "remote: Permission denied":**
- Verifique se você é o dono do repositório
- O repositório precisa estar público