import React, { useState, useEffect } from 'react';
import { User, Mail, Briefcase, Check, AlertCircle } from 'lucide-react';
import { updateConfigSection, loadConfig, isValidEmail } from '../utils/configUtils';

/**
 * Componente de configuração do remetente
 */
const SenderConfig = ({ onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cargo: ''
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const config = loadConfig();
    if (config.sender) {
      setFormData(config.sender);
    }
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.cargo.trim()) {
      newErrors.cargo = 'Cargo é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaved(false);
    // Limpar erro deste campo
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSave = () => {
    if (!validate()) return;

    const success = updateConfigSection('sender', formData);
    if (success) {
      setSaved(true);
      if (onSave) onSave(formData);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        <User className="text-blue-600 mr-3" size={24} />
        <h2 className="text-2xl font-bold text-gray-800">Configuração do Remetente</h2>
      </div>

      <div className="space-y-4">
        {/* Nome */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nome Completo *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Ex: João Silva"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            E-mail *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="Ex: joao@empresa.com"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {errors.email}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Este email deve estar verificado no Brevo
          </p>
        </div>

        {/* Cargo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cargo/Função *
          </label>
          <div className="relative">
            <Briefcase className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              value={formData.cargo}
              onChange={(e) => handleChange('cargo', e.target.value)}
              placeholder="Ex: Analista de RH"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.cargo ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {errors.cargo && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {errors.cargo}
            </p>
          )}
        </div>

        {/* Botão Salvar */}
        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg flex items-center justify-center"
        >
          {saved ? (
            <>
              <Check className="mr-2" size={20} />
              Configurações Salvas!
            </>
          ) : (
            'Salvar Configurações'
          )}
        </button>
      </div>
    </div>
  );
};

export default SenderConfig;

