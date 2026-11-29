export type ProjectCategory = 'apps' | 'nlp' | 'pipelines';

export interface ProjectItem {
  id: string;
  name: string;
  repoName: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  categoryLabel: string;
  language: string;
  year: string;
  image: string | null;
  imageAlt: string;
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  liveUrl: string | null;
  liveLabel: string | null;
  repoUrl: string;
  featured?: boolean;
}

export type PublicationGroup = 'published' | 'talks';

export interface PublicationItem {
  group: PublicationGroup;
  year: string;
  type: string;
  venue: string;
  title: string;
  authors: Array<string | { me: string }>;
  url: string | null;
  urlLabel: string | null;
}

export const SUBSTACK_URL = 'https://substack.com/@shihyiwinniehsiung';
export const SUBSTACK_HANDLE = '@shihyiwinniehsiung';
// Set VITE_FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/your-form-id) to connect live Formspree submissions
export const NEWSLETTER_FORMSPREE_ENDPOINT =
  (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() || '';
export const CV_PDF_URL = '/assets/aistudio/CV_Shih-Yi_Hsiung_6caacf8a.pdf';
export const HERO_IMAGE_URL = '/assets/aistudio/hero-glycan-studio_846d7f15.jpg';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rxbench',
    name: 'RxBench — Pharmacy Pill ID & Study Game',
    repoName: 'Pharmacy-pill-id-game',
    category: 'apps',
    categoryLabel: 'Interactive Web App & PWA',
    language: 'JavaScript / React',
    year: '2026',
    image: '/assets/aistudio/rxbench-editorial_e7c1daa3.jpg',
    imageAlt:
      'Overhead view of a stainless steel pharmacy dispensing tray, optical magnifying loupe, and amber apothecary vial',
    shortDesc:
      'Medicine identification & pharmacology exam study game with 500 real NIH pill photos.',
    longDesc:
      'RxBench helps pharmacy students build visual and clinical recall across 500 real FDA medications using official NIH National Library of Medicine macro photographs. Missed pills automatically return more frequently through an error-weighted spaced-repetition deck.',
    highlights: [
      'Two-stage clinical recall: identify medication name, then verify clinical function',
      '500 real medications across 56 clinical drug classes and 6 organ systems',
      'Dual-side macro viewer with touch-drag 2.1× loupe magnification',
      'Installable Progressive Web App with offline caching for monographs and viewed photos',
    ],
    liveUrl: 'https://winnie-hsiung.github.io/Pharmacy-pill-id-game/',
    liveLabel: 'Play Live App ↗',
    repoUrl: 'https://github.com/Winnie-Hsiung/Pharmacy-pill-id-game',
    featured: true,
  },
  {
    id: 'glycovir-app',
    name: 'glycovir-app',
    repoName: 'glycovir-app',
    category: 'apps',
    secondaryCategories: ['nlp'],
    categoryLabel: 'Web App & PWA · Glycoinformatics',
    language: 'Web App & PWA',
    year: '2026',
    image: '/assets/aistudio/glycovir-editorial_09f56a4b.jpg',
    imageAlt:
      'Scientific drafting illustration of polysaccharide branching rings and viral icosahedral geometry',
    shortDesc:
      'Glycan structure annotation from literature. Combined with keyword search on PubMed and PMC.',
    longDesc:
      'An interactive Web App & Progressive Web App for glycan structure annotation directly from biomedical literature, combined with unified keyword search across PubMed and PubMed Central (PMC) to accelerate glycoscience curation and discovery.',
    highlights: [
      'Glycan structure annotation directly from biomedical literature',
      'Combined keyword search across PubMed and PubMed Central (PMC)',
      'Installable Web App & Progressive Web App (PWA) for browser and mobile workflows',
      'Pairs with the GlycoVir-NER text-mining ecosystem on GitHub',
    ],
    liveUrl: 'https://winnie-hsiung.github.io/glycovir-app/',
    liveLabel: 'Launch Web App & PWA →',
    repoUrl: 'https://github.com/Winnie-Hsiung/glycovir-app',
  },
  {
    id: 'glycovir-ner',
    name: 'GlycoVir-NER',
    repoName: 'glycovir-ner',
    category: 'nlp',
    categoryLabel: 'Biomedical NLP',
    language: 'Python',
    year: '2026',
    image: null,
    imageAlt: '',
    shortDesc:
      'Named Entity Recognition model for glycan/polysaccharide and virus annotation on PubMed abstracts.',
    longDesc:
      'A specialized biomedical text-mining model engineered to recognize glycan, polysaccharide, and viral mentions within PubMed scientific literature, supporting downstream knowledge-graph extraction and glycoscience database curation.',
    highlights: [
      'Targets specialized polysaccharide and virology nomenclature underrepresented in general NER',
      'Designed for batch annotation workflows over PubMed abstracts',
      'MIT-licensed open research code in Python',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/glycovir-ner',
  },
  {
    id: 'phd-board',
    name: 'PhD & Postdoc Board',
    repoName: 'Phd-postdoc-board',
    category: 'apps',
    categoryLabel: 'Community Web App',
    language: 'JavaScript',
    year: '2026',
    image: '/assets/aistudio/phd-board-editorial_af3f3f0a.jpg',
    imageAlt:
      'Sunlit modern university research desk in Japan with bound scientific monographs and notebook',
    shortDesc:
      'A dedicated web board for sharing and discovering PhD and postdoctoral openings.',
    longDesc:
      'A lightweight, browser-accessible board created to help graduate students and early-career researchers share and track academic PhD and postdoctoral position announcements in one clean place.',
    highlights: [
      'Clean, fast web interface hosted directly on GitHub Pages',
      'Built for academic research communities and international applicants',
      'Zero sign-up friction for browsing posted opportunities',
    ],
    liveUrl: 'https://winnie-hsiung.github.io/Phd-postdoc-board/',
    liveLabel: 'Visit Live Board ↗',
    repoUrl: 'https://github.com/Winnie-Hsiung/Phd-postdoc-board',
  },
  {
    id: 'licorr',
    name: 'LiCoRR — IUPAC to Linear Code',
    repoName: 'LiCoRR_Linear-code-and-IUPAC-conversion',
    category: 'nlp',
    categoryLabel: 'Glycoinformatics',
    language: 'Python',
    year: '2025',
    image: null,
    imageAlt: '',
    shortDesc:
      'Converts glycan chemical structure representations from IUPAC format into Linear Code (LiCoRR).',
    longDesc:
      'A structural notation utility for glycoscience researchers that translates IUPAC-formatted carbohydrate sequences into compact Linear Code (LiCoRR) notation for interoperable database indexing and computational comparison.',
    highlights: [
      'Bridges standard IUPAC glycan nomenclature with Linear Code syntax',
      'Enables cleaner downstream harmonization across carbohydrate repositories',
      'MIT-licensed Python implementation',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/LiCoRR_Linear-code-and-IUPAC-conversion',
  },
  {
    id: 'pubannotation',
    name: 'PubAnnotation Batch Tools',
    repoName: 'PubAnnotation',
    category: 'nlp',
    categoryLabel: 'Biomedical NLP',
    language: 'Python',
    year: '2025',
    image: null,
    imageAlt: '',
    shortDesc:
      'Python scripts for automated batch literature annotation via PubAnnotation and PubDictionaries.',
    longDesc:
      'Reusable Python automation workflows for querying PubDictionaries and running large-scale biomedical corpus annotation through the PubAnnotation ecosystem.',
    highlights: [
      'Automates repetitive batch annotation jobs across biomedical text corpora',
      'Integrates directly with PubAnnotation & PubDictionaries APIs',
      'Apache-2.0 licensed open tooling',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/PubAnnotation',
  },
  {
    id: 'bio-db-org',
    name: 'Multi-Database Bioinformatics Organizer',
    repoName: 'Data-organization-NCBI-KEGG-UniProt-dbCAN-GlyCosmos',
    category: 'pipelines',
    categoryLabel: 'Bio-Data Pipeline',
    language: 'Python',
    year: '2025',
    image: null,
    imageAlt: '',
    shortDesc:
      'Python scripts to download, parse, and harmonize datasets across NCBI, KEGG, UniProt, dbCAN, and GlyCosmos.',
    longDesc:
      'A practical suite of Python utilities for downloading and structuring heterogeneous biological records across five major public bioinformatics and glycoinformatics databases.',
    highlights: [
      'Unifies acquisition across NCBI, KEGG, UniProt, dbCAN, and GlyCosmos',
      'Reduces manual preprocessing overhead before sequence or glycan analysis',
      'Apache-2.0 licensed Python scripts',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl:
      'https://github.com/Winnie-Hsiung/Data-organization-NCBI-KEGG-UniProt-dbCAN-GlyCosmos',
  },
  {
    id: 'gene-protein',
    name: 'Gene & Protein Analysis',
    repoName: 'Gene-Protein-Analysis',
    category: 'pipelines',
    categoryLabel: 'Bioinformatics',
    language: 'Python',
    year: '2025',
    image: null,
    imageAlt: '',
    shortDesc:
      'Python workflows for analyzing gene and protein datasets in biomedical research.',
    longDesc:
      'Collection of reproducible Python analysis routines tailored for processing, summarizing, and comparing gene and protein datasets.',
    highlights: [
      'Structured scripts for exploratory and comparative biomolecular analysis',
      'Built for transparent, reproducible manuscript data workflows',
      'MIT-licensed repository',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/Gene-Protein-Analysis',
  },
  {
    id: 'database-buildup',
    name: 'Database Buildup Utilities',
    repoName: 'Database-buildup',
    category: 'pipelines',
    categoryLabel: 'Data Engineering',
    language: 'Python',
    year: '2025',
    image: null,
    imageAlt: '',
    shortDesc:
      'Core Python scripts for constructing and maintaining structured biomedical research databases.',
    longDesc:
      'Foundational ETL and schema-preparation code used to assemble structured local and relational research databases from raw scientific files.',
    highlights: [
      'Clean ingestion and normalization helpers for scientific tables',
      'Pairs with MySQL and Python data workflows',
      'MIT-licensed repository',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/Database-buildup',
  },
  {
    id: 'sideproject-pyfun',
    name: 'Sideproject PyFun',
    repoName: 'Sideproject-Pyfun',
    category: 'pipelines',
    categoryLabel: 'Python Experiments',
    language: 'Python',
    year: '2025',
    image: null,
    imageAlt: '',
    shortDesc:
      'Sandbox of creative Python utilities, automation helpers, and experimental scripts.',
    longDesc:
      'An open notebook of small Python experiments, productivity scripts, and exploratory prototypes built outside formal lab pipelines.',
    highlights: [
      'Rapid prototyping and lightweight Python helpers',
      'MIT-licensed open playground',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/Sideproject-Pyfun',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    group: 'published',
    year: '2025',
    type: 'Journal Article · Accepted',
    venue: 'Glycobiology',
    title:
      'Meeting report on the 1st GlyCosmos Symposium & Jamboree — Community-driven expansion of glycan-binding molecules resources',
    authors: [
      'Nagai-Okatani, C., Hosoda, M., ',
      { me: 'Hsiung, W.' },
      ', Sato, T., Sakaue, H., Fuseya, S., Fukuda, E., Yamada, I., Aoki-Kinoshita, K. F., & Kuno, A.',
    ],
    url: 'https://scholar.google.com/scholar?q=Meeting+report+on+the+1st+GlyCosmos+Symposium+Jamboree+Glycobiology',
    urlLabel: 'Find Article ↗',
  },
  {
    group: 'published',
    year: '2025',
    type: 'Book Chapter · Accepted',
    venue: 'Functional Glycomics: A Review · CRC Press, Taylor & Francis Group',
    title:
      'Computational glycoscience: Advances in glycan data integration and analysis',
    authors: [
      { me: 'Hsiung, S. Y.' },
      ', Zappa, A., Akune-Taylor, Y., & Aoki-Kinoshita, K. F.',
    ],
    url: 'https://scholar.google.com/scholar?q=Computational+glycoscience+Advances+in+glycan+data+integration+and+analysis+Hsiung',
    urlLabel: 'Find Chapter ↗',
  },
  {
    group: 'published',
    year: '2023',
    type: 'Journal Article',
    venue: 'Carbohydrate Polymers',
    title:
      'Machine learning-based monosaccharide profiling for tissue-specific classification of Wolfiporia extensa samples',
    authors: [
      { me: 'Hsiung, S. Y.' },
      ', Deng, S. X., Li, J., Huang, S. Y., Liaw, C. K., Huang, S. Y., Wang, C. C., & Hsieh, Y. S. Y.',
    ],
    url: 'https://scholar.google.com/scholar?q=Machine+learning-based+monosaccharide+profiling+Wolfiporia+extensa+Carbohydrate+Polymers',
    urlLabel: 'Find Article ↗',
  },
  {
    group: 'published',
    year: '2023',
    type: 'Journal Article',
    venue: 'Planta, 257(2), 39',
    title:
      'Structures of the xyloglucans in the monocotyledon family Araceae (aroids)',
    authors: [
      { me: 'Hsiung, S. Y.' },
      ', Li, J., Imre, B., Kao, M. R., Liao, H. C., Wang, D., Chen, C. H., Liang, P. H., & Hsieh, Y. S. Y.',
    ],
    url: 'https://scholar.google.com/scholar?q=Structures+of+the+xyloglucans+in+the+monocotyledon+family+Araceae+Planta',
    urlLabel: 'Find Article ↗',
  },
  {
    group: 'published',
    year: '2022',
    type: 'Journal Article',
    venue: 'Carbohydrate Research, 521, 108662',
    title:
      'Structural compositions and biological activities of cell wall polysaccharides in the rhizome, stem, and leaf of Polygonatum odoratum (Mill.) Druce',
    authors: [
      'Li, J., ',
      { me: 'Hsiung, S. Y.' },
      ', Kao, M. R., Xing, X., Chang, S. C., Wang, D., Hsieh, P. Y., Liang, P. H., Zhu, Z., Cheng, T. J. R., Shie, J. J., Liou, J. P., Abbott, D. W., Kwon, S. W., & Hsieh, Y. S. Y.',
    ],
    url: 'https://scholar.google.com/scholar?q=Structural+compositions+and+biological+activities+Polygonatum+odoratum+Carbohydrate+Research+108662',
    urlLabel: 'Find Article ↗',
  },
  {
    group: 'published',
    year: '2020',
    type: 'Preprint',
    venue: 'Authorea · DOI 10.22541/au.158695564.48197695',
    title:
      'A morphological study of ultrastructure and macrostructure of living Quercus (oak) pollen from California using scanning electron microscope and light microscope',
    authors: [{ me: 'Hsiung, S.' }, ', Mander, L., Looy, C., & Prahlada, P.'],
    url: 'https://doi.org/10.22541/au.158695564.48197695',
    urlLabel: 'Read DOI ↗',
  },
  {
    group: 'talks',
    year: 'In Prep',
    type: 'Manuscript in Preparation',
    venue: 'Cell Wall Glycomics & Machine Learning',
    title:
      'Machine learning of xyloglucan structural profiles in the Gymnosperm and Angiosperm cell walls',
    authors: [{ me: 'Hsiung, S. Y.' }, ', Hsieh, Y. S. Y., et al.'],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: 'In Prep',
    type: 'Review Paper in Preparation',
    venue: 'Plant Polysaccharide Evolution',
    title: 'The Evolution and Diversity of Heteroxylans in Plantae',
    authors: ['Hsieh, Y. S. H., ', { me: 'Hsiung, S.' }, ', & Imre, B.'],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: 'In Prep',
    type: 'Manuscript in Preparation',
    venue: 'Paleoecology & Palynology',
    title:
      'Late Pleistocene pollen signal and vegetation changes based on data from Clear Lake, Northern California, USA',
    authors: [{ me: 'Hsiung, S.' }, ', & Looy, C.'],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: 'In Prep',
    type: 'Manuscript in Preparation',
    venue: 'Cretaceous Palynology',
    title: 'Mid-Cretaceous palynoflora from central Mid-Pacific Ocean',
    authors: [{ me: 'Hsiung, S.' }, ', Raymond, A., & Firth, J.'],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2026',
    type: 'Conference Poster',
    venue: '11th Charles Warren Workshop · Oxford, UK',
    title: 'Poster Presentation — 11th Charles Warren Workshop',
    authors: [{ me: 'Hsiung, S. Y.' }],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2026',
    type: 'Conference Poster',
    venue: 'Biocontrol Conference 2026',
    title: 'Poster Presentation — Biocontrol Conference 2026',
    authors: [{ me: 'Hsiung, S. Y.' }],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2026',
    type: 'Conference Poster',
    venue: 'CGS 2026 · Canadian Glycomics Symposium (Canadian Glycobiology)',
    title: 'Poster Presentation — CGS 2026 (Canadian Glycobiology)',
    authors: [{ me: 'Hsiung, S. Y.' }],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2025',
    type: 'Conference Poster',
    venue: 'SFG 2025 · Society for Glycobiology Annual Meeting · San Diego, CA, USA',
    title: 'Poster Presentation — SFG 2025',
    authors: [{ me: 'Hsiung, S. Y.' }],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2023',
    type: 'Conference Poster',
    venue: 'Glyco26 · 26th International Symposium on Glycoconjugates · Taipei, Taiwan',
    title: 'Poster Presentation — Glyco26',
    authors: [{ me: 'Hsiung, S. Y.' }],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2018',
    type: 'Invited Lecture',
    venue: 'Ohlone College · California, USA',
    title:
      'A morphological study of living and fossil Quercus (oak) pollen from California using scanning electron microscopy',
    authors: [{ me: 'Hsiung, S.' }],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2014',
    type: 'Oral Presentation & Newsletter',
    venue: 'GSA Annual Meeting (Vancouver) & The Jepson Globe, Vol. 24(2)',
    title:
      'Morphological study of living and fossil Quercus (oak) pollen & California plant and pollen type collection',
    authors: [{ me: 'Hsiung, S.' }, ', Mander, L., & Looy, C.'],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2013',
    type: 'Conference Talk & Poster',
    venue:
      'California Botanical Society (Berkeley) & Botanical Society of America (New Orleans)',
    title:
      'Signal of climate change during the last interglacial period from Clear Lake, California',
    authors: [{ me: 'Hsiung, S.' }],
    url: null,
    urlLabel: null,
  },
  {
    group: 'talks',
    year: '2011',
    type: 'Conference Poster',
    venue: 'Geological Society of America · San Francisco, USA',
    title:
      'Depositional model for the tepee buttes methane seeps — zoned and conical, or flat and patchy',
    authors: [
      'Hendricks, J. K., Gong, J., Jones, P., ',
      { me: 'Hsiung, S.' },
      ', Tao, K., Metz, C. L., Raymond, A., & Pope, M. C.',
    ],
    url: null,
    urlLabel: null,
  },
];
