# 🏗️ Arquitetura do Projeto

Documentação técnica da arquitetura e decisões de design.

## 📐 Visão Geral

Este projeto foi refatorado de um componente monolítico React para uma aplicação Next.js modular e escalável, preparada para deploy na Vercel.

## 🎯 Princípios de Design

### 1. Separação de Responsabilidades
Cada módulo tem uma única responsabilidade bem definida:
- **Templates**: Geração de HTML
- **Utils**: Lógica de negócio e processamento
- **Components**: Interface e interação com usuário
- **Pages**: Orquestração e roteamento

### 2. Reutilização de Código
Componentes genéricos como `UploadCard` podem ser usados para diferentes tipos de upload, reduzindo duplicação.

### 3. Manutenibilidade
- Arquivos pequenos (< 200 linhas)
- Funções com propósito único
- Documentação inline com JSDoc
- Nomenclatura clara e descritiva

### 4. Escalabilidade
Estrutura preparada para crescimento:
- Fácil adicionar novos templates
- Simples criar novos componentes
- Possível expandir utils sem afetar UI

## 📂 Estrutura de Diretórios

```
src/
├── components/          # Componentes React reutilizáveis
│   ├── Header.jsx      # Cabeçalho da aplicação
│   ├── UploadCard.jsx  # Componente genérico de upload
│   ├── EmailActions.jsx    # Ações relacionadas a emails
│   ├── WhatsAppActions.jsx # Ações relacionadas ao WhatsApp
│   └── InstructionsCard.jsx # Card de instruções
│
├── pages/              # Páginas Next.js (rotas)
│   ├── index.jsx       # Página principal
│   ├── _app.jsx        # Configuração global da app
│   └── _document.jsx   # Estrutura HTML customizada
│
├── templates/          # Templates de email
│   └── emailTemplate.js # Template HTML do email
│
├── utils/              # Funções utilitárias
│   ├── emailUtils.js   # Lógica de geração de emails
│   ├── excelUtils.js   # Processamento de planilhas
│   └── whatsappUtils.js # Lógica do WhatsApp
│
└── styles/             # Estilos globais
    └── globals.css     # CSS global + Tailwind
```

## 🔧 Módulos e Responsabilidades

### Templates (`src/templates/`)

**Responsabilidade**: Gerar HTML dos emails

```javascript
// emailTemplate.js
export const gerarEmailHTML = (data) => { ... }
export const getTemplateBase = () => { ... }
```

**Benefícios**:
- Template isolado, fácil de modificar
- Pode criar múltiplos templates
- Testável independentemente

### Utils (`src/utils/`)

#### `emailUtils.js`
- Gera emails personalizados
- Gerencia downloads de arquivos HTML
- Processa lotes de emails

#### `excelUtils.js`
- Lê arquivos Excel
- Valida estrutura da planilha
- Retorna dados normalizados

#### `whatsappUtils.js`
- Formata mensagens para WhatsApp
- Abre links do WhatsApp Web
- Sanitiza números de telefone

### Components (`src/components/`)

Todos os componentes são:
- **Isolados**: Não dependem uns dos outros
- **Reutilizáveis**: Podem ser usados em outras páginas
- **Configuráveis**: Props permitem customização

#### `UploadCard`
Componente genérico que aceita:
- Ícone customizado
- Cores customizadas
- Tipos de arquivo aceitos
- Callbacks de onChange

**Escalabilidade**: Pode ser usado para qualquer tipo de upload futuro.

#### `EmailActions` & `WhatsAppActions`
Componentes focados que:
- Recebem apenas os dados necessários
- Gerenciam seu próprio estado
- Podem ser movidos para páginas diferentes facilmente

### Pages (`src/pages/`)

#### `index.jsx`
Página principal que:
- Orquestra os componentes
- Gerencia estado global da aplicação
- Coordena fluxo de dados

**Pattern**: Container/Presentation
- Container: `index.jsx` (lógica)
- Presentation: Components (visual)

## 🔄 Fluxo de Dados

```
Usuário
  ↓
Upload Excel → processarPlanilhaExcel() → Validação
  ↓
Estado (dados)
  ↓
├→ EmailActions → gerarEmailPersonalizado() → Download HTML
└→ WhatsAppActions → enviarWhatsApp() → Abrir WhatsApp Web
```

## 🎨 Estilização

### Tailwind CSS
**Escolha**: Framework utility-first

**Vantagens**:
- Desenvolvimento rápido
- Bundle pequeno (apenas classes usadas)
- Responsivo por padrão
- Fácil manutenção

### Estrutura de Cores
```
Primária: Blue (emails, ações principais)
Secundária: Green (WhatsApp)
Terciária: Purple (templates)
Alertas: Yellow (avisos)
Sucesso: Green (confirmações)
Erro: Red (erros)
```

## 🚀 Performance

### Otimizações Implementadas

1. **Next.js Image Optimization**: Pronto para uso futuro
2. **Code Splitting**: Automático pelo Next.js
3. **Tree Shaking**: Apenas código usado é incluído
4. **Static Generation**: Páginas estáticas quando possível

### Métricas Esperadas
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Bundle Size**: ~150KB (gzipped)

## 🔒 Segurança

### Práticas Implementadas

1. **Client-Side Processing**: 
   - Planilhas processadas no navegador
   - Dados nunca enviados para servidor
   - Zero armazenamento de dados sensíveis

2. **Sanitização**:
   - Validação de estrutura da planilha
   - Sanitização de números de telefone
   - Validação de URLs

3. **CSP Headers**: Configuráveis via Vercel

## 📈 Escalabilidade

### Capacidade Atual
- ✅ Processa planilhas com centenas de registros
- ✅ Gera emails em lote
- ✅ Interface responsiva

### Pontos de Expansão Futuros

#### 1. Backend/API
```
src/
└── pages/
    └── api/              # API Routes do Next.js
        ├── send-email.js  # Envio real de emails
        └── analytics.js   # Tracking de envios
```

#### 2. Banco de Dados
```javascript
// Possível integração com Prisma
// Para histórico de envios, templates salvos, etc.
```

#### 3. Autenticação
```javascript
// NextAuth.js para login
// Controle de acesso por departamento
```

#### 4. Multi-tenant
```javascript
// Suporte para múltiplas empresas
// Templates customizados por empresa
```

## 🧪 Testabilidade

### Estrutura Preparada para Testes

```javascript
// Exemplo de teste para emailUtils
describe('gerarEmailPersonalizado', () => {
  it('deve substituir corretamente os placeholders', () => {
    const pessoa = { NOME: 'João', CARGO: 'Dev' };
    const html = gerarEmailPersonalizado(pessoa);
    expect(html).toContain('João');
    expect(html).toContain('Dev');
  });
});
```

### Áreas Testáveis
- ✅ Utils (lógica pura)
- ✅ Templates (output HTML)
- ✅ Components (renderização)
- ✅ Validações (estrutura planilha)

## 🔄 Padrões de Código

### Nomenclatura
- **Components**: PascalCase (`UploadCard`)
- **Functions**: camelCase (`processarPlanilha`)
- **Files**: camelCase para utils, PascalCase para components
- **Constants**: UPPER_SNAKE_CASE (futuro)

### Organização de Imports
```javascript
// 1. Bibliotecas externas
import React from 'react';
import { Mail } from 'lucide-react';

// 2. Utils/helpers
import { processarPlanilha } from '../utils/excelUtils';

// 3. Components
import Header from '../components/Header';

// 4. Estilos (se houver)
```

### Documentação
- JSDoc para funções exportadas
- Comentários inline para lógica complexa
- READMEs para contexto geral

## 🚦 Próximas Melhorias Sugeridas

### Curto Prazo (1-2 sprints)
1. ✅ Adicionar loading states mais visuais
2. ✅ Implementar toast notifications (react-hot-toast)
3. ✅ Preview individual de email antes de gerar todos
4. ✅ Filtros e busca na lista de candidatos

### Médio Prazo (1-2 meses)
1. ✅ Integração real de envio de emails (SendGrid/Resend)
2. ✅ Analytics de envios
3. ✅ Sistema de templates salvos
4. ✅ Histórico de envios

### Longo Prazo (3-6 meses)
1. ✅ Sistema de autenticação
2. ✅ Multi-tenant
3. ✅ API pública
4. ✅ Aplicativo mobile

## 📊 Métricas de Qualidade

### Código Atual
- **Arquivos**: 15 arquivos principais
- **Linhas de código**: ~1000 LOC
- **Componentes**: 5 componentes reutilizáveis
- **Utils**: 3 módulos utilitários
- **Cobertura de testes**: 0% (pronto para implementar)

### Manutenibilidade
- ✅ Arquivos < 200 linhas
- ✅ Funções < 50 linhas
- ✅ Componentes com responsabilidade única
- ✅ Zero duplicação de código

### Dependências
- **Produção**: 5 dependências principais
- **Dev**: 5 dependências de desenvolvimento
- **Total Bundle Size**: ~150KB (estimado)

## 🎯 Decisões Técnicas

### Por que Next.js?
- ✅ Deploy simples na Vercel
- ✅ Performance otimizada
- ✅ SEO-friendly (se necessário no futuro)
- ✅ API routes (expansão futura)
- ✅ Grande comunidade

### Por que Tailwind?
- ✅ Desenvolvimento rápido
- ✅ Bundle otimizado
- ✅ Manutenção fácil
- ✅ Responsivo por padrão

### Por que XLSX?
- ✅ Biblioteca madura
- ✅ Suporte completo a Excel
- ✅ Client-side processing
- ✅ Zero backend necessário

## 📝 Conclusão

Este projeto foi arquitetado pensando em:
- **Manutenibilidade**: Fácil de entender e modificar
- **Escalabilidade**: Pronto para crescer
- **Performance**: Otimizado desde o início
- **Developer Experience**: Agradável de trabalhar

A estrutura atual suporta as necessidades imediatas e está preparada para evoluir conforme novos requisitos surgirem.

---

**Versão**: 1.0.0  
**Última atualização**: Outubro 2025

