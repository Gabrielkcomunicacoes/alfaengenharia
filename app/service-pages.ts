import { services } from "./site-content";

type ServiceId = (typeof services)[number]["id"];

// Conteúdo das páginas individuais de serviço (/servicos/[slug]).
// Os textos descrevem as atividades já informadas pela empresa; revisar com a equipe técnica.
export const servicePages: Record<
  ServiceId,
  {
    seoTitle: string;
    seoDescription: string;
    bannerLead: string;
    intro: string[];
    activitiesTitle: string;
    activities: { title: string; description: string }[];
    forWhomTitle: string;
    forWhom: string[];
    howTitle: string;
    how: { title: string; description: string }[];
    galleryId: string[];
    galleryTitle: string;
    galleryIntro: string;
    faq: { question: string; answer: string }[];
  }
> = {
  predial: {
    seoTitle: "Manutenção predial em Manaus | Alfa Engenharia",
    seoDescription:
      "Manutenção predial para empresas em Manaus e no interior do Amazonas: conservação de edificações, pintura e lavagem de fachadas, obras civis e reformas, com coordenação técnica.",
    bannerLead:
      "Conservação e recuperação de edificações, com coordenação técnica e contratos definidos conforme a necessidade da sua empresa.",
    intro: [
      "A manutenção predial mantém a estrutura da empresa segura, funcional e bem apresentada. A Alfa atua na conservação e na recuperação de edificações, com serviços civis, pintura e lavagem de fachadas, e acompanha cada frente de trabalho com engenheiro e encarregado.",
      "O atendimento pode ser recorrente, por meio de contrato de manutenção, ou pontual, para uma demanda específica. Em ambos os casos, a avaliação da edificação orienta o escopo e a proposta.",
    ],
    activitiesTitle: "O que a Alfa executa",
    activities: [
      {
        title: "Limpeza de fachadas",
        description:
          "Limpeza de fachadas de galpões e edificações, com acesso por plataforma elevatória.",
      },
      {
        title: "Obras civis e reformas",
        description:
          "Obras de pequeno e médio porte e reformas em alvenaria, com acompanhamento técnico da execução.",
      },
      {
        title: "Pintura e lavagem de fachadas",
        description:
          "Pintura predial e industrial e lavagem de fachadas, inclusive em altura, com plataforma elevatória.",
      },
      {
        title: "Paredes e forros em drywall",
        description:
          "Execução de paredes e forros em drywall para adequação e divisão de ambientes.",
      },
      {
        title: "Instalações e infraestrutura",
        description:
          "Serviços em instalações hidráulicas, dutos e tubulações aparentes e demais infraestruturas da edificação.",
      },
      {
        title: "Corrimãos e guarda-corpos",
        description:
          "Confecção e instalação de corrimãos e guarda-corpos, com serralheria e soldagem.",
      },
      {
        title: "Visitas e laudos técnicos",
        description:
          "Visitas técnicas e laudos voltados a obras de engenharia, mediante avaliação do escopo solicitado.",
      },
    ],
    forWhomTitle: "Para quem é",
    forWhom: [
      "Empresas e indústrias que precisam manter a edificação em boas condições de uso.",
      "Condomínios empresariais e galpões com fachadas e áreas que pedem conservação periódica.",
      "Equipes que buscam um único fornecedor com responsabilidade técnica sobre as intervenções.",
    ],
    howTitle: "Como funciona",
    how: [
      {
        title: "Contato e visita técnica",
        description:
          "Você apresenta a demanda e a equipe visita a edificação para levantar as informações necessárias.",
      },
      {
        title: "Proposta e escopo",
        description:
          "O orçamento é elaborado conforme o escopo, definindo se a contratação será recorrente ou pontual.",
      },
      {
        title: "Execução coordenada",
        description:
          "Engenheiro e encarregado coordenam a obra, com atenção à segurança e aos prazos combinados.",
      },
    ],
    galleryId: [
      "manutencao-fachada",
      "servicos-fachada",
      "trabalho-fachada-altura",
      "infraestrutura-predial",
      "instalacoes-hidraulicas",
    ],
    galleryTitle: "Manutenção predial em campo.",
    galleryIntro:
      "Registros de serviços em fachadas e infraestrutura executados pela Alfa. Selecione uma foto para ver os detalhes.",
    faq: [
      {
        question: "A manutenção predial pode ser contratada de forma recorrente?",
        answer:
          "Sim. Os contratos de manutenção são definidos conforme as necessidades da empresa e as características da estrutura, com serviços e condições combinados na proposta.",
      },
      {
        question: "É possível contratar apenas um serviço, como pintura de fachada?",
        answer:
          "Sim. Serviços pontuais também são atendidos. A avaliação da demanda orienta o escopo e o orçamento.",
      },
      {
        question: "A Alfa atende fora de Manaus?",
        answer:
          "Sim. A Alfa atende empresas em Manaus e no interior do Amazonas. Informe a localização no primeiro contato.",
      },
    ],
  },
  incendio: {
    seoTitle: "Manutenção de sistemas de combate a incêndio em Manaus | Alfa Engenharia",
    seoDescription:
      "Manutenção, inspeções e testes em sistemas de combate a incêndio e casas de bombas, com equipe que inclui especialista em Segurança Contra Incêndio e Pânico. Manaus e interior do Amazonas.",
    bannerLead:
      "Manutenção, inspeções e testes em sistemas de combate a incêndio, com especialista em Segurança Contra Incêndio e Pânico na equipe.",
    intro: [
      "O sistema de combate a incêndio precisa estar pronto para funcionar quando for necessário. A Alfa realiza a manutenção desses sistemas, com serviços em casas de bombas, inspeções e testes, conforme a demanda e o escopo contratado.",
      "A equipe técnica inclui engenheiro especialista em Engenharia de Segurança Contra Incêndio e Pânico, e as características do sistema orientam as atividades de manutenção, inspeção e teste.",
    ],
    activitiesTitle: "O que a Alfa executa",
    activities: [
      {
        title: "Manutenção de casas de bombas",
        description:
          "Serviços em conjuntos motobomba, incluindo motor a diesel e motores elétricos, painéis de comando, tubulações e registros.",
      },
      {
        title: "Inspeções",
        description:
          "Inspeção das instalações com registro técnico das condições encontradas durante a visita.",
      },
      {
        title: "Testes de funcionamento semanais",
        description:
          "Teste de funcionamento do motor a diesel da casa de bombas e dos motores elétricos, avaliando ruído, temperatura e vibração.",
      },
      {
        title: "Testes nos detectores de fumaça",
        description:
          "Teste dos detectores de fumaça da edificação, com o encarregado acompanhando no projeto a localização de cada dispositivo.",
      },
      {
        title: "Verificação de reservatórios e combustível",
        description:
          "Conferência de itens de apoio, como o tanque de diesel do conjunto de bombeiro.",
      },
      {
        title: "Conferência de projeto",
        description:
          "Verificação do sistema em relação ao projeto, junto à central de alarme, hidrantes e abrigos de mangueiras.",
      },
    ],
    forWhomTitle: "Para quem é",
    forWhom: [
      "Empresas e indústrias que possuem casa de bombas e rede de hidrantes ou mangotinhos.",
      "Edificações que buscam um contrato recorrente de manutenção do sistema de incêndio.",
      "Gestores que precisam de registro técnico das inspeções e dos testes realizados.",
    ],
    howTitle: "Como funciona",
    how: [
      {
        title: "Contato e levantamento",
        description:
          "Informe a cidade e a necessidade de manutenção. A equipe levanta as características do sistema.",
      },
      {
        title: "Escopo e proposta",
        description:
          "As atividades de manutenção, inspeção e teste são definidas a partir das necessidades do sistema.",
      },
      {
        title: "Execução e registro",
        description:
          "A equipe executa os serviços com coordenação técnica e registra o que foi inspecionado e testado.",
      },
    ],
    galleryId: [
      "inspecao-casa-de-bombas",
      "manutencao-motor-diesel",
      "equipe-manutencao-bombas",
      "teste-motor-bomba",
      "verificacao-tanque-diesel",
      "registro-inspecao-bombas",
      "conferencia-projeto-incendio",
    ],
    galleryTitle: "Sistemas de incêndio em campo.",
    galleryIntro:
      "Registros de manutenção, inspeção e teste em casas de bombas. Selecione uma foto para ver os detalhes.",
    faq: [
      {
        question: "A manutenção do sistema de incêndio é feita por contrato?",
        answer:
          "Sim. O contrato de manutenção em sistemas de combate a incêndio é uma das frentes prioritárias da Alfa, e o escopo é definido a partir das necessidades do sistema.",
      },
      {
        question: "Quem acompanha os serviços?",
        answer:
          "A equipe inclui engenheiro civil especialista em Engenharia de Segurança Contra Incêndio e Pânico, além do encarregado que coordena a execução.",
      },
      {
        question: "Preciso informar algo para solicitar uma proposta?",
        answer:
          "Informe a cidade e descreva, em linhas gerais, a necessidade de manutenção do sistema. Os detalhes técnicos são levantados com a equipe.",
      },
    ],
  },
  eletrica: {
    seoTitle: "Instalações elétricas para equipamentos em Manaus | Alfa Engenharia",
    seoDescription:
      "Instalação elétrica para equipamentos e manutenção elétrica para empresas em Manaus e no interior do Amazonas, com avaliação da demanda e definição do escopo técnico.",
    bannerLead:
      "Instalação elétrica para equipamentos, com avaliação da demanda e escopo técnico definido antes da execução.",
    intro: [
      "Equipamentos novos ou em manutenção dependem de uma instalação elétrica bem avaliada. A Alfa executa instalações elétricas para equipamentos e também realiza manutenção elétrica, sempre a partir do entendimento da demanda da empresa.",
      "Antes da execução, a equipe avalia a necessidade apresentada para definir o escopo técnico. A proposta considera as características do serviço solicitado.",
    ],
    activitiesTitle: "O que a Alfa executa",
    activities: [
      {
        title: "Instalação elétrica para equipamentos",
        description:
          "Instalação elétrica para equipamentos da empresa, com escopo técnico definido após a avaliação da demanda.",
      },
      {
        title: "Manutenção elétrica",
        description:
          "Serviços de manutenção elétrica conforme a necessidade apresentada pela empresa.",
      },
      {
        title: "Testes em motores elétricos",
        description:
          "Teste de funcionamento semanal em motores elétricos, avaliando ruído, temperatura e vibração.",
      },
      {
        title: "Integração com a manutenção mecânica",
        description:
          "Atuação conjunta com montagens e manutenção mecânica, como análise de vibração e testes de performance em motores.",
      },
    ],
    forWhomTitle: "Para quem é",
    forWhom: [
      "Empresas que vão instalar ou realocar equipamentos e precisam da parte elétrica executada.",
      "Operações que necessitam de manutenção elétrica em instalações existentes.",
      "Gestores que preferem um único fornecedor para as frentes elétrica, civil e mecânica.",
    ],
    howTitle: "Como funciona",
    how: [
      {
        title: "Contato",
        description:
          "Indique se a demanda envolve uma instalação ou uma manutenção e apresente o contexto do serviço.",
      },
      {
        title: "Avaliação e escopo",
        description:
          "A equipe avalia a necessidade e define o escopo técnico antes da execução.",
      },
      {
        title: "Proposta e execução",
        description:
          "O orçamento considera as características do serviço, e a execução é coordenada por engenheiro e encarregado.",
      },
    ],
    galleryId: ["teste-motor-bomba"],
    galleryTitle: "Serviços elétricos em campo.",
    galleryIntro:
      "Registro do teste de funcionamento em motor elétrico realizado pela equipe da Alfa. Selecione a foto para ver os detalhes.",
    faq: [
      {
        question: "A Alfa faz apenas instalação ou também manutenção elétrica?",
        answer:
          "Os dois. A instalação elétrica para equipamentos é uma frente prioritária, e a Alfa também executa manutenção elétrica.",
      },
      {
        question: "Preciso ter o projeto pronto?",
        answer:
          "Não necessariamente. A equipe avalia a demanda e define o escopo técnico antes da execução. Apresente o contexto do serviço no primeiro contato.",
      },
      {
        question: "A contratação é pontual?",
        answer:
          "Em geral, instalações são contratadas por projeto, com orçamento a partir da avaliação da necessidade.",
      },
    ],
  },
};

export function isServiceId(value: string): value is ServiceId {
  return value in servicePages;
}
