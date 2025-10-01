/**
 * Template HTML para emails de boas-vindas
 * @param {Object} data - Dados para personalização
 * @param {string} data.nome - Nome do candidato
 * @param {string} data.cargo - Cargo da vaga
 * @param {string} data.inicio - Data de início
 * @param {string} data.periodo - Período do treinamento
 * @param {string} data.sala - Sala/plataforma virtual
 * @param {string} data.link - Link de acesso
 * @returns {string} HTML personalizado
 */
export const gerarEmailHTML = (data) => {
  const { nome, cargo, inicio, periodo, sala, link } = data;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Boas-vindas ao Treinamento - ATENTO</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f7fa; font-family: 'Segoe UI', Arial, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f4f7fa; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
                    <tr>
                        <td style="background: linear-gradient(135deg, #0066cc 0%, #004999 100%); padding: 50px 40px; text-align: center;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td align="center">
                                        <div style="background-color: #ffffff; width: 100px; height: 100px; border-radius: 50%; display: inline-block; line-height: 100px; font-size: 48px; margin-bottom: 20px; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
                                            🎓
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td align="center" style="padding-top: 20px;">
                                        <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700; letter-spacing: -0.5px; text-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                                            Seja Bem-vindo(a)!
                                        </h1>
                                        <p style="margin: 15px 0 0 0; color: rgba(255,255,255,0.95); font-size: 18px; font-weight: 400;">
                                            Estamos felizes em tê-lo(a) conosco
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 50px 40px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td style="padding-bottom: 30px;">
                                        <p style="margin: 0; font-size: 18px; color: #2c3e50; line-height: 1.7;">
                                            Prezado(a) <strong style="color: #0066cc; font-size: 19px;">${nome || 'Candidato'}</strong>, seja muito bem-vindo(a)! 😊
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding-bottom: 35px;">
                                        <p style="margin: 0; font-size: 16px; color: #546e7a; line-height: 1.8;">
                                            Sou do RH da empresa <strong style="color: #0066cc; font-weight: 700;">ATENTO</strong> e venho falar sobre sua vaga de <strong style="color: #0066cc; font-weight: 700;">${cargo || 'Atendente de Call Center'}</strong>.
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding-bottom: 30px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background: linear-gradient(135deg, #f8fbff 0%, #f0f7ff 100%); border-radius: 16px; border: 2px solid #e3f2fd; overflow: hidden;">
                                            <tr>
                                                <td style="padding: 30px;">
                                                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                                        <tr>
                                                            <td style="padding-bottom: 25px;">
                                                                <h2 style="margin: 0; color: #0066cc; font-size: 22px; font-weight: 700;">
                                                                    📅 Detalhes do Treinamento
                                                                </h2>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding-bottom: 20px;">
                                                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                                                    <tr>
                                                                        <td style="background-color: #ffffff; border-radius: 10px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(0,102,204,0.08);">
                                                                            <p style="margin: 0 0 8px 0; font-size: 13px; color: #7b8a92; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">
                                                                                📌 Data de Início
                                                                            </p>
                                                                            <p style="margin: 0; font-size: 17px; color: #1a2332; font-weight: 700;">
                                                                                ${inicio || 'A definir'}
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                </table>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding-bottom: 20px;">
                                                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                                                    <tr>
                                                                        <td style="background-color: #ffffff; border-radius: 10px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(0,102,204,0.08);">
                                                                            <p style="margin: 0 0 8px 0; font-size: 13px; color: #7b8a92; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">
                                                                                📆 Período do Treinamento
                                                                            </p>
                                                                            <p style="margin: 0; font-size: 17px; color: #1a2332; font-weight: 700;">
                                                                                ${periodo || 'A definir'}
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                </table>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding-bottom: 20px;">
                                                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                                                    <tr>
                                                                        <td style="background-color: #ffffff; border-radius: 10px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(0,102,204,0.08);">
                                                                            <p style="margin: 0 0 8px 0; font-size: 13px; color: #7b8a92; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">
                                                                                💻 Modalidade
                                                                            </p>
                                                                            <p style="margin: 0; font-size: 17px; color: #1a2332; font-weight: 700;">
                                                                                Virtual (${sala || 'Zoom'})
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                </table>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td align="center" style="padding-top: 10px;">
                                                                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                                                    <tr>
                                                                        <td align="center" style="border-radius: 12px; background: linear-gradient(135deg, #0066cc 0%, #0052a3 100%); box-shadow: 0 6px 20px rgba(0,102,204,0.3);">
                                                                            <a href="${link || '#'}" target="_blank" style="display: inline-block; padding: 18px 45px; font-size: 17px; color: #ffffff; text-decoration: none; font-weight: 700; letter-spacing: 0.3px;">
                                                                                🔗 Acessar Sala de Treinamento
                                                                            </a>
                                                                        </td>
                                                                    </tr>
                                                                </table>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding-bottom: 20px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #fff3e0; border-left: 5px solid #ff9800; border-radius: 10px; overflow: hidden;">
                                            <tr>
                                                <td style="padding: 25px 25px;">
                                                    <p style="margin: 0 0 12px 0; font-size: 16px; color: #e65100; font-weight: 700;">
                                                        👉 Ponto Importante
                                                    </p>
                                                    <p style="margin: 0; font-size: 15px; color: #5d4037; line-height: 1.7;">
                                                        É necessário ter boa conexão de internet e utilizar <strong>microfone e câmera</strong> durante o treinamento, pois serão aplicadas <strong>avaliações, que podem ser eliminatórias</strong>.
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 0 40px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td style="border-top: 2px solid #e3f2fd;"></td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 40px 40px 50px 40px; text-align: center;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td align="center">
                                        <h3 style="margin: 0 0 15px 0; color: #0066cc; font-size: 24px; font-weight: 700; letter-spacing: 1px;">
                                            ATENTO
                                        </h3>
                                        <p style="margin: 0 0 10px 0; font-size: 16px; color: #546e7a; line-height: 1.6;">
                                            Estamos ansiosos para tê-lo(a) em nossa equipe!
                                        </p>
                                        <p style="margin: 20px 0 0 0; font-size: 13px; color: #90a4ae; line-height: 1.5;">
                                            Este é um e-mail automático. Por favor, não responda.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;
};

/**
 * Template básico em texto
 */
export const getTemplateBase = () => gerarEmailHTML({
  nome: 'NOME',
  cargo: 'CARGO',
  inicio: 'INICIO',
  periodo: 'PERIODO',
  sala: 'SALA',
  link: 'LINK'
});

