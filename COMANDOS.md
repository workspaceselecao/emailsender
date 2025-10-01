# 🛠️ Comandos Úteis

Referência rápida de comandos para desenvolvimento e deploy.

## 📦 Instalação e Setup

```bash
# Instalar dependências
npm install

# ou com yarn
yarn install

# Verificar versão do Node
node --version
# Deve ser 18.x ou superior
```

## 🚀 Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# O projeto estará disponível em:
# http://localhost:3000
```

## 🏗️ Build e Produção

```bash
# Criar build de produção
npm run build

# Iniciar servidor de produção local
npm start

# Build + Start (teste completo)
npm run build && npm start
```

## 🧹 Linting e Qualidade

```bash
# Verificar problemas de código
npm run lint

# Verificar e corrigir automaticamente
npm run lint -- --fix
```

## 📦 Gerenciamento de Pacotes

```bash
# Adicionar nova dependência
npm install nome-do-pacote

# Adicionar dependência de desenvolvimento
npm install --save-dev nome-do-pacote

# Remover pacote
npm uninstall nome-do-pacote

# Atualizar pacotes
npm update

# Verificar pacotes desatualizados
npm outdated

# Limpar cache do npm
npm cache clean --force
```

## 🚀 Deploy Vercel

```bash
# Instalar CLI da Vercel (global)
npm install -g vercel

# Login na Vercel
vercel login

# Deploy de preview
vercel

# Deploy de produção
vercel --prod

# Ver lista de projetos
vercel ls

# Ver logs do projeto
vercel logs

# Remover projeto
vercel remove nome-do-projeto
```

## 🐛 Troubleshooting

```bash
# Limpar .next e node_modules
rm -rf .next node_modules

# Reinstalar dependências
npm install

# Limpar cache do Next.js
rm -rf .next

# Build com informações detalhadas
npm run build -- --debug
```

## 🔍 Análise e Performance

```bash
# Analisar tamanho do bundle
npm install -D @next/bundle-analyzer

# Então adicione no next.config.js:
# const withBundleAnalyzer = require('@next/bundle-analyzer')({
#   enabled: process.env.ANALYZE === 'true',
# })

# E execute:
ANALYZE=true npm run build
```

## 🧪 Testing (para implementação futura)

```bash
# Se adicionar Jest no futuro
npm install -D jest @testing-library/react @testing-library/jest-dom

# Rodar testes
npm test

# Testes em modo watch
npm test -- --watch

# Coverage
npm test -- --coverage
```

## 📊 Scripts Personalizados

Você pode adicionar scripts customizados no `package.json`:

```json
{
  "scripts": {
    "clean": "rm -rf .next node_modules",
    "reinstall": "npm run clean && npm install",
    "check": "npm run lint && npm run build"
  }
}
```

## 🔐 Segurança

```bash
# Verificar vulnerabilidades
npm audit

# Corrigir vulnerabilidades automaticamente
npm audit fix

# Corrigir com breaking changes
npm audit fix --force
```

## 📝 Git

```bash
# Inicializar repositório
git init

# Adicionar arquivos
git add .

# Commit
git commit -m "Mensagem do commit"

# Adicionar remote
git remote add origin https://github.com/usuario/repo.git

# Push
git push origin main

# Ver status
git status

# Ver histórico
git log --oneline

# Criar branch
git checkout -b feature/nova-feature

# Voltar para main
git checkout main

# Merge de branch
git merge feature/nova-feature
```

## 🌐 Variáveis de Ambiente

```bash
# Desenvolvimento local
# Criar arquivo .env.local

# Usar variáveis no código:
# process.env.NOME_DA_VARIAVEL

# Na Vercel:
# Dashboard > Settings > Environment Variables
```

## 📱 Testes em Dispositivos Móveis

```bash
# Descobrir IP local
# Windows:
ipconfig

# Mac/Linux:
ifconfig

# Acesse no celular:
# http://[SEU-IP]:3000
# Exemplo: http://192.168.1.100:3000
```

## 🔄 Atualizações

```bash
# Atualizar Next.js para última versão
npm install next@latest react@latest react-dom@latest

# Atualizar todas dependências (cuidado)
npm update --save

# Ver versões disponíveis
npm view next versions
```

## 📚 Documentação

- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com/docs
- Vercel: https://vercel.com/docs

## ⚡ Atalhos do Terminal

```bash
# Limpar terminal
clear    # Mac/Linux
cls      # Windows

# Parar processo
Ctrl + C

# Sair do processo
Ctrl + D

# Histórico de comandos
↑ ↓ (setas)

# Buscar no histórico
Ctrl + R

# Auto-completar
Tab
```

## 🎯 Fluxo de Trabalho Recomendado

```bash
# 1. Desenvolvimento
npm run dev

# 2. Teste de build local
npm run build && npm start

# 3. Deploy preview (teste em produção)
vercel

# 4. Se tudo OK, deploy produção
vercel --prod
```

---

**Dica**: Salve este arquivo para referência rápida durante o desenvolvimento!

