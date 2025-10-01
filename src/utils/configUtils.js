/**
 * Utilitários para gerenciamento de configurações da aplicação
 * Armazena configurações no localStorage do navegador
 */

const CONFIG_KEY = 'email_sender_config';

/**
 * Carrega configurações padrão das variáveis de ambiente
 * Valores de ambiente têm prioridade menor que configurações salvas
 */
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

/**
 * Estrutura padrão de configurações
 */
const DEFAULT_CONFIG = getDefaultConfigFromEnv();

/**
 * Carrega configurações do localStorage
 * Se não houver configurações salvas, usa variáveis de ambiente
 * @returns {Object} Configurações atuais
 */
export const loadConfig = () => {
  try {
    const stored = localStorage.getItem(CONFIG_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Merge: env vars < localStorage
      // localStorage tem prioridade, mas env vars preenchem o que está vazio
      return {
        brevo: {
          apiKey: parsed.brevo?.apiKey || DEFAULT_CONFIG.brevo.apiKey,
          rateLimit: parsed.brevo?.rateLimit || DEFAULT_CONFIG.brevo.rateLimit,
        },
        sender: {
          name: parsed.sender?.name || DEFAULT_CONFIG.sender.name,
          email: parsed.sender?.email || DEFAULT_CONFIG.sender.email,
          cargo: parsed.sender?.cargo || DEFAULT_CONFIG.sender.cargo,
        },
        email: {
          subject: parsed.email?.subject || DEFAULT_CONFIG.email.subject,
        }
      };
    }
  } catch (error) {
    console.error('Erro ao carregar configurações:', error);
  }
  return DEFAULT_CONFIG;
};

/**
 * Salva configurações no localStorage
 * @param {Object} config - Configurações a salvar
 * @returns {boolean} Sucesso da operação
 */
export const saveConfig = (config) => {
  try {
    const merged = { ...DEFAULT_CONFIG, ...config };
    localStorage.setItem(CONFIG_KEY, JSON.stringify(merged));
    return true;
  } catch (error) {
    console.error('Erro ao salvar configurações:', error);
    return false;
  }
};

/**
 * Atualiza uma seção específica das configurações
 * @param {string} section - Seção a atualizar (brevo, sender, email)
 * @param {Object} data - Dados a atualizar
 * @returns {boolean} Sucesso da operação
 */
export const updateConfigSection = (section, data) => {
  const current = loadConfig();
  current[section] = { ...current[section], ...data };
  return saveConfig(current);
};

/**
 * Limpa todas as configurações
 */
export const clearConfig = () => {
  try {
    localStorage.removeItem(CONFIG_KEY);
    return true;
  } catch (error) {
    console.error('Erro ao limpar configurações:', error);
    return false;
  }
};

/**
 * Valida se as configurações essenciais estão preenchidas
 * @returns {Object} { valid: boolean, missing: string[] }
 */
export const validateConfig = () => {
  const config = loadConfig();
  const missing = [];

  if (!config.brevo.apiKey) missing.push('API Key do Brevo');
  if (!config.sender.name) missing.push('Nome do Remetente');
  if (!config.sender.email) missing.push('E-mail do Remetente');
  if (!config.email.subject) missing.push('Assunto do E-mail');

  return {
    valid: missing.length === 0,
    missing,
    config
  };
};

/**
 * Verifica se o email do remetente é válido
 * @param {string} email 
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

