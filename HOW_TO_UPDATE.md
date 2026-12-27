# Portfolio Update Guide (Quick Cheat Sheet)

All your portfolio data is cleanly organized inside **`src/data/content/`** — you never need to edit UI components just to add new content!  
Every filter tab (Projects, Skills, Certificates) and the skill count update **automatically**.

| What to update | Data file to edit | Where to put the file/image |
| :--- | :--- | :--- |
| **CV / Resume** | `src/data/content/profile.ts` (`CV_CONFIG`) | `public/cv/Urooj_Fatima_CV.pdf` |
| **Projects** | `src/data/content/projects.ts` | `public/projects/` |
| **Skills / Tools** | `src/data/content/skills.ts` | *(optional logo)* `src/components/TechIcon.tsx` |
| **Certificates** | `src/data/content/certificates.ts` | `public/certificates/` |
| **Experience & Education** | `src/data/content/experience.ts` | — |
| **Bio, Links, Email, Portrait** | `src/data/content/profile.ts` | `public/urooj_cutout_clean.png` |

---

## 1. How to Update Your CV / Resume

1. Replace the file **`public/cv/Urooj_Fatima_CV.pdf`** with your new CV PDF (keep the same filename `Urooj_Fatima_CV.pdf`).
   - Your **Download CV** buttons automatically fetch this file first and download the updated PDF.
2. For the **Preview CV** popup modal, pick one:
   - **Option A:** Replace `public/cv/cv_page_1.png` and `public/cv/cv_page_2.png` with PNG images of your new CV pages (if you have 3 pages, add `'/cv/cv_page_3.png'` to `CV_CONFIG.previewImages`).
   - **Option B:** Open `src/data/content/profile.ts` and change `previewImages: []` — the modal will show your new PDF directly.

*(Note: `src/data/cvPdfBase64.ts` is only a fallback backup for restricted preview sandboxes where direct PDF fetch is blocked.)*

---

## 2. How to Add a New Project

1. Put the project screenshot inside **`public/projects/`** (example: `public/projects/my-app.png`).
2. Open **`src/data/content/projects.ts`**.
3. Copy the template comment at the top of the file and paste it inside `PROJECTS`.
4. Set `image: '/projects/my-app.png'`, plus `liveUrl` and/or `githubUrl`.
   - If `type: 'Web'` and both `image` and `liveUrl` are provided, it automatically displays inside a clickable browser preview frame.
   - Filter tabs (`All`, `Web`, `Mobile`, `AI / ML`) update automatically.

---

## 3. How to Add a New Skill / Tool

1. Open **`src/data/content/skills.ts`**.
2. Add a line inside `TECH_STACK`:
   ```ts
   { name: 'Docker', category: 'Domain & Hosting', iconType: 'docker' },
   ```
3. *(Optional)* If you want its official SVG logo instead of the default icon, open **`src/components/TechIcon.tsx`** and add a new `case 'docker':` block.
   - Category tabs and the total count update automatically.

---

## 4. How to Add a New Certificate

1. Put the certificate image (JPG/PNG) in **`public/certificates/`** (example: `public/certificates/cert_new.jpg`).
2. *(Optional)* Put the original PDF in **`public/certificates/`** as well.
3. Open **`src/data/content/certificates.ts`**.
4. Copy the template at the top of the file, paste it inside `CERTIFICATES`, and give it the next `id` number (e.g., `11`, `12`).
   - Category tabs update automatically.

---

## 5. How to Add Experience or Education

Open **`src/data/content/experience.ts`** and paste a copy of the template comment at the top of the file inside `EXPERIENCES` or `EDUCATION`.

---

## 6. How to Update Name, Bio, Email, GitHub, LinkedIn, or Portrait

- Open **`src/data/content/profile.ts`** and edit `PERSONAL_INFO`, `STATISTICS`, `EXPERTISE`, or `PROCESS_STEPS`.
- To update your profile picture, replace **`public/urooj_cutout_clean.png`**.
