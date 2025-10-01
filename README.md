# 📧 Central de Comunicação - ATENTO

Sistema de envio em massa de e-mails e mensagens WhatsApp para processos de recrutamento e treinamento.

## 🚀 Funcionalidades

- ✅ **Envio Real de E-mails**: Integração com Brevo API para envio profissional
- ✅ Upload de planilha Excel com dados dos candidatos
- ✅ Geração automática de e-mails HTML personalizados
- ✅ Envio de mensagens WhatsApp individualizadas
- ✅ **Anexo de PDF**: Suporte para anexar PDFs nos emails
- ✅ **Rate Limiting**: Controle de velocidade de envio para evitar bloqueios
- ✅ **Progresso em Tempo Real**: Acompanhe cada email sendo enviado
- ✅ Visualização de template de e-mail
- ✅ Validação de estrutura da planilha
- ✅ **Página de Configurações**: Configure API Key, remetente e preferências
- ✅ Interface moderna e responsiva

## 📋 Pré-requisitos

- Node.js 18 ou superior
- NPM ou Yarn

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd EmailSender
```

2. Configure as variáveis de ambiente:
```bash
# Copie o arquivo de exemplo
cp .env.example .env.local

# Edite .env.local e adicione sua API Key do Brevo
# NEXT_PUBLIC_BREVO_API_KEY=sua-chave-aqui
```

3. Instale as dependências:
```bash
npm install
# ou
yarn install
```

4. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
```

5. Abra o navegador em [http://localhost:3000](http://localhost:3000)

📖 **Mais detalhes**: Consulte [ENV_CONFIG.md](ENV_CONFIG.md) para configuração completa das variáveis de ambiente

## 📊 Estrutura da Planilha

A planilha Excel deve conter as seguintes colunas obrigatórias:

- **NOME**: Nome completo do candidato
- **EMAIL**: Endereço de e-mail
- **WHATSAPP**: Número de telefone (com DDD)
- **CARGO**: Cargo da vaga
- **INICIO**: Data de início do treinamento
- **PERIODO**: Período completo do treinamento
- **SALA**: Plataforma virtual (ex: Zoom, Teams)
- **LINK**: Link de acesso à sala virtual

### Exemplo de planilha:

| NOME | EMAIL | WHATSAPP | CARGO | INICIO | PERIODO | SALA | LINK |
|------|-------|----------|-------|--------|---------|------|------|
| João Silva | joao@email.com | 11999999999 | Atendente | 15/01/2024 | 15 a 19/01 | Zoom | https://zoom.us/j/123 |

## 🏗️ Estrutura do Projeto

```
EmailSender/
├── public/              # Arquivos públicos estáticos
├── src/
│   ├── components/      # Componentes React reutilizáveis
│   │   ├── Header.jsx
│   │   ├── UploadCard.jsx
│   │   ├── EmailActions.jsx
│   │   ├── WhatsAppActions.jsx
│   │   └── InstructionsCard.jsx
│   ├── pages/          # Páginas Next.js
│   │   ├── _app.jsx
│   │   ├── _document.jsx
│   │   └── index.jsx
│   ├── styles/         # Estilos globais
│   │   └── globals.css
│   ├── templates/      # Templates de e-mail
│   │   └── emailTemplate.js
│   └── utils/          # Funções utilitárias
│       ├── emailUtils.js
│       ├── excelUtils.js
│       └── whatsappUtils.js
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vercel.json
```

## 🚀 Deploy na Vercel

### Método 1: Deploy via CLI

1. Instale a CLI da Vercel:
```bash
npm install -g vercel
```

2. Execute o deploy:
```bash
vercel
```

3. Siga as instruções no terminal

### Método 2: Deploy via GitHub

1. Faça push do código para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Clique em "New Project"
4. Importe seu repositório do GitHub
5. Configure as seguintes opções:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: npm run build
   - **Output Directory**: .next
6. Clique em "Deploy"

### Variáveis de Ambiente

**Configuração Local**:
1. Copie `.env.example` para `.env.local`
2. Preencha sua API Key do Brevo
3. (Opcional) Preencha dados do remetente

**Configuração na Vercel**:
1. Acesse Settings → Environment Variables
2. Adicione as variáveis `NEXT_PUBLIC_*`
3. Salve e faça redeploy

📖 **Guia Completo**: [ENV_CONFIG.md](ENV_CONFIG.md)

## 📱 Como Usar

### Primeira Configuração

1. **Acessar Configurações**: Clique no botão "Configurar" ou acesse `/settings`
2. **Configurar Brevo**:
   - Obtenha sua API Key em [https://app.brevo.com/settings/keys/api](https://app.brevo.com/settings/keys/api)
   - Cole a chave e teste a conexão
   - Salve as configurações
3. **Configurar Remetente**:
   - Preencha seu nome, email (verificado no Brevo) e cargo
   - Salve os dados
4. **Configurar Assunto**: Defina o assunto padrão dos emails

### Enviando E-mails

1. **Upload da Planilha**: Clique na área de upload e selecione sua planilha Excel (.xlsx ou .xls)
2. **(Opcional) Upload do PDF**: Anexe um PDF que será enviado com todos os emails
3. **Visualizar Template**: Clique em "Visualizar Template de Exemplo" para ver como ficará o e-mail
4. **Enviar via Brevo**: Clique em "Enviar E-mails via Brevo" para envio real e imediato
   - OU **Baixar HTML**: Clique em "Baixar E-mails em HTML" para enviar manualmente
5. **Enviar WhatsApp**: Clique no botão com o nome do candidato para abrir o WhatsApp Web

📖 **Guia Completo**: Consulte [BREVO.md](BREVO.md) para instruções detalhadas

## 🛠️ Tecnologias Utilizadas

- **Next.js 14**: Framework React para produção
- **React 18**: Biblioteca para interfaces de usuário
- **Tailwind CSS**: Framework CSS utilitário
- **Lucide React**: Ícones modernos
- **XLSX**: Biblioteca para leitura de planilhas Excel
- **Brevo API**: Serviço de envio profissional de emails ([documentação](https://developers.brevo.com/))

## 📝 Licença

Este projeto é de uso interno da empresa ATENTO.

## 🤝 Contribuindo

Para contribuir com o projeto:

1. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
2. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
3. Push para a branch (`git push origin feature/MinhaFeature`)
4. Abra um Pull Request

## ⚠️ Observações Importantes

### Brevo (Envio de E-mails)
- ✅ **Envio Real**: Os emails são enviados imediatamente via API do Brevo
- ✅ **Anexo PDF**: Suporte completo para anexar PDFs (até 3MB recomendado)
- ⚠️ **Plano Gratuito**: Limite de 300 emails por dia
- ⚠️ **Email Verificado**: O email do remetente deve estar verificado no Brevo
- 🔒 **API Key**: Armazenada apenas no seu navegador (localStorage)

### Segurança
- Mantenha sua API Key segura e nunca compartilhe
- Se limpar os dados do navegador, precisará reconfigurar
- Suas configurações são privadas e ficam apenas no seu dispositivo
- Mantenha seus dados seguros e não compartilhe planilhas com informações sensíveis

### WhatsApp
- O envio de WhatsApp abre o WhatsApp Web
- Você deve ter o WhatsApp conectado no navegador
- Cada mensagem é enviada individualmente (não é automático)

## 📞 Suporte

Para suporte, entre em contato com o time de TI da ATENTO.

---

Desenvolvido com ❤️ para ATENTO

