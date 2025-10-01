import React from 'react';

/**
 * Componente de cabeçalho da aplicação
 */
const Header = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
      <div className="flex items-center justify-center mb-4">
        <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-3xl mr-4">
          📧
        </div>
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Central de Comunicação</h1>
          <p className="text-gray-600 mt-1">ATENTO - Sistema de Envio em Massa</p>
        </div>
      </div>
    </div>
  );
};

export default Header;

