import React from 'react';
import { Check } from 'lucide-react';

/**
 * Componente para upload de arquivos
 */
const UploadCard = ({
  title,
  icon: Icon,
  iconColor,
  borderColor,
  hoverColor,
  accept,
  onChange,
  file,
  successMessage,
  helpText,
  inputId
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-4">
        <Icon className={`${iconColor} mr-3`} size={24} />
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      </div>
      
      <div className={`border-2 border-dashed ${borderColor} rounded-lg p-8 text-center ${hoverColor} transition-colors`}>
        <input
          type="file"
          accept={accept}
          onChange={onChange}
          className="hidden"
          id={inputId}
        />
        <label htmlFor={inputId} className="cursor-pointer">
          <Icon className={`mx-auto ${iconColor} mb-3`} size={48} />
          <p className="text-gray-700 font-medium">
            {file ? file.name : `Clique para selecionar ${title.toLowerCase()}`}
          </p>
          <p className="text-sm text-gray-500 mt-2">{helpText}</p>
        </label>
      </div>
      
      {file && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <Check className="inline text-green-600 mr-2" size={20} />
          <span className="text-green-700 font-medium">{successMessage}</span>
        </div>
      )}
    </div>
  );
};

export default UploadCard;

