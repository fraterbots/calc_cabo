# 🔌 Calculadora de Bitola de Cabos Elétricos

Aplicativo profissional para cálculo de bitola de cabos em sistemas monofásicos, bifásicos e trifásicos, baseado na NBR 5410.

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Conta no Vercel (gratuita)

## 🚀 Passo a Passo para Hospedar no Vercel

### Método 1: Deploy via Interface Web (Mais Fácil)

1. **Preparar o projeto localmente**
   ```bash
   # Navegue até a pasta do projeto
   cd calculadora-cabos-project
   
   # Instale as dependências
   npm install
   
   # Teste localmente (opcional)
   npm run dev
   ```

2. **Criar repositório no GitHub**
   - Acesse https://github.com/new
   - Crie um novo repositório (ex: "calculadora-cabos")
   - Não adicione README, .gitignore ou licença (já temos)

3. **Subir código para o GitHub**
   ```bash
   # Inicialize o Git (se ainda não estiver inicializado)
   git init
   
   # Adicione todos os arquivos
   git add .
   
   # Faça o primeiro commit
   git commit -m "Primeira versão da calculadora de cabos"
   
   # Conecte ao repositório remoto (substitua SEU-USUARIO pelo seu nome de usuário)
   git remote add origin https://github.com/SEU-USUARIO/calculadora-cabos.git
   
   # Envie para o GitHub
   git branch -M main
   git push -u origin main
   ```

4. **Deploy no Vercel**
   - Acesse https://vercel.com
   - Clique em "Sign Up" e entre com sua conta do GitHub
   - Clique em "Add New Project"
   - Selecione o repositório "calculadora-cabos"
   - Clique em "Import"
   - Vercel vai detectar automaticamente que é um projeto Vite
   - Clique em "Deploy"
   - Aguarde 1-2 minutos e pronto! 🎉

### Método 2: Deploy via CLI (Mais Rápido)

1. **Instalar Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Fazer login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # Navegue até a pasta do projeto
   cd calculadora-cabos-project
   
   # Instale as dependências
   npm install
   
   # Faça o deploy
   vercel
   ```

4. **Siga as instruções:**
   - Set up and deploy? **Y**
   - Which scope? (escolha sua conta)
   - Link to existing project? **N**
   - What's your project's name? **calculadora-cabos**
   - In which directory is your code located? **./**
   - Want to override the settings? **N**

5. **Pronto!** Vercel vai gerar uma URL como:
   ```
   https://calculadora-cabos.vercel.app
   ```

## 📱 Após o Deploy

Seu aplicativo estará disponível em uma URL como:
- `https://calculadora-cabos-xxxxx.vercel.app`
- ou `https://seu-dominio-personalizado.com` (se configurar)

### Recursos Automáticos:

✅ HTTPS grátis  
✅ CDN global  
✅ Deploy automático a cada push no GitHub  
✅ Preview de branches  
✅ Monitoramento e analytics  

## 🔄 Para Atualizar o Site

Basta fazer um novo push no GitHub:

```bash
# Faça suas alterações no código
# Depois:

git add .
git commit -m "Descrição das mudanças"
git push

# Vercel vai automaticamente fazer deploy da nova versão!
```

## 💡 Dicas

- **Domínio Personalizado**: Configure em "Settings" > "Domains" no painel Vercel
- **Variáveis de Ambiente**: Configure em "Settings" > "Environment Variables"
- **Analytics**: Ative em "Analytics" no painel Vercel
- **Performance**: Vercel otimiza automaticamente imagens e assets

## 🆘 Precisa de Ajuda?

- Documentação Vercel: https://vercel.com/docs
- Suporte: https://vercel.com/support

## 📄 Licença

MIT - Use livremente!

---

Desenvolvido com ⚡ por [Seu Nome]
