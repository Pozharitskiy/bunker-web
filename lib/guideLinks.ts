import type { PageId, RouteLang } from './seo'

/** Short labels for the footer. Kept apart from lib/guides so the footer, a
 *  client component, does not ship every guide's full text to the browser. */
export const GUIDE_LINKS: Record<RouteLang, { id: PageId; label: string }[]> = {
  en: [
    { id: 'rules', label: 'Bunker game rules' },
    { id: 'mafia-like', label: 'Games like Mafia' },
    { id: 'one-phone', label: 'One-phone party games' },
  ],
  es: [
    { id: 'rules', label: 'Reglas del juego Bunker' },
    { id: 'mafia-like', label: 'Juegos como Mafia' },
    { id: 'one-phone', label: 'Juegos de fiesta con un móvil' },
  ],
  fr: [
    { id: 'rules', label: 'Règles du jeu Bunker' },
    { id: 'mafia-like', label: 'Jeux comme Loup-garou' },
    { id: 'one-phone', label: 'Jeux de soirée sur téléphone' },
  ],
}
