import { gerarEmailHTML } from '../templates/emailTemplate';

/**
 * Gera email personalizado para uma pessoa
 * @param {Object} pessoa - Dados da pessoa
 * @returns {string} HTML do email
 */
export const gerarEmailPersonalizado = (pessoa) => {
  return gerarEmailHTML({
    nome: pessoa.NOME,
    cargo: pessoa.CARGO,
    inicio: pessoa.INICIO,
    periodo: pessoa.PERIODO,
    sala: pessoa.SALA,
    link: pessoa.LINK
  });
};

/**
 * Baixa um único email como arquivo HTML
 * @param {string} html - Conteúdo HTML
 * @param {string} nomeArquivo - Nome do arquivo
 */
export const baixarEmailHTML = (html, nomeArquivo) => {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nomeArquivo;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Gera e baixa todos os emails da lista
 * @param {Array} dados - Array com dados das pessoas
 * @returns {Promise} Promise que resolve quando todos os downloads iniciarem
 */
export const baixarTodosEmails = (dados) => {
  return new Promise((resolve) => {
    if (!dados || dados.length === 0) {
      alert('Nenhum dado para processar');
      resolve();
      return;
    }

    // Adiciona pequeno delay entre downloads para evitar problemas no navegador
    dados.forEach((pessoa, index) => {
      setTimeout(() => {
        const html = gerarEmailPersonalizado(pessoa);
        const nomeArquivo = `email_${pessoa.NOME?.replace(/\s+/g, '_')}_${index + 1}.html`;
        baixarEmailHTML(html, nomeArquivo);
        
        if (index === dados.length - 1) {
          resolve();
        }
      }, index * 100);
    });
  });
};

