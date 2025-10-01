# 📊 Estrutura da Planilha Excel

Este documento descreve detalhadamente a estrutura esperada da planilha Excel para o sistema de comunicação.

## Colunas Obrigatórias

A planilha deve conter as seguintes colunas **exatamente como especificado** (incluindo letras maiúsculas):

### 1. NOME
- **Tipo**: Texto
- **Descrição**: Nome completo do candidato
- **Exemplo**: "João Silva"
- **Obrigatório**: Sim

### 2. EMAIL
- **Tipo**: Email
- **Descrição**: Endereço de e-mail válido
- **Exemplo**: "joao.silva@email.com"
- **Obrigatório**: Sim

### 3. WHATSAPP
- **Tipo**: Texto/Número
- **Descrição**: Número de telefone com DDD (sem caracteres especiais ou com)
- **Exemplos**: 
  - "11999999999"
  - "(11) 99999-9999"
  - "11 99999-9999"
- **Obrigatório**: Sim
- **Observação**: O sistema remove automaticamente formatações

### 4. CARGO
- **Tipo**: Texto
- **Descrição**: Nome do cargo/vaga
- **Exemplo**: "Atendente de Call Center"
- **Obrigatório**: Sim

### 5. INICIO
- **Tipo**: Texto/Data
- **Descrição**: Data de início do treinamento
- **Exemplos**: 
  - "15/01/2024"
  - "15 de Janeiro de 2024"
  - "Segunda-feira, 15/01"
- **Obrigatório**: Sim

### 6. PERIODO
- **Tipo**: Texto
- **Descrição**: Período completo do treinamento
- **Exemplos**: 
  - "15 a 19 de Janeiro"
  - "15/01 a 19/01/2024"
  - "Segunda a Sexta, 15-19/01"
- **Obrigatório**: Sim

### 7. SALA
- **Tipo**: Texto
- **Descrição**: Plataforma ou sala virtual
- **Exemplos**: 
  - "Zoom"
  - "Microsoft Teams"
  - "Google Meet"
  - "Sala 3 - Teams"
- **Obrigatório**: Sim

### 8. LINK
- **Tipo**: URL/Texto
- **Descrição**: Link de acesso à sala virtual
- **Exemplos**: 
  - "https://zoom.us/j/123456789"
  - "https://teams.microsoft.com/l/meetup-join/..."
  - "https://meet.google.com/abc-defg-hij"
- **Obrigatório**: Sim

## Exemplo Completo

| NOME | EMAIL | WHATSAPP | CARGO | INICIO | PERIODO | SALA | LINK |
|------|-------|----------|-------|--------|---------|------|------|
| João Silva | joao.silva@email.com | 11999999999 | Atendente de Call Center | 15/01/2024 | 15 a 19 de Janeiro | Zoom | https://zoom.us/j/123456789 |
| Maria Santos | maria.santos@email.com | 21988888888 | Supervisor de Atendimento | 22/01/2024 | 22 a 26 de Janeiro | Teams | https://teams.microsoft.com/l/meetup-join/... |
| Pedro Oliveira | pedro.oliveira@email.com | 11977777777 | Analista de Suporte | 29/01/2024 | 29/01 a 02/02 | Google Meet | https://meet.google.com/abc-defg-hij |

## Formato do Arquivo

- **Extensões aceitas**: `.xlsx` ou `.xls`
- **Versão recomendada**: Excel 2010 ou superior
- **Primeira linha**: Deve conter os cabeçalhos das colunas
- **Dados**: A partir da segunda linha

## Validações Automáticas

O sistema valida automaticamente:

1. ✅ Presença de todas as colunas obrigatórias
2. ✅ Planilha não está vazia
3. ⚠️ Aviso se algum campo estiver vazio

## Dicas de Preenchimento

### Para WHATSAPP:
- Use apenas números (o sistema aceita formatação, mas remove automaticamente)
- Sempre inclua o DDD
- Não inclua o código do país (55) - o sistema adiciona automaticamente

### Para LINK:
- Sempre use URLs completas começando com `https://` ou `http://`
- Teste o link antes de adicionar na planilha
- Para Zoom, use o formato: `https://zoom.us/j/[ID-DA-REUNIAO]`

### Para PERIODO:
- Seja específico e claro
- Inclua dias da semana se relevante
- Use formato que seja fácil de entender

## Criando uma Planilha do Zero

### No Excel:

1. Abra o Excel
2. Na primeira linha, coloque os cabeçalhos:
   ```
   A1: NOME
   B1: EMAIL
   C1: WHATSAPP
   D1: CARGO
   E1: INICIO
   F1: PERIODO
   G1: SALA
   H1: LINK
   ```
3. Preencha os dados a partir da linha 2
4. Salve como `.xlsx`

### No Google Sheets:

1. Crie uma nova planilha
2. Adicione os cabeçalhos na primeira linha
3. Preencha os dados
4. Baixe como: **Arquivo > Fazer download > Microsoft Excel (.xlsx)**

## Erros Comuns

### ❌ "Colunas faltando"
**Causa**: Nome das colunas está diferente do esperado
**Solução**: Verifique se todas as colunas estão escritas EXATAMENTE como especificado (letras maiúsculas)

### ❌ "A planilha está vazia"
**Causa**: Não há dados ou só há cabeçalhos
**Solução**: Adicione pelo menos uma linha de dados

### ❌ "Erro ao processar planilha"
**Causa**: Arquivo corrompido ou formato inválido
**Solução**: 
- Verifique se o arquivo é `.xlsx` ou `.xls`
- Tente abrir no Excel e salvar novamente
- Crie uma nova planilha copiando os dados

### ⚠️ "Número de WhatsApp não encontrado"
**Causa**: Campo WHATSAPP está vazio para algum registro
**Solução**: Preencha todos os campos obrigatórios

## Template para Download

Você pode criar um template seguindo esta estrutura:

```
NOME | EMAIL | WHATSAPP | CARGO | INICIO | PERIODO | SALA | LINK
-----|-------|----------|-------|--------|---------|------|-----
     |       |          |       |        |         |      |
```

Ou use este exemplo CSV (converta para Excel):

```csv
NOME,EMAIL,WHATSAPP,CARGO,INICIO,PERIODO,SALA,LINK
João Silva,joao@email.com,11999999999,Atendente,15/01/2024,15 a 19/01,Zoom,https://zoom.us/j/123
```

## Suporte

Se tiver problemas com a estrutura da planilha, entre em contato com o time de TI.

---

**Última atualização**: Outubro 2025

