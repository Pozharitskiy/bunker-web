import type { Lang } from './i18n'

/** The five scenarios, named exactly as the app names them in each language.
 *  Order matches WORLD_ART. */
export const WORLD_ART = ['nuclear', 'fungal', 'cyber', 'blood', 'citadel'] as const

export const WORLD_NAMES: Record<Lang, string[]> = {
  en: ["Nuclear Winter", "Fungal Outbreak", "Cyber Uprising", "Blood Eclipse", "Last Citadel"],
  ru: ["Ядерная зима", "Грибковая эпидемия", "Кибер-восстание", "Кровавое затмение", "Последняя цитадель"],
  pl: ["Nuklearna Zima", "Wybuch grzybicy", "Bunt maszyn", "Krew i zaćmienie", "Ostatnia cytadela"],
  de: ["Nuklearer Winter", "Pilz-Epidemie", "Kybernetischer Aufstand", "Blutfinsternis", "Letzte Zitadelle"],
  fr: ["Hiver nucléaire", "Épidémie fongique", "Soulèvement cybernétique", "Éclipse de sang", "Dernière citadelle"],
  es: ["Invierno Nuclear", "Brote Fúngico", "Levantamiento Cibernético", "Eclipse de Sangre", "Última Ciudadela"],
  it: ["Inverno Nucleare", "Epidemia Fungina", "Rivolta Cibernetica", "Eclissi di Sangue", "Ultima Cittadella"],
  pt: ["Inverno Nuclear", "Surto Fúngico", "Levante Cibernético", "Eclipse de Sangue", "Última Cidadela"],
  tr: ["Nükleer Kış", "Mantar Salgını", "Siber Ayaklanma", "Kanlı Tutulma", "Son Kale"],
  zh: ["核冬天", "真菌爆发", "网络起义", "血月食", "最后要塞"],
  ja: ["核の冬", "菌類のパンデミック", "サイバーの反乱", "血の日食", "最後の要塞"],
  ko: ["핵동기", "진균 발병", "사이버 반란", "혈액 식", "마지막 요새"],
  ar: ["الشتاء النووي", "تفشي الفطريات", "الثورة الإلكترونية", "كسوف الدم", "الحصن الأخير"],
}

/** Said next to the pictures so nobody installs expecting five free worlds. */
export const WORLDS_NOTE: Record<Lang, string> = {
  en: 'Nuclear Winter is included. Other worlds need a subscription.',
  ru: '«Ядерная зима» открыта. Остальные миры по подписке.',
  pl: 'Nuklearna Zima w zestawie. Inne światy w subskrypcji.',
  de: 'Nuklearer Winter inklusive. Weitere Welten im Abo.',
  fr: 'Hiver nucléaire inclus. Les autres mondes sur abonnement.',
  es: 'Invierno Nuclear incluido. Los demás mundos, con suscripción.',
  it: 'Inverno Nucleare incluso. Gli altri mondi con abbonamento.',
  pt: 'Inverno Nuclear incluso. Outros mundos por assinatura.',
  tr: 'Nükleer Kış dahil. Diğer dünyalar abonelikle.',
  zh: '核冬天免费开放，其他世界需要订阅。',
  ja: '「核の冬」は無料。ほかの世界はサブスクリプションが必要です。',
  ko: '핵동기는 기본 포함. 다른 세계는 구독이 필요합니다.',
  ar: 'الشتاء النووي متاح مجانًا. العوالم الأخرى تتطلب اشتراكًا.',
}
