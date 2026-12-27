/**
 * =====================================================================
 *  PORTFOLIO DATA HUB  (Central Export File)
 * =====================================================================
 *  All portfolio content is cleanly split into easy-to-edit files
 *  inside `src/data/content/`:
 *
 *   - Profile, CV, Stats, Expertise, Process -> src/data/content/profile.ts
 *   - Projects                               -> src/data/content/projects.ts
 *   - Skills / Tools & Technologies          -> src/data/content/skills.ts
 *   - Certificates                           -> src/data/content/certificates.ts
 *   - Experience & Education                 -> src/data/content/experience.ts
 *
 *  Assets folders:
 *   - New CV / Resume PDF + page previews    -> public/cv/
 *   - New project screenshots                -> public/projects/
 *   - New certificate images / PDFs          -> public/certificates/
 *   - New skill SVG logo (optional)          -> src/components/TechIcon.tsx
 *
 *  Full step-by-step guide: see `HOW_TO_UPDATE.md` in the project root.
 * =====================================================================
 */

export {
  CV_CONFIG,
  PERSONAL_INFO,
  STATISTICS,
  EXPERTISE,
  PROCESS_STEPS,
} from './content/profile';

export { PROJECTS } from './content/projects';
export { TECH_STACK } from './content/skills';
export { CERTIFICATES, CERTIFICATIONS } from './content/certificates';
export { EXPERIENCES, EDUCATION } from './content/experience';
