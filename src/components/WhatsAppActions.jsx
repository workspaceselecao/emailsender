import React from 'react';
import { MessageCircle, AlertCircle } from 'lucide-react';
import { enviarWhatsApp } from '../utils/whatsappUtils';

/**
 * Componente para ações relacionadas ao WhatsApp
 */
const WhatsAppActions = ({ dados }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-4">
        <MessageCircle className="text-green-600 mr-3" size={24} />
        <h2 className="text-xl font-bold text-gray-800">Enviar WhatsApp</h2>
      </div>
      
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {dados.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <AlertCircle className="mx-auto mb-2" size={48} />
            <p>Carregue uma planilha primeiro</p>
          </div>
        ) : (
          dados.map((pessoa, index) => (
            <button
              key={index}
              onClick={() => enviarWhatsApp(pessoa)}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all shadow-md flex items-center justify-between px-4"
            >
              <span>{pessoa.NOME}</span>
              <MessageCircle size={20} />
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default WhatsAppActions;

