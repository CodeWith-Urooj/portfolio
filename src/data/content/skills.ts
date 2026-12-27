/**
 * =====================================================================
 *  SKILLS / TOOLS & TECHNOLOGIES
 * =====================================================================
 *  HOW TO ADD A NEW SKILL:
 *  1. Add a new line inside `TECH_STACK` below using this format:
 *       { name: 'Docker', category: 'Domain & Hosting', iconType: 'docker' },
 *  2. Category tabs update AUTOMATICALLY from the `category` values below:
 *     - 'AI & LLMs'
 *     - 'Development'
 *     - 'Domain & Hosting'
 *     - 'Databases'
 *     - 'Tools'
 *     (You can also type a brand new category name — the tab auto-appears!)
 *  3. Available built-in `iconType` logos (defined in src/components/TechIcon.tsx):
 *     llm, rag, transformers, python, tensorflow, numpy, pandas, scikit,
 *     flutter, dart, javascript, nodejs, html5, css3, aws,
 *     firebase, mysql, sqlite, git, github, wordpress
 *     (To add a custom SVG logo for a new skill, open `src/components/TechIcon.tsx`
 *      and add a new `case 'your-icon':` block.)
 * =====================================================================
 */

import { TechItem } from '../../types/portfolio';

export const TECH_STACK: TechItem[] = [
  // AI, LLMs & Foundation Models (shown first)
  { name: 'LLM', category: 'AI & LLMs', iconType: 'llm' },
  { name: 'RAG', category: 'AI & LLMs', iconType: 'rag' },
  { name: 'Transformers', category: 'AI & LLMs', iconType: 'transformers' },
  { name: 'Python', category: 'AI & LLMs', iconType: 'python' },
  { name: 'TensorFlow', category: 'AI & LLMs', iconType: 'tensorflow' },
  { name: 'NumPy', category: 'AI & LLMs', iconType: 'numpy' },
  { name: 'Pandas', category: 'AI & LLMs', iconType: 'pandas' },
  { name: 'Scikit-learn', category: 'AI & LLMs', iconType: 'scikit' },

  // Development
  { name: 'Flutter', category: 'Development', iconType: 'flutter' },
  { name: 'Dart', category: 'Development', iconType: 'dart' },
  { name: 'JavaScript', category: 'Development', iconType: 'javascript' },
  { name: 'Node.js', category: 'Development', iconType: 'nodejs' },
  { name: 'HTML5', category: 'Development', iconType: 'html5' },
  { name: 'CSS3', category: 'Development', iconType: 'css3' },

  // Domain & Hosting / Cloud
  { name: 'AWS', category: 'Domain & Hosting', iconType: 'aws' },

  // Databases
  { name: 'Firebase', category: 'Databases', iconType: 'firebase' },
  { name: 'MySQL', category: 'Databases', iconType: 'mysql' },
  { name: 'SQLite', category: 'Databases', iconType: 'sqlite' },

  // Tools
  { name: 'Git', category: 'Tools', iconType: 'git' },
  { name: 'GitHub', category: 'Tools', iconType: 'github' },
  { name: 'WordPress', category: 'Tools', iconType: 'wordpress' },
];
