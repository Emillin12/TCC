
import { useState } from "react";
import { useNavigate } from "react-router";

export function Seguranca() {
  const navigate = useNavigate();

  const [tema, setTema] = useState<"Claro" | "Escuro">("Claro");
  const [idioma, setIdioma] = useState<"Português" | "English" | "Español">("Português");

  const traducoes: Record<string, Record<string, string>> = {
    English: {
      "Políticas de Privacidade e Cookies": "Privacy and Cookie Policies",
      "Sua privacidade é importante para nós. Esta página explica como coletamos, usamos e protegemos suas informações e como os cookies são utilizados para melhorar sua experiência em nossa plataforma.": "Your privacy is important to us. This page explains how we collect, use and protect your information and how cookies are used to improve your experience on our platform.",

      "Políticas de Privacidade": "Privacy Policy",
      "1. Informações que coletamos:": "1. Information We Collect:",
      "Coletamos informações que você nos fornece diretamente, como nome, e-mail e dados de cadastro.": "We collect information that you provide directly, such as your name, email address and registration details.",

      "2. Como usamos suas informações:": "2. How We Use Your Information:",
      "Utilizamos suas informações para fornecer e melhorar nossos serviços, personalizar sua experiência, enviar comunicações importantes e garantir a segurança da plataforma.": "We use your information to provide and improve our services, personalize your experience, send important communications and ensure platform security.",

      "3. Compartilhamento de informações:": "3. Sharing Information:",
      "Não vendemos suas informações sem a sua autorização.": "We do not sell your information without your authorization.",

      "4. Segurança de Dados:": "4. Data Security:",
      "Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações contra acessos não autorizados, alterações indevidas, divulgações ou destruição.": "We adopt appropriate technical and organizational measures to protect your information against unauthorized access, improper changes, disclosure or destruction.",

      "5. Seus Direitos:": "5. Your Rights:",
      "Você pode solicitar o acesso, correção ou exclusão de seus dados pessoais a qualquer momento, entrando em contato conosco pelos canais disponíveis no site.": "You may request access to, correction or deletion of your personal data at any time by contacting us through the channels available on the website.",

      "6. Contato:": "6. Contact:",
      "Em caso de dúvidas sobre estas Políticas de Privacidade, entre em contato conosco pelo e-mail: suportesecretaria@gmail.com": "If you have any questions about this Privacy Policy, please contact us at: suportesecretaria@gmail.com",

      "Políticas de Cookies": "Cookie Policy",
      "1. O que são cookies?": "1. What Are Cookies?",
      "Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando você visita um site. Eles ajudam a melhorar sua experiência, permitindo que o site lembre de suas ações e preferências (por exemplo, login, idiomas e outras configurações de exibição) durante um período de tempo.": "Cookies are small text files stored on your device when you visit a website. They help improve your experience by allowing the website to remember your actions and preferences (for example, login, languages and other display settings) for a period of time.",

      "2. Como utilizamos cookies?": "2. How Do We Use Cookies?",
      "Utilizamos cookies para diferentes finalidades, como garantir o funcionamento adequado do site, entender como você utiliza nossa plataforma, personalizar conteúdos e anúncios e melhorar nosso serviço.": "We use cookies for different purposes, such as ensuring the proper functioning of the website, understanding how you use our platform, personalizing content and advertisements, and improving our service.",

      "Tipo de Cookie": "Cookie Type",
      "Finalidade": "Purpose",

      "Cookies essenciais": "Essential Cookies",
      "Necessários para o funcionamento adequado do site.": "Necessary for the proper functioning of the website.",

      "Cookies de desempenho": "Performance Cookies",
      "Ajudam a compreender como os usuários interagem com a plataforma.": "Help us understand how users interact with the platform.",

      "Cookies de funcionalidade": "Functionality Cookies",
      "Armazenam preferências para melhorar a experiência do usuário.": "Store preferences to improve the user experience.",

      "Cookies de publicidade": "Advertising Cookies",
      "Permitem personalizar conteúdos e anúncios.": "Allow us to personalize content and advertisements.",

      "Tema": "Theme",
      "Claro": "Light",
      "Escuro": "Dark",
      "Idioma": "Language",
      "Português": "Portuguese",
      "Logo da escola": "School logo",
      "Voltar": "Back"
    },

    Español: {
      "Políticas de Privacidade e Cookies": "Políticas de Privacidad y Cookies",
      "Sua privacidade é importante para nós. Esta página explica como coletamos, usamos e protegemos suas informações e como os cookies são utilizados para melhorar sua experiência em nossa plataforma.": "Su privacidad es importante para nosotros. Esta página explica cómo recopilamos, utilizamos y protegemos su información y cómo se utilizan las cookies para mejorar su experiencia en nuestra plataforma.",

      "Políticas de Privacidade": "Política de Privacidad",
      "1. Informações que coletamos:": "1. Información que recopilamos:",
      "Coletamos informações que você nos fornece diretamente, como nome, e-mail e dados de cadastro.": "Recopilamos información que usted nos proporciona directamente, como su nombre, correo electrónico y datos de registro.",

      "2. Como usamos suas informações:": "2. Cómo utilizamos su información:",
      "Utilizamos suas informações para fornecer e melhorar nossos serviços, personalizar sua experiência, enviar comunicações importantes e garantir a segurança da plataforma.": "Utilizamos su información para proporcionar y mejorar nuestros servicios, personalizar su experiencia, enviar comunicaciones importantes y garantizar la seguridad de la plataforma.",

      "3. Compartilhamento de informações:": "3. Compartir información:",
      "Não vendemos suas informações sem a sua autorização.": "No vendemos su información sin su autorización.",

      "4. Segurança de Dados:": "4. Seguridad de los datos:",
      "Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações contra acessos não autorizados, alterações indevidas, divulgações ou destruição.": "Adoptamos medidas técnicas y organizativas adecuadas para proteger su información contra accesos no autorizados, modificaciones indebidas, divulgación o destrucción.",

      "5. Seus Direitos:": "5. Sus derechos:",
      "Você pode solicitar o acesso, correção ou exclusão de seus dados pessoais a qualquer momento, entrando em contato conosco pelos canais disponíveis no site.": "Puede solicitar el acceso, la corrección o la eliminación de sus datos personales en cualquier momento, poniéndose en contacto con nosotros a través de los canales disponibles en el sitio web.",

      "6. Contato:": "6. Contacto:",
      "Em caso de dúvidas sobre estas Políticas de Privacidade, entre em contato conosco pelo e-mail: suportesecretaria@gmail.com": "Si tiene dudas sobre esta Política de Privacidad, póngase en contacto con nosotros en: suportesecretaria@gmail.com",

      "Políticas de Cookies": "Política de Cookies",
      "1. O que são cookies?": "1. ¿Qué son las cookies?",
      "Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando você visita um site. Eles ajudam a melhorar sua experiência, permitindo que o site lembre de suas ações e preferências (por exemplo, login, idiomas e outras configurações de exibição) durante um período de tempo.": "Las cookies son pequeños archivos de texto almacenados en su dispositivo cuando visita un sitio web. Ayudan a mejorar su experiencia al permitir que el sitio recuerde sus acciones y preferencias (por ejemplo, inicio de sesión, idiomas y otras configuraciones de visualización) durante un período de tiempo.",

      "2. Como utilizamos cookies?": "2. ¿Cómo utilizamos las cookies?",
      "Utilizamos cookies para diferentes finalidades, como garantir o funcionamento adequado do site, entender como você utiliza nossa plataforma, personalizar conteúdos e anúncios e melhorar nosso serviço.": "Utilizamos cookies para diferentes finalidades, como garantizar el correcto funcionamiento del sitio web, comprender cómo utiliza nuestra plataforma, personalizar contenidos y anuncios y mejorar nuestro servicio.",

      "Tipo de Cookie": "Tipo de Cookie",
      "Finalidade": "Finalidad",

      "Cookies essenciais": "Cookies esenciales",
      "Necessários para o funcionamento adequado do site.": "Necesarias para el correcto funcionamiento del sitio web.",

      "Cookies de desempenho": "Cookies de rendimiento",
      "Ajudam a compreender como os usuários interagem com a plataforma.": "Ayudan a comprender cómo interactúan los usuarios con la plataforma.",

      "Cookies de funcionalidade": "Cookies de funcionalidad",
      "Armazenam preferências para melhorar a experiência do usuário.": "Almacenan preferencias para mejorar la experiencia del usuario.",

      "Cookies de publicidade": "Cookies publicitarias",
      "Permitem personalizar conteúdos e anúncios.": "Permiten personalizar contenidos y anuncios.",

      "Tema": "Tema",
      "Claro": "Claro",
      "Escuro": "Oscuro",
      "Idioma": "Idioma",
      "Português": "Portugués",
      "Logo da escola": "Logotipo de la escuela",
      "Voltar": "Volver"
    }
  };

  function t(texto: string) {
    return traducoes[idioma]?.[texto] ?? texto;
  }

  const escuro = tema === "Escuro";

  const fundo = escuro ? "bg-gray-900" : "bg-gray-100";

  const painel = escuro
    ? "bg-gray-800 border-gray-700"
    : "bg-white border-gray-300";

  const textoForte = escuro ? "text-gray-100" : "text-gray-900";

  const textoMedio = escuro ? "text-gray-300" : "text-gray-700";

  const campo = escuro
    ? "bg-gray-700 border-gray-600 text-gray-100"
    : "bg-white border-gray-300 text-gray-700";

  const borda = escuro ? "border-gray-600" : "border-gray-300";

  return (
    <main className={`min-h-screen ${fundo} p-6`}>

      {/* BOTÃO VOLTAR */}
      <div className="mb-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className={`flex items-center gap-2 font-medium transition ${
            escuro
              ? "text-blue-300 hover:text-blue-100"
              : "text-blue-700 hover:text-blue-900"
          }`}
        >
          <span className="text-2xl">←</span>
          <span>{t("Voltar")}</span>
        </button>
      </div>

      <div className={`${painel} border rounded-md min-h-screen p-6`}>

        {/* TEMA E IDIOMA */}
        <div className="flex justify-end gap-4 mb-8">

          <div>
            <label className={`text-xs ${textoMedio}`}>
              {t("Tema")}
            </label>

            <select
              value={tema}
              onChange={(evento) =>
                setTema(evento.currentTarget.value as "Claro" | "Escuro")
              }
              className={`${campo} border rounded p-2 text-xs ml-2`}
            >
              <option value="Claro">{t("Claro")}</option>
              <option value="Escuro">{t("Escuro")}</option>
            </select>
          </div>

          <div>
            <label className={`text-xs ${textoMedio}`}>
              {t("Idioma")}
            </label>

            <select
              value={idioma}
              onChange={(evento) =>
                setIdioma(evento.currentTarget.value as "Português" | "English" | "Español")
              }
              className={`${campo} border rounded p-2 text-xs ml-2`}
            >
              <option value="Português">Português</option>
              <option value="English">English</option>
              <option value="Español">Español</option>
            </select>
          </div>

        </div>

        {/* CONTEÚDO PRINCIPAL */}
        <div className="flex flex-col lg:flex-row gap-10">

          {/* PRIMEIRA PARTE */}
          <div className="flex-1 space-y-6">

            <img
              className="rounded-full w-32 h-32 object-cover"
              src="https://valeindependente.com.br/wp-content/uploads/2016/04/logo-oficial-sanico.jpg"
              alt={t("Logo da escola")}
            />

            <div className="space-y-3">

              <h1 className={`text-2xl font-bold ${textoForte}`}>
                {t("Políticas de Privacidade e Cookies")}
              </h1>

              <p className={`leading-relaxed ${textoMedio}`}>
                {t("Sua privacidade é importante para nós. Esta página explica como coletamos, usamos e protegemos suas informações e como os cookies são utilizados para melhorar sua experiência em nossa plataforma.")}
              </p>

            </div>

            <div className={`${escuro ? "bg-gray-700" : "bg-slate-100"} rounded-xl p-5 shadow-md`}>
              <h2 className={`text-xl font-semibold ${textoForte}`}>
                {t("Políticas de Privacidade")}
              </h2>
            </div>

            <div className="space-y-6">

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("1. Informações que coletamos:")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Coletamos informações que você nos fornece diretamente, como nome, e-mail e dados de cadastro.")}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("2. Como usamos suas informações:")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Utilizamos suas informações para fornecer e melhorar nossos serviços, personalizar sua experiência, enviar comunicações importantes e garantir a segurança da plataforma.")}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("3. Compartilhamento de informações:")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Não vendemos suas informações sem a sua autorização.")}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("4. Segurança de Dados:")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações contra acessos não autorizados, alterações indevidas, divulgações ou destruição.")}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("5. Seus Direitos:")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Você pode solicitar o acesso, correção ou exclusão de seus dados pessoais a qualquer momento, entrando em contato conosco pelos canais disponíveis no site.")}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("6. Contato:")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Em caso de dúvidas sobre estas Políticas de Privacidade, entre em contato conosco pelo e-mail: suportesecretaria@gmail.com")}
                </p>
              </div>

            </div>

          </div>

          {/* SEGUNDA PARTE */}
          <div className="flex-1 space-y-6">

            <div className={`${escuro ? "bg-gray-700" : "bg-slate-100"} rounded-xl p-5 shadow-md`}>
              <h2 className={`text-xl font-semibold ${textoForte}`}>
                {t("Políticas de Cookies")}
              </h2>
            </div>

            <div className="space-y-6">

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("1. O que são cookies?")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando você visita um site. Eles ajudam a melhorar sua experiência, permitindo que o site lembre de suas ações e preferências (por exemplo, login, idiomas e outras configurações de exibição) durante um período de tempo.")}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className={`font-bold ${textoForte}`}>
                  {t("2. Como utilizamos cookies?")}
                </h3>
                <p className={`leading-relaxed ${textoMedio}`}>
                  {t("Utilizamos cookies para diferentes finalidades, como garantir o funcionamento adequado do site, entender como você utiliza nossa plataforma, personalizar conteúdos e anúncios e melhorar nosso serviço.")}
                </p>
              </div>

            </div>

            {/* TABELA */}
            <div className="mt-6 overflow-x-auto">

              <table className={`w-full border-collapse border ${borda} text-left text-sm`}>

                <thead className={escuro ? "bg-gray-700 text-gray-200" : "bg-gray-100 text-gray-700"}>
                  <tr>
                    <th className={`border ${borda} p-3`}>
                      {t("Tipo de Cookie")}
                    </th>

                    <th className={`border ${borda} p-3`}>
                      {t("Finalidade")}
                    </th>
                  </tr>
                </thead>

                <tbody className={textoForte}>

                  <tr>
                    <td className={`border ${borda} p-3`}>
                      {t("Cookies essenciais")}
                    </td>
                    <td className={`border ${borda} p-3`}>
                      {t("Necessários para o funcionamento adequado do site.")}
                    </td>
                  </tr>

                  <tr>
                    <td className={`border ${borda} p-3`}>
                      {t("Cookies de desempenho")}
                    </td>
                    <td className={`border ${borda} p-3`}>
                      {t("Ajudam a compreender como os usuários interagem com a plataforma.")}
                    </td>
                  </tr>

                  <tr>
                    <td className={`border ${borda} p-3`}>
                      {t("Cookies de funcionalidade")}
                    </td>
                    <td className={`border ${borda} p-3`}>
                      {t("Armazenam preferências para melhorar a experiência do usuário.")}
                    </td>
                  </tr>

                  <tr>
                    <td className={`border ${borda} p-3`}>
                      {t("Cookies de publicidade")}
                    </td>
                    <td className={`border ${borda} p-3`}>
                      {t("Permitem personalizar conteúdos e anúncios.")}
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}
