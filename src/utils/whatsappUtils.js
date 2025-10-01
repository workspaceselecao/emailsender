/**
 * Gera mensagem personalizada para WhatsApp
 * @param {Object} pessoa - Dados da pessoa
 * @returns {string} Mensagem formatada
 */
export const gerarMensagemWhatsApp = (pessoa) => {
  return `Olá *${pessoa.NOME}*! 😊

Sou do RH da empresa *ATENTO* e venho falar sobre sua vaga de *${pessoa.CARGO}*.

📅 *Detalhes do Treinamento:*

📌 Data de Início: ${pessoa.INICIO}
📆 Período: ${pessoa.PERIODO}
💻 Modalidade: Virtual (${pessoa.SALA})
🔗 Link de Acesso: ${pessoa.LINK}

👉 *Ponto Importante:*
É necessário ter boa conexão de internet e utilizar *microfone e câmera* durante o treinamento, pois serão aplicadas *avaliações, que podem ser eliminatórias*.

Estamos ansiosos para tê-lo(a) em nossa equipe! 🎓`;
};

/**
 * Abre WhatsApp Web com mensagem pré-formatada
 * @param {Object} pessoa - Dados da pessoa
 */
export const enviarWhatsApp = (pessoa) => {
  const mensagem = gerarMensagemWhatsApp(pessoa);
  const whatsapp = pessoa.WHATSAPP?.replace(/\D/g, '') || '';
  
  if (!whatsapp) {
    alert('Número de WhatsApp não encontrado para ' + pessoa.NOME);
    return;
  }
  
  const url = `https://wa.me/55${whatsapp}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
};

