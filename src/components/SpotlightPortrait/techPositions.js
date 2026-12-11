/**
 * Constellation of 24 technology icons distributed around Helton's silhouette
 * (left/right head aura, shoulders, and torso below collar), keeping the face clear.
 *
 * depth: 'far' | 'mid' | 'near' controls scale, shadow, and parallax intensity.
 */
export const SPOTLIGHT_TECH_ITEMS = [
  // Left of head & upper-left aura
  { id: 'react', name: 'React', x: 22, y: 22, depth: 'near', floatY: 6, floatX: 3, duration: 5.4, delay: 0.1 },
  { id: 'typescript', name: 'TypeScript', x: 32, y: 14, depth: 'mid', floatY: 5, floatX: -2, duration: 6.1, delay: 0.5 },
  { id: 'javascript', name: 'JavaScript', x: 15, y: 36, depth: 'mid', floatY: 5, floatX: 3, duration: 5.8, delay: 0.9 },
  { id: 'tailwindcss', name: 'Tailwind CSS', x: 29, y: 34, depth: 'far', floatY: 4, floatX: -2, duration: 6.6, delay: 0.3 },

  // Right of head & upper-right aura
  { id: 'python', name: 'Python', x: 73, y: 14, depth: 'mid', floatY: 5, floatX: 2, duration: 5.9, delay: 0.4 },
  { id: 'nodejs', name: 'Node.js', x: 82, y: 24, depth: 'near', floatY: 6, floatX: -3, duration: 5.2, delay: 0.8 },
  { id: 'csharp', name: 'C#', x: 76, y: 36, depth: 'far', floatY: 4, floatX: 2, duration: 6.4, delay: 0.2 },
  { id: 'dotnet', name: '.NET', x: 89, y: 39, depth: 'mid', floatY: 5, floatX: -2, duration: 5.7, delay: 1.1 },

  // Left shoulder & sleeve contour
  { id: 'docker', name: 'Docker', x: 12, y: 53, depth: 'near', floatY: 6, floatX: 3, duration: 5.5, delay: 0.6 },
  { id: 'postgresql', name: 'PostgreSQL', x: 26, y: 51, depth: 'mid', floatY: 5, floatX: -2, duration: 6.2, delay: 0.2 },
  { id: 'git', name: 'Git', x: 9, y: 70, depth: 'far', floatY: 4, floatX: 2, duration: 6.8, delay: 1.0 },
  { id: 'linux', name: 'Linux', x: 23, y: 68, depth: 'near', floatY: 6, floatX: -3, duration: 5.3, delay: 0.7 },
  { id: 'vite', name: 'Vite', x: 15, y: 86, depth: 'mid', floatY: 5, floatX: 2, duration: 6.0, delay: 0.4 },

  // Right shoulder & sleeve contour
  { id: 'supabase', name: 'Supabase', x: 73, y: 52, depth: 'mid', floatY: 5, floatX: 2, duration: 6.0, delay: 0.9 },
  { id: 'aws', name: 'AWS', x: 87, y: 55, depth: 'near', floatY: 6, floatX: -3, duration: 5.6, delay: 0.3 },
  { id: 'cloudflare', name: 'Cloudflare', x: 79, y: 69, depth: 'far', floatY: 4, floatX: 2, duration: 6.5, delay: 0.8 },
  { id: 'nginx', name: 'Nginx', x: 91, y: 72, depth: 'mid', floatY: 5, floatX: -2, duration: 5.8, delay: 0.1 },
  { id: 'figma', name: 'Figma', x: 84, y: 86, depth: 'near', floatY: 6, floatX: 3, duration: 5.4, delay: 0.6 },

  // Lower chest & shirt torso (strictly below chin/collar)
  { id: 'github', name: 'GitHub', x: 41, y: 60, depth: 'mid', floatY: 5, floatX: -2, duration: 6.3, delay: 0.5 },
  { id: 'mysql', name: 'MySQL', x: 59, y: 60, depth: 'far', floatY: 4, floatX: 2, duration: 6.7, delay: 0.2 },
  { id: 'vscode', name: 'Visual Studio Code', x: 49, y: 72, depth: 'near', floatY: 6, floatX: -2, duration: 5.5, delay: 0.9 },
  { id: 'postman', name: 'Postman', x: 36, y: 77, depth: 'mid', floatY: 5, floatX: 3, duration: 6.1, delay: 0.4 },
  { id: 'github-actions', name: 'GitHub Actions', x: 64, y: 78, depth: 'mid', floatY: 5, floatX: -2, duration: 5.9, delay: 0.7 },
  { id: 'npm', name: 'npm', x: 50, y: 88, depth: 'far', floatY: 4, floatX: 2, duration: 6.5, delay: 0.3 },
]

export const DEPTH_STYLES = {
  far: {
    sizeClass: 'h-8 w-8 sm:h-9 sm:w-9 rounded-xl p-1.5',
    iconClass: 'h-4 w-4 sm:h-[18px] sm:w-[18px]',
    opacityClass: 'opacity-85',
    shadowClass: 'shadow-[0_6px_16px_rgba(15,23,42,0.10)]',
    parallaxRange: 6,
  },
  mid: {
    sizeClass: 'h-10 w-10 sm:h-11 sm:w-11 rounded-2xl p-2',
    iconClass: 'h-5 w-5 sm:h-6 sm:w-6',
    opacityClass: 'opacity-95',
    shadowClass: 'shadow-[0_10px_24px_rgba(15,23,42,0.13)]',
    parallaxRange: 12,
  },
  near: {
    sizeClass: 'h-11 w-11 sm:h-12 sm:w-12 rounded-2xl p-2.5',
    iconClass: 'h-6 w-6 sm:h-[26px] sm:w-[26px]',
    opacityClass: 'opacity-100',
    shadowClass: 'shadow-[0_14px_30px_rgba(15,23,42,0.18)]',
    parallaxRange: 18,
  },
}
