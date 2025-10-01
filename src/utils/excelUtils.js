import * as XLSX from 'xlsx';

/**
 * Processa arquivo Excel e retorna dados como array de objetos
 * @param {File} arquivo - Arquivo Excel
 * @returns {Promise<Array>} Array com os dados da planilha
 */
export const processarPlanilhaExcel = (arquivo) => {
  return new Promise((resolve, reject) => {
    if (!arquivo) {
      reject(new Error('Nenhum arquivo fornecido'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);
        resolve(data);
      } catch (error) {
        reject(new Error('Erro ao processar planilha: ' + error.message));
      }
    };

    reader.onerror = () => {
      reject(new Error('Erro ao ler arquivo'));
    };

    reader.readAsBinaryString(arquivo);
  });
};

/**
 * Valida estrutura da planilha
 * @param {Array} dados - Dados da planilha
 * @returns {Object} Resultado da validação
 */
export const validarEstruturaPlanilha = (dados) => {
  const colunasObrigatorias = ['NOME', 'EMAIL', 'WHATSAPP', 'CARGO', 'INICIO', 'PERIODO', 'SALA', 'LINK'];
  
  if (!dados || dados.length === 0) {
    return {
      valido: false,
      mensagem: 'A planilha está vazia'
    };
  }

  const primeiroRegistro = dados[0];
  const colunasFaltando = colunasObrigatorias.filter(col => !(col in primeiroRegistro));

  if (colunasFaltando.length > 0) {
    return {
      valido: false,
      mensagem: `Colunas faltando: ${colunasFaltando.join(', ')}`
    };
  }

  return {
    valido: true,
    mensagem: 'Planilha válida'
  };
};

