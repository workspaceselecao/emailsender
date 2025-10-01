import React, { useState, useEffect } from 'react';
import { Mail, Check, AlertCircle } from 'lucide-react';
import { updateConfigSection, loadConfig } from '../utils/configUtils';

/**
 * Componente de configuração do assunto do email
 */
const EmailSubjectConfig = ({ onSave }) => {
  const [subject, setSubject] = useState('');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const config = loadConfig();
    if (config.email) {
      setSubject(config.email.subject || 'Bem-Vindo ao Treinamento - INFINITY');
    }
  }, []);

  const handleSave = () => {
    if (!subject.trim()) {
      setError('Assunto não pode estar vazio');
      return;
    }

    const success = updateConfigSection('email', { subject: subject.trim() });
    if (success) {
      setSaved(true);
      setError('');
      if (onSave) onSave(subject.trim());
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Mail className="text-purple-600 mr-3" size={24} />
        <h2 className="text-2xl font-bold text-gray-800">Assunto do E-mail</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Assunto Padrão *
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setSaved(false);
              setError('');
            }}
            placeholder="Ex: Bem-Vindo ao Treinamento - INFINITY"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {error && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {error}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Este será o assunto de todos os emails enviados
          </p>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg font-bold hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg flex items-center justify-center"
        >
          {saved ? (
            <>
              <Check className="mr-2" size={20} />
              Salvo!
            </>
          ) : (
            'Salvar Assunto'
          )}
        </button>
      </div>
    </div>
  );
};

export default EmailSubjectConfig;

