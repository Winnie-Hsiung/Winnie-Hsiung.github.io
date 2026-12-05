const PROJECTS = [
  {
    id: 'rxbench',
    name: 'RxBench — Pharmacy Pill ID Game',
    repoName: 'Pharmacy-pill-id-game',
    category: 'apps',
    categoryLabel: 'Interactive Web App & PWA',
    language: 'JavaScript / React',
    year: '2026',
    image: './images/rxbench-editorial.jpg',
    imageAlt: 'Overhead view of a stainless steel pharmacy dispensing tray, optical magnifying loupe, and amber apothecary vial',
    shortDesc: 'Medicine identification & pharmacology exam study game with 500 real NIH pill photos.',
    longDesc:
      'RxBench helps pharmacy students build visual and clinical recall across 500 real FDA medications using official NIH National Library of Medicine macro photographs. Missed pills automatically return more frequently through an error-weighted spaced-repetition deck.',
    highlights: [
      '500 real medications across 56 clinical drug classes and 6 organ systems',
      'Dual-side macro viewer with touch-drag 2.1× loupe magnification',
      'Performance dashboard tracking overall accuracy, Name vs. Function split, and weakest pills',
      'Installable Progressive Web App with offline caching for monographs and viewed photos',
    ],
    liveUrl: 'https://winnie-hsiung.github.io/Pharmacy-pill-id-game/',
    liveLabel: 'Play Live App ↗',
    repoUrl: 'https://github.com/Winnie-Hsiung/Pharmacy-pill-id-game',
  },
  {
    id: 'plant-ms-app',
    name: 'Plant MS/MS Metabolomics App',
    repoName: 'Plant-MS-app',
    category: 'apps',
    categories: ['apps', 'pipelines'],
    categoryLabel: 'Local Desktop App & CLI · Metabolomics',
    language: 'Python',
    year: '2026',
    image: './images/plant-ms-editorial.jpg',
    imageAlt:
      'Pressed botanical leaf beside an amber borosilicate chromatography sample vial and a frosted teal glass prism casting a spectral calibration band on pale stone',
    shortDesc:
      '100% local, privacy-first desktop web app & CLI pipeline for LC-MS/MS metabolomics annotation of Thermo .raw, Waters .raw/, and .mzML data.',
    longDesc:
      'A 100% local, privacy-first desktop web app and headless CLI pipeline for plant LC-MS/MS metabolomics annotation. Binds strictly to 127.0.0.1 with zero cloud uploads, supporting Thermo Orbitrap/Q Exactive .raw, Waters Q-TOF .raw/ (with automatic LockMass removal), and .mzML files matched against GNPS2 (.mgf) and MassBank/MoNA (.msp) spectral libraries with interactive head-to-tail MS2 mirror plots.',
    highlights: [
      '100% local execution on 127.0.0.1 with zero-dependency Python 3.9+ quick start and optional matchms/matplotlib scoring & plots',
      'Multi-vendor support for Thermo .raw (ESI+/ESI−), Waters .raw/ (auto LockMass filtering), and pre-converted .mzML files',
      'Auto-loads GNPS2 .mgf & MassBank/MoNA .msp libraries with polarity matching, solvent blank subtraction, and feature deduplication',
      'Interactive browser UI with head-to-tail MS2 mirror plots and one-click export of CSVs & unknowns.mgf for SIRIUS / GNPS / MetFrag',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/Plant-MS-app',
  },
  {
    id: 'sdsgel-blot-quant',
    name: 'SDSGel Blot Quant',
    repoName: 'SDSGel-Blot-Quant',
    category: 'apps',
    categories: ['apps', 'pipelines'],
    categoryLabel: 'Interactive Web App · Protein Quantification',
    language: 'JavaScript',
    year: '2026',
    image: null,
    imageAlt: '',
    shortDesc:
      'Zero-dependency, offline-capable web app for SDS-PAGE (BSA standard curve) & Western blot protein quantification with raw-pixel densitometry.',
    longDesc:
      'A zero-dependency, offline-capable browser studio for quantifying unknown protein concentrations from SDS-PAGE gels (using BSA or custom protein standards) and comparing them side-by-side against Western blot immunodetection signals. Performs raw-pixel densitometry with flexible background subtraction, Linear/Forced-Zero/Quadratic standard curves, 1D band profiles, saturation detection, and CSV/JSON export.',
    highlights: [
      'Side-by-side SDS-PAGE & Western blot workspace supporting dark-on-light (Coomassie, Silver, Ponceau) and bright-on-dark (ECL, fluorescence) images',
      'Uniform-area band selection with ROI cloning, saturation pixel highlighting, 1D band profiles, and local perimeter background subtraction',
      'Linear, Forced-Zero, and Quadratic BSA standard curve fitting with R², concentration (mg/mL), and optional molarity (µM) readout',
      'Cross-panel Blot / SDS-PAGE signal ratio & normalized fold change, built-in synthetic demo mode, and one-click CSV/JSON export',
    ],
    liveUrl: 'https://winnie-hsiung.github.io/SDSGel-Blot-Quant/',
    liveLabel: 'Launch Web App ↗',
    repoUrl: 'https://github.com/Winnie-Hsiung/SDSGel-Blot-Quant',
  },
  {
    id: 'autoai-ml-generator',
    name: 'AutoAI 9-Model ML Analysis Generator',
    repoName: 'AutoAI-Machine-Learning-data-analysis-generator',
    category: 'apps',
    categories: ['apps', 'pipelines'],
    categoryLabel: 'Desktop & Web App · Machine Learning',
    language: 'Python / Streamlit',
    year: '2026',
    image: './images/autoai-ml-editorial.jpg',
    imageAlt: 'Nine frosted translucent glass geometric solids paired with precision brass calipers on pale alabaster stone',
    shortDesc:
      'Standalone macOS/Windows desktop app and Streamlit web app that runs automated tuning and cross-validation across 9 ML classification models from Excel/CSV data.',
    longDesc:
      'AutoAI 9-Model Machine Learning Analysis Generator lets researchers upload an Excel (.xlsx/.xls) or .csv datasheet, automatically run hyperparameter tuning and repeated stratified cross-validation across 9 ML classification models (XGBoost, Gradient Boosting, Random Forest, LDA, Logistic Regression, Extra Trees, Decision Tree, KNN, and SVM), view model comparison and feature importance charts, and export a formatted 4-sheet .xlsx report in English or Traditional Chinese.',
    highlights: [
      'Automated tuning & cross-validation across 9 classifiers (XGBoost, Gradient Boosting, Random Forest, LDA, Logistic Regression, Extra Trees, Decision Tree, KNN, SVM)',
      'Available as a live Streamlit web app and standalone macOS & Windows desktop builds',
      'Exports formatted 4-sheet Excel (.xlsx) reports with CV accuracy, AUC, overfitting gap, and best hyperparameters',
      'Bilingual English and Traditional Chinese (繁體中文) interface and report exports',
    ],
    liveUrl: 'https://autoai-ml-analysis-data-generator.streamlit.app/',
    liveLabel: 'Launch Web App ↗',
    repoUrl: 'https://github.com/Winnie-Hsiung/AutoAI-Machine-Learning-data-analysis-generator',
  },
  {
    id: 'phd-board',
    name: 'PhD & Postdoc Board',
    repoName: 'Phd-postdoc-board',
    category: 'apps',
    categoryLabel: 'Community Web App',
    language: 'JavaScript',
    year: '2026',
    image: './images/phd-board-editorial.jpg',
    imageAlt: 'Sunlit modern university research desk in Japan with bound scientific monographs and notebook',
    shortDesc: 'A dedicated web board for sharing and discovering PhD and postdoctoral openings.',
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
    id: 'glycovir-app',
    name: 'glycovir-app',
    repoName: 'glycovir-app',
    category: 'apps',
    categories: ['apps', 'nlp'],
    categoryLabel: 'Web App & PWA · Glycoinformatics',
    language: 'Web App & PWA',
    year: '2026',
    image: './images/glycovir-editorial.jpg',
    imageAlt: 'Scientific drafting illustration of polysaccharide branching rings and viral icosahedral geometry',
    shortDesc: 'Glycan structure annotation from literature. Combined with keyword search on PubMed and PMC.',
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
    shortDesc: 'Named Entity Recognition model for glycan/polysaccharide and virus annotation on PubMed abstracts.',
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
    id: 'licorr',
    name: 'LiCoRR — IUPAC to Linear Code',
    repoName: 'LiCoRR_Linear-code-and-IUPAC-conversion',
    category: 'nlp',
    categoryLabel: 'Glycoinformatics',
    language: 'Python',
    year: '2025',
    image: null,
    imageAlt: '',
    shortDesc: 'Converts glycan chemical structure representations from IUPAC format into Linear Code (LiCoRR).',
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
    shortDesc: 'Python scripts for automated batch literature annotation via PubAnnotation and PubDictionaries.',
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
    shortDesc: 'Python scripts to download, parse, and harmonize datasets across NCBI, KEGG, UniProt, dbCAN, and GlyCosmos.',
    longDesc:
      'A practical suite of Python utilities for downloading and structuring heterogeneous biological records across five major public bioinformatics and glycoinformatics databases.',
    highlights: [
      'Unifies acquisition across NCBI, KEGG, UniProt, dbCAN, and GlyCosmos',
      'Reduces manual preprocessing overhead before sequence or glycan analysis',
      'Apache-2.0 licensed Python scripts',
    ],
    liveUrl: null,
    liveLabel: null,
    repoUrl: 'https://github.com/Winnie-Hsiung/Data-organization-NCBI-KEGG-UniProt-dbCAN-GlyCosmos',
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
    shortDesc: 'Python workflows for analyzing gene and protein datasets in biomedical research.',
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
    shortDesc: 'Core Python scripts for constructing and maintaining structured biomedical research databases.',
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
    shortDesc: 'Sandbox of creative Python utilities, automation helpers, and experimental scripts.',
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

const PUBLICATIONS = [
  {
    group: 'published',
    year: '2026',
    type: 'Preprint',
    venue: 'bioRxiv · Plant Biology · DOI 10.64898/2026.12.03.771005',
    title:
      'Integrating Pollen Ultrastructure, Morphometric Analysis, and Machine Learning for Species-Level Classification of California Oaks',
    authors: [{ me: 'Hsiung, S.-Y.' }],
    url: 'https://doi.org/10.64898/2026.12.03.771005',
    urlLabel: 'Read DOI ↗',
  },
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
    title: 'Computational glycoscience: Advances in glycan data integration and analysis',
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
    title: 'Structures of the xyloglucans in the monocotyledon family Araceae (aroids)',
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
    venue: 'California Botanical Society (Berkeley) & Botanical Society of America (New Orleans)',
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

const repoListEl = document.getElementById('repo-list');
const repoCountEl = document.getElementById('repo-count');
const filterTabs = Array.from(document.querySelectorAll('.filter-tab[data-filter]'));
const featuredCards = Array.from(document.querySelectorAll('#featured-grid .project-card'));

const pubListEl = document.getElementById('pub-list');
const pubTabs = Array.from(document.querySelectorAll('.pub-tab[data-pub-filter]'));

const modalEl = document.getElementById('project-modal');
const modalMediaEl = document.getElementById('modal-media');
const modalImgEl = document.getElementById('modal-img');
const modalMetaEl = document.getElementById('modal-meta');
const modalTitleEl = document.getElementById('modal-title');
const modalDescEl = document.getElementById('modal-desc');
const modalDetailsEl = document.getElementById('modal-details');
const modalActionsEl = document.getElementById('modal-actions');
const modalCloseBtn = document.getElementById('modal-close');

let lastFocusedEl = null;

function createMetaNode(items) {
  const frag = document.createDocumentFragment();
  items.forEach((item, idx) => {
    if (idx > 0) {
      const sep = document.createElement('span');
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';
      frag.appendChild(sep);
    }
    const span = document.createElement('span');
    if (item.mono) span.className = 'mono';
    span.textContent = item.text;
    frag.appendChild(span);
  });
  return frag;
}

function renderRepoIndex(activeFilter = 'all') {
  const visible =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) =>
          Array.isArray(p.categories)
            ? p.categories.includes(activeFilter)
            : p.category === activeFilter
        );

  repoCountEl.textContent = `${visible.length} ${visible.length === 1 ? 'repository' : 'repositories'}`;
  repoListEl.textContent = '';

  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'No repositories match this track.';
    repoListEl.appendChild(empty);
    return;
  }

  for (const project of visible) {
    const row = document.createElement('div');
    row.className = 'repo-row';

    const nameCol = document.createElement('div');
    nameCol.className = 'repo-name-col';

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'repo-name';
    titleBtn.style.textAlign = 'left';
    titleBtn.textContent = project.name;
    titleBtn.addEventListener('click', () => openProjectModal(project.id));

    const catEl = document.createElement('div');
    catEl.className = 'repo-cat';
    catEl.textContent = project.categoryLabel;

    nameCol.append(titleBtn, catEl);

    const descCol = document.createElement('div');
    descCol.className = 'repo-desc';
    descCol.textContent = project.shortDesc;

    const metaCol = document.createElement('div');
    metaCol.className = 'repo-meta-col';
    metaCol.textContent = `${project.language} · ${project.year}`;

    const linksCol = document.createElement('div');
    linksCol.className = 'repo-links';

    if (project.liveUrl) {
      const liveLink = document.createElement('a');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.className = 'card-action-btn';
      liveLink.textContent = 'Live ↗';
      linksCol.appendChild(liveLink);
    }

    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'card-action-muted';
    detailsBtn.textContent = 'Details';
    detailsBtn.addEventListener('click', () => openProjectModal(project.id));
    linksCol.appendChild(detailsBtn);

    const repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'card-action-muted';
    repoLink.textContent = 'GitHub ↗';
    linksCol.appendChild(repoLink);

    row.append(nameCol, descCol, metaCol, linksCol);
    repoListEl.appendChild(row);
  }
}

function renderPublications(activeFilter = 'published') {
  const visible =
    activeFilter === 'all'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.group === activeFilter);

  pubListEl.textContent = '';

  for (const pub of visible) {
    const item = document.createElement('article');
    item.className = 'pub-item';

    const yearEl = document.createElement('div');
    yearEl.className = 'pub-year';
    yearEl.textContent = pub.year;

    const bodyEl = document.createElement('div');
    bodyEl.className = 'pub-body';

    const kickerEl = document.createElement('div');
    kickerEl.className = 'pub-kicker';
    const typeSpan = document.createElement('span');
    typeSpan.textContent = pub.type;
    const sepSpan = document.createElement('span');
    sepSpan.setAttribute('aria-hidden', 'true');
    sepSpan.className = 'venue-muted';
    sepSpan.textContent = '·';
    const venueSpan = document.createElement('span');
    venueSpan.className = 'venue-muted';
    venueSpan.textContent = pub.venue;
    kickerEl.append(typeSpan, sepSpan, venueSpan);

    const titleEl = document.createElement('h3');
    titleEl.className = 'pub-title';
    titleEl.textContent = pub.title;

    const authorsEl = document.createElement('p');
    authorsEl.className = 'pub-authors';
    pub.authors.forEach((part) => {
      if (typeof part === 'string') {
        authorsEl.appendChild(document.createTextNode(part));
      } else if (part.me) {
        const strong = document.createElement('strong');
        strong.textContent = part.me;
        authorsEl.appendChild(strong);
      }
    });

    bodyEl.append(kickerEl, titleEl, authorsEl);

    const actionWrap = document.createElement('div');
    actionWrap.className = 'pub-action';
    if (pub.url) {
      const link = document.createElement('a');
      link.href = pub.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'card-action-btn';
      link.textContent = pub.urlLabel || 'View ↗';
      actionWrap.appendChild(link);
    }

    item.append(yearEl, bodyEl, actionWrap);
    pubListEl.appendChild(item);
  }
}

function applyProjectFilter(filterKey) {
  filterTabs.forEach((tab) => {
    const active = tab.dataset.filter === filterKey;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  const visibleCards = [];
  featuredCards.forEach((card) => {
    const tokens = (card.dataset.category || '').split(/\s+/).filter(Boolean);
    const matches = filterKey === 'all' || tokens.includes(filterKey);
    card.hidden = !matches;
    card.classList.remove('is-solo');
    if (matches) visibleCards.push(card);
  });

  if (visibleCards.length === 1 && !visibleCards[0].classList.contains('is-featured')) {
    visibleCards[0].classList.add('is-solo');
  }

  renderRepoIndex(filterKey);
}

function applyPubFilter(filterKey) {
  pubTabs.forEach((tab) => {
    const active = tab.dataset.pubFilter === filterKey;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderPublications(filterKey);
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  lastFocusedEl = document.activeElement;

  if (project.image) {
    modalMediaEl.hidden = false;
    modalImgEl.src = project.image;
    modalImgEl.alt = project.imageAlt;
  } else {
    modalMediaEl.hidden = true;
    modalImgEl.src = '';
    modalImgEl.alt = '';
  }

  modalMetaEl.textContent = '';
  modalMetaEl.appendChild(
    createMetaNode([
      { text: project.categoryLabel },
      { text: project.language },
      { text: project.year, mono: true },
    ])
  );

  modalTitleEl.textContent = project.name;
  modalDescEl.textContent = project.longDesc;

  modalDetailsEl.textContent = '';
  project.highlights.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    modalDetailsEl.appendChild(li);
  });

  modalActionsEl.textContent = '';
  if (project.liveUrl) {
    const liveBtn = document.createElement('a');
    liveBtn.href = project.liveUrl;
    liveBtn.target = '_blank';
    liveBtn.rel = 'noopener noreferrer';
    liveBtn.className = 'btn-primary';
    liveBtn.textContent = project.liveLabel || 'Open Live App ↗';
    modalActionsEl.appendChild(liveBtn);
  }

  const ghBtn = document.createElement('a');
  ghBtn.href = project.repoUrl;
  ghBtn.target = '_blank';
  ghBtn.rel = 'noopener noreferrer';
  ghBtn.className = project.liveUrl ? 'btn-secondary' : 'btn-primary';
  ghBtn.textContent = 'View on GitHub ↗';
  modalActionsEl.appendChild(ghBtn);

  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function closeProjectModal() {
  if (modalEl.hidden) return;
  modalEl.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

// Project filter tabs
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    applyProjectFilter(tab.dataset.filter || 'all');
  });
});

// Publication filter tabs
pubTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    applyPubFilter(tab.dataset.pubFilter || 'published');
  });
});

// Featured card modal triggers
document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openProjectModal(btn.getAttribute('data-open-modal'));
  });
});

// Modal dismissal handlers
modalCloseBtn.addEventListener('click', closeProjectModal);
modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) closeProjectModal();
});

// Copy Substack URL button
const copySubstackBtn = document.getElementById('copy-substack-btn');
if (copySubstackBtn) {
  copySubstackBtn.addEventListener('click', async () => {
    const url = copySubstackBtn.getAttribute('data-copy-url') || 'https://substack.com/@shihyiwinniehsiung';
    try {
      await navigator.clipboard.writeText(url);
      copySubstackBtn.textContent = 'URL Copied';
      window.setTimeout(() => {
        copySubstackBtn.textContent = 'Copy Link';
      }, 2000);
    } catch {
      copySubstackBtn.textContent = 'Copy Link';
    }
  });
}

// Newsletter email signup form (supports Formspree via data-formspree-endpoint)
const newsletterForm = document.getElementById('newsletter-form');
const newsletterInput = document.getElementById('newsletter-email');
const newsletterSubmit = document.getElementById('newsletter-submit');
const newsletterSuccess = document.getElementById('newsletter-success');
const newsletterSuccessEmail = document.getElementById('newsletter-success-email');
const newsletterSuccessMsg = document.getElementById('newsletter-success-msg');
const newsletterReset = document.getElementById('newsletter-reset');
const newsletterError = document.getElementById('newsletter-error');

if (newsletterForm && newsletterInput && newsletterSubmit && newsletterSuccess && newsletterError) {
  const showError = (msg) => {
    newsletterError.textContent = msg;
    newsletterError.hidden = false;
    newsletterInput.setAttribute('aria-invalid', 'true');
  };

  const clearError = () => {
    newsletterError.textContent = '';
    newsletterError.hidden = true;
    newsletterInput.removeAttribute('aria-invalid');
  };

  newsletterInput.addEventListener('input', clearError);

  newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = newsletterInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!email || !valid) {
      showError('Please enter a valid email address.');
      newsletterInput.focus();
      return;
    }

    clearError();
    newsletterSubmit.disabled = true;
    newsletterSubmit.textContent = 'Subscribing…';

    const endpoint = (newsletterForm.getAttribute('data-formspree-endpoint') || '').trim();

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            email,
            source: 'winnie-hsiung.github.io',
          }),
        });
        if (!res.ok) throw new Error('Submission failed');

        newsletterSuccessEmail.textContent = email;
        newsletterSuccessMsg.textContent = 'Subscribed — thank you for joining the newsletter.';
        newsletterForm.hidden = true;
        newsletterSuccess.hidden = false;
        newsletterInput.value = '';
      } catch {
        showError('Could not submit right now. You can also subscribe directly on Substack.');
      } finally {
        newsletterSubmit.disabled = false;
        newsletterSubmit.textContent = 'Subscribe';
      }
      return;
    }

    window.setTimeout(() => {
      newsletterSuccessEmail.textContent = email;
      newsletterSuccessMsg.textContent =
        'Email captured in preview mode. Add a Formspree endpoint to receive live signups, or follow directly on Substack.';
      newsletterForm.hidden = true;
      newsletterSuccess.hidden = false;
      newsletterInput.value = '';
      newsletterSubmit.disabled = false;
      newsletterSubmit.textContent = 'Subscribe';
    }, 180);
  });

  if (newsletterReset) {
    newsletterReset.addEventListener('click', () => {
      newsletterSuccess.hidden = true;
      newsletterForm.hidden = false;
      clearError();
      newsletterInput.focus();
    });
  }
}

// Mobile navigation drawer
const mobileToggle = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');

function closeMobileDrawer() {
  mobileDrawer.classList.remove('is-open');
  mobileToggle.setAttribute('aria-expanded', 'false');
}

mobileToggle.addEventListener('click', () => {
  const nextOpen = !mobileDrawer.classList.contains('is-open');
  mobileDrawer.classList.toggle('is-open', nextOpen);
  mobileToggle.setAttribute('aria-expanded', String(nextOpen));
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileDrawer);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeMobileDrawer();
  }
});

// Sync footer year dynamically
const yearEl = document.getElementById('footer-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Initial renders
renderRepoIndex('all');
renderPublications('published');
