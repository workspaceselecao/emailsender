import React, { useState } from 'react';
import Head from 'next/head';
import { Upload, FileText } from 'lucide-react';
import Header from '../components/Header';
import UploadCard from '../components/UploadCard';
import EmailActions from '../components/EmailActions';
import WhatsAppActions from '../components/WhatsAppActions';
import InstructionsCard from '../components/InstructionsCard';
import ConfigWarning from '../components/ConfigWarning';
import { processarPlanilhaExcel, validarEstruturaPlanilha } from '../utils/excelUtils';

/**
 * Página principal da aplicação
 */
export default function Home() {
  const [planilha, setPlanilha] = useState(null);
  const [dados, setDados] = useState([]);
  const [pdfAnexo, setPdfAnexo] = useState(null);

  const handleProcessarPlanilha = async (e) => {
    const arquivo = e.target.files[0];
    if (!arquivo) return;

    try {
      setPlanilha(arquivo);
      const data = await processarPlanilhaExcel(arquivo);
      
      // Valida estrutura
      const validacao = validarEstruturaPlanilha(data);
      if (!validacao.valido) {
        alert('❌ ' + validacao.mensagem);
        setPlanilha(null);
        setDados([]);
        return;
      }
      
      setDados(data);
      alert(`✅ ${data.length} registros carregados com sucesso!`);
    } catch (error) {
      alert('❌ Erro ao processar planilha: ' + error.message);
      setPlanilha(null);
      setDados([]);
    }
  };

  const handleProcessarPDF = (e) => {
    const arquivo = e.target.files[0];
    if (arquivo && arquivo.type === 'application/pdf') {
      setPdfAnexo(arquivo);
    } else {
      alert('Por favor, selecione um arquivo PDF válido');
    }
  };

  return (
    <>
      <Head>
        <title>Central de Comunicação - ATENTO</title>
        <meta name="description" content="Sistema de envio em massa de emails e mensagens WhatsApp" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <Header />

          {/* Config Warning */}
          <ConfigWarning />

          {/* Upload Section */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <UploadCard
              title="Planilha Excel"
              icon={Upload}
              iconColor="text-blue-600"
              borderColor="border-blue-300"
              hoverColor="hover:border-blue-500"
              accept=".xlsx,.xls"
              onChange={handleProcessarPlanilha}
              file={planilha}
              successMessage={`${dados.length} registros carregados`}
              helpText="XLSX ou XLS"
              inputId="planilha-upload"
            />

            <UploadCard
              title="Anexo PDF (Opcional)"
              icon={FileText}
              iconColor="text-red-600"
              borderColor="border-red-300"
              hoverColor="hover:border-red-500"
              accept=".pdf"
              onChange={handleProcessarPDF}
              file={pdfAnexo}
              successMessage="PDF anexado"
              helpText="Apenas PDF"
              inputId="pdf-upload"
            />
          </div>

          {/* Email Actions */}
          <EmailActions dados={dados} pdfAnexo={pdfAnexo} />

          {/* WhatsApp Actions */}
          <div className="grid md:grid-cols-1 gap-6 mt-6">
            <WhatsAppActions dados={dados} />
          </div>

          {/* Instructions */}
          <InstructionsCard />
        </div>
      </div>
    </>
  );
}

