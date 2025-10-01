import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Componente com instruções importantes
 */
const InstructionsCard = () => {
  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mt-6">
      <div className="flex items-start">
        <AlertCircle className="text-yellow-600 mr-3 flex-shrink-0" size={24} />
        <div>
          <h3 className="font-bold text-yellow-800 mb-2">Instruções Importantes</h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>
              • <strong>Planilha:</strong> Deve conter as colunas NOME, WHATSAPP, EMAIL, SALA, CARGO, INICIO, PERIODO, LINK
            </li>
            <li>
              • <strong>Configuração:</strong> Configure o Brevo nas Configurações antes de enviar emails
            </li>
            <li>
              • <strong>Envio via Brevo:</strong> Envia emails reais imediatamente (limite: 300/dia no plano gratuito)
            </li>
            <li>
              • <strong>Baixar HTML:</strong> Alternativa para enviar manualmente pelo seu cliente de email
            </li>
            <li>
              • <strong>PDF:</strong> Anexe um PDF e ele será enviado com todos os emails
            </li>
            <li>
              • <strong>WhatsApp:</strong> Clique em cada botão individualmente para enviar mensagens
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InstructionsCard;

