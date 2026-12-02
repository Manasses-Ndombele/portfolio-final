export type Project = {
  name: string;
  description: string;
  cardImage: string;
  modalImage: string;
  link: string;
};
export const projects: Project[] = [
  {
    name: "Vanguard Advogados - Página de vendas",
    description:
      "Descrição completa do projeto 1. Substitua este texto pela descrição real do projeto.",
    cardImage: "/images/projeto1.webp",
    modalImage: "/images/projeto1.webp",
    link: "https://vanguardadvogados.vercel.app/",
  },
  {
    name: "Zelvora Dental - Site institucional",
    description:
      "Descrição completa do projeto 2. Substitua este texto pela descrição real do projeto.",
    cardImage: "/images/projeto2.webp",
    modalImage: "/images/projeto2.webp",
    link: "https://zelvoradental.vercel.app/",
  },
  {
    name: "Zeca Estofados - Catálogo online",
    description:
      "Descrição completa do projeto 3. Substitua este texto pela descrição real do projeto.",
    cardImage: "/images/projeto3.webp",
    modalImage: "/images/projeto3.webp",
    link: "https://zecaestofados.vercel.app/",
  },
];
