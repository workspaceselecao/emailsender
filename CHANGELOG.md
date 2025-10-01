# 📝 Changelog

Registro de mudanças do projeto EmailSender.

## [1.1.0] - 2025-10-01

### 🔒 Segurança

#### Variáveis de Ambiente
- **Adicionado**: Suporte completo para variáveis de ambiente
- **Adicionado**: Arquivo `.env.local` para desenvolvimento local
- **Adicionado**: Arquivo `.env.example` como template
- **Adicionado**: Proteção de API Key via `.gitignore`
- **Adicionado**: Guia completo [ENV_CONFIG.md](ENV_CONFIG.md)
- **Adicionado**: Guia de segurança [SEGURANCA_API_KEY.md](SEGURANCA_API_KEY.md)

#### Implementação
- **Modificado**: `src/utils/configUtils.js` - Leitura de variáveis de ambiente
- **Modificado**: `src/components/ApiKeyConfig.jsx` - Indicador visual quando API Key vem do .env
- **Modificado**: `.gitignore` - Proteção reforçada para arquivos .env*

### 📄 Arquivos Criados
```
.env.local          → Suas credenciais (NÃO commitado)
.env.example        → Template sem credenciais (commitado)
ENV_CONFIG.md       → Guia completo de configuração
SEGURANCA_API_KEY.md → Guia de segurança
```

### 🔄 Arquivos Modificados
```
src/utils/configUtils.js
src/components/ApiKeyConfig.jsx
.gitignore
README.md
QUICKSTART.md
```

### ⚠️ Breaking Changes
Nenhum. Totalmente retrocompatível.

### 🎯 Migração
Se você já tem o projeto rodando:

1. Crie `.env.local` na raiz:
   ```bash
   cp .env.example .env.local
   ```

2. Adicione sua API Key:
   ```env
   NEXT_PUBLIC_BREVO_API_KEY=sua-chave-aqui
   ```

3. Reinicie o servidor:
   ```bash
   # Ctrl+C para parar
   npm run dev
   ```

4. (Opcional) Limpe localStorage se quiser usar .env:
   ```javascript
   // No console do browser
   localStorage.clear();
   location.reload();
   ```

---

## [1.0.0] - 2025-10-01

### ✨ Recursos Principais

#### Integração com Brevo
- **Adicionado**: Envio real de emails via Brevo API
- **Adicionado**: Página de configurações (`/settings`)
- **Adicionado**: Configuração de API Key com teste de conexão
- **Adicionado**: Configuração de remetente (nome, email, cargo)
- **Adicionado**: Configuração de assunto do email
- **Adicionado**: Rate limiting configurável

#### Funcionalidades
- **Adicionado**: Envio em lote com progresso em tempo real
- **Adicionado**: Barra de progresso visual
- **Adicionado**: Contador de emails enviados (X/Y)
- **Adicionado**: Status individual de cada envio
- **Adicionado**: Resumo detalhado após envio
- **Adicionado**: Suporte completo a anexo PDF
- **Adicionado**: Validação pré-envio
- **Adicionado**: Confirmação antes de enviar

#### Interface
- **Adicionado**: Componente `ApiKeyConfig`
- **Adicionado**: Componente `SenderConfig`
- **Adicionado**: Componente `EmailSubjectConfig`
- **Adicionado**: Componente `ConfigWarning`
- **Modificado**: Componente `EmailActions` - Botão "Enviar via Brevo"
- **Modificado**: Componente `InstructionsCard` - Instruções atualizadas

#### Utilitários
- **Adicionado**: `src/utils/brevoService.js` - Integração com Brevo API
- **Adicionado**: `src/utils/configUtils.js` - Gerenciamento de configurações

#### Documentação
- **Adicionado**: [BREVO.md](BREVO.md) - Guia completo do Brevo
- **Adicionado**: [INTEGRACAO_BREVO.md](INTEGRACAO_BREVO.md) - Resumo da implementação
- **Modificado**: [README.md](README.md) - Funcionalidades e uso atualizados

### 🎨 Melhorias de UX
- Feedback visual em tempo real
- Mensagens de erro claras
- Indicadores de loading
- Confirmações antes de ações destrutivas
- Links diretos para recursos externos

### 🔧 Infraestrutura
- Refatoração completa para Next.js
- Estrutura modular e escalável
- Separação de responsabilidades
- Zero duplicação de código
- Arquivos < 220 linhas

### 📚 Documentação Completa
- README.md
- QUICKSTART.md
- BREVO.md
- INTEGRACAO_BREVO.md
- DEPLOY.md
- ARQUITETURA.md
- COMANDOS.md
- ESTRUTURA_PLANILHA.md
- REFATORACAO.md

---

## Formato do Changelog

Este changelog segue o formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

### Tipos de Mudança
- **Adicionado**: para novas funcionalidades
- **Modificado**: para mudanças em funcionalidades existentes
- **Descontinuado**: para funcionalidades que serão removidas
- **Removido**: para funcionalidades removidas
- **Corrigido**: para correção de bugs
- **Segurança**: para vulnerabilidades

---

**Projeto**: EmailSender  
**Status**: Em Produção  
**Última Atualização**: 01 de Outubro de 2025

