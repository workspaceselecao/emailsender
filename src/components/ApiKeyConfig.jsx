import React, { useState, useEffect } from 'react';
import { Key, Check, AlertCircle, Loader, ExternalLink } from 'lucide-react';
import { updateConfigSection, loadConfig } from '../utils/configUtils';
import { testApiKey } from '../utils/brevoService';

/**
 * Componente de configuração da API Key do Brevo
 */
const ApiKeyConfig = ({ onSave }) => {
  const [apiKey, setApiKey] = useState('');
  const [rateLimit, setRateLimit] = useState(1000);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const [fromEnv, setFromEnv] = useState(false);

  useEffect(() => {
    const config = loadConfig();
    if (config.brevo) {
      setApiKey(config.brevo.apiKey || '');
      setRateLimit(config.brevo.rateLimit || 1000);
      
      // Verifica se veio do .env
      if (config.brevo.apiKey && process.env.NEXT_PUBLIC_BREVO_API_KEY) {
        setFromEnv(config.brevo.apiKey === process.env.NEXT_PUBLIC_BREVO_API_KEY);
      }
    }
  }, []);

  const handleTest = async () => {
    if (!apiKey.trim()) {
      setTestResult({
        success: false,
        message: 'Por favor, insira uma API Key'
      });
      return;
    }

    setTesting(true);
    setTestResult(null);

    const result = await testApiKey(apiKey.trim());
    setTestResult(result);
    setTesting(false);
  };

  const handleSave = () => {
    if (!apiKey.trim()) {
      setTestResult({
        success: false,
        message: 'API Key não pode estar vazia'
      });
      return;
    }

    const success = updateConfigSection('brevo', {
      apiKey: apiKey.trim(),
      rateLimit: parseInt(rateLimit)
    });

    if (success) {
      setSaved(true);
      if (onSave) onSave({ apiKey: apiKey.trim(), rateLimit });
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Key className="text-green-600 mr-3" size={24} />
        <h2 className="text-2xl font-bold text-gray-800">API Key do Brevo</h2>
      </div>

      {/* Info Box - From .env */}
      {fromEnv && (
        <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-4">
          <div className="flex items-start">
            <Check className="text-green-600 mr-3 flex-shrink-0 mt-0.5" size={20} />
            <div className="text-sm text-green-700">
              <p className="font-semibold mb-1">✅ API Key carregada do arquivo .env.local</p>
              <p>Sua configuração está protegida e não será commitada no Git.</p>
            </div>
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
        <div className="flex items-start">
          <AlertCircle className="text-blue-600 mr-3 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-blue-700">
            <p className="font-semibold mb-1">Como obter sua API Key:</p>
            <ol className="list-decimal ml-4 space-y-1">
              <li>Acesse o painel do Brevo</li>
              <li>Vá em Configurações → API Keys</li>
              <li>Crie uma nova chave ou copie uma existente</li>
              <li>Cole aqui e teste a conexão</li>
            </ol>
            <a
              href="https://app.brevo.com/settings/keys/api"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center mt-2 text-blue-600 hover:text-blue-800 font-medium"
            >
              Acessar painel do Brevo
              <ExternalLink size={14} className="ml-1" />
            </a>
            <p className="mt-2 font-semibold">💡 Dica: Use arquivo .env.local para maior segurança!</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* API Key Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            API Key *
          </label>
          <div className="relative">
            <Key className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                setSaved(false);
                setTestResult(null);
              }}
              placeholder="xkeysib-..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent font-mono text-sm"
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Sua API Key nunca será compartilhada. Ela fica apenas no seu navegador.
          </p>
        </div>

        {/* Rate Limit */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Delay entre envios (ms)
          </label>
          <input
            type="number"
            value={rateLimit}
            onChange={(e) => {
              setRateLimit(e.target.value);
              setSaved(false);
            }}
            min="100"
            max="5000"
            step="100"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <p className="mt-1 text-xs text-gray-500">
            Recomendado: 1000ms (1 segundo) para evitar limite de taxa
          </p>
        </div>

        {/* Test Result */}
        {testResult && (
          <div className={`p-4 rounded-lg ${
            testResult.success 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-start">
              {testResult.success ? (
                <Check className="text-green-600 mr-2 flex-shrink-0" size={20} />
              ) : (
                <AlertCircle className="text-red-600 mr-2 flex-shrink-0" size={20} />
              )}
              <div>
                <p className={`font-medium ${
                  testResult.success ? 'text-green-800' : 'text-red-800'
                }`}>
                  {testResult.message}
                </p>
                {testResult.success && testResult.accountInfo && (
                  <div className="mt-2 text-sm text-green-700">
                    <p>Conta: {testResult.accountInfo.email}</p>
                    <p>Nome: {testResult.accountInfo.firstName} {testResult.accountInfo.lastName}</p>
                    {testResult.accountInfo.companyName && (
                      <p>Empresa: {testResult.accountInfo.companyName}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Botões */}
        <div className="flex gap-3">
          <button
            onClick={handleTest}
            disabled={testing || !apiKey.trim()}
            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {testing ? (
              <>
                <Loader className="animate-spin mr-2" size={20} />
                Testando...
              </>
            ) : (
              'Testar Conexão'
            )}
          </button>

          <button
            onClick={handleSave}
            disabled={!apiKey.trim()}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {saved ? (
              <>
                <Check className="mr-2" size={20} />
                Salvo!
              </>
            ) : (
              'Salvar'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyConfig;

