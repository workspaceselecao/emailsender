import React from 'react';
import Link from 'next/link';
import { AlertCircle, Settings } from 'lucide-react';
import { validateConfig } from '../utils/configUtils';

/**
 * Componente que exibe aviso se configurações não estão completas
 */
const ConfigWarning = () => {
  const validation = validateConfig();

  if (validation.valid) return null;

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mb-6">
      <div className="flex items-start">
        <AlertCircle className="text-yellow-600 mr-3 flex-shrink-0" size={24} />
        <div className="flex-1">
          <h3 className="font-bold text-yellow-800 mb-2">⚠️ Configuração Necessária</h3>
          <p className="text-sm text-yellow-700 mb-3">
            Para enviar emails via Brevo, você precisa configurar:
          </p>
          <ul className="text-sm text-yellow-700 space-y-1 mb-4">
            {validation.missing.map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
          <Link
            href="/settings"
            className="inline-flex items-center bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Settings className="mr-2" size={18} />
            Ir para Configurações
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConfigWarning;

