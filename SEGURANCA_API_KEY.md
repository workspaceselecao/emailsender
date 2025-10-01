# 🔒 Segurança da API Key - Guia de Migração

Este documento explica como a API Key foi migrada para variáveis de ambiente.

## ⚠️ AÇÃO URGENTE NECESSÁRIA

### Problema Identificado

A API Key do Brevo que foi compartilhada no chat está **exposta publicamente**.

**Formato**: `xkeysib-[caracteres-aleatórios]-[mais-caracteres]`

### O Que Fazer AGORA

1. **Revogar a chave exposta**:
   - Acesse: https://app.brevo.com/settings/keys/api
   - Encontre a chave que foi compartilhada
   - Clique em **"Delete"**
   
2. **Gerar nova chave**:
   - No mesmo painel, clique em **"Generate a new API key"**
   - Dê um nome: "EmailSender App - [Data]"
   - **Copie a nova chave** (ela só aparece uma vez!)

3. **Atualizar no projeto**:
   - Edite o arquivo `.env.local`
   - Substitua o valor de `NEXT_PUBLIC_BREVO_API_KEY`
   - Salve o arquivo

4. **Reiniciar servidor**:
   ```bash
   # Parar o servidor (Ctrl+C)
   npm run dev  # Iniciar novamente
   ```

5. **Testar**:
   - Acesse http://localhost:3000/settings
   - Clique em "Testar Conexão"
   - Deve aparecer "API Key válida!"

## ✅ O Que Foi Implementado

### 1. Variáveis de Ambiente

Criados arquivos para gerenciar configurações sensíveis:

```
.env.local           → Suas credenciais reais (NÃO commitado)
.env.example         → Template sem dados sensíveis (commitado)
.gitignore           → Protege .env* de serem commitados
```

### 2. Leitura Automática

O código agora lê automaticamente do `.env.local`:

```javascript
// src/utils/configUtils.js
const getDefaultConfigFromEnv = () => ({
  brevo: {
    apiKey: process.env.NEXT_PUBLIC_BREVO_API_KEY || '',
    rateLimit: parseInt(process.env.NEXT_PUBLIC_BREVO_RATE_LIMIT || '1000'),
  },
  sender: {
    name: process.env.NEXT_PUBLIC_SENDER_NAME || '',
    email: process.env.NEXT_PUBLIC_SENDER_EMAIL || '',
    cargo: process.env.NEXT_PUBLIC_SENDER_CARGO || '',
  },
  email: {
    subject: process.env.NEXT_PUBLIC_EMAIL_SUBJECT || 'Bem-Vindo ao Treinamento - INFINITY',
  }
});
```

### 3. Prioridade de Configurações

A aplicação usa esta ordem de prioridade:

1. **localStorage** (configurado pelo usuário via interface) ← MAIOR PRIORIDADE
2. **Variáveis de ambiente** (.env.local)
3. **Valores padrão** (hardcoded)

**Exemplo**:
```
.env.local: NEXT_PUBLIC_BREVO_API_KEY=chave-do-env
Usuário não configurou nada
→ Usa: "chave-do-env" ✅

.env.local: NEXT_PUBLIC_BREVO_API_KEY=chave-do-env  
Usuário configurou: "chave-diferente"
→ Usa: "chave-diferente" ✅ (localStorage tem prioridade)
```

### 4. Indicador Visual

Na página de configurações, se a API Key vier do `.env.local`, aparece um badge verde:

```
✅ API Key carregada do arquivo .env.local
Sua configuração está protegida e não será commitada no Git.
```

## 🔐 Camadas de Segurança

### Camada 1: .gitignore

```gitignore
# local env files
.env
.env.local
.env*.local
.env.development.local
.env.test.local
.env.production.local
```

**Proteção**: Arquivos `.env*` não são commitados no Git

### Camada 2: Variáveis NEXT_PUBLIC_*

```env
NEXT_PUBLIC_BREVO_API_KEY=sua-chave
```

**Importante**: 
- Prefixo `NEXT_PUBLIC_` é necessário para expor ao browser
- Sem ele, a variável não está acessível no client-side

### Camada 3: localStorage

```javascript
// Configurações do usuário ficam no localStorage
// Não são enviadas para servidor
// Privadas por dispositivo
```

**Proteção**: Dados sensíveis ficam apenas no navegador do usuário

### Camada 4: Vercel Environment Variables

Para produção:
```
Dashboard → Settings → Environment Variables
→ Adicionar NEXT_PUBLIC_BREVO_API_KEY
→ Selecionar ambientes (Production, Preview, Development)
```

**Proteção**: Variáveis criptografadas no painel da Vercel

## 📊 Fluxo de Segurança

### Desenvolvimento Local

```
1. Desenvolvedor clona repositório
   ↓
2. NÃO recebe .env.local (ignorado pelo Git)
   ↓
3. Copia .env.example para .env.local
   ↓
4. Adiciona sua própria API Key
   ↓
5. .env.local fica apenas na sua máquina
   ↓
6. Nunca é commitado
```

### Deploy Produção

```
1. Código pushado para GitHub
   ↓
2. Vercel detecta push
   ↓
3. Lê variáveis do painel da Vercel
   ↓
4. Build usa essas variáveis
   ↓
5. API Key nunca aparece no código público
```

## ✅ Checklist de Segurança

Use este checklist para garantir que está tudo protegido:

**Arquivos**:
- [x] `.env.local` criado
- [x] `.env.local` no `.gitignore`
- [x] `.env.example` commitado (sem valores reais)
- [x] API Key no `.env.local` (não no código)

**Git**:
- [ ] Verificar: `git status` não mostra `.env.local`
- [ ] Verificar: `.env.local` na lista de ignored files
- [ ] Verificar: Nenhum commit com API Keys
- [ ] Se houver commit com API Key: **revogar a chave!**

**Brevo**:
- [ ] Revogar API Key exposta
- [ ] Gerar nova API Key
- [ ] Atualizar `.env.local` com nova chave
- [ ] Testar conexão

**Vercel** (se já fez deploy):
- [ ] Configurar variáveis no painel
- [ ] Usar nova API Key (não a exposta)
- [ ] Fazer redeploy
- [ ] Testar em produção

## 🚨 Sinais de Alerta

### ⚠️ API Key Exposta

**Como identificar**:
- API Key aparece em código commitado
- API Key aparece em screenshots públicos
- API Key compartilhada em chat/email
- Repositório público com .env commitado

**O que fazer**:
1. ❌ **REVOGAR** imediatamente no Brevo
2. ✅ Gerar nova chave
3. ✅ Atualizar no projeto
4. ✅ Se repo público: considere deletar e recriar (histórico mantém chaves)

### ⚠️ .env Commitado

**Como identificar**:
```bash
git log --all --full-history -- "*env*"
```

Se aparecer algo: **PROBLEMA!**

**O que fazer**:
1. Revogar todas as API Keys do arquivo
2. Remover do histórico:
   ```bash
   git filter-branch --force --index-filter \
   "git rm --cached --ignore-unmatch .env.local" \
   --prune-empty --tag-name-filter cat -- --all
   ```
3. Force push (CUIDADO!):
   ```bash
   git push origin --force --all
   ```

## 💡 Boas Práticas

### ✅ FAÇA

1. **Use .env.local** para desenvolvimento
2. **Use Vercel Environment Variables** para produção
3. **Rotacione API Keys** periodicamente (ex: mensalmente)
4. **Monitore uso** no painel do Brevo
5. **Documente** onde estão as credenciais (gerenciador de senhas)
6. **Limite permissões** da API Key (se Brevo permitir)

### ❌ NÃO FAÇA

1. **Não commite** arquivos .env
2. **Não compartilhe** API Keys em chats
3. **Não screenshot** telas com API Keys visíveis
4. **Não hardcode** API Keys no código
5. **Não use mesma** API Key em múltiplos projetos
6. **Não deixe** API Keys em repositórios públicos

## 📚 Recursos

- **Guia Completo**: [ENV_CONFIG.md](ENV_CONFIG.md)
- **Next.js Env Vars**: [nextjs.org/docs/basic-features/environment-variables](https://nextjs.org/docs/basic-features/environment-variables)
- **Vercel Env Vars**: [vercel.com/docs/concepts/projects/environment-variables](https://vercel.com/docs/concepts/projects/environment-variables)
- **Git Secrets**: [git-secret.io](https://git-secret.io/)

## 🎯 Resumo

**Antes** (❌ Inseguro):
```javascript
const API_KEY = 'xkeysib-892799...'; // Hardcoded!
```

**Depois** (✅ Seguro):
```javascript
const API_KEY = process.env.NEXT_PUBLIC_BREVO_API_KEY; // Do .env.local
```

**Proteção**:
- ✅ .env.local não commitado
- ✅ API Key não aparece em código
- ✅ Cada desenvolvedor tem sua própria chave
- ✅ Produção usa variáveis do Vercel
- ✅ Histórico do Git limpo

## ⚡ Ação Imediata

**SE VOCÊ AINDA NÃO FEZ**:

```bash
# 1. Verificar se .env.local não está no Git
git status

# 2. Se aparecer .env.local listado:
git reset HEAD .env.local  # Remove do staging
git rm --cached .env.local # Remove do Git (mantém arquivo)

# 3. Verificar novamente
git status  # .env.local não deve aparecer

# 4. Revogar API Key antiga no Brevo
# 5. Gerar nova API Key
# 6. Atualizar .env.local com nova chave
# 7. Commit e push (sem o .env.local)
git add .
git commit -m "Add environment variables support"
git push
```

---

**Criado em**: Outubro 2025  
**Status**: ⚠️ **AÇÃO URGENTE NECESSÁRIA** - Revogar API Key exposta  
**Prioridade**: 🔴 **CRÍTICA**

