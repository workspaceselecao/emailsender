import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Settings as SettingsIcon } from 'lucide-react';
import ApiKeyConfig from '../components/ApiKeyConfig';
import SenderConfig from '../components/SenderConfig';
import EmailSubjectConfig from '../components/EmailSubjectConfig';

/**
 * Página de configurações da aplicação
 */
export default function Settings() {
  return (
    <>
      <Head>
        <title>Configurações - Central de Comunicação</title>
        <meta name="description" content="Configure suas preferências de envio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-3xl mr-4">
                  <SettingsIcon size={32} />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-gray-800">Configurações</h1>
                  <p className="text-gray-600 mt-1">Configure sua conta e preferências de envio</p>
                </div>
              </div>
              <Link 
                href="/"
                className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                <ArrowLeft className="mr-2" size={20} />
                Voltar
              </Link>
            </div>
          </div>

          {/* Alert de Segurança */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mb-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <span className="text-2xl">🔒</span>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-bold text-yellow-800 mb-2">Segurança das Configurações</h3>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>✅ Todas as configurações são armazenadas localmente no seu navegador</li>
                  <li>✅ Sua API Key nunca é enviada para servidores externos</li>
                  <li>✅ Apenas você tem acesso às suas configurações</li>
                  <li>⚠️ Se limpar os dados do navegador, precisará reconfigurar</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Configurações */}
          <div className="space-y-6">
            {/* API Key do Brevo */}
            <ApiKeyConfig 
              onSave={(data) => {
                console.log('API Key configurada:', data);
              }}
            />

            {/* Configuração do Remetente */}
            <SenderConfig 
              onSave={(data) => {
                console.log('Remetente configurado:', data);
              }}
            />

            {/* Assunto do Email */}
            <EmailSubjectConfig 
              onSave={(subject) => {
                console.log('Assunto configurado:', subject);
              }}
            />
          </div>

          {/* Instruções */}
          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg mt-6">
            <h3 className="font-bold text-blue-800 mb-2">📝 Ordem de Configuração Recomendada</h3>
            <ol className="text-sm text-blue-700 space-y-2 list-decimal ml-5">
              <li>
                <strong>API Key do Brevo</strong>: Configure primeiro e teste a conexão
              </li>
              <li>
                <strong>Dados do Remetente</strong>: Preencha suas informações (devem estar verificadas no Brevo)
              </li>
              <li>
                <strong>Assunto do E-mail</strong>: Defina o assunto padrão dos emails
              </li>
              <li>
                <strong>Volte para a tela principal</strong>: Agora você pode enviar emails reais!
              </li>
            </ol>
          </div>

          {/* Botão para voltar */}
          <div className="mt-6 text-center">
            <Link 
              href="/"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
            >
              <ArrowLeft className="mr-2" size={20} />
              Voltar para Tela Principal
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

