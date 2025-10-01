import React, { useState } from 'react';
import { Mail, Download, FileText, Send, Settings as SettingsIcon } from 'lucide-react';
import Link from 'next/link';
import { baixarTodosEmails } from '../utils/emailUtils';
import { getTemplateBase } from '../templates/emailTemplate';
import { validateConfig } from '../utils/configUtils';
import { sendBulkEmails } from '../utils/brevoService';
import { gerarEmailPersonalizado } from '../utils/emailUtils';

/**
 * Componente para ações relacionadas a emails
 */
const EmailActions = ({ dados, pdfAnexo }) => {
  const [processando, setProcessando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [mostrarTemplate, setMostrarTemplate] = useState(false);
  const [progresso, setProgresso] = useState({ current: 0, total: 0, recipient: null, success: true });
  const [resultado, setResultado] = useState(null);

  const handleBaixarEmails = async () => {
    setProcessando(true);
    try {
      await baixarTodosEmails(dados);
      alert(`✅ ${dados.length} e-mails gerados com sucesso!`);
    } catch (error) {
      alert('❌ Erro ao gerar e-mails: ' + error.message);
    } finally {
      setProcessando(false);
    }
  };

  const handleEnviarEmails = async () => {
    // Validar configurações
    const validation = validateConfig();
    if (!validation.valid) {
      alert(`❌ Configuração incompleta!\n\nFaltando:\n${validation.missing.join('\n')}\n\nPor favor, configure em Configurações.`);
      return;
    }

    const { config } = validation;

    // Confirmar envio
    const confirmMsg = `Você está prestes a enviar ${dados.length} e-mails via Brevo.\n\n` +
      `Remetente: ${config.sender.name} <${config.sender.email}>\n` +
      `Assunto: ${config.email.subject}\n` +
      (pdfAnexo ? `Anexo: ${pdfAnexo.name}\n` : '') +
      `\nConfirma o envio?`;

    if (!confirm(confirmMsg)) return;

    setEnviando(true);
    setResultado(null);
    setProgresso({ current: 0, total: dados.length, recipient: null, success: true });

    try {
      const results = await sendBulkEmails({
        apiKey: config.brevo.apiKey,
        sender: {
          name: config.sender.name,
          email: config.sender.email
        },
        subject: config.email.subject,
        recipients: dados,
        htmlGenerator: (pessoa) => gerarEmailPersonalizado(pessoa),
        attachment: pdfAnexo,
        delayMs: config.brevo.rateLimit || 1000,
        onProgress: (current, total, recipient, success) => {
          setProgresso({ current, total, recipient, success });
        },
        onError: (recipient, error) => {
          console.error(`Erro ao enviar para ${recipient.NOME}:`, error);
        }
      });

      setResultado(results);
      
      // Mostrar resumo
      const resumo = `✅ Envio Concluído!\n\n` +
        `Total: ${results.total}\n` +
        `Sucesso: ${results.success}\n` +
        `Falhas: ${results.failed}` +
        (results.errors.length > 0 ? `\n\nErros:\n${results.errors.slice(0, 5).map(e => `- ${e.recipient}: ${e.error}`).join('\n')}` : '');
      
      alert(resumo);
    } catch (error) {
      alert('❌ Erro no envio: ' + error.message);
    } finally {
      setEnviando(false);
      setProgresso({ current: 0, total: 0, recipient: null, success: true });
    }
  };

  return (
    <>
      {/* Botão Ver Template */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <button
          onClick={() => setMostrarTemplate(!mostrarTemplate)}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg flex items-center justify-center"
        >
          <FileText className="mr-2" size={24} />
          {mostrarTemplate ? 'Ocultar Template' : 'Visualizar Template de Exemplo'}
        </button>
        
        {mostrarTemplate && (
          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg overflow-auto max-h-96">
            <div dangerouslySetInnerHTML={{ __html: getTemplateBase() }} />
          </div>
        )}
      </div>

      {/* Ações de Email */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Mail className="text-blue-600 mr-3" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Enviar E-mails</h2>
          </div>
          <Link 
            href="/settings"
            className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
          >
            <SettingsIcon size={20} className="mr-1" />
            <span className="text-sm">Configurar</span>
          </Link>
        </div>

        {/* Progresso de envio */}
        {enviando && (
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-800">
                Enviando e-mails...
              </span>
              <span className="text-sm font-bold text-blue-600">
                {progresso.current} / {progresso.total}
              </span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2.5 mb-2">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${(progresso.current / progresso.total) * 100}%` }}
              ></div>
            </div>
            {progresso.recipient && (
              <p className="text-xs text-blue-700">
                {progresso.success ? '✅' : '❌'} {progresso.recipient.NOME} ({progresso.recipient.EMAIL})
              </p>
            )}
          </div>
        )}

        {/* Resultado do envio */}
        {resultado && !enviando && (
          <div className={`mb-4 p-4 rounded-lg ${
            resultado.failed === 0 ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">Resumo do Envio</p>
                <p className="text-sm text-gray-600 mt-1">
                  ✅ Sucesso: {resultado.success} | ❌ Falhas: {resultado.failed}
                </p>
              </div>
              <button
                onClick={() => setResultado(null)}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Fechar
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {/* Botão Enviar via Brevo */}
          <button
            onClick={handleEnviarEmails}
            disabled={dados.length === 0 || enviando}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-lg font-bold text-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {enviando ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Enviando ({progresso.current}/{progresso.total})...
              </>
            ) : (
              <>
                <Send className="mr-2" size={24} />
                Enviar E-mails via Brevo ({dados.length})
              </>
            )}
          </button>

          {/* Botão Baixar HTML */}
          <button
            onClick={handleBaixarEmails}
            disabled={dados.length === 0 || processando || enviando}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {processando ? (
              <>Processando...</>
            ) : (
              <>
                <Download className="mr-2" size={24} />
                Baixar E-mails em HTML ({dados.length})
              </>
            )}
          </button>
        </div>

        <div className="mt-4 space-y-2 text-xs text-gray-500">
          <p>• <strong>Enviar via Brevo:</strong> Envia emails reais imediatamente (requer configuração)</p>
          <p>• <strong>Baixar HTML:</strong> Gera arquivos para enviar manualmente pelo seu cliente de email</p>
        </div>
      </div>
    </>
  );
};

export default EmailActions;

