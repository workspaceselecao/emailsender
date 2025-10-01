# 🚀 Guia de Deploy na Vercel

Este documento fornece instruções detalhadas para fazer o deploy do projeto na Vercel.

## Pré-requisitos

- Conta no GitHub
- Conta na Vercel (gratuita)
- Código do projeto em um repositório Git

## Opção 1: Deploy via Vercel Dashboard (Recomendado)

### Passo 1: Preparar o Repositório

1. Certifique-se de que todo o código está commitado:
```bash
git add .
git commit -m "Preparar para deploy"
```

2. Faça push para o GitHub:
```bash
git push origin main
```

### Passo 2: Conectar com Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login ou crie uma conta (pode usar GitHub)
3. Clique em **"Add New Project"**
4. Clique em **"Import Git Repository"**
5. Selecione seu repositório do GitHub

### Passo 3: Configurar o Projeto

A Vercel detectará automaticamente que é um projeto Next.js. Confirme as seguintes configurações:

- **Framework Preset**: Next.js
- **Root Directory**: `./` (raiz do projeto)
- **Build Command**: `npm run build` (ou deixe vazio para usar o padrão)
- **Output Directory**: `.next` (ou deixe vazio para usar o padrão)
- **Install Command**: `npm install` (ou deixe vazio para usar o padrão)

### Passo 4: Deploy

1. Clique em **"Deploy"**
2. Aguarde o build completar (geralmente 2-3 minutos)
3. Após o deploy, você receberá uma URL do tipo: `https://seu-projeto.vercel.app`

## Opção 2: Deploy via Vercel CLI

### Instalação da CLI

```bash
npm install -g vercel
```

### Login

```bash
vercel login
```

### Deploy de Desenvolvimento

```bash
vercel
```

Siga as instruções no terminal:
- Setup and deploy? **Y**
- Which scope? (selecione sua conta)
- Link to existing project? **N** (primeira vez) ou **Y** (deploys subsequentes)
- What's your project's name? **email-sender** (ou o nome que preferir)
- In which directory is your code located? **./**

### Deploy de Produção

```bash
vercel --prod
```

## Configurações Avançadas

### Domínio Personalizado

1. No dashboard da Vercel, acesse seu projeto
2. Vá em **Settings** > **Domains**
3. Adicione seu domínio personalizado
4. Configure o DNS conforme as instruções

### Variáveis de Ambiente

Se no futuro precisar adicionar variáveis de ambiente:

1. No dashboard da Vercel, acesse seu projeto
2. Vá em **Settings** > **Environment Variables**
3. Adicione as variáveis necessárias
4. Faça um redeploy para aplicar

### Regiões

O projeto está configurado para usar a região `gru1` (São Paulo, Brasil) no arquivo `vercel.json`. Você pode alterar para outras regiões se necessário:

- `gru1`: São Paulo, Brasil
- `iad1`: Washington, DC, EUA
- `sfo1`: San Francisco, CA, EUA

## Deploy Automático

Após o primeiro deploy, a Vercel automaticamente:

- ✅ Faz deploy a cada push na branch `main` (produção)
- ✅ Cria preview deploys para pull requests
- ✅ Executa builds e testes automaticamente
- ✅ Notifica sobre o status do deploy

## Monitoramento

### Analytics

1. Acesse o dashboard do projeto
2. Vá em **Analytics**
3. Veja métricas de performance e uso

### Logs

1. Acesse o dashboard do projeto
2. Vá em **Deployments**
3. Clique em um deployment específico
4. Vá em **Logs** para ver logs de build e runtime

## Troubleshooting

### Build Falha

Se o build falhar:

1. Verifique os logs de erro no dashboard da Vercel
2. Teste o build localmente: `npm run build`
3. Verifique se todas as dependências estão no `package.json`
4. Certifique-se de que a versão do Node.js é compatível (18+)

### Página 404

Se aparecer erro 404:

1. Verifique se os arquivos estão na estrutura correta (`src/pages/`)
2. Certifique-se de que `next.config.js` está configurado corretamente
3. Faça um redeploy

### Problemas com XLSX

Se houver problemas com a biblioteca XLSX:

1. Adicione no `next.config.js`:
```javascript
webpack: (config) => {
  config.resolve.fallback = {
    ...config.resolve.fallback,
    fs: false,
  };
  return config;
}
```

## Rollback

Para reverter para uma versão anterior:

1. No dashboard, vá em **Deployments**
2. Encontre o deployment que funcionava
3. Clique nos três pontos (...) > **Promote to Production**

## Comandos Úteis

```bash
# Ver lista de projetos
vercel ls

# Ver detalhes de um projeto
vercel inspect

# Ver logs em tempo real
vercel logs

# Remover um projeto
vercel remove projeto-nome
```

## Custos

O plano gratuito da Vercel oferece:
- ✅ 100 GB de bandwidth por mês
- ✅ Deploys ilimitados
- ✅ SSL automático
- ✅ Preview deployments

Para projetos de maior escala, considere os planos pagos.

## Suporte

- Documentação oficial: [vercel.com/docs](https://vercel.com/docs)
- Comunidade: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)
- Status da plataforma: [vercel-status.com](https://www.vercel-status.com)

---

**Última atualização**: Outubro 2025

