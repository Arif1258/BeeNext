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
        id: "infosys-sp-dse-assessment-1",
        title: "SP/DSE Assessment 1",
        description: "Specialist Programmer and Digital Specialist Engineer assessment patterns and coding tracks.",
        pdfFile: "Infosys_SP_DSE_Assessment.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-2",
        title: "SP/DSE Assessment 2",
        description: "Coding assessment questions on subarray differences, subset score maximization, and subsequence DP.",
        pdfFile: "Infosys_SP_DSE_Assessment_2.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-3",
        title: "SP/DSE Assessment 3",
        description: "Coding assessment questions on range LCM divisors, tree string matching, sequence profits, and binary path matching.",
        pdfFile: "Infosys_SP_DSE_Assessment_3.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-4",
        title: "SP/DSE Assessment 4",
        description: "Coding assessment questions on chair stacking, advertising slot optimization, songbird duet DP, and lily pad frog games.",
        pdfFile: "Infosys_SP_DSE_Assessment_4.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-5",
        title: "SP/DSE Assessment 5",
        description: "Coding assessment questions on nurse shift rotation, strip cutting budget, maximum free coffees, and monomino grid tiling.",
        pdfFile: "Infosys_SP_DSE_Assessment_5.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-6",
        title: "SP/DSE Assessment 6",
        description: "Coding assessment questions on hanging clothes on a rope, hallway tiling, hedge trimming, and minimum cost snowplow path.",
        pdfFile: "Infosys_SP_DSE_Assessment_6.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-7",
        title: "SP/DSE Assessment 7",
        description: "Coding assessment questions on pastry buying rush, reactor strain stabilization, cake packing, and song partitioning.",
        pdfFile: "Infosys_SP_DSE_Assessment_7.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-8",
        title: "SP/DSE Assessment 8",
        description: "Coding assessment questions on serving coffee in a circular queue, student wait time, freelancer rest days, and secure locker codes.",
        pdfFile: "Infosys_SP_DSE_Assessment_8.pdf",
      },
      {
        id: "infosys-sp-dse-interview-1",
        title: "SP/DSE Interview Experience 1",
        description: "Live coding, DSA, SQL, Project, OOP, and System Design questions from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_1.pdf",
      },
      {
        id: "infosys-sp-dse-interview-2",
        title: "SP/DSE Interview Experience 2",
        description: "DSA, DBMS & SQL, Project ML, and AI & Machine Learning questions from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_2.pdf",
      },
      {
        id: "infosys-sp-dse-interview-3",
        title: "SP/DSE Interview Experience 3",
        description: "Wingspan live coding, DSA, DBMS & SQL, and JavaScript & React questions from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_3.pdf",
      },
      {
        id: "infosys-sp-dse-interview-4",
        title: "SP/DSE Interview Experience 4",
        description: "Wingspan live coding, DSA, React & REST theory, and SQL salary queries from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_4.pdf",
      },
      {
        id: "infosys-sp-dse-interview-5",
        title: "SP/DSE Interview Experience 5",
        description: "Wingspan live coding, DSA, SQL analytics, Cloud, AI, and JavaScript concurrency from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_5.pdf",
      },
      {
        id: "infosys-sp-dse-interview-6",
        title: "SP/DSE Interview Experience 6",
        description: "DSA round, SQL analytics, Core Java, DBMS, Computer Fundamentals, Generative AI, and Project Discussion.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_6.pdf",
      },
    ],
  },
];
