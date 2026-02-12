# 🚀 GUIA COMPLETO: HOSPEDAR NO VERCEL - PASSO A PASSO

## ✅ PREPARAÇÃO (5 minutos)

### Passo 1: Criar Conta no Vercel
1. Acesse: https://vercel.com
2. Clique em "Sign Up"
3. Escolha "Continue with GitHub"
4. Autorize a conexão Vercel ↔ GitHub
5. Pronto! Você já está logado

### Passo 2: Baixar e Descompactar o Projeto
1. Baixe o arquivo ZIP do projeto
2. Descompacte em uma pasta (ex: Desktop/calculadora-cabos-project)
3. Abra o terminal/prompt de comando nesta pasta

---

## 🎯 MÉTODO 1: DEPLOY PELO SITE (RECOMENDADO - SEM CÓDIGO)

### Passo 3: Criar Repositório no GitHub

1. **Acesse:** https://github.com/new

2. **Configure o repositório:**
   - Nome: `calculadora-cabos`
   - Descrição: `Calculadora de Bitola de Cabos Elétricos`
   - Público ou Privado: escolha um
   - ❌ NÃO marque "Add a README file"
   - ❌ NÃO adicione .gitignore
   - ❌ NÃO adicione licença

3. **Clique em:** "Create repository"

### Passo 4: Enviar Código para o GitHub

Abra o terminal na pasta do projeto e execute:

```bash
# 1. Inicializar Git
git init

# 2. Adicionar todos os arquivos
git add .

# 3. Fazer primeiro commit
git commit -m "Primeira versão da calculadora"

# 4. Conectar ao GitHub (SUBSTITUA seu-usuario pelo SEU nome de usuário do GitHub)
git remote add origin https://github.com/seu-usuario/calculadora-cabos.git

# 5. Enviar para o GitHub
git branch -M main
git push -u origin main
```

**Nota:** O GitHub vai pedir sua senha na primeira vez.

### Passo 5: Deploy no Vercel

1. **Acesse:** https://vercel.com/dashboard

2. **Clique em:** "Add New..." → "Project"

3. **Importe o repositório:**
   - Encontre "calculadora-cabos" na lista
   - Clique em "Import"

4. **Configure o projeto:**
   - Vercel detecta automaticamente: Vite
   - Framework Preset: Vite
   - Root Directory: ./
   - Build Command: `npm run build` (já preenchido)
   - Output Directory: `dist` (já preenchido)

5. **Clique em:** "Deploy"

6. **Aguarde 1-2 minutos** ⏳

7. **🎉 PRONTO!** Você verá uma tela de sucesso com sua URL:
   ```
   https://calculadora-cabos-xxxxx.vercel.app
   ```

---

## ⚡ MÉTODO 2: DEPLOY VIA TERMINAL (MAIS RÁPIDO)

### Passo 3: Instalar Node.js (se não tiver)

1. Acesse: https://nodejs.org
2. Baixe a versão LTS
3. Instale normalmente
4. Reinicie o terminal

### Passo 4: Instalar Dependências

No terminal, na pasta do projeto:

```bash
npm install
```

Aguarde a instalação (1-2 minutos).

### Passo 5: Testar Localmente (Opcional)

```bash
npm run dev
```

Abra o navegador em: http://localhost:5173

Pressione Ctrl+C para parar o servidor.

### Passo 6: Instalar Vercel CLI

```bash
npm install -g vercel
```

### Passo 7: Fazer Login no Vercel

```bash
vercel login
```

Escolha um método (Email, GitHub, etc.) e siga as instruções.

### Passo 8: Deploy!

```bash
vercel
```

**Responda as perguntas:**
- Set up and deploy? → `Y` (Enter)
- Which scope? → Escolha sua conta (Enter)
- Link to existing project? → `N` (Enter)
- What's your project's name? → `calculadora-cabos` (Enter)
- In which directory is your code located? → `./` (Enter)
- Want to override the settings? → `N` (Enter)

**Aguarde o deploy... (~30 segundos)**

🎉 **Pronto!** Você verá:
```
✅ Production: https://calculadora-cabos-xxxxx.vercel.app
```

---

## 🔄 COMO ATUALIZAR O SITE

### Se usou Método 1 (GitHub):

```bash
# 1. Faça suas alterações no código

# 2. Salve e execute:
git add .
git commit -m "Atualizações"
git push

# 3. Vercel detecta automaticamente e faz deploy!
```

### Se usou Método 2 (CLI):

```bash
# 1. Faça suas alterações no código

# 2. Execute:
vercel --prod
```

---

## 🎨 PERSONALIZAR DOMÍNIO

1. Acesse: https://vercel.com/dashboard
2. Selecione seu projeto "calculadora-cabos"
3. Vá em "Settings" → "Domains"
4. Clique em "Add"
5. Digite seu domínio (ex: `meucalculador.com`)
6. Siga as instruções para configurar DNS

---

## ❓ RESOLUÇÃO DE PROBLEMAS

### Erro: "Git not found"
- Instale o Git: https://git-scm.com/downloads

### Erro: "npm not found"
- Instale o Node.js: https://nodejs.org

### Erro: "Permission denied"
- Windows: Execute o terminal como Administrador
- Mac/Linux: Use `sudo` antes dos comandos

### Deploy falhou
- Verifique se executou `npm install`
- Verifique se todos os arquivos estão na pasta
- Tente executar `npm run build` localmente

### Site não carrega
- Aguarde 2-3 minutos após o deploy
- Limpe o cache do navegador (Ctrl+Shift+R)
- Verifique o painel Vercel em "Deployments"

---

## 📞 PRECISA DE AJUDA?

- Documentação Vercel: https://vercel.com/docs
- Suporte Vercel: https://vercel.com/support
- YouTube: Pesquise "deploy vercel tutorial"

---

## ✨ DICAS EXTRAS

1. **Analytics Grátis:**
   - Ative em Settings → Analytics
   - Veja quantas pessoas acessam

2. **HTTPS Automático:**
   - Já vem configurado! 🔒

3. **Performance:**
   - Vercel otimiza tudo automaticamente
   - CDN global = site rápido no mundo todo

4. **Backup:**
   - Guarde o código no GitHub
   - Você pode sempre restaurar versões antigas

---

## 🎯 CHECKLIST FINAL

- [ ] Conta Vercel criada
- [ ] Projeto baixado e descompactado
- [ ] Node.js instalado
- [ ] Dependências instaladas (`npm install`)
- [ ] Deploy realizado
- [ ] Site funcionando na URL fornecida
- [ ] URL compartilhada com outras pessoas

---

**🎉 PARABÉNS! SEU APLICATIVO ESTÁ NO AR!**

Compartilhe sua URL com colegas, clientes e amigos.
Agora você tem uma ferramenta profissional online! ⚡
