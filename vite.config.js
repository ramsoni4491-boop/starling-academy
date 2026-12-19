import fs from 'node:fs';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vite';

const KNOWN_NOTE_META = {
  '3rd-std-sample.pdf': {
    title: 'Earth, Maps & Directions Practice Sheet',
    standard: '3rd Std',
    classTag: '3rd Std',
    subject: 'Social Science',
    skillNote: 'Visual map reading, compass directions & foundational geography.',
    previewHeading: 'A. Choose the Correct Answer • Earth & Maps',
    previewLines: [
      '1. A model of the Earth is called a _______.',
      '2. About 71% of Earth is covered with water.',
      'F. Identify Directions: N (↑)  E (→)  S (↓)  W (←)',
    ],
    sortOrder: 30,
  },
  '5th-std-sample.pdf': {
    title: 'Nutrients, Balanced Diet & Diseases Worksheet',
    standard: '5th Std',
    classTag: '5th Std',
    subject: 'Science',
    skillNote: 'Everyday biology recall, nutrition matching & analytical thinking.',
    previewHeading: 'A. MCQs & Match the Following • Std. 5th',
    previewLines: [
      '1. Which nutrients provide energy? Carbohydrates & fats',
      '2. Vitamin C helps heal wounds & builds immunity.',
      'D. Match Nutrients -> Functions | Odd One Out',
    ],
    sortOrder: 50,
  },
  '8th-std-sample.pdf': {
    title: 'Force and Pressure Homework Worksheet',
    standard: '8th Std',
    classTag: '8th Std',
    subject: 'Science',
    skillNote: 'Visual concept clarity & step-by-step physics problem solving.',
    previewHeading: 'Homework Practice Worksheet: Force & Pressure',
    previewLines: [
      'Sec A: Contact vs. Non-Contact Forces (MCQs)',
      'Sec C: Why do school bags have broad straps?',
      'Formula: Pressure (P) = Force (F) / Area (A) [Pa]',
    ],
    sortOrder: 80,
  },
  '9th-std-sample1.pdf': {
    title: 'The Fundamental Unit of Life — Chapter 5 Notes',
    standard: '9th Std',
    classTag: '9th Std',
    subject: 'Science',
    skillNote: 'Structured NCERT concept mapping & comparison-table mastery.',
    previewHeading: 'Chapter 5: The Fundamental Unit of Life – NOTES',
    previewLines: [
      '1. Cell Theory (Schleiden, Schwann & Virchow)',
      '4. Cell Organelles: ER, Golgi, Mitochondria (ATP)',
      'Table: Prokaryotic vs. Eukaryotic | Mitosis vs. Meiosis',
    ],
    sortOrder: 91,
  },
  '9th-std-sample-2.pdf': {
    title: 'Tissues — Question Bank & Model Answers',
    standard: '9th Std',
    classTag: '9th Std',
    subject: 'Science',
    skillNote: 'Board-style 2, 3 & 4 mark structured answer writing.',
    previewHeading: 'TISSUES • 2-Mark, 3-Mark & 4-Mark Q&A',
    previewLines: [
      'Q1. Simple vs. Complex Permanent Tissue (Xylem/Phloem)',
      'Q4. Draw a neat, labeled diagram of a neuron.',
      'Answers: Key terms highlighted for exam scoring',
    ],
    sortOrder: 92,
  },
  '9th-std-sample3.pdf': {
    title: 'Cells Homework Worksheet & Answer Key',
    standard: '9th Std',
    classTag: '9th Std',
    subject: 'Science',
    skillNote: 'Self-assessment exam speed with complete verified answer key.',
    previewHeading: 'Homework Worksheet: CELLS (Grade 9 • 2 Hours)',
    previewLines: [
      'Sec A: 25 Objective MCQs (1 Mark Each)',
      'Sec C/D: Plastids, Plasmolysis & Plant Cell Diagram',
      'Includes Complete Step-by-Step Answer Key',
    ],
    sortOrder: 93,
  },
  '10th-std-sample.pdf': {
    title: 'Acids, Bases and Salts — Chapter Test',
    standard: '10th Std',
    classTag: '10th Std',
    subject: 'Science',
    skillNote: 'CBSE board competency (Assertion-Reason & Case-Based HOTS).',
    previewHeading: 'CBSE CLASS X - SCIENCE (086) • CHAPTER TEST',
    previewLines: [
      'Sec A: MCQs & Assertion (A) / Reason (R) Drills',
      'Sec D: Case Study — The Chlor-Alkali Process',
      'Sec E: Baking Soda, Solvay Process & Washing Soda',
    ],
    sortOrder: 101,
  },
  '10-std-sample-2.pdf': {
    title: 'Acids, Bases and Salts — 25-Mark Unit Test',
    standard: '10th Std',
    classTag: '10th Std',
    subject: 'Science',
    skillNote: 'Timed board equation balancing & daily-life pH application.',
    previewHeading: 'UNIT TEST: ACIDS, BASES AND SALTS (25 Marks)',
    previewLines: [
      'Sec A: Plaster of Paris formula & dry HCl litmus check',
      'Sec B/C: Zinc + NaOH equation & pH in daily life',
      'Sec D: Water of Crystallisation & CuSO4 Heating Lab',
    ],
    sortOrder: 102,
  },
  '10-std-sample-3.pdf': {
    title: 'Life Processes — 49-Mark Biology Chapter Test',
    standard: '10th Std',
    classTag: '10th Std',
    subject: 'Science',
    skillNote: 'Diagram labeling, physiological pathways & board revision.',
    previewHeading: 'CLASS 10 SCIENCE • LIFE PROCESSES (49 Marks)',
    previewLines: [
      'Sec B/C: Breakdown of Glucose (Aerobic / Anaerobic)',
      'Sec D: Human Digestive System & Nephron Filtration',
      'Sec E/F: Fill-in-Blanks & Column Matching Drills',
    ],
    sortOrder: 103,
  },
};

function inferSubject(filename) {
  const lower = filename.toLowerCase();
  if (/(abacus|vedic|mental|speed)/.test(lower)) return 'Abacus & Vedic Maths';
  if (/(social|sst|history|civics|geo|polity|earth|map)/.test(lower)) return 'Social Science';
  if (/(math|algebra|geom|trig|calc)/.test(lower)) return 'Mathematics';
  if (/(english|grammar|spoken|vocab|essay|tense)/.test(lower)) return 'English Grammar';
  return 'Science';
}

function inferStandard(filename) {
  const match = filename.match(/(?:^|[-_\s])(\d{1,2})(?:st|nd|rd|th)?[-_\s]*std/i);
  if (match) {
    const num = Number(match[1]);
    const suffix = num === 1 ? 'st' : num === 2 ? 'nd' : num === 3 ? 'rd' : 'th';
    return { standard: `${num}${suffix} Std`, classTag: `Class ${num}`, sortOrder: num * 10 };
  }
  return { standard: 'All Batches', classTag: 'CBSE & GSEB', sortOrder: 999 };
}

function formatTitle(filename) {
  return filename
    .replace(/\.pdf$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatFileSize(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function studyNotesPlugin() {
  const virtualId = 'virtual:study-notes';
  const resolvedId = '\0' + virtualId;
  return {
    name: 'starling-study-notes-flat',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
      return undefined;
    },
    load(id) {
      if (id === resolvedId) {
        const files = fs
          .readdirSync(process.cwd(), { withFileTypes: true })
          .filter((e) => e.isFile() && /\.pdf$/i.test(e.name) && !/^sbi[-_]?qr/i.test(e.name))
          .map((entry) => {
            const stats = fs.statSync(entry.name);
            const known = KNOWN_NOTE_META[entry.name];
            const inferredStd = inferStandard(entry.name);
            return {
              id: `note-${entry.name}`,
              filename: entry.name,
              title: known ? known.title : formatTitle(entry.name),
              standard: known ? known.standard : inferredStd.standard,
              classTag: known ? known.classTag : inferredStd.standard,
              subject: known ? known.subject : inferSubject(entry.name),
              skillNote: known
                ? known.skillNote
                : 'Visual concept clarity & step-by-step problem solving',
              previewHeading: known
                ? known.previewHeading
                : `${formatTitle(entry.name)} • Sample Worksheet`,
              previewLines: known
                ? known.previewLines
                : [
                    'Structured concept questions & board-style drills',
                    'Clear definitions, diagrams & guided examples',
                    'Starling Education Academy • Visnagar',
                  ],
              sizeLabel: formatFileSize(stats.size),
              sortOrder: known ? known.sortOrder : inferredStd.sortOrder,
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder || a.filename.localeCompare(b.filename));

        const imports = files
          .map((item, i) => `import noteUrl${i} from './${item.filename}';`)
          .join('\n');
        const items = files.map((item, i) => ({
          ...item,
          url: `__URL_${i}__`,
        }));
        let out = imports + '\nexport default ' + JSON.stringify(items) + ';\n';
        files.forEach((_, i) => {
          out = out.replace(`"__URL_${i}__"`, `noteUrl${i}`);
        });
        return out;
      }
      return undefined;
    },
  };
}

function emitFlatPwaIconsPlugin() {
  const iconFiles = [
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png',
    'apple-touch-icon.png',
  ];
  return {
    name: 'starling-flat-pwa-icons',
    generateBundle() {
      for (const file of iconFiles) {
        if (fs.existsSync(file)) {
          this.emitFile({
            type: 'asset',
            fileName: file,
            source: fs.readFileSync(file),
          });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    studyNotesPlugin(),
    emitFlatPwaIconsPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Starling Education Academy',
        short_name: 'Starling Academy',
        description: 'CBSE & GSEB Coaching, STEM, Abacus & Study Notes in Visnagar',
        theme_color: '#060913',
        background_color: '#060913',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webmanifest}'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },
    }),
  ],
  publicDir: false,
});
