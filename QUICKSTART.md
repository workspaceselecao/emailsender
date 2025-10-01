# ⚡ Quick Start

Guia rápido para começar a usar o projeto em 5 minutos.

## 🚀 Setup Inicial (5 minutos)

### 1. Configurar Variáveis de Ambiente

```bash
# Copiar template
cp .env.example .env.local

# Editar .env.local e adicionar sua API Key
# NEXT_PUBLIC_BREVO_API_KEY=sua-chave-aqui
```

⏱️ **Tempo estimado**: 1 minuto

### 2. Instalar Dependências

```bash
npm install
```

⏱️ **Tempo estimado**: 2-3 minutos

### 3. Iniciar o Projeto

```bash
npm run dev
```

⏱️ **Pronto em**: ~10 segundos

### 3. Acessar no Navegador

Abra: [http://localhost:3000](http://localhost:3000)

✅ **Projeto rodando!**

## 📊 Preparar Planilha de Teste

Crie um arquivo Excel com esta estrutura:

| NOME | EMAIL | WHATSAPP | CARGO | INICIO | PERIODO | SALA | LINK |
|------|-------|----------|-------|--------|---------|------|------|
| João Silva | joao@email.com | 11999999999 | Atendente | 15/01/2024 | 15 a 19/01 | Zoom | https://zoom.us/j/123 |

Salve como: `planilha_teste.xlsx`

## 🎯 Testar Funcionalidades

### 1. Upload da Planilha
- Clique na área de upload
- Selecione seu arquivo Excel
- ✅ Deve aparecer: "X registros carregados"

### 2. Ver Template
- Clique em "Visualizar Template de Exemplo"
- ✅ Deve mostrar o email formatado

### 3. Gerar E-mails
- Clique em "Gerar Todos os E-mails"
- ✅ Arquivos HTML serão baixados

### 4. Testar WhatsApp
- Clique no nome de um candidato
- ✅ WhatsApp Web deve abrir com mensagem

## 🌐 Deploy na Vercel (10 minutos)

### Método Rápido

1. **Criar conta na Vercel**
   - Acesse: [vercel.com](https://vercel.com)
   - Login com GitHub

2. **Push para GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/seu-usuario/email-sender.git
   git push -u origin main
   ```

3. **Import no Vercel**
   - Dashboard > "Add New Project"
   - Import seu repositório
   - Clique em "Deploy"
   - ⏱️ Aguarde 2-3 minutos

4. **Pronto! ✅**
   - URL: `https://seu-projeto.vercel.app`

## 🐛 Problemas Comuns e Soluções

### ❌ "npm: command not found"
**Solução**: Instale o Node.js em [nodejs.org](https://nodejs.org)

### ❌ "Port 3000 já está em uso"
**Solução**: 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### ❌ Erro ao processar planilha
**Solução**: Verifique se as colunas estão EXATAMENTE como especificado (letras maiúsculas)

### ❌ Build falha na Vercel
**Solução**:
1. Teste local: `npm run build`
2. Se funcionar local, faça push novamente
3. Verifique logs na Vercel

## 📚 Próximos Passos

Depois do setup básico:

1. 📖 Leia o [README.md](README.md) completo
2. 📊 Veja [ESTRUTURA_PLANILHA.md](ESTRUTURA_PLANILHA.md) para detalhes da planilha
3. 🚀 Consulte [DEPLOY.md](DEPLOY.md) para opções avançadas de deploy
4. 🛠️ Use [COMANDOS.md](COMANDOS.md) como referência de comandos

## 💡 Dicas Úteis

### Durante Desenvolvimento
- Use `Ctrl + C` no terminal para parar o servidor
- Mudanças no código recarregam automaticamente
- Erros aparecem no browser e no terminal

### Para Produção
- Sempre teste `npm run build` antes de fazer deploy
- Mantenha as dependências atualizadas
- Configure domínio personalizado na Vercel (opcional)

### Segurança
- Nunca commite arquivos `.env` com dados sensíveis
- Use `.gitignore` para arquivos privados
- Valide dados da planilha antes de usar

## 🎓 Recursos de Aprendizado

- **Next.js**: [nextjs.org/learn](https://nextjs.org/learn)
- **React**: [react.dev/learn](https://react.dev/learn)
- **Tailwind**: [tailwindcss.com/docs](https://tailwindcss.com/docs)

## 📞 Precisa de Ajuda?

1. Verifique a documentação nos arquivos `.md`
2. Consulte os comentários no código
3. Entre em contato com o time de TI

## ✅ Checklist de Setup

Use este checklist para garantir que tudo está funcionando:

- [ ] Node.js instalado (v18+)
- [ ] Dependências instaladas (`npm install`)
- [ ] Servidor dev rodando (`npm run dev`)
- [ ] Acessa http://localhost:3000
- [ ] Upload de planilha funciona
- [ ] Gera e-mails corretamente
- [ ] WhatsApp abre com mensagem
- [ ] Build de produção funciona (`npm run build`)
- [ ] Código no GitHub
- [ ] Deploy na Vercel completo
- [ ] URL de produção acessível

## 🎉 Tudo Pronto!

Se você completou todos os passos acima, seu projeto está 100% funcional!

**Tempo total estimado**: 15-20 minutos

---

**Criado em**: Outubro 2025  
**Versão**: 1.0.0

