export type Project = {
  title: string;
  slug: string;
  summary: string;
  images: string[];
};

const format = (index: number) => String(index).padStart(2, "0");

export const mainImages = Array.from({ length: 25 }, (_, index) => `/main/main-${format(index + 1)}.svg`);

export const projects: Project[] = [
  {
    title: "Argentina / Brazil",
    slug: "argentina-brazil",
    summary: "Contrasts between Atlantic light and the pulse of Río de la Plata nights.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/argentina-brazil/argentina-brazil-${format(index + 1)}.svg`)
  },
  {
    title: "Chile",
    slug: "chile",
    summary: "From the Atacama’s glow to the icy blues of Patagonia’s glaciers.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/chile/chile-${format(index + 1)}.svg`)
  },
  {
    title: "Colombia",
    slug: "colombia",
    summary: "Bogotá’s skyline and Caribbean heat meet in vivid monochromes.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/colombia/colombia-${format(index + 1)}.svg`)
  },
  {
    title: "Cuba",
    slug: "cuba",
    summary: "Callejón de Hamel rhythms and Malecón sunsets in soft pastels.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/cuba/cuba-${format(index + 1)}.svg`)
  },
  {
    title: "Documento",
    slug: "documento",
    summary: "Intimate portraits documenting communities in transition.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/documento/documento-${format(index + 1)}.svg`)
  },
  {
    title: "Mexico",
    slug: "mexico",
    summary: "Neon nights in CDMX and sun-drenched Oaxaca afternoons.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/mexico/mexico-${format(index + 1)}.svg`)
  },
  {
    title: "Otros",
    slug: "otros",
    summary: "Experiments, commissions, and playful in-betweens from the road.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/otros/otros-${format(index + 1)}.svg`)
  },
  {
    title: "Perú",
    slug: "peru",
    summary: "Sacred Valley rituals and Lima’s Pacific haze in equal measure.",
    images: Array.from({ length: 6 }, (_, index) => `/projects/peru/peru-${format(index + 1)}.svg`)
  }
];
