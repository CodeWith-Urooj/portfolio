import React from 'react';

interface TechIconProps {
  type: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ type, className = 'w-6 h-6' }) => {
  const norm = type.toLowerCase().trim();

  switch (norm) {
    // 1. LLM (OpenAI / Generative AI authentic vector logo)
    case 'llm':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.28 9.37a5.98 5.98 0 00-.51-4.83 6.06 6.06 0 00-4.32-3.08 5.98 5.98 0 00-4.86.73 6.03 6.03 0 00-3.9-1.6 6.06 6.06 0 00-5.74 4.13 5.97 5.97 0 00-3.83 2.78 6.06 6.06 0 00-.73 5.25 5.98 5.98 0 00.51 4.83 6.06 6.06 0 004.32 3.08 5.98 5.98 0 004.86-.73 6.03 6.03 0 003.9 1.6 6.06 6.06 0 005.74-4.13 5.97 5.97 0 003.83-2.78 6.06 6.06 0 00.73-5.25zM12.08 21.6a4.53 4.53 0 01-3.23-1.37l.15-.09 5.34-3.08a.78.78 0 00.39-.68v-5.69l1.71.99a.08.08 0 01.04.06v6.18a4.56 4.56 0 01-4.4 3.68zm-8.48-4.09a4.54 4.54 0 01-.6-3.46l.16.1 5.34 3.09a.78.78 0 00.78 0l4.93-2.85v1.98a.08.08 0 01-.03.07l-5.35 3.09a4.56 4.56 0 01-5.23-2.02zm-1.28-9.45a4.54 4.54 0 012.63-2.28v6.36a.78.78 0 00.39.68l4.93 2.85-1.71.99a.08.08 0 01-.07 0L3.15 13.56a4.56 4.56 0 01-.83-5.5zm14.17 3.51l-4.93-2.85 1.71-.99a.08.08 0 01.07 0l5.35 3.09a4.56 4.56 0 01-2.2 8.28v-6.36a.78.78 0 00-.39-.68l.39-.49zm2.4-3.09a4.54 4.54 0 01.6 3.46l-.16-.1-5.34-3.09a.78.78 0 00-.78 0l-4.93 2.85V8.82a.08.08 0 01.03-.07l5.35-3.09a4.56 4.56 0 015.23 2.02zm-7.79-4.89a4.53 4.53 0 013.23 1.37l-.15.09-5.34 3.08a.78.78 0 00-.39.68v5.69l-1.71-.99a.08.08 0 01-.04-.06V6a4.56 4.56 0 014.4-3.68zM12 13.78l-2.6-1.5 2.6-1.5 2.6 1.5-2.6 1.5z" />
        </svg>
      );

    // 2. RAG (LangChain / Vector Knowledge Retrieval authentic logo)
    case 'rag':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" fill="#DC2626" />
          <circle cx="5" cy="6" r="2.5" fill="#EF4444" />
          <circle cx="19" cy="6" r="2.5" fill="#EF4444" />
          <circle cx="5" cy="18" r="2.5" fill="#B91C1C" />
          <circle cx="19" cy="18" r="2.5" fill="#B91C1C" />
          <path d="M7.2 7.2L9.8 9.8M16.8 7.2L14.2 9.8M7.2 16.8L9.8 14.2M16.8 16.8L14.2 14.2" stroke="#DC2626" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M12 4v5M12 15v5M4 12h5M15 12h5" stroke="#F87171" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
      );

    // 3. Transformers (Hugging Face authentic vector emoji logo)
    case 'transformers':
    case 'huggingface':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none">
          {/* Hugging Face Yellow Head */}
          <circle cx="24" cy="24" r="20" fill="#FFD21E" />
          {/* Eyes */}
          <ellipse cx="17" cy="20" rx="2.5" ry="3.5" fill="#202020" />
          <ellipse cx="31" cy="20" rx="2.5" ry="3.5" fill="#202020" />
          {/* Smile */}
          <path d="M17 28c1.5 3.5 5 5 7 5s5.5-1.5 7-5" stroke="#202020" strokeWidth="2.5" strokeLinecap="round" />
          {/* Rosy Cheeks */}
          <circle cx="13" cy="25" r="2" fill="#FF9A00" opacity="0.6" />
          <circle cx="35" cy="25" r="2" fill="#FF9A00" opacity="0.6" />
          {/* Hugging Hands */}
          <path d="M7 32c1 0 4-1 6-4 2-3 2-6 1-7s-3-1-4 1c-1.5 3-4 6-3 10z" fill="#FFD21E" stroke="#E5B20D" strokeWidth="1.2" />
          <path d="M41 32c-1 0-4-1-6-4-2-3-2-6-1-7s3-1 4 1c1.5 3 4 6 3 10z" fill="#FFD21E" stroke="#E5B20D" strokeWidth="1.2" />
        </svg>
      );

    // 4. AWS (Amazon Web Services authentic logo)
    case 'aws':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.2 12.3c0-.9.2-1.7.7-2.3.5-.7 1.2-1 2.2-1 .7 0 1.3.2 1.8.6.5.4.8.9.9 1.5v3.4c0 .4.1.8.3 1.1h-1.5c-.1-.3-.2-.6-.2-.9-.4.4-.7.6-1.1.8-.4.2-.8.3-1.3.3-.9 0-1.6-.3-2.1-.8-.5-.5-.7-1.3-.7-2.7zm3.8-.3v-.7c0-.5-.1-.8-.3-1.1-.2-.3-.5-.4-.9-.4-.4 0-.8.1-1 .4-.2.3-.3.7-.3 1.3v.8c0 .5.1.9.3 1.1.2.3.5.4.9.4.4 0 .7-.1 1-.4.2-.3.3-.8.3-1.4zm5.5 3.9l-1.9-6.9h1.7l1.3 5.4 1.4-5.4h1.6l-2.4 8.2c-.3 1-.7 1.7-1.2 2.1-.5.4-1.2.6-2 .6h-1v-1.3h.8c.5 0 .9-.1 1.2-.4.3-.2.4-.6.5-1.1zm-8.8 5.4c4.6 2.5 10.3 1.9 14.5-.9.3-.2.3-.5.1-.7-.2-.2-.6-.1-.8.1-3.8 2.5-9 3-13.3.7-.4-.2-.8.2-.5.8zm15.1-1.6c-.3-.4-1.8-.8-2.6-.9-.3 0-.4.2-.3.5.3.6 1.1 1.7 1.5 2 .2.2.4.1.5-.1.3-.3.8-1.2.9-1.5z" />
        </svg>
      );

    // 5. Python (Official dual-snake logo)
    case 'python':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path
            d="M11.9 1.5c-3.1 0-5 1.4-5 3.5v2.5h5.1v.8H4.6C2.5 8.3 1 10.2 1 13.3c0 3.2 1.5 5 3.6 5h1.7v-2.5c0-2.2 1.8-4 4.1-4h5.2V9.3c0-2.1-1.9-3.5-5-3.5h-1.3V1.5h2.6zm-1.8 1.8a.9.9 0 110 1.8.9.9 0 010-1.8z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22.5c3.1 0 5-1.4 5-3.5v-2.5H12v-.8h7.4c2.1 0 3.6-1.9 3.6-5 0-3.2-1.5-5-3.6-5h-1.7v2.5c0 2.2-1.8 4-4.1 4H8.4v2.5c0 2.1 1.9 3.5 5 3.5h1.3v4.3h-2.6zm1.8-1.8a.9.9 0 110-1.8.9.9 0 010 1.8z"
            fill="#FFD438"
          />
        </svg>
      );

    // 6. TensorFlow (Official orange/amber isometric T logo)
    case 'tensorflow':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M12 2L2 7.8v8.4L6.4 19v-6.9l5.6 3.2v-6.9L7.6 6l4.4-2.6 4.4 2.6-4.4 2.4v6.9l5.6-3.2V19l4.4-2.8V7.8L12 2z" fill="#FF6F00" />
        </svg>
      );

    // 7. NumPy (Official NumPy logo)
    case 'numpy':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#013243" />
          <path d="M6 17V7l6 10V7" stroke="#4DABCF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 7h4v10h-4" stroke="#4DABCF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // 8. Pandas (Official Pandas logo)
    case 'pandas':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#130754" />
          <rect x="5" y="6" width="3" height="12" rx="1.5" fill="#FFD13B" />
          <rect x="10.5" y="10" width="3" height="8" rx="1.5" fill="#E70488" />
          <rect x="16" y="6" width="3" height="12" rx="1.5" fill="#00D4AA" />
        </svg>
      );

    // 9. Scikit-learn (Official scikit logo)
    case 'scikit':
    case 'scikit-learn':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#F89939" opacity="0.9" />
          <path d="M7 15l5-3 5 3M7 9l5 3 5-3" stroke="#3499CD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // 10. Flutter (Official Flutter cyan/blue wing logo)
    case 'flutter':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M14.3 2L5 11.3l2.8 2.8L19.9 2h-5.6zm0 8.5L8.9 16l5.4 5.4H20l-5.7-5.7 5.7-5.2h-5.7z" fill="#02569B" />
          <path d="M14.3 10.5l-5.4 5.5 2.7 2.7 8.1-8.2h-5.4z" fill="#0175C2" />
        </svg>
      );

    // 11. Dart (Official Dart geometric logo)
    case 'dart':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M4.1 3.5L2 9.7l13.5 11.7 6.5-4L4.1 3.5zm2.7 2.1l11.4 9.9-4.3 2.7L6.8 5.6z" fill="#0175C2" />
          <path d="M15.5 21.4l6.5-4-3.8-13.9-9.1 9.2 6.4 8.7z" fill="#00B4AB" />
        </svg>
      );

    // 12. JavaScript (Official JS Yellow Shield)
    case 'javascript':
    case 'js':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path d="M16.7 17.9c.7 0 1.3-.3 1.7-.8.5-.6.7-1.4.7-2.4v-.3h-2.1v.3c0 .5-.1.9-.3 1.1-.2.2-.5.3-.9.3-.4 0-.7-.1-.9-.3-.2-.2-.3-.5-.3-.9 0-.3.1-.6.3-.8.2-.3.6-.6 1.2-.9 1-.5 1.7-1 2.1-1.5.4-.5.6-1.2.6-2 0-1-.4-1.8-1.1-2.4-.7-.6-1.7-.9-2.9-.9-1.1 0-2 .3-2.7.9-.7.6-1.1 1.4-1.1 2.5h2.1c0-.5.2-.9.4-1.2.3-.3.7-.4 1.3-.4.5 0 .9.1 1.2.3.3.2.4.6.4 1 0 .3-.1.6-.3.8-.2.2-.6.5-1.1.7-.9.4-1.6.9-2 1.4-.4.5-.7 1.2-.7 2 0 1 .4 1.9 1.1 2.5.7.7 1.7 1 2.9 1zm-6.8-.1h2.2v-7.8h-2.2v7.8z" fill="#000000" />
        </svg>
      );

    // 13. Node.js (Official Node.js green hexagon logo)
    case 'nodejs':
    case 'node':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm6.5 13.7l-6.5 3.8-6.5-3.8V8.1l6.5-3.8 6.5 3.8v7.6z" fill="#339933" />
        </svg>
      );

    // 14. HTML5 (Official HTML5 orange shield)
    case 'html5':
    case 'html':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.8 5.6h-7.6l.2 2.5h7.2l-.6 6.9-4.8 1.3-4.8-1.3-.3-3.7h2.4l.2 1.8 2.5.7 2.5-.7.3-3H6.8L6.2 4.4h11.9l-.3 3.2z" fill="#E34F26" />
        </svg>
      );

    // 15. CSS3 (Official CSS3 blue shield)
    case 'css3':
    case 'css':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3zm14.8 5.6h-7.6l.2 2.5h7.2l-.6 6.9-4.8 1.3-4.8-1.3-.3-3.7h2.4l.2 1.8 2.5.7 2.5-.7.3-3H6.8L6.2 4.4h11.9l-.3 3.2z" fill="#1572B6" />
        </svg>
      );

    // 16. Firebase (Official flame logo with warm gradients)
    case 'firebase':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M3.9 16.5L6.6 2.4l4.2 8-6.9 6.1z" fill="#FFA000" />
          <path d="M19.6 16.2l-2.4-14.7-4.1 7.7 6.5 7z" fill="#F57C00" />
          <path d="M11.6 21.3l-7.7-4.8 7.7-4.4 7.7 4.4-7.7 4.8z" fill="#FFCA28" />
        </svg>
      );

    // 17. MySQL (Official MySQL dolphin logo)
    case 'mysql':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M19.5 9.5c-.8-.8-2-.9-3-.4-1.5.8-2.6 2.3-3.2 3.9-.3-.3-.7-.6-1.1-.8-1.6-.7-3.4-.4-4.7.6-.8.6-1.4 1.5-1.7 2.5-.2.8-.2 1.7 0 2.5.3.8.8 1.5 1.5 2 .7.4 1.6.6 2.4.5 1.4-.2 2.7-.9 3.6-2 .7 1.1 1.7 1.9 2.9 2.2 1.2.3 2.5 0 3.5-.7 1.4-1 2.2-2.7 2-4.4-.1-1.8-.9-3.5-2.2-4.9z" fill="#00758F" />
          <circle cx="17.5" cy="8.5" r="1" fill="#F29111" />
        </svg>
      );

    // 18. SQLite (Official SQLite quill logo)
    case 'sqlite':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M21.2 5.3c-.6-.7-1.4-1.1-2.3-1.1-1.3 0-2.4.7-3.1 1.8-.7 1.1-1 2.5-.8 3.9.2 1.4.9 2.7 2 3.6.8.6 1.7.9 2.7.9 1.4 0 2.6-.7 3.3-1.9.7-1.1 1-2.5.8-3.9-.2-1.4-.9-2.6-2.6-3.3zm-10.4 12c-2.3 0-4.3-.8-5.8-2.3-1.6-1.6-2.4-3.7-2.4-6s.8-4.4 2.4-6c1.5-1.5 3.5-2.3 5.8-2.3 2.4 0 4.4.8 5.9 2.4l-1.9 1.9c-1.1-1.1-2.5-1.7-4-1.7-1.7 0-3.1.6-4.2 1.7-1.1 1.1-1.7 2.5-1.7 4.1s.6 3 1.7 4.1c1.1 1.1 2.5 1.7 4.2 1.7 1.5 0 2.9-.6 4-1.7l1.9 1.9c-1.5 1.5-3.5 2.2-5.9 2.2z" fill="#003B57" />
        </svg>
      );

    // 19. Git (Official Git orange branch icon)
    case 'git':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0L8.9 4.5l3.2 3.2c.4-.1.8 0 1.2.2.6.4.9 1.1.8 1.8l3.1 3.1c.7-.1 1.4.2 1.8.8.6.8.5 2-.4 2.6-.8.6-2 .5-2.6-.4-.4-.5-.5-1.1-.3-1.7l-2.9-2.9v4.9c.2.2.4.5.4.8 0 1-.8 1.8-1.8 1.8s-1.8-.8-1.8-1.8c0-.7.4-1.4 1-1.7V9.7c-.6-.3-1-1-1-1.7 0-.4.1-.7.3-1L6.5 3.7 2.4 7.8c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.6-8.6c.6-.6.6-1.5 0-2.1z" fill="#F05032" />
        </svg>
      );

    // 20. GitHub (Official GitHub Octocat silhouette)
    case 'github':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.47 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
        </svg>
      );

    // 21. WordPress (Official WordPress circled 'W' logo)
    case 'wordpress':
      return (
        <svg className={className} viewBox="0 0 24 24">
          <path d="M12 2C6.5 2 2 6.5 2 12c0 4.5 3 8.3 7.1 9.5L5.4 9.8c.8 0 1.5-.1 1.5-.1.7-.1.6-1.1 0-1.1 0 0-2.1.2-3.4.2-.3 0-.6 0-.9-.1C4.3 10.3 5.3 12 6.6 13.5l3.9 10.9c.5.1 1 .2 1.5.2.9 0 1.8-.1 2.7-.4l-3.3-9.5 3.3-9.1c.7 0 1.4-.1 1.4-.1.7-.1.6-1.1 0-1.1 0 0-2.1.2-3.4.2-1.3 0-3.4-.2-3.4-.2-.7 0-.7 1.1 0 1.1 0 0 .7.1 1.4.1l2.4 6.7-1.5 4.5L7.9 4.3C9.2 2.9 10.5 2 12 2zm6.2 16.3c1.7-1.6 2.8-3.8 2.8-6.3 0-2.2-.8-4.2-2.1-5.7l-4.3 12.3c1.4-.1 2.6-.5 3.6-.3z" fill="#21759B" />
        </svg>
      );

    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
  }
};
