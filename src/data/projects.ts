import type { ProjectItem } from "../types/project";

export const projects: ProjectItem[] = [
  {
    title: "VERO Assistência",
    description:
      "De um projeto autoral a uma solução em uso por um cliente de assistência técnica.",
    category: "Gestão para assistência técnica",
    status: "Em uso por cliente",
    imageUrl: "/nexa.png",
    imageNote: "Captura da versão inicial, ainda com a marca Nexa.",
    techs: ["React", "TypeScript", "Supabase"],
  },
  {
    title: "SR Bolsas Femininas",
    description:
      "Catálogo de bolsas e acessórios, com gestão de estoque e pedidos pelo WhatsApp.",
    category: "Catálogo digital",
    status: "Projeto autoral",
    imageUrl: "/sr-bolsas.png",
    liveUrl: "https://sr-bolsas-femininas.vercel.app/",
    techs: ["React", "TypeScript", "Supabase"],
  },
  {
    title: "Simplesmente Amor Eventos",
    description:
      "Uma apresentação digital para uma empresa real de eventos e cerimônias.",
    category: "Site para eventos",
    status: "Projeto autoral",
    imageUrl: "/simplesmente-amor.png",
    liveUrl: "https://simplesmenteamor-page.vercel.app",
    techs: ["React", "TypeScript", "Supabase"],
  },
  {
    title: "KLC Guinchos",
    description:
      "Site de serviços de guincho com contato pelo WhatsApp. Identidade em transição para KLC.",
    category: "Site para prestador de serviços",
    status: "Projeto autoral",
    imageUrl: "/buldogue.png",
    imageNote: "Captura e demonstração com a marca anterior, Buldogue.",
    liveUrl: "https://buldogue-guincho.vercel.app/",
    linkLabel: "Ver versão anterior",
    techs: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Salões e barbearias",
    description:
      "Protótipo para apresentar profissionais, serviços e explorar o agendamento de horários.",
    category: "Agendamento de serviços",
    status: "Protótipo",
    imageUrl: "/saloes.png",
    techs: ["React", "TypeScript", "Supabase"],
  },
];
