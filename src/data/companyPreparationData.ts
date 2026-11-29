export interface CompanyPreparationItem {
  id: string;
  title: string;
  pdfFile?: string;
  description?: string;
}

export interface CompanySection {
  id: string;
  companyName: string;
  order: number;
  description?: string;
  items: CompanyPreparationItem[];
}

export const COMPANY_PREPARATION_SECTIONS: CompanySection[] = [
  {
    id: "infosys",
    companyName: "Infosys",
    order: 1,
    description: "Infosys campus and off-campus recruitment rounds.",
    items: [
      {
        id: "infosys-sp-dse-assessment",
        title: "SP/DSE Assessment",
        description: "Specialist Programmer and Digital Specialist Engineer assessment patterns and coding tracks.",
        pdfFile: "Infosys_SP_DSE_Assessment.pdf",
      },
      {
        id: "infosys-sp-dse-interview",
        title: "SP/DSE Interview",
        description: "Specialist Programmer and Digital Specialist Engineer technical coding and interview preparation.",
      },
    ],
  },
];
