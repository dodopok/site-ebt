import { MobileFaqSection } from "./MobileFaqSection";

export interface IFaqSectionProps {}

export const FaqSection = (props: IFaqSectionProps) => {
  return <MobileFaqSection />;
};

export const FAQData: IFAQItem[] = [
  {
    question: "SOBRE A EBT",
    answer: `O que é a EBT?
    A EBT é uma escola online com cursos livres de teologia, feitos para iniciantes — líderes ou
    membros. O conteúdo é bíblico, acessível e com linguagem clara.
    Preciso ser pastor ou ter formação teológica para participar?
    Não. A EBT é para qualquer pessoa interessada em aprender teologia de forma simples e
    profunda.
    A EBT é ligada a alguma denominação?
    Não. Nosso conteúdo é cristão, evangélico e interdenominacional.`,
  },
  {
    question: "CONTEÚDO E FUNCIONAMENTO",
    answer: ` O que está incluído no curso?
    Mais de 130 horas de aulas divididas por temas como Teologia Simples, Panorama do AT e NT,
    Doutrina, Bibliologia, Espiritualidade Cristã, entre outros.
    As aulas são ao vivo ou gravadas?
    São todas gravadas. Você estuda no seu ritmo, quando e onde quiser.
Por quanto tempo terei acesso ao curso?
    No plano mensal, você tem acesso enquanto a assinatura estiver ativa.
Tem plano vitalício?
    Não. O acesso está disponível enquanto a assinatura mensal estiver ativa.`,
  },
  {
    question: "PLANO E VALOR",
    answer: `Qual é o plano disponível?
    Mensal: R$69,00/mês, renovação automática, sem fidelidade.
O que está incluído no plano mensal?
    Todos os cursos disponíveis, materiais complementares, acesso online e imediato,
    módulos novos a cada 3 meses e grupo no WhatsApp para informações.`,
  },
  {
    question: "CERTIFICADO",
    answer: `O plano mensal oferece certificado?
    O plano mensal não inclui certificado digital.`,
  },
  {
    question: "ACESSO E SUPORTE",
    answer:
       `Como acesso as aulas depois da compra?
        Você recebe um e-mail com os dados de acesso e entra na plataforma da EBT. Pode assistir no
        navegador ou no aplicativo (se disponível).
Posso estudar pelo celular?
        Sim. As aulas são compatíveis com celular, tablet e computador.
        Tive problemas com acesso. Como falo com o suporte?
        Você pode nos chamar pelo WhatsApp +55 47 98895-8800 ou e-mail contato@bibotalk.com 
       que ajudamos você rapidamente.`,
  },
  {
    question: "CONTEÚDO DETALHADO (EM BREVE NA EMENTA DO SITE)",
    answer:
      `Onde vejo os módulos e temas detalhados?
Você pode consultar a ementa completa no site da EBT. Se quiser, te envio o link direto.`,
  },
  
];

export interface IFAQItem {
  question: string;
  answer: string;
}
