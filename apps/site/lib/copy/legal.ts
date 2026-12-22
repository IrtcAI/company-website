import { company } from "../company";
import type { Locale } from "../content";
import { pagePath } from "../routes";

// Inline links use [label](target). A target is a page ("privacy", "terms",
// optionally with #anchor), a mailto: address or an https:// URL.
export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  closing?: string[];
};

export type LegalCopy = {
  breadcrumbLabel: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  title: string;
  intro: string;
  updatedLabel: string;
  contentsLabel: string;
  sections: LegalSection[];
};

export type LegalPage = "privacy" | "terms";

// Bump when the text of either page changes in substance.
export const legalUpdatedAt = "2026-12-22";

const email = `[${company.email}](mailto:${company.email})`;
const controller = `${company.legalName}, CNPJ ${company.cnpj}`;
const anpd = "https://www.gov.br/anpd";

const privacy: Record<Locale, LegalCopy> = {
  "pt-BR": {
    breadcrumbLabel: "Você está em",
    breadcrumbHome: "Início",
    breadcrumbCurrent: "Política de privacidade",
    eyebrow: "Privacidade e LGPD",
    title: "Política de privacidade",
    intro:
      "Como o site da IRTC trata seus dados pessoais, para quê, com quem os compartilha e como você exerce seus direitos pela Lei Geral de Proteção de Dados (Lei 13.709/2018).",
    updatedLabel: "Atualizada em",
    contentsLabel: "Nesta página",
    sections: [
      {
        id: "controlador",
        title: "Quem cuida dos seus dados",
        paragraphs: [
          `O controlador dos dados é a ${controller}, que atua com a marca IRTC, em Belém (PA).`,
          `O encarregado pelo tratamento de dados pessoais é ${company.founder.name}. Para qualquer assunto de privacidade, escreva para ${email}.`,
        ],
      },
      {
        id: "dados",
        title: "Que dados tratamos",
        items: [
          "Formulário de contato: nome, e-mail, empresa, telefone (opcional), assunto e a mensagem. Se você aceitou a medição de visitas e chegou por um link de campanha, também a origem da campanha.",
          "Iris, a assistente de IA: o que você escreve na conversa e, se aprovar o rascunho, o e-mail que informar para retorno.",
          "Dados técnicos: endereço IP, navegador e horário de acesso, usados para segurança, limite de envios e registros da hospedagem.",
          "Medição de uso: páginas visitadas, origem da visita e tipo de aparelho.",
          "Preferências salvas no seu navegador: tema, ajustes de acessibilidade e sua escolha sobre cookies.",
        ],
        closing: [
          "O site é feito para empresas. Não pedimos dados sensíveis, como saúde, religião ou documentos pessoais. Evite escrevê-los no formulário ou na Iris.",
        ],
      },
      {
        id: "finalidades",
        title: "Para que usamos e com que base legal",
        items: [
          "Responder ao seu contato e conversar sobre um possível projeto: procedimentos preliminares a um contrato, a seu pedido (art. 7º, V), e legítimo interesse (art. 7º, IX).",
          "Organizar o contexto do seu desafio com a Iris: procedimentos preliminares a um contrato, a seu pedido (art. 7º, V).",
          "Proteger o site contra abuso e spam, com limites por endereço IP e moderação das mensagens da Iris: legítimo interesse (art. 7º, IX).",
          "Medir visitas e desempenho de forma agregada, sem cookies, com o Vercel Web Analytics e o Speed Insights: legítimo interesse (art. 7º, IX).",
          "Medir visitas e campanhas com o Google Analytics e o Metricool: consentimento (art. 7º, I), que você pode retirar a qualquer momento.",
          "Cumprir obrigações legais e defender direitos: art. 7º, II e VI.",
        ],
        closing: [
          "Não vendemos dados pessoais, não os usamos para publicidade e não tomamos decisões automatizadas que produzam efeitos sobre você. A IRTC não usa suas mensagens para treinar modelos de IA.",
        ],
      },
      {
        id: "compartilhamento",
        title: "Com quem compartilhamos",
        paragraphs: [
          "Usamos fornecedores que tratam dados em nome da IRTC, só para as finalidades acima:",
        ],
        items: [
          "Vercel: hospedagem do site, registros técnicos, Web Analytics e Speed Insights.",
          "Resend: entrega dos e-mails enviados pelo formulário e pela Iris.",
          "Google Workspace: caixa de e-mail que recebe os contatos.",
          "OpenAI: modelo de linguagem e moderação das mensagens da Iris. As conversas são enviadas sem pedido de armazenamento e podem ser retidas pela OpenAI pelo prazo das regras dela para prevenir abuso.",
          "Google Analytics, pelo Google Tag Manager, e Metricool: medição de visitas, só depois do seu aceite.",
        ],
        closing: [
          "Também podemos compartilhar dados com autoridades quando a lei ou uma ordem judicial exigir.",
        ],
      },
      {
        id: "transferencia-internacional",
        title: "Transferência internacional",
        paragraphs: [
          "Esses fornecedores tratam dados fora do Brasil, principalmente nos Estados Unidos e na União Europeia. A transferência segue o art. 33 da LGPD, com base nas cláusulas contratuais de proteção de dados de cada fornecedor.",
        ],
      },
      {
        id: "retencao",
        title: "Por quanto tempo guardamos",
        items: [
          "Mensagens do formulário e rascunhos aprovados na Iris: até 2 anos depois do último contato. Se a conversa virar projeto, pelo prazo do contrato e das obrigações legais.",
          "Conversa com a Iris: a IRTC não grava a conversa. Ela fica só na página aberta no seu navegador e some quando você a encerra ou fecha a página.",
          "Limites de envio por endereço IP: em memória, por até 24 horas.",
          "Registros técnicos e medição de visitas: pelo prazo configurado em cada ferramenta.",
          "Preferências no navegador: até você limpar os dados do site.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies e armazenamento no navegador",
        items: [
          "Necessários, sempre ativos: o site salva no armazenamento local do navegador o tema, os ajustes de acessibilidade e sua escolha sobre a medição. Não usamos cookies próprios.",
          "Medição sem cookies, sempre ativa: Vercel Web Analytics e Speed Insights contam visitas e medem o desempenho de forma agregada, sem identificar você.",
          "Medição com seu aceite: Google Analytics e Metricool podem gravar cookies e identificadores no navegador. Só carregam se você aceitar o aviso.",
        ],
        closing: [
          "Você pode mudar sua escolha a qualquer momento pelo botão Preferências de cookies, no rodapé do site.",
        ],
      },
      {
        id: "direitos",
        title: "Seus direitos",
        paragraphs: ["Pela LGPD (art. 18), você pode pedir:"],
        items: [
          "confirmação de que tratamos seus dados e acesso a eles;",
          "correção de dados incompletos, inexatos ou desatualizados;",
          "anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;",
          "portabilidade dos dados a outro fornecedor;",
          "eliminação dos dados tratados com base no seu consentimento;",
          "informação sobre com quem compartilhamos seus dados;",
          "revogação do consentimento e oposição a um tratamento baseado em legítimo interesse.",
        ],
        closing: [
          `Faça seu pedido por ${email}. Respondemos em até 15 dias e podemos pedir informações para confirmar sua identidade. Você também pode reclamar à [Autoridade Nacional de Proteção de Dados (ANPD)](${anpd}).`,
        ],
      },
      {
        id: "seguranca",
        title: "Segurança",
        paragraphs: [
          "O site usa HTTPS, cabeçalhos de segurança, limites de envio e acesso restrito à caixa de e-mail que recebe os contatos. Se houver um incidente que possa trazer risco ou dano relevante a você, avisaremos os titulares afetados e a ANPD, como exige o art. 48 da LGPD.",
        ],
      },
      {
        id: "alteracoes",
        title: "Mudanças nesta política",
        paragraphs: [
          "Podemos atualizar esta política quando o site ou a lei mudarem. A data no topo da página indica a versão em vigor. As regras de uso do site estão nos [Termos de uso](terms).",
        ],
      },
    ],
  },
  en: {
    breadcrumbLabel: "You are here",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Privacy policy",
    eyebrow: "Privacy and LGPD",
    title: "Privacy policy",
    intro:
      "How the IRTC website handles your personal data, why, who we share it with and how to exercise your rights under Brazil’s General Data Protection Law (LGPD, Law 13.709/2018).",
    updatedLabel: "Updated on",
    contentsLabel: "On this page",
    sections: [
      {
        id: "controller",
        title: "Who looks after your data",
        paragraphs: [
          `The data controller is ${controller}, which operates under the IRTC brand in Belém, Pará, Brazil.`,
          `The data protection officer is ${company.founder.name}. For any privacy matter, write to ${email}.`,
        ],
      },
      {
        id: "data",
        title: "What data we handle",
        items: [
          "Contact form: name, email, company, phone (optional), topic and your message. If you accepted visit measurement and arrived through a campaign link, also the campaign source.",
          "Iris, the AI assistant: what you write in the conversation and, if you approve the draft, the email you give for our reply.",
          "Technical data: IP address, browser and time of access, used for security, submission limits and hosting logs.",
          "Usage measurement: pages visited, visit source and device type.",
          "Preferences saved in your browser: theme, accessibility settings and your cookie choice.",
        ],
        closing: [
          "The site is meant for businesses. We do not ask for sensitive data such as health, religion or personal documents. Please avoid writing it in the form or to Iris.",
        ],
      },
      {
        id: "purposes",
        title: "Why we use it and the legal basis",
        items: [
          "To answer your inquiry and discuss a possible project: steps prior to a contract, at your request (art. 7, V), and legitimate interest (art. 7, IX).",
          "To organize the context of your challenge with Iris: steps prior to a contract, at your request (art. 7, V).",
          "To protect the site against abuse and spam, with per-IP limits and moderation of Iris messages: legitimate interest (art. 7, IX).",
          "To measure visits and performance in aggregate, without cookies, with Vercel Web Analytics and Speed Insights: legitimate interest (art. 7, IX).",
          "To measure visits and campaigns with Google Analytics and Metricool: consent (art. 7, I), which you can withdraw at any time.",
          "To meet legal obligations and defend rights: art. 7, II and VI.",
        ],
        closing: [
          "We do not sell personal data, use it for advertising or make automated decisions that affect you. IRTC does not use your messages to train AI models.",
        ],
      },
      {
        id: "sharing",
        title: "Who we share it with",
        paragraphs: [
          "We use providers that process data on IRTC’s behalf, only for the purposes above:",
        ],
        items: [
          "Vercel: website hosting, technical logs, Web Analytics and Speed Insights.",
          "Resend: delivery of the emails sent through the form and Iris.",
          "Google Workspace: the mailbox that receives inquiries.",
          "OpenAI: language model and moderation for Iris messages. Conversations are sent without a storage request and may be retained by OpenAI for the period its rules set to prevent abuse.",
          "Google Analytics, through Google Tag Manager, and Metricool: visit measurement, only after you accept.",
        ],
        closing: [
          "We may also share data with authorities when the law or a court order requires it.",
        ],
      },
      {
        id: "international-transfer",
        title: "International transfers",
        paragraphs: [
          "These providers process data outside Brazil, mainly in the United States and the European Union. Transfers follow art. 33 of the LGPD, based on each provider’s contractual data protection clauses.",
        ],
      },
      {
        id: "retention",
        title: "How long we keep it",
        items: [
          "Form messages and drafts approved in Iris: up to 2 years after the last contact. If the conversation becomes a project, for the term of the contract and legal obligations.",
          "Iris conversation: IRTC does not record it. It stays only in the page open in your browser and disappears when you end it or close the page.",
          "Per-IP submission limits: in memory, for up to 24 hours.",
          "Technical logs and visit measurement: for the period set in each tool.",
          "Browser preferences: until you clear the site’s data.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies and browser storage",
        items: [
          "Necessary, always on: the site saves your theme, accessibility settings and measurement choice in the browser’s local storage. We do not set our own cookies.",
          "Cookieless measurement, always on: Vercel Web Analytics and Speed Insights count visits and measure performance in aggregate, without identifying you.",
          "Measurement with your consent: Google Analytics and Metricool may store cookies and identifiers in your browser. They only load if you accept the notice.",
        ],
        closing: [
          "You can change your choice at any time with the Cookie preferences button in the site footer.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        paragraphs: ["Under the LGPD (art. 18), you can ask for:"],
        items: [
          "confirmation that we process your data and access to it;",
          "correction of incomplete, inaccurate or outdated data;",
          "anonymization, blocking or deletion of unnecessary data or data processed in breach of the law;",
          "portability of your data to another provider;",
          "deletion of data processed on the basis of your consent;",
          "information about who we share your data with;",
          "withdrawal of consent and objection to processing based on legitimate interest.",
        ],
        closing: [
          `Send your request to ${email}. We reply within 15 days and may ask for information to confirm your identity. You can also file a complaint with Brazil’s [National Data Protection Authority (ANPD)](${anpd}).`,
        ],
      },
      {
        id: "security",
        title: "Security",
        paragraphs: [
          "The site uses HTTPS, security headers, submission limits and restricted access to the mailbox that receives inquiries. If an incident could bring you significant risk or harm, we will notify the affected people and the ANPD, as art. 48 of the LGPD requires.",
        ],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        paragraphs: [
          "We may update this policy when the site or the law changes. The date at the top of the page shows the version in force. The rules for using the site are in the [Terms of use](terms).",
        ],
      },
    ],
  },
  es: {
    breadcrumbLabel: "Estás en",
    breadcrumbHome: "Inicio",
    breadcrumbCurrent: "Política de privacidad",
    eyebrow: "Privacidad y LGPD",
    title: "Política de privacidad",
    intro:
      "Cómo el sitio de IRTC trata tus datos personales, para qué, con quién los comparte y cómo ejerces tus derechos según la Ley General de Protección de Datos de Brasil (LGPD, Ley 13.709/2018).",
    updatedLabel: "Actualizada el",
    contentsLabel: "En esta página",
    sections: [
      {
        id: "responsable",
        title: "Quién cuida tus datos",
        paragraphs: [
          `El responsable del tratamiento es ${controller}, que opera con la marca IRTC en Belém, Pará, Brasil.`,
          `El encargado de protección de datos es ${company.founder.name}. Para cualquier asunto de privacidad, escribe a ${email}.`,
        ],
      },
      {
        id: "datos",
        title: "Qué datos tratamos",
        items: [
          "Formulario de contacto: nombre, correo, empresa, teléfono (opcional), asunto y tu mensaje. Si aceptaste la medición de visitas y llegaste por un enlace de campaña, también el origen de la campaña.",
          "Iris, la asistente de IA: lo que escribes en la conversación y, si apruebas el borrador, el correo que indiques para la respuesta.",
          "Datos técnicos: dirección IP, navegador y hora de acceso, usados para seguridad, límite de envíos y registros del alojamiento.",
          "Medición de uso: páginas visitadas, origen de la visita y tipo de dispositivo.",
          "Preferencias guardadas en tu navegador: tema, ajustes de accesibilidad y tu elección sobre cookies.",
        ],
        closing: [
          "El sitio está pensado para empresas. No pedimos datos sensibles, como salud, religión o documentos personales. Evita escribirlos en el formulario o a Iris.",
        ],
      },
      {
        id: "finalidades",
        title: "Para qué los usamos y con qué base legal",
        items: [
          "Responder a tu consulta y conversar sobre un posible proyecto: pasos previos a un contrato, a tu pedido (art. 7, V), e interés legítimo (art. 7, IX).",
          "Organizar el contexto de tu desafío con Iris: pasos previos a un contrato, a tu pedido (art. 7, V).",
          "Proteger el sitio contra abuso y spam, con límites por dirección IP y moderación de los mensajes de Iris: interés legítimo (art. 7, IX).",
          "Medir visitas y rendimiento de forma agregada, sin cookies, con Vercel Web Analytics y Speed Insights: interés legítimo (art. 7, IX).",
          "Medir visitas y campañas con Google Analytics y Metricool: consentimiento (art. 7, I), que puedes retirar en cualquier momento.",
          "Cumplir obligaciones legales y defender derechos: art. 7, II y VI.",
        ],
        closing: [
          "No vendemos datos personales, no los usamos para publicidad ni tomamos decisiones automatizadas que te afecten. IRTC no usa tus mensajes para entrenar modelos de IA.",
        ],
      },
      {
        id: "comparticion",
        title: "Con quién los compartimos",
        paragraphs: [
          "Usamos proveedores que tratan datos en nombre de IRTC, solo para las finalidades anteriores:",
        ],
        items: [
          "Vercel: alojamiento del sitio, registros técnicos, Web Analytics y Speed Insights.",
          "Resend: entrega de los correos enviados por el formulario y por Iris.",
          "Google Workspace: buzón que recibe los contactos.",
          "OpenAI: modelo de lenguaje y moderación de los mensajes de Iris. Las conversaciones se envían sin solicitud de almacenamiento y OpenAI puede conservarlas durante el plazo que fijan sus reglas para prevenir abusos.",
          "Google Analytics, mediante Google Tag Manager, y Metricool: medición de visitas, solo después de tu aceptación.",
        ],
        closing: [
          "También podemos compartir datos con autoridades cuando la ley o una orden judicial lo exijan.",
        ],
      },
      {
        id: "transferencia-internacional",
        title: "Transferencia internacional",
        paragraphs: [
          "Estos proveedores tratan datos fuera de Brasil, principalmente en Estados Unidos y la Unión Europea. La transferencia sigue el art. 33 de la LGPD, con base en las cláusulas contractuales de protección de datos de cada proveedor.",
        ],
      },
      {
        id: "conservacion",
        title: "Cuánto tiempo los guardamos",
        items: [
          "Mensajes del formulario y borradores aprobados en Iris: hasta 2 años después del último contacto. Si la conversación se convierte en proyecto, durante el contrato y las obligaciones legales.",
          "Conversación con Iris: IRTC no la graba. Queda solo en la página abierta en tu navegador y desaparece cuando la terminas o cierras la página.",
          "Límites de envío por dirección IP: en memoria, hasta 24 horas.",
          "Registros técnicos y medición de visitas: durante el plazo configurado en cada herramienta.",
          "Preferencias en el navegador: hasta que borres los datos del sitio.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies y almacenamiento en el navegador",
        items: [
          "Necesarios, siempre activos: el sitio guarda en el almacenamiento local del navegador el tema, los ajustes de accesibilidad y tu elección sobre la medición. No usamos cookies propias.",
          "Medición sin cookies, siempre activa: Vercel Web Analytics y Speed Insights cuentan visitas y miden el rendimiento de forma agregada, sin identificarte.",
          "Medición con tu aceptación: Google Analytics y Metricool pueden guardar cookies e identificadores en el navegador. Solo se cargan si aceptas el aviso.",
        ],
        closing: [
          "Puedes cambiar tu elección en cualquier momento con el botón Preferencias de cookies, en el pie del sitio.",
        ],
      },
      {
        id: "derechos",
        title: "Tus derechos",
        paragraphs: ["Según la LGPD (art. 18), puedes pedir:"],
        items: [
          "confirmación de que tratamos tus datos y acceso a ellos;",
          "corrección de datos incompletos, inexactos o desactualizados;",
          "anonimización, bloqueo o eliminación de datos innecesarios o tratados en incumplimiento de la ley;",
          "portabilidad de los datos a otro proveedor;",
          "eliminación de los datos tratados con base en tu consentimiento;",
          "información sobre con quién compartimos tus datos;",
          "revocación del consentimiento y oposición a un tratamiento basado en interés legítimo.",
        ],
        closing: [
          `Envía tu solicitud a ${email}. Respondemos en hasta 15 días y podemos pedir información para confirmar tu identidad. También puedes reclamar ante la [Autoridad Nacional de Protección de Datos de Brasil (ANPD)](${anpd}).`,
        ],
      },
      {
        id: "seguridad",
        title: "Seguridad",
        paragraphs: [
          "El sitio usa HTTPS, cabeceras de seguridad, límites de envío y acceso restringido al buzón que recibe los contactos. Si un incidente pudiera causarte un riesgo o daño relevante, avisaremos a las personas afectadas y a la ANPD, como exige el art. 48 de la LGPD.",
        ],
      },
      {
        id: "cambios",
        title: "Cambios en esta política",
        paragraphs: [
          "Podemos actualizar esta política cuando cambien el sitio o la ley. La fecha al inicio de la página indica la versión vigente. Las reglas de uso del sitio están en los [Términos de uso](terms).",
        ],
      },
    ],
  },
};

const terms: Record<Locale, LegalCopy> = {
  "pt-BR": {
    breadcrumbLabel: "Você está em",
    breadcrumbHome: "Início",
    breadcrumbCurrent: "Termos de uso",
    eyebrow: "Regras do site",
    title: "Termos de uso",
    intro:
      "As regras para usar o site irtc.com.br, a Iris e o formulário de contato. Ao usar o site, você concorda com estes termos.",
    updatedLabel: "Atualizados em",
    contentsLabel: "Nesta página",
    sections: [
      {
        id: "quem-somos",
        title: "Quem mantém o site",
        paragraphs: [
          `O site é mantido pela ${controller}, que atua com a marca IRTC. Contato: ${email}.`,
        ],
      },
      {
        id: "conteudo",
        title: "O que o site oferece",
        paragraphs: [
          "O site apresenta a IRTC e seus serviços. Os textos são informativos e não são proposta comercial. Escopo, preço e prazo só valem quando estiverem numa proposta ou contrato escrito.",
          "Os exemplos de uso são ilustrativos e não representam resultado garantido nem case de cliente, salvo quando indicado.",
        ],
      },
      {
        id: "iris",
        title: "Iris, a assistente de IA",
        items: [
          "A Iris usa inteligência artificial e pode errar. As respostas não são aconselhamento técnico, jurídico ou financeiro.",
          "O rascunho que ela monta é um ponto de partida para a conversa com a IRTC. Ele não cria compromisso comercial.",
          "Não escreva dados sensíveis, senhas, informações confidenciais ou dados de terceiros sem autorização.",
          "Mensagens fora do escopo ou que tentem burlar as regras da Iris podem ser recusadas.",
        ],
      },
      {
        id: "uso-permitido",
        title: "Uso permitido",
        paragraphs: ["Ao usar o site, você não deve:"],
        items: [
          "tentar contornar a segurança, sobrecarregar o site ou acessar áreas restritas;",
          "enviar spam, conteúdo ilícito ou dados falsos pelo formulário ou pela Iris;",
          "usar robôs para coletar o conteúdo em massa ou para treinar modelos de IA, fora do que o robots.txt permite.",
        ],
        closing: ["Podemos bloquear o acesso de quem descumprir estas regras."],
      },
      {
        id: "propriedade-intelectual",
        title: "Propriedade intelectual",
        paragraphs: [
          "A marca IRTC, o logo, os textos, as imagens e o código do site pertencem à IRTC ou a quem a autorizou a usá-los. Você pode citar trechos com link para a página de origem. Outros usos precisam de autorização por escrito.",
        ],
      },
      {
        id: "links",
        title: "Links para outros sites",
        paragraphs: [
          "O site tem links para serviços de terceiros, como o LinkedIn. A IRTC não controla esses sites e não responde pelo conteúdo nem pelas práticas de privacidade deles.",
        ],
      },
      {
        id: "responsabilidade",
        title: "Disponibilidade e responsabilidade",
        paragraphs: [
          "Mantemos o site com cuidado, mas ele pode ficar fora do ar, ter erros ou mudar sem aviso. Nada nestes termos limita direitos que a lei garante a você.",
        ],
      },
      {
        id: "privacidade",
        title: "Privacidade",
        paragraphs: [
          "O tratamento dos seus dados pessoais está descrito na [Política de privacidade](privacy).",
        ],
      },
      {
        id: "alteracoes",
        title: "Mudanças e lei aplicável",
        paragraphs: [
          "Podemos atualizar estes termos. A data no topo da página indica a versão em vigor. Estes termos seguem a lei brasileira.",
        ],
      },
    ],
  },
  en: {
    breadcrumbLabel: "You are here",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Terms of use",
    eyebrow: "Site rules",
    title: "Terms of use",
    intro:
      "The rules for using irtc.com.br, Iris and the contact form. By using the site, you agree to these terms.",
    updatedLabel: "Updated on",
    contentsLabel: "On this page",
    sections: [
      {
        id: "who-we-are",
        title: "Who runs the site",
        paragraphs: [
          `The site is run by ${controller}, which operates under the IRTC brand. Contact: ${email}.`,
        ],
      },
      {
        id: "content",
        title: "What the site offers",
        paragraphs: [
          "The site presents IRTC and its services. The texts are informational and are not a commercial proposal. Scope, price and timeline only apply when set out in a written proposal or contract.",
          "Usage examples are illustrative and do not represent a guaranteed result or a client case, unless stated.",
        ],
      },
      {
        id: "iris",
        title: "Iris, the AI assistant",
        items: [
          "Iris uses artificial intelligence and can make mistakes. Its answers are not technical, legal or financial advice.",
          "The draft it builds is a starting point for the conversation with IRTC. It creates no commercial commitment.",
          "Do not write sensitive data, passwords, confidential information or other people’s data without authorization.",
          "Messages outside its scope or that try to get around Iris’s rules may be refused.",
        ],
      },
      {
        id: "acceptable-use",
        title: "Acceptable use",
        paragraphs: ["When using the site, you must not:"],
        items: [
          "try to bypass security, overload the site or access restricted areas;",
          "send spam, unlawful content or false data through the form or Iris;",
          "use bots to collect content in bulk or to train AI models, beyond what robots.txt allows.",
        ],
        closing: ["We may block access for anyone who breaks these rules."],
      },
      {
        id: "intellectual-property",
        title: "Intellectual property",
        paragraphs: [
          "The IRTC brand, logo, texts, images and site code belong to IRTC or to whoever authorized it to use them. You may quote excerpts with a link to the source page. Other uses need written permission.",
        ],
      },
      {
        id: "links",
        title: "Links to other sites",
        paragraphs: [
          "The site links to third-party services such as LinkedIn. IRTC does not control those sites and is not responsible for their content or privacy practices.",
        ],
      },
      {
        id: "liability",
        title: "Availability and liability",
        paragraphs: [
          "We maintain the site with care, but it may be unavailable, contain errors or change without notice. Nothing in these terms limits rights the law grants you.",
        ],
      },
      {
        id: "privacy",
        title: "Privacy",
        paragraphs: [
          "How we handle your personal data is described in the [Privacy policy](privacy).",
        ],
      },
      {
        id: "changes",
        title: "Changes and governing law",
        paragraphs: [
          "We may update these terms. The date at the top of the page shows the version in force. These terms are governed by Brazilian law.",
        ],
      },
    ],
  },
  es: {
    breadcrumbLabel: "Estás en",
    breadcrumbHome: "Inicio",
    breadcrumbCurrent: "Términos de uso",
    eyebrow: "Reglas del sitio",
    title: "Términos de uso",
    intro:
      "Las reglas para usar irtc.com.br, Iris y el formulario de contacto. Al usar el sitio, aceptas estos términos.",
    updatedLabel: "Actualizados el",
    contentsLabel: "En esta página",
    sections: [
      {
        id: "quienes-somos",
        title: "Quién mantiene el sitio",
        paragraphs: [
          `El sitio lo mantiene ${controller}, que opera con la marca IRTC. Contacto: ${email}.`,
        ],
      },
      {
        id: "contenido",
        title: "Qué ofrece el sitio",
        paragraphs: [
          "El sitio presenta a IRTC y sus servicios. Los textos son informativos y no son una propuesta comercial. Alcance, precio y plazo solo valen cuando constan en una propuesta o contrato escrito.",
          "Los ejemplos de uso son ilustrativos y no representan un resultado garantizado ni un caso de cliente, salvo que se indique.",
        ],
      },
      {
        id: "iris",
        title: "Iris, la asistente de IA",
        items: [
          "Iris usa inteligencia artificial y puede equivocarse. Sus respuestas no son asesoramiento técnico, jurídico ni financiero.",
          "El borrador que arma es un punto de partida para la conversación con IRTC. No crea ningún compromiso comercial.",
          "No escribas datos sensibles, contraseñas, información confidencial ni datos de terceros sin autorización.",
          "Los mensajes fuera de su alcance o que intenten saltarse las reglas de Iris pueden ser rechazados.",
        ],
      },
      {
        id: "uso-permitido",
        title: "Uso permitido",
        paragraphs: ["Al usar el sitio, no debes:"],
        items: [
          "intentar eludir la seguridad, sobrecargar el sitio o acceder a áreas restringidas;",
          "enviar spam, contenido ilícito o datos falsos por el formulario o por Iris;",
          "usar robots para recopilar el contenido de forma masiva o para entrenar modelos de IA, más allá de lo que permite el robots.txt.",
        ],
        closing: ["Podemos bloquear el acceso de quien incumpla estas reglas."],
      },
      {
        id: "propiedad-intelectual",
        title: "Propiedad intelectual",
        paragraphs: [
          "La marca IRTC, el logo, los textos, las imágenes y el código del sitio pertenecen a IRTC o a quien la autorizó a usarlos. Puedes citar fragmentos con un enlace a la página de origen. Otros usos requieren autorización por escrito.",
        ],
      },
      {
        id: "enlaces",
        title: "Enlaces a otros sitios",
        paragraphs: [
          "El sitio enlaza servicios de terceros, como LinkedIn. IRTC no controla esos sitios y no responde por su contenido ni por sus prácticas de privacidad.",
        ],
      },
      {
        id: "responsabilidad",
        title: "Disponibilidad y responsabilidad",
        paragraphs: [
          "Mantenemos el sitio con cuidado, pero puede quedar fuera de servicio, tener errores o cambiar sin aviso. Nada en estos términos limita los derechos que la ley te garantiza.",
        ],
      },
      {
        id: "privacidad",
        title: "Privacidad",
        paragraphs: [
          "El tratamiento de tus datos personales se describe en la [Política de privacidad](privacy).",
        ],
      },
      {
        id: "cambios",
        title: "Cambios y ley aplicable",
        paragraphs: [
          "Podemos actualizar estos términos. La fecha al inicio de la página indica la versión vigente. Estos términos se rigen por la ley brasileña.",
        ],
      },
    ],
  },
};

export const legalCopy: Record<LegalPage, Record<Locale, LegalCopy>> = {
  privacy,
  terms,
};

export function formatLegalDate(locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${legalUpdatedAt}T00:00:00Z`));
}

export type RichPart =
  | { type: "text"; text: string }
  | { type: "link"; label: string; target: string };

export function richParts(text: string): RichPart[] {
  const parts: RichPart[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;

  for (const match of text.matchAll(pattern)) {
    if (match.index > last)
      parts.push({ type: "text", text: text.slice(last, match.index) });
    parts.push({ type: "link", label: match[1], target: match[2] });
    last = match.index + match[0].length;
  }

  if (last < text.length) parts.push({ type: "text", text: text.slice(last) });
  return parts;
}

export function legalHref(target: string, locale: Locale) {
  const [page, anchor] = target.split("#");
  if (page !== "privacy" && page !== "terms") return target;
  const path = pagePath(locale, page);
  return anchor ? `${path}#${anchor}` : path;
}
