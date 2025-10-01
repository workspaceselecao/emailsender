# 🔐 Configuração de Variáveis de Ambiente

Guia para configurar variáveis de ambiente e proteger dados sensíveis.

## 📋 Por Que Usar .env?

Variáveis de ambiente permitem:
- ✅ **Proteger API Keys** - Não ficam expostas no código
- ✅ **Deploy Seguro** - Não são commitadas no Git
- ✅ **Configuração Centralizada** - Um único arquivo de config
- ✅ **Ambientes Diferentes** - Dev, test, produção podem ter configs diferentes
- ✅ **Facilidade Corporativa** - Empresa pode ter uma API Key única

## 🚀 Setup Inicial

### 1. Criar Arquivo .env.local

No diretório raiz do projeto, crie o arquivo `.env.local`:

```bash
# Windows (PowerShell)
New-Item .env.local

# Mac/Linux
touch .env.local
```

### 2. Copiar Template

Copie o conteúdo de `.env.example` para `.env.local`:

```bash
# Windows (PowerShell)
Copy-Item .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

### 3. Preencher Valores

Edite `.env.local` e adicione suas credenciais:

```env
# API Key do Brevo (OBRIGATÓRIO)
NEXT_PUBLIC_BREVO_API_KEY=xkeysib-sua-chave-real-aqui

# Remetente (OPCIONAL - pode configurar via interface)
NEXT_PUBLIC_SENDER_NAME=João Silva
NEXT_PUBLIC_SENDER_EMAIL=joao@empresa.com
NEXT_PUBLIC_SENDER_CARGO=Analista de RH

# Assunto padrão
NEXT_PUBLIC_EMAIL_SUBJECT=Bem-Vindo ao Treinamento - INFINITY

# Rate Limiting (ms)
NEXT_PUBLIC_BREVO_RATE_LIMIT=1000
```

## 📝 Variáveis Disponíveis

### NEXT_PUBLIC_BREVO_API_KEY

**Descrição**: API Key do Brevo para envio de emails

**Obrigatório**: ❌ Não (mas recomendado)

**Como obter**:
1. Acesse https://app.brevo.com/settings/keys/api
2. Clique em "Generate a new API key"
3. Copie a chave gerada

**Exemplo**:
```env
NEXT_PUBLIC_BREVO_API_KEY=xkeysib-abc123...xyz789
```

**Comportamento**:
- Se definida: Vem pré-configurada na aplicação
- Se não definida: Usuário precisa configurar manualmente
- Usuário pode sobrescrever via interface de configurações

---

### NEXT_PUBLIC_SENDER_NAME

**Descrição**: Nome completo do remetente

**Obrigatório**: ❌ Não

**Exemplo**:
```env
NEXT_PUBLIC_SENDER_NAME=João Silva
```

**Comportamento**:
- Preenche automaticamente o campo na página de configurações
- Usuário pode alterar se necessário

---

### NEXT_PUBLIC_SENDER_EMAIL

**Descrição**: Email do remetente (deve estar verificado no Brevo)

**Obrigatório**: ❌ Não

**Exemplo**:
```env
NEXT_PUBLIC_SENDER_EMAIL=rh@empresa.com
```

**⚠️ Importante**: Este email deve estar verificado no painel do Brevo

---

### NEXT_PUBLIC_SENDER_CARGO

**Descrição**: Cargo/função do remetente

**Obrigatório**: ❌ Não

**Exemplo**:
```env
NEXT_PUBLIC_SENDER_CARGO=Analista de Recursos Humanos
```

---

### NEXT_PUBLIC_EMAIL_SUBJECT

**Descrição**: Assunto padrão dos emails

**Obrigatório**: ❌ Não

**Padrão**: "Bem-Vindo ao Treinamento - INFINITY"

**Exemplo**:
```env
NEXT_PUBLIC_EMAIL_SUBJECT=Bem-Vindo ao Treinamento - INFINITY
```

---

### NEXT_PUBLIC_BREVO_RATE_LIMIT

**Descrição**: Delay em milissegundos entre cada envio

**Obrigatório**: ❌ Não

**Padrão**: 1000 (1 segundo)

**Exemplo**:
```env
NEXT_PUBLIC_BREVO_RATE_LIMIT=1000
```

**Valores recomendados**:
- 1000 (1s) - Padrão seguro
- 500 (0.5s) - Se tem plano pago
- 2000 (2s) - Extra seguro

## 🔄 Como Funciona

### Prioridade de Configurações

A aplicação segue esta ordem de prioridade:

1. **Configurações salvas pelo usuário** (localStorage) - MAIOR PRIORIDADE
2. **Variáveis de ambiente** (.env.local)
3. **Valores padrão** (hardcoded no código)

**Exemplo**:

```
API Key no .env.local: "key-from-env"
Usuário NÃO configurou na interface
→ Usa: "key-from-env"

API Key no .env.local: "key-from-env"
Usuário configurou: "key-from-user"
→ Usa: "key-from-user" (prioridade)
```

### Fluxo de Carregamento

```
1. App inicia
   ↓
2. Carrega .env.local (process.env.NEXT_PUBLIC_*)
   ↓
3. Tenta carregar do localStorage
   ↓
4. Merge: localStorage sobrescreve .env
   ↓
5. Se campo vazio, usa .env
   ↓
6. Se ainda vazio, usa padrão
   ↓
7. Configuração final disponível
```

## 🔒 Segurança

### ⚠️ Nunca Commite .env.local

O arquivo `.env.local` está no `.gitignore` e **NUNCA deve ser commitado**.

**Por quê?**
- Contém API Keys sensíveis
- Pode expor credenciais da empresa
- Uma vez no Git, fica no histórico para sempre

### ✅ O Que Commitar

- ✅ `.env.example` - Template sem valores reais
- ✅ `.gitignore` - Para proteger .env*
- ❌ `.env.local` - NUNCA!
- ❌ `.env` - NUNCA!
- ❌ `.env.production` - NUNCA!

### 🔐 Protegendo API Keys

1. **Desenvolvimento Local**:
   - Use `.env.local`
   - Não compartilhe o arquivo

2. **Deploy na Vercel**:
   - Configure variáveis no painel da Vercel
   - Settings → Environment Variables
   - Adicione todas as `NEXT_PUBLIC_*` necessárias

3. **Compartilhamento com Time**:
   - Envie as credenciais por canal seguro (não por Git)
   - Use gerenciador de senhas (1Password, LastPass, etc)
   - Ou use serviço de secrets (Vault, AWS Secrets Manager)

## 🚀 Deploy na Vercel

### Configurar Variáveis de Ambiente

1. Acesse o dashboard do projeto na Vercel
2. Vá em **Settings** → **Environment Variables**
3. Adicione cada variável:

```
Nome: NEXT_PUBLIC_BREVO_API_KEY
Valor: xkeysib-sua-chave-aqui
Environment: Production, Preview, Development
```

4. Salve e faça redeploy

### Ambientes Diferentes

Você pode ter configurações diferentes para cada ambiente:

```
Development: API Key de teste
Preview: API Key de staging  
Production: API Key de produção
```

## 🧪 Testando Configurações

### Verificar se .env está carregando

Adicione temporariamente no código (remover depois):

```javascript
// Em algum componente
console.log('API Key do .env:', process.env.NEXT_PUBLIC_BREVO_API_KEY);
console.log('Sender Name:', process.env.NEXT_PUBLIC_SENDER_NAME);
```

### Verificar prioridade

1. **Teste 1**: .env.local preenchido, localStorage vazio
   - Resultado esperado: Usa valores do .env

2. **Teste 2**: .env.local preenchido, localStorage preenchido
   - Resultado esperado: Usa valores do localStorage

3. **Teste 3**: .env.local vazio, localStorage vazio
   - Resultado esperado: Usa valores padrão

## 🐛 Troubleshooting

### ❌ Variáveis não estão sendo carregadas

**Possíveis causas**:

1. **Nome errado da variável**
   - Deve começar com `NEXT_PUBLIC_` para ser exposta ao browser
   - Exemplo: `NEXT_PUBLIC_BREVO_API_KEY` ✅
   - Exemplo: `BREVO_API_KEY` ❌

2. **Servidor não reiniciado**
   - Após criar/editar .env.local, reinicie o servidor
   ```bash
   # Ctrl+C para parar
   npm run dev  # Iniciar novamente
   ```

3. **Arquivo no lugar errado**
   - `.env.local` deve estar na **raiz do projeto**
   - Mesmo nível que `package.json`

4. **Sintaxe incorreta**
   ```env
   # ✅ Correto
   NEXT_PUBLIC_API_KEY=valor
   
   # ❌ Errado (espaços)
   NEXT_PUBLIC_API_KEY = valor
   
   # ❌ Errado (aspas)
   NEXT_PUBLIC_API_KEY="valor"
   ```

### ❌ API Key no .env não funciona

1. Verifique se a chave é válida no Brevo
2. Teste a chave usando o botão "Testar Conexão"
3. Limpe o localStorage e recarregue a página
4. Verifique o console do browser para erros

## 📚 Referências

- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [12-Factor App - Config](https://12factor.net/config)

## ✅ Checklist de Configuração

Use este checklist para garantir que tudo está configurado:

**Local**:
- [ ] Arquivo `.env.local` criado na raiz
- [ ] Valores preenchidos no `.env.local`
- [ ] API Key do Brevo válida
- [ ] Servidor reiniciado após criar .env
- [ ] Teste realizado (valores carregam)
- [ ] `.env.local` no `.gitignore`
- [ ] `.env.local` NÃO commitado

**Vercel**:
- [ ] Variáveis configuradas no painel
- [ ] Ambiente correto selecionado
- [ ] Redeploy realizado
- [ ] Teste em produção

## 💡 Dicas

### Para Desenvolvimento Solo

Se você é o único desenvolvedor:
- Use `.env.local` para desenvolvimento
- Configure na Vercel para produção

### Para Times

Se você trabalha em equipe:
- **Não commite** `.env.local`
- Mantenha `.env.example` atualizado
- Documente onde obter as credenciais
- Use gerenciador de senhas compartilhado

### Para Empresas

Para deploy corporativo:
- Configure todas as variáveis no .env
- Distribua o arquivo de forma segura
- Considere usar sistema de secrets management
- Monitore uso da API Key

## 🎯 Boas Práticas

1. ✅ **Sempre use .env.local** para desenvolvimento
2. ✅ **Nunca commite** arquivos .env
3. ✅ **Mantenha .env.example** atualizado
4. ✅ **Documente** cada variável
5. ✅ **Rotacione** API Keys periodicamente
6. ✅ **Use ambientes** diferentes (dev/prod)
7. ✅ **Monitore** uso das keys
8. ❌ **Nunca** hardcode API Keys no código
9. ❌ **Nunca** compartilhe keys publicamente
10. ❌ **Nunca** use keys de produção em dev

---

**Última atualização**: Outubro 2025  
**Versão**: 1.0.0

