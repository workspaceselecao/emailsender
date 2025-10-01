/**
 * Serviço de integração com Brevo API
 * Documentação: https://developers.brevo.com/
 */

const BREVO_API_URL = 'https://api.brevo.com/v3';

/**
 * Converte arquivo para base64
 * @param {File} file - Arquivo a converter
 * @returns {Promise<string>} Base64 string
 */
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Envia um email via Brevo API
 * @param {Object} params - Parâmetros do email
 * @param {string} params.apiKey - API Key do Brevo
 * @param {Object} params.sender - { name, email }
 * @param {Object} params.to - { name, email }
 * @param {string} params.subject - Assunto
 * @param {string} params.htmlContent - HTML do email
 * @param {File} params.attachment - Arquivo PDF (opcional)
 * @returns {Promise<Object>} Resposta da API
 */
export const sendEmail = async ({
  apiKey,
  sender,
  to,
  subject,
  htmlContent,
  attachment = null
}) => {
  try {
    const payload = {
      sender: {
        name: sender.name,
        email: sender.email
      },
      to: [{
        name: to.name,
        email: to.email
      }],
      subject: subject,
      htmlContent: htmlContent
    };

    // Adicionar anexo se fornecido
    if (attachment) {
      const base64Content = await fileToBase64(attachment);
      payload.attachment = [{
        name: attachment.name,
        content: base64Content
      }];
    }

    const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Erro ${response.status}: ${response.statusText}`);
    }

    return {
      success: true,
      messageId: data.messageId,
      data
    };
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Envia múltiplos emails com rate limiting
 * @param {Object} params - Parâmetros
 * @param {string} params.apiKey - API Key
 * @param {Object} params.sender - Remetente
 * @param {string} params.subject - Assunto
 * @param {Array} params.recipients - Lista de destinatários com dados
 * @param {Function} params.htmlGenerator - Função que gera HTML para cada destinatário
 * @param {File} params.attachment - Anexo PDF
 * @param {number} params.delayMs - Delay entre envios (ms)
 * @param {Function} params.onProgress - Callback de progresso (current, total, recipient)
 * @param {Function} params.onError - Callback de erro (recipient, error)
 * @returns {Promise<Object>} Resultado com sucessos e falhas
 */
export const sendBulkEmails = async ({
  apiKey,
  sender,
  subject,
  recipients,
  htmlGenerator,
  attachment = null,
  delayMs = 1000,
  onProgress = null,
  onError = null
}) => {
  const results = {
    total: recipients.length,
    success: 0,
    failed: 0,
    errors: []
  };

  for (let i = 0; i < recipients.length; i++) {
    const recipient = recipients[i];

    try {
      // Gerar HTML personalizado para este destinatário
      const htmlContent = htmlGenerator(recipient);

      // Enviar email
      const result = await sendEmail({
        apiKey,
        sender,
        to: {
          name: recipient.NOME,
          email: recipient.EMAIL
        },
        subject,
        htmlContent,
        attachment
      });

      if (result.success) {
        results.success++;
      } else {
        results.failed++;
        results.errors.push({
          recipient: recipient.NOME,
          email: recipient.EMAIL,
          error: result.error
        });
        if (onError) onError(recipient, result.error);
      }

      // Callback de progresso
      if (onProgress) {
        onProgress(i + 1, recipients.length, recipient, result.success);
      }

      // Rate limiting - aguardar antes do próximo envio
      if (i < recipients.length - 1) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }

    } catch (error) {
      results.failed++;
      results.errors.push({
        recipient: recipient.NOME,
        email: recipient.EMAIL,
        error: error.message
      });
      if (onError) onError(recipient, error.message);
    }
  }

  return results;
};

/**
 * Testa a conexão com a API do Brevo
 * @param {string} apiKey - API Key a testar
 * @returns {Promise<Object>} { success: boolean, message: string }
 */
export const testApiKey = async (apiKey) => {
  try {
    const response = await fetch(`${BREVO_API_URL}/account`, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey
      }
    });

    if (!response.ok) {
      if (response.status === 401) {
        return {
          success: false,
          message: 'API Key inválida. Verifique sua chave no painel do Brevo.'
        };
      }
      throw new Error(`Erro ${response.status}`);
    }

    const data = await response.json();

    return {
      success: true,
      message: 'API Key válida!',
      accountInfo: {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        companyName: data.companyName
      }
    };
  } catch (error) {
    return {
      success: false,
      message: `Erro ao testar API Key: ${error.message}`
    };
  }
};

