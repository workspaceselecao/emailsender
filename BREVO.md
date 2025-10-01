# 📧 Integração com Brevo (SendinBlue)

Guia completo para configurar e usar o envio de emails via Brevo API.

## 🌐 O que é o Brevo?

[Brevo](https://www.brevo.com) (anteriormente SendinBlue) é uma plataforma completa de marketing digital que oferece:
- ✅ Envio de emails transacionais e de marketing
- ✅ SMS marketing
- ✅ Chat ao vivo
- ✅ CRM integrado
- ✅ Automações de marketing

**Plano Gratuito**: 300 emails por dia

## 🚀 Configuração Inicial

### Passo 1: Criar Conta no Brevo

1. Acesse [https://www.brevo.com](https://www.brevo.com)
2. Clique em "Sign Up Free"
3. Preencha seus dados e confirme o email
4. Complete o processo de verificação

### Passo 2: Verificar Domínio de Email

⚠️ **IMPORTANTE**: O email do remetente precisa ser verificado no Brevo.

1. Acesse: **Settings → Senders & IP**
2. Clique em **"Add a sender"**
3. Adicione seu email (ex: rh@suaempresa.com)
4. Verifique o email (clique no link enviado)

**Alternativa**: Use um email do domínio gratuito (Gmail, Hotmail), mas pode ter menor taxa de entrega.

### Passo 3: Obter API Key

1. Acesse: [https://app.brevo.com/settings/keys/api](https://app.brevo.com/settings/keys/api)
2. Clique em **"Generate a new API key"**
3. Dê um nome (ex: "EmailSender App")
4. **Copie a chave** - ela será mostrada apenas uma vez!
5. Salve em local seguro

Formato da chave: `xkeysib-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-xxxxxxxxxxxxxxxxx`

## ⚙️ Configuração na Aplicação

### 1. Acesse as Configurações

Na aplicação, clique em **"Configurações"** ou acesse `/settings`

### 2. Configure a API Key

1. Cole sua API Key do Brevo
2. Ajuste o delay entre envios (padrão: 1000ms = 1 segundo)
3. Clique em **"Testar Conexão"**
4. Se aparecer "API Key válida!", clique em **"Salvar"**

### 3. Configure o Remetente

Preencha os dados do remetente:
- **Nome**: Seu nome completo (ex: "João Silva")
- **E-mail**: Email verificado no Brevo (ex: "joao@empresa.com")
- **Cargo**: Sua função (ex: "Analista de RH")

⚠️ O email deve estar verificado no Brevo!

### 4. Configure o Assunto

Defina o assunto padrão dos emails:
- Exemplo: "Bem-Vindo ao Treinamento - INFINITY"

## 📤 Enviando E-mails

### Processo de Envio

1. **Prepare a planilha** com os dados dos candidatos
2. **Faça upload** na tela principal
3. **(Opcional)** Anexe um PDF
4. Clique em **"Enviar E-mails via Brevo"**
5. Confirme os dados no popup
6. Aguarde o envio (acompanhe o progresso)

### Durante o Envio

Você verá:
- Barra de progresso
- Nome e email atual sendo enviado
- Status (✅ sucesso ou ❌ erro)
- Contador (ex: 5/10)

### Após o Envio

Um resumo será exibido com:
- Total de emails
- Sucessos
- Falhas (se houver)
- Detalhes dos erros

## 🔧 Configurações Técnicas

### Rate Limiting

**O que é?** Delay (pausa) entre cada envio para não exceder limites da API.

**Valores recomendados:**
- **1000ms (1 segundo)**: Padrão, seguro para todos os planos
- **500ms (0.5 segundo)**: Se tem plano pago e muitos emails
- **2000ms (2 segundos)**: Extra seguro para plano gratuito

**Cálculo de tempo:**
- 10 emails com 1000ms = ~10 segundos
- 100 emails com 1000ms = ~1 minuto e 40 segundos
- 300 emails com 1000ms = ~5 minutos

### Limites da API

| Plano | Limite Diário | Limite por Request |
|-------|---------------|-------------------|
| Gratuito | 300 emails | 10.000 emails |
| Lite | 10.000 emails | 10.000 emails |
| Premium | 20.000+ emails | 10.000 emails |
| Enterprise | Ilimitado | 10.000 emails |

⚠️ **Atenção**: O limite é por dia (24h), não por hora.

## 📎 Anexos PDF

### Como Funciona

1. Faça upload do PDF na tela principal
2. O PDF será convertido para Base64
3. Será anexado automaticamente em TODOS os emails
4. Limite: ~3MB por arquivo (recomendado)

### Boas Práticas

- ✅ Use PDFs comprimidos
- ✅ Mantenha abaixo de 2MB
- ✅ Nomeie o arquivo claramente (ex: "Manual-Treinamento.pdf")
- ❌ Evite PDFs muito grandes (podem falhar)

## 🐛 Troubleshooting

### ❌ "API Key inválida"

**Possíveis causas:**
- Chave foi revogada no painel do Brevo
- Chave foi copiada incorretamente (espaços extras)
- Conta do Brevo foi suspensa

**Solução:**
1. Gere uma nova API Key no Brevo
2. Cole novamente (sem espaços)
3. Teste novamente

### ❌ "Email do remetente não verificado"

**Causa:** Email não foi verificado no Brevo

**Solução:**
1. Acesse Settings → Senders no Brevo
2. Verifique se seu email está na lista
3. Se não, adicione e verifique
4. Se sim, verifique se tem o selo "Verified"

### ❌ "Limite de envios excedido"

**Causa:** Atingiu o limite diário do plano

**Solução:**
1. Aguarde 24h para resetar o limite
2. OU faça upgrade do plano no Brevo
3. OU envie em lotes ao longo de vários dias

### ❌ "Erro ao enviar para [email]"

**Possíveis causas:**
- Email do destinatário inválido
- Email está na blacklist do Brevo
- Domínio do destinatário bloqueou emails

**Solução:**
1. Verifique se o email está correto na planilha
2. Tente enviar para outro email do mesmo destinatário
3. Verifique logs no painel do Brevo

### ❌ Emails vão para SPAM

**Causas comuns:**
- Remetente não verificado corretamente
- Conteúdo do email suspeito
- Alto volume de envios repentino

**Soluções:**
1. **Verifique domínio (SPF/DKIM)**:
   - Settings → Senders → Configure SPF/DKIM
   - Siga as instruções para seu domínio
2. **Evite palavras spam**: "grátis", "promoção", etc.
3. **Não envie muitos emails de uma vez** (use o rate limiting)
4. **Peça para adicionar aos contatos**: Instrua destinatários a salvarem seu email

## 📊 Monitoramento

### No Painel do Brevo

Acesse: **Statistics → Email**

Você pode ver:
- Emails enviados
- Taxa de abertura
- Taxa de cliques
- Bounces (devolvidos)
- Spam reports

### Na Aplicação

Após cada envio, você verá:
- Total enviado
- Sucessos
- Falhas
- Lista de erros (se houver)

## 🔒 Segurança

### Proteção da API Key

✅ **A aplicação protege sua chave:**
- Armazenada apenas no localStorage do navegador
- Nunca enviada para servidores externos
- Apenas você tem acesso
- Não aparece em logs

⚠️ **Cuidados:**
- Não compartilhe sua API Key
- Não comite no GitHub
- Não inclua em screenshots
- Regenere periodicamente

### Revogando uma API Key

Se sua chave foi exposta:
1. Acesse Brevo → Settings → API Keys
2. Encontre a chave
3. Clique em "Delete"
4. Gere uma nova
5. Atualize na aplicação

## 💡 Dicas e Boas Práticas

### Para Melhor Entrega

1. **Aqueça sua conta**: Comece com poucos emails e aumente gradualmente
2. **Use domínio próprio**: Emails de domínios corporativos têm melhor reputação
3. **Configure SPF/DKIM**: Aumenta autenticidade
4. **Mantenha lista limpa**: Remova emails inválidos
5. **Evite spam traps**: Não compre listas de emails

### Para Otimizar Envios

1. **Teste primeiro**: Envie para você mesmo antes de enviar para todos
2. **Use rate limiting**: 1 segundo entre emails é seguro
3. **Monitore estatísticas**: Acompanhe taxas de abertura e cliques
4. **Personalize conteúdo**: Use os campos da planilha (NOME, CARGO, etc.)
5. **Horário ideal**: Evite madrugadas e fins de semana

### Para Melhor Performance

1. **Comprima PDFs**: Menores = mais rápido
2. **Otimize HTML**: Template já está otimizado
3. **Batch inteligente**: Divida grandes listas em lotes menores
4. **Monitore falhas**: Investigue emails que falham repetidamente

## 📚 Recursos Úteis

- **Documentação oficial**: [https://developers.brevo.com/](https://developers.brevo.com/)
- **Status da API**: [https://status.brevo.com/](https://status.brevo.com/)
- **Suporte**: [https://help.brevo.com/](https://help.brevo.com/)
- **Comunidade**: [https://www.brevo.com/community/](https://www.brevo.com/community/)

## 🆘 Suporte

Se precisar de ajuda:

1. **Verifique este guia** primeiro
2. **Consulte a documentação** do Brevo
3. **Entre em contato com o suporte** do Brevo (se problema na plataforma)
4. **Contate o time de TI** (se problema na aplicação)

## 📝 Checklist de Configuração

Use este checklist para garantir que tudo está configurado:

- [ ] Conta no Brevo criada
- [ ] Email verificado no Brevo
- [ ] API Key gerada
- [ ] API Key configurada na aplicação
- [ ] API Key testada com sucesso
- [ ] Dados do remetente preenchidos
- [ ] Assunto do email configurado
- [ ] Teste de envio realizado (para você mesmo)
- [ ] Planilha preparada corretamente
- [ ] Pronto para envios em massa! 🚀

---

**Última atualização**: Outubro 2025  
**Versão da integração**: 1.0.0

