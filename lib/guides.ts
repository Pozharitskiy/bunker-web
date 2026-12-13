import type { PageId, RouteLang } from './seo'

export type GuideId = Exclude<PageId, 'bunker'>
export const GUIDE_IDS: GuideId[] = ['rules', 'mafia-like', 'one-phone']

interface Section {
  h: string
  p?: string[]
  steps?: string[]
  list?: string[]
  games?: { name: string; meta: string; body: string }[]
}

export interface Guide {
  title: string
  description: string
  nav: string
  h1: string
  intro: string
  updated: string
  sections: Section[]
  faqs: { q: string; a: string }[]
}

export const GUIDE_UI: Record<RouteLang, { ctaTitle: string; ctaBody: string; ctaButton: string; faq: string; more: string }> = {
  en: {
    ctaTitle: 'Let the phone run the game',
    ctaBody: 'Bunker deals the cards, keeps the time, throws in events and counts the votes. One iPhone for 4–12 players, free to download.',
    ctaButton: 'Get Bunker on the App Store',
    faq: 'Questions people ask',
    more: 'Keep reading',
  },
  es: {
    ctaTitle: 'Deja que el móvil dirija la partida',
    ctaBody: 'Bunker reparte las cartas, controla el tiempo, lanza eventos y cuenta los votos. Un iPhone para 4–12 jugadores, descarga gratuita.',
    ctaButton: 'Descargar Bunker',
    faq: 'Preguntas frecuentes',
    more: 'Sigue leyendo',
  },
  fr: {
    ctaTitle: 'Laissez le téléphone mener la partie',
    ctaBody: 'Bunker distribue les cartes, gère le temps, déclenche des événements et compte les votes. Un iPhone pour 4 à 12 joueurs, téléchargement gratuit.',
    ctaButton: 'Télécharger Bunker',
    faq: 'Questions fréquentes',
    more: 'À lire aussi',
  },
}

const UPDATED = '2026-12-13'

export const GUIDES: Record<GuideId, Record<RouteLang, Guide>> = {
  rules: {
    en: {
      title: 'Bunker Game Rules: How to Play With Cards or One Phone',
      description: 'Full Bunker party game rules: setup, character cards, rounds, voting and how many seats the bunker has. Play with pen and paper or one phone.',
      nav: 'Rules',
      h1: 'Bunker game rules: how to play',
      updated: UPDATED,
      intro: 'A disaster has ended the world. Your group has found a bunker, but it only has room for about half of you. Everyone gets a random character and has to argue for a seat. Each round the table votes one person out, until the survivors fit.',
      sections: [
        {
          h: 'What you need',
          list: [
            '4 to 12 players. Six to ten gives the best arguments.',
            'Paper, pens and a timer, or one phone with the Bunker app.',
            'Around 10 minutes per round. A bigger group needs more rounds.',
          ],
        },
        {
          h: 'Setup',
          steps: [
            'Choose the disaster: nuclear winter, a fungal outbreak, a machine uprising. It decides which skills matter, so read it aloud.',
            'Set the number of seats. Around half the group works well: 4 seats for 8 players, 5 for 10. The app picks between 40% and 60% of the players.',
            'Give every player a secret character with four cards: profession, health, hobby and baggage.',
            'Look at your own cards and show them to nobody.',
          ],
        },
        {
          h: 'How a round works',
          steps: [
            'Reveal. Each player picks one of their cards to show everyone. Start with your strongest card, or get a bad one out early while nobody is being voted out.',
            'Speak. Each player gets one minute to explain why the bunker needs them.',
            'Discuss. Five minutes of open argument. Make deals, point at gaps in other stories, question the cards people keep hiding.',
            'Vote. Everyone votes in secret for the person to leave. The one with the most votes is out.',
          ],
          p: ['Round one is for introductions only: reveal a card and speak, but do not vote. Voting starts in round two.'],
        },
        {
          h: 'How the game ends',
          p: ['When the number of players left equals the number of seats, the doors close and those players win. Then the best part: everyone turns over their hidden cards, and the group finds out who it really saved.'],
        },
        {
          h: 'Card ideas if you play on paper',
          list: [
            'Profession: surgeon, electrician, farmer, tax inspector, magician, submarine cook.',
            'Health: perfectly healthy, asthma, broken leg, sleepwalker, allergic to dust.',
            'Hobby: beekeeping, lock picking, karaoke, mushroom hunting, chess.',
            'Baggage: crate of seeds, rifle without bullets, guitar, water filter, forty cans of cat food.',
          ],
          p: ['Write at least two more cards of each type than you have players, shuffle each pile and deal one from each. Mix useful, useless and awkward cards: a table full of surgeons has nothing to argue about.'],
        },
        {
          h: 'Tips for staying in',
          list: [
            'Tie your card to the disaster. A beekeeper is a joke until somebody asks who will pollinate the crops.',
            'Admit a weakness before someone finds it. A hidden card draws more suspicion than a bad one.',
            'Do not be the most useful person too early. Obvious leaders get voted out together.',
          ],
        },
      ],
      faqs: [
        { q: 'How many people can play Bunker?', a: 'Four to twelve. With four or five players the game is short. With eight or more you get alliances and several votes.' },
        { q: 'Do you need a game master?', a: 'On paper it helps if one person keeps the time and counts the votes. In the app the phone does that, so everyone plays.' },
        { q: 'What happens if the vote is tied?', a: 'A simple house rule: the tied players get 30 seconds each to defend themselves, then everyone votes again between them.' },
        { q: 'Can you lie in Bunker?', a: 'You can bluff about cards you have not revealed and exaggerate how useful you are. A revealed card is a fact and stays on the table.' },
      ],
    },
    es: {
      title: 'Reglas del juego Bunker: cómo jugar con cartas o un móvil',
      description: 'Reglas completas del juego del búnker: preparación, cartas de personaje, rondas, votación y número de plazas. Con papel y lápiz o un solo móvil.',
      nav: 'Reglas',
      h1: 'Reglas del juego Bunker: cómo se juega',
      updated: UPDATED,
      intro: 'Una catástrofe ha acabado con el mundo. Tu grupo ha encontrado un búnker, pero solo cabe más o menos la mitad. Cada uno recibe un personaje al azar y tiene que defender su plaza. En cada ronda la mesa vota y echa a alguien, hasta que los supervivientes caben.',
      sections: [
        {
          h: 'Qué necesitas',
          list: [
            'De 4 a 12 jugadores. Entre seis y diez salen las mejores discusiones.',
            'Papel, bolígrafos y un cronómetro, o un móvil con la app Bunker.',
            'Unos 10 minutos por ronda. Cuanta más gente, más rondas.',
          ],
        },
        {
          h: 'Preparación',
          steps: [
            'Elegid la catástrofe: invierno nuclear, plaga de hongos, rebelión de las máquinas. Decide qué habilidades importan, así que leedla en voz alta.',
            'Fijad el número de plazas. La mitad del grupo funciona bien: 4 plazas para 8 jugadores, 5 para 10. La app elige entre el 40 % y el 60 %.',
            'Dad a cada jugador un personaje secreto con cuatro cartas: profesión, salud, afición y equipaje.',
            'Mira tus cartas y no se las enseñes a nadie.',
          ],
        },
        {
          h: 'Cómo es una ronda',
          steps: [
            'Revelar. Cada jugador elige una de sus cartas y la enseña a todos. Empieza por la mejor, o suelta una mala pronto, cuando todavía no se vota.',
            'Hablar. Cada jugador tiene un minuto para explicar por qué el búnker lo necesita.',
            'Debatir. Cinco minutos de discusión abierta. Pactad, buscad fallos en las historias y preguntad por las cartas que alguien sigue escondiendo.',
            'Votar. Todos votan en secreto quién se va. Sale quien tenga más votos.',
          ],
          p: ['La primera ronda es solo de presentación: se revela una carta y se habla, pero no se vota. Las votaciones empiezan en la segunda.'],
        },
        {
          h: 'Cómo termina',
          p: ['Cuando quedan tantos jugadores como plazas, las puertas se cierran y esos jugadores ganan. Entonces llega lo mejor: todos enseñan sus cartas ocultas y el grupo descubre a quién ha salvado de verdad.'],
        },
        {
          h: 'Ideas de personajes para jugar con papel',
          list: [
            'Profesión: cirujana, electricista, agricultor, inspector de Hacienda, mago, cocinera de submarino.',
            'Salud: sano del todo, asma, pierna rota, sonambulismo, alergia al polvo.',
            'Afición: apicultura, abrir cerraduras, karaoke, buscar setas, ajedrez.',
            'Equipaje: caja de semillas, rifle sin balas, guitarra, filtro de agua, cuarenta latas de comida para gatos.',
          ],
          p: ['Escribid de cada tipo al menos dos cartas más que jugadores, barajad cada montón y repartid una de cada. Mezclad cartas útiles, inútiles e incómodas: una mesa llena de cirujanos no tiene nada que discutir.'],
        },
        {
          h: 'Consejos para quedarte dentro',
          list: [
            'Relaciona tu carta con la catástrofe. Un apicultor es un chiste hasta que alguien pregunta quién va a polinizar los cultivos.',
            'Admite una debilidad antes de que la descubran. Una carta escondida levanta más sospechas que una mala.',
            'No seas el más útil demasiado pronto. A los líderes evidentes los echan entre todos.',
          ],
        },
      ],
      faqs: [
        { q: '¿Cuántas personas pueden jugar a Bunker?', a: 'De cuatro a doce. Con cuatro o cinco la partida es corta. Con ocho o más aparecen las alianzas y hay varias votaciones.' },
        { q: '¿Hace falta un director de juego?', a: 'Con papel conviene que alguien controle el tiempo y cuente los votos. En la app lo hace el móvil, así que juegan todos.' },
        { q: '¿Qué pasa si hay empate en la votación?', a: 'Una regla casera sencilla: los empatados tienen 30 segundos cada uno para defenderse y se vuelve a votar solo entre ellos.' },
        { q: '¿Se puede mentir en Bunker?', a: 'Puedes farolear sobre las cartas que no has revelado y exagerar lo útil que eres. Una carta revelada es un hecho y se queda en la mesa.' },
      ],
    },
    fr: {
      title: 'Règles du jeu Bunker : jouer avec des cartes ou un téléphone',
      description: 'Les règles complètes du jeu du bunker : préparation, cartes personnage, tours, vote et nombre de places. Avec papier et stylo ou un seul téléphone.',
      nav: 'Règles',
      h1: 'Règles du jeu Bunker : comment jouer',
      updated: UPDATED,
      intro: "Une catastrophe a mis fin au monde. Votre groupe a trouvé un bunker, mais il n'y a de la place que pour la moitié d'entre vous environ. Chacun reçoit un personnage au hasard et doit défendre sa place. À chaque tour, la table vote et exclut quelqu'un, jusqu'à ce que les survivants tiennent dans l'abri.",
      sections: [
        {
          h: 'Ce qu’il vous faut',
          list: [
            'De 4 à 12 joueurs. Les meilleurs débats naissent entre six et dix.',
            "Du papier, des stylos et un minuteur, ou un téléphone avec l'app Bunker.",
            'Environ 10 minutes par tour. Plus le groupe est grand, plus il y a de tours.',
          ],
        },
        {
          h: 'Préparation',
          steps: [
            'Choisissez la catastrophe : hiver nucléaire, invasion de champignons, révolte des machines. Elle détermine les compétences utiles, alors lisez-la à voix haute.',
            "Fixez le nombre de places. La moitié du groupe convient bien : 4 places pour 8 joueurs, 5 pour 10. L'app choisit entre 40 % et 60 %.",
            'Donnez à chaque joueur un personnage secret avec quatre cartes : profession, santé, loisir et bagage.',
            'Regardez vos cartes et ne les montrez à personne.',
          ],
        },
        {
          h: 'Le déroulement d’un tour',
          steps: [
            "Révéler. Chaque joueur choisit une de ses cartes et la montre à tous. Commencez par la meilleure, ou sortez-en une mauvaise tôt, tant qu'on ne vote pas.",
            'Parler. Chaque joueur a une minute pour expliquer pourquoi le bunker a besoin de lui.',
            "Débattre. Cinq minutes de discussion libre. Négociez, cherchez les failles, interrogez ceux qui cachent encore une carte.",
            'Voter. Chacun vote en secret pour la personne à exclure. Celle qui reçoit le plus de voix sort.',
          ],
          p: ["Le premier tour sert aux présentations : on révèle une carte et on parle, mais on ne vote pas. Les votes commencent au deuxième tour."],
        },
        {
          h: 'La fin de la partie',
          p: ["Quand il reste autant de joueurs que de places, les portes se ferment et ces joueurs gagnent. Vient alors le meilleur moment : chacun dévoile ses cartes cachées et le groupe découvre qui il a vraiment sauvé."],
        },
        {
          h: 'Idées de personnages pour jouer sur papier',
          list: [
            'Profession : chirurgienne, électricien, agricultrice, inspecteur des impôts, magicien, cuisinière de sous-marin.',
            'Santé : en pleine forme, asthme, jambe cassée, somnambulisme, allergie à la poussière.',
            'Loisir : apiculture, crochetage de serrures, karaoké, cueillette de champignons, échecs.',
            'Bagage : caisse de graines, fusil sans balles, guitare, filtre à eau, quarante boîtes de pâtée pour chat.',
          ],
          p: ["Écrivez pour chaque type au moins deux cartes de plus que de joueurs, mélangez chaque pile et distribuez-en une de chaque. Variez les cartes utiles, inutiles et gênantes : une table remplie de chirurgiens n'a rien à débattre."],
        },
        {
          h: 'Conseils pour garder sa place',
          list: [
            'Reliez votre carte à la catastrophe. Un apiculteur fait rire, jusqu’à ce que quelqu’un demande qui va polliniser les cultures.',
            "Avouez une faiblesse avant qu'on la découvre. Une carte cachée éveille plus de soupçons qu'une mauvaise carte.",
            "Ne soyez pas trop vite le plus utile. Les leaders évidents se font exclure par tous les autres.",
          ],
        },
      ],
      faqs: [
        { q: 'À combien peut-on jouer à Bunker ?', a: "De quatre à douze. À quatre ou cinq, la partie est courte. À huit ou plus, des alliances se forment et il y a plusieurs votes." },
        { q: 'Faut-il un maître du jeu ?', a: "Sur papier, mieux vaut que quelqu'un gère le temps et compte les voix. Dans l'app, le téléphone s'en charge et tout le monde joue." },
        { q: "Que faire en cas d'égalité au vote ?", a: 'Une règle maison simple : les joueurs à égalité ont 30 secondes chacun pour se défendre, puis on revote uniquement entre eux.' },
        { q: 'Peut-on mentir dans Bunker ?', a: "Vous pouvez bluffer sur les cartes non révélées et exagérer votre utilité. Une carte révélée est un fait et reste sur la table." },
      ],
    },
  },

  'mafia-like': {
    en: {
      title: '9 Games Like Mafia and Werewolf, by Group Size',
      description: 'Nine social deduction games like Mafia for small and large groups, with player counts, who needs a host and what makes each one different.',
      nav: 'Games like Mafia',
      h1: '9 games like Mafia, sorted by group size',
      updated: UPDATED,
      intro: 'Mafia has two problems: it needs a big group, and whoever dies first sits and watches. These nine games keep the lying and the accusations and fix at least one of those. We make the first one, Bunker. The other eight are not ours.',
      sections: [
        {
          h: 'Small groups: from 3 or 4 players',
          games: [
            { name: 'Bunker', meta: '4–12 players · one phone or paper · no host', body: 'No secret teams. Everyone has a random character and argues for a seat in a shelter that is too small. Pick it when your group likes debating more than hunting for a traitor.' },
            { name: 'Spyfall', meta: '3–8 players · cards · no host', body: 'Everyone knows the location except the spy. You ask each other questions that prove you belong without giving the place away. Rounds last minutes.' },
            { name: 'The Chameleon', meta: '3–8 players · cards · no host', body: 'Everyone knows the secret word except one person, and each player says a single related word. The easiest game here to teach.' },
            { name: 'One Night Ultimate Werewolf', meta: '3–10 players · cards and a free narrator app', body: 'Werewolf cut down to one night and one vote. Nobody is knocked out early, because there is only one round.' },
          ],
        },
        {
          h: 'Medium groups: 5 to 10 players',
          games: [
            { name: 'The Resistance: Avalon', meta: '5–10 players · cards · no host', body: 'Teams go on quests and traitors try to sink them. Nobody is eliminated. Merlin knows who is evil but cannot be obvious about it.' },
            { name: 'Secret Hitler', meta: '5–10 players · board game · no host', body: 'Elections, forced policies and a hidden minority. The best choice for a table that enjoys political blame.' },
            { name: 'Deception: Murder in Hong Kong', meta: '4–12 players · cards · one player gives clues', body: 'An investigator who knows the answer can only point to clue tiles. Closer to a detective story than to Mafia.' },
          ],
        },
        {
          h: 'Large groups',
          games: [
            { name: 'Blood on the Clocktower', meta: '5–20 players · needs a storyteller', body: 'The deepest Werewolf relative. Dead players keep talking and have one last vote. Plan an entire evening and a prepared host.' },
            { name: 'Two Rooms and a Boom', meta: '6–30 players · two rooms', body: 'Two teams are split between two rooms and swap hostages against the clock. Works when there are too many people for one table.' },
          ],
        },
        {
          h: 'How to choose',
          list: [
            'Nobody wants to be the host: Bunker, Spyfall, Avalon.',
            'Nobody should sit out: One Night Ultimate Werewolf, Avalon, The Chameleon.',
            'You have nothing with you but a phone: Bunker, or classic Mafia with an app as narrator.',
            'New players who are shy about lying: The Chameleon, then Bunker.',
          ],
        },
      ],
      faqs: [
        { q: 'What game is like Mafia but for a small group?', a: 'With three or four people try Spyfall, The Chameleon or One Night Ultimate Werewolf. Bunker starts at four players.' },
        { q: 'Is there a game like Mafia without a moderator?', a: 'Yes. Bunker, Spyfall, The Resistance: Avalon and Secret Hitler all run without one.' },
        { q: 'What is the difference between Mafia and Werewolf?', a: 'Almost none. Werewolf is Mafia with a different theme and, in most versions, more special roles.' },
      ],
    },
    es: {
      title: '9 juegos como Mafia y Hombre Lobo, según el grupo',
      description: 'Nueve juegos de deducción social parecidos a Mafia para grupos pequeños y grandes: cuántos jugadores, si hace falta narrador y qué tiene cada uno.',
      nav: 'Juegos como Mafia',
      h1: '9 juegos como Mafia, según cuántos seáis',
      updated: UPDATED,
      intro: 'Mafia tiene dos problemas: necesita un grupo grande y quien muere primero se queda mirando. Estos nueve juegos mantienen las mentiras y las acusaciones, y arreglan al menos uno de los dos. El primero, Bunker, lo hacemos nosotros. Los otros ocho no son nuestros.',
      sections: [
        {
          h: 'Grupos pequeños: desde 3 o 4 jugadores',
          games: [
            { name: 'Bunker', meta: '4–12 jugadores · un móvil o papel · sin narrador', body: 'No hay equipos secretos. Cada uno tiene un personaje al azar y defiende su plaza en un refugio demasiado pequeño. Ideal si a tu grupo le gusta más discutir que buscar al traidor.' },
            { name: 'Spyfall', meta: '3–8 jugadores · cartas · sin narrador', body: 'Todos conocen el lugar menos el espía. Os hacéis preguntas para demostrar que lo sabéis sin delatarlo. Las rondas duran minutos.' },
            { name: 'The Chameleon (Camaleón)', meta: '3–8 jugadores · cartas · sin narrador', body: 'Todos saben la palabra secreta menos uno, y cada jugador dice una sola palabra relacionada. El más fácil de explicar de esta lista.' },
            { name: 'One Night Ultimate Werewolf', meta: '3–10 jugadores · cartas y app narradora gratuita', body: 'El Hombre Lobo reducido a una noche y una votación. Nadie queda fuera antes de tiempo, porque solo hay una ronda.' },
          ],
        },
        {
          h: 'Grupos medianos: de 5 a 10 jugadores',
          games: [
            { name: 'La Resistencia: Avalon', meta: '5–10 jugadores · cartas · sin narrador', body: 'Los equipos salen de misión y los traidores intentan hundirlas. No se elimina a nadie. Merlín sabe quiénes son los malos, pero no puede dejarlo ver.' },
            { name: 'Secret Hitler', meta: '5–10 jugadores · tablero · sin narrador', body: 'Elecciones, leyes forzadas y una minoría oculta. La mejor opción para quien disfruta echando culpas políticas.' },
            { name: 'Deception: Murder in Hong Kong', meta: '4–12 jugadores · cartas · uno da las pistas', body: 'Un investigador conoce la solución, pero solo puede señalar pistas. Se parece más a una novela policíaca que a Mafia.' },
          ],
        },
        {
          h: 'Grupos grandes',
          games: [
            { name: 'Blood on the Clocktower', meta: '5–20 jugadores · necesita narrador', body: 'El pariente más profundo del Hombre Lobo. Los muertos siguen hablando y conservan un último voto. Reserva toda la noche y un narrador preparado.' },
            { name: 'Two Rooms and a Boom', meta: '6–30 jugadores · dos habitaciones', body: 'Dos equipos repartidos en dos habitaciones intercambian rehenes a contrarreloj. Funciona cuando no cabéis en una mesa.' },
          ],
        },
        {
          h: 'Cómo elegir',
          list: [
            'Nadie quiere ser narrador: Bunker, Spyfall, Avalon.',
            'Nadie debe quedarse fuera: One Night Ultimate Werewolf, Avalon, The Chameleon.',
            'Solo lleváis un móvil: Bunker, o Mafia clásico con una app como narrador.',
            'Hay gente nueva a la que le cuesta mentir: The Chameleon y después Bunker.',
          ],
        },
      ],
      faqs: [
        { q: '¿Qué juego se parece a Mafia para pocos jugadores?', a: 'Con tres o cuatro personas probad Spyfall, The Chameleon u One Night Ultimate Werewolf. Bunker empieza en cuatro jugadores.' },
        { q: '¿Hay juegos como Mafia sin narrador?', a: 'Sí. Bunker, Spyfall, La Resistencia: Avalon y Secret Hitler se juegan sin él.' },
        { q: '¿Qué diferencia hay entre Mafia y Hombre Lobo?', a: 'Casi ninguna. Hombre Lobo es Mafia con otra ambientación y, en la mayoría de versiones, más roles especiales.' },
      ],
    },
    fr: {
      title: '9 jeux comme Loup-garou, selon le nombre de joueurs',
      description: 'Neuf jeux de déduction sociale comme Loup-garou et Mafia, pour petits et grands groupes : nombre de joueurs, meneur ou non, et leurs différences.',
      nav: 'Jeux comme Loup-garou',
      h1: '9 jeux comme Loup-garou, selon votre groupe',
      updated: UPDATED,
      intro: "Loup-garou a deux défauts : il faut être nombreux, et le premier éliminé regarde les autres jouer. Ces neuf jeux gardent les mensonges et les accusations, et corrigent au moins un des deux. Nous éditons le premier, Bunker. Les huit autres ne sont pas de nous.",
      sections: [
        {
          h: 'Petits groupes : dès 3 ou 4 joueurs',
          games: [
            { name: 'Bunker', meta: '4–12 joueurs · un téléphone ou du papier · sans meneur', body: "Pas d'équipes secrètes. Chacun reçoit un personnage au hasard et défend sa place dans un abri trop petit. À choisir si votre groupe préfère débattre plutôt que traquer un traître." },
            { name: 'Spyfall', meta: '3–8 joueurs · cartes · sans meneur', body: "Tout le monde connaît le lieu, sauf l'espion. Vous vous posez des questions pour prouver que vous savez, sans trahir l'endroit. Une manche dure quelques minutes." },
            { name: 'The Chameleon (Caméléon)', meta: '3–8 joueurs · cartes · sans meneur', body: "Tout le monde connaît le mot secret sauf une personne, et chacun dit un seul mot en rapport. Le plus simple à expliquer de cette liste." },
            { name: 'One Night Ultimate Werewolf', meta: '3–10 joueurs · cartes et app narratrice gratuite', body: "Loup-garou réduit à une nuit et un vote. Personne n'est éliminé trop tôt, puisqu'il n'y a qu'une manche." },
          ],
        },
        {
          h: 'Groupes moyens : de 5 à 10 joueurs',
          games: [
            { name: 'The Resistance: Avalon', meta: '5–10 joueurs · cartes · sans meneur', body: "Des équipes partent en quête et les traîtres les font échouer. Aucun joueur n'est éliminé. Merlin connaît les méchants, mais ne doit pas le montrer." },
            { name: 'Secret Hitler', meta: '5–10 joueurs · plateau · sans meneur', body: 'Des élections, des lois imposées et une minorité cachée. Le meilleur choix pour une table qui aime les accusations politiques.' },
            { name: 'Deception: Murder in Hong Kong', meta: '4–12 joueurs · cartes · un joueur donne les indices', body: "Un enquêteur connaît la solution, mais ne peut que désigner des indices. Plus proche d'un roman policier que de Loup-garou." },
          ],
        },
        {
          h: 'Grands groupes',
          games: [
            { name: 'Blood on the Clocktower', meta: '5–20 joueurs · meneur indispensable', body: "Le cousin le plus riche de Loup-garou. Les morts continuent de parler et gardent un dernier vote. Prévoyez la soirée entière et un meneur préparé." },
            { name: 'Two Rooms and a Boom', meta: '6–30 joueurs · deux pièces', body: 'Deux équipes réparties dans deux pièces échangent des otages contre la montre. Idéal quand vous ne tenez plus autour d’une table.' },
          ],
        },
        {
          h: 'Comment choisir',
          list: [
            'Personne ne veut être meneur : Bunker, Spyfall, Avalon.',
            'Personne ne doit rester sur la touche : One Night Ultimate Werewolf, Avalon, The Chameleon.',
            "Vous n'avez qu'un téléphone : Bunker, ou Loup-garou classique avec une app comme narrateur.",
            'Des débutants mal à l’aise avec le mensonge : The Chameleon, puis Bunker.',
          ],
        },
      ],
      faqs: [
        { q: 'Quel jeu ressemble à Loup-garou pour un petit groupe ?', a: 'À trois ou quatre, essayez Spyfall, The Chameleon ou One Night Ultimate Werewolf. Bunker se joue à partir de quatre.' },
        { q: 'Existe-t-il un jeu comme Loup-garou sans meneur ?', a: 'Oui. Bunker, Spyfall, The Resistance: Avalon et Secret Hitler se jouent sans meneur.' },
        { q: 'Quelle différence entre Mafia et Loup-garou ?', a: "Presque aucune. Loup-garou reprend Mafia avec un autre thème et, dans la plupart des versions, davantage de rôles spéciaux." },
      ],
    },
  },

  'one-phone': {
    en: {
      title: '8 Party Games You Can Play on One Phone',
      description: 'Eight group games that need only one phone: no extra downloads, no board and no cards. Player counts, how each one works and when to play it.',
      nav: 'One-phone games',
      h1: '8 party games to play on one phone',
      updated: UPDATED,
      intro: 'Getting eight people to download the same app ends most game nights before they start. These group games need one phone for the entire room. Some use an app, and some only need a timer.',
      sections: [
        {
          h: 'Pass the phone around',
          games: [
            { name: 'Bunker', meta: '4–12 players · app (ours) · iPhone', body: 'Each player takes the phone, sees a secret character and passes it on. Then everyone argues over who gets a seat in the shelter and votes on the same phone.' },
            { name: 'Mafia or Werewolf', meta: '6+ players · any narrator app', body: 'The phone deals the roles and runs the night, so the person who always narrates can finally play.' },
            { name: 'Odd one out', meta: '3–10 players · app or notes', body: 'Everyone sees the same secret word except one player. Each person says one clue, then the group votes on who was faking.' },
            { name: 'Telephone drawing', meta: '4+ players · any drawing app', body: 'Draw a phrase, pass the phone, and the next person writes what they see. Keep alternating, then look back through the chain.' },
          ],
        },
        {
          h: 'One phone everybody looks at',
          games: [
            { name: 'Forehead charades', meta: '3+ players · app', body: 'Hold the phone to your forehead while the others describe or act out the word. Loud, quick and good for mixed ages.' },
            { name: 'Guess the song', meta: '3+ players · any music app', body: 'One player starts a random track. The first to name it takes the phone and picks the next one.' },
            { name: 'Who is most likely to', meta: '4+ players · app or your own questions', body: 'Read a question, count to three and point at someone. Whoever gets the most fingers tells the story behind it.' },
            { name: 'Thirty-second expert', meta: '3+ players · just a timer', body: 'Give someone an absurd topic and start the clock. They have to lecture for thirty seconds without stopping.' },
          ],
        },
        {
          h: 'Which one for which evening',
          list: [
            'People who have just met: forehead charades or guess the song.',
            'Old friends who like an argument: Bunker or Mafia.',
            'Ten minutes before dinner: odd one out or thirty-second expert.',
            'Long train ride: telephone drawing or Bunker.',
          ],
        },
        {
          h: 'Three things to do before you start',
          list: [
            'Charge the phone. A long game with the screen on drains the battery.',
            'Turn on Do Not Disturb, so a private message does not join the game.',
            'Raise the auto-lock time, so the screen does not go dark between players.',
          ],
        },
      ],
      faqs: [
        { q: 'What group games can you play on one phone?', a: 'Bunker, Mafia with a narrator app, odd one out, forehead charades, telephone drawing and guess the song all work with a single phone.' },
        { q: 'Do all players need to download the app?', a: 'Not for the games on this list. One person has the app, and everyone else passes the phone or looks at the same screen.' },
        { q: 'Which one-phone game is best for a big group?', a: 'Bunker takes up to 12 players. Mafia and who is most likely to can go higher, as long as everyone can hear each other.' },
      ],
    },
    es: {
      title: '8 juegos de fiesta para jugar con un solo móvil',
      description: 'Ocho juegos en grupo que solo necesitan un móvil: sin más descargas, sin tablero y sin cartas. Cuántos jugadores, cómo van y cuándo jugarlos.',
      nav: 'Juegos con un móvil',
      h1: '8 juegos de fiesta para jugar con un solo móvil',
      updated: UPDATED,
      intro: 'Conseguir que ocho personas descarguen la misma app acaba con la noche de juegos antes de empezar. Estos juegos necesitan un móvil para toda la sala. Algunos usan una app y otros solo un cronómetro.',
      sections: [
        {
          h: 'Pasando el móvil',
          games: [
            { name: 'Bunker', meta: '4–12 jugadores · app (nuestra) · iPhone', body: 'Cada jugador coge el móvil, ve un personaje secreto y lo pasa. Luego todos discuten quién entra en el refugio y votan en el mismo móvil.' },
            { name: 'Mafia u Hombre Lobo', meta: '6 o más jugadores · cualquier app narradora', body: 'El móvil reparte los roles y dirige la noche, así que quien siempre narra por fin puede jugar.' },
            { name: 'El impostor', meta: '3–10 jugadores · app o notas', body: 'Todos ven la misma palabra secreta menos uno. Cada persona da una pista y el grupo vota quién estaba fingiendo.' },
            { name: 'Teléfono dibujado', meta: '4 o más jugadores · cualquier app de dibujo', body: 'Dibuja una frase, pasa el móvil y la siguiente persona escribe lo que ve. Seguid alternando y al final repasad la cadena.' },
          ],
        },
        {
          h: 'Un móvil que miran todos',
          games: [
            { name: 'Adivina la palabra en la frente', meta: '3 o más jugadores · app', body: 'Ponte el móvil en la frente mientras los demás describen o imitan la palabra. Ruidoso, rápido y bueno para todas las edades.' },
            { name: 'Adivina la canción', meta: '3 o más jugadores · cualquier app de música', body: 'Alguien pone una canción al azar. Quien la acierta primero coge el móvil y elige la siguiente.' },
            { name: '¿Quién es más probable que…?', meta: '4 o más jugadores · app o preguntas propias', body: 'Leed una pregunta, contad hasta tres y señalad a alguien. Quien reciba más dedos cuenta la historia que hay detrás.' },
            { name: 'Experto en treinta segundos', meta: '3 o más jugadores · solo un cronómetro', body: 'Dale a alguien un tema absurdo y pon el tiempo en marcha. Tiene que dar una charla de treinta segundos sin parar.' },
          ],
        },
        {
          h: 'Cuál elegir según la noche',
          list: [
            'Gente que se acaba de conocer: palabra en la frente o adivina la canción.',
            'Amigos de siempre a los que les gusta discutir: Bunker o Mafia.',
            'Diez minutos antes de cenar: el impostor o experto en treinta segundos.',
            'Un viaje largo en tren: teléfono dibujado o Bunker.',
          ],
        },
        {
          h: 'Tres cosas antes de empezar',
          list: [
            'Carga el móvil. Una partida larga con la pantalla encendida gasta mucha batería.',
            'Activa No molestar, para que un mensaje privado no se una al juego.',
            'Alarga el bloqueo automático, para que la pantalla no se apague entre jugadores.',
          ],
        },
      ],
      faqs: [
        { q: '¿A qué juegos de grupo se puede jugar con un solo móvil?', a: 'Bunker, Mafia con app narradora, el impostor, la palabra en la frente, el teléfono dibujado y adivina la canción funcionan con un único móvil.' },
        { q: '¿Tienen que descargar la app todos los jugadores?', a: 'En los juegos de esta lista, no. Una persona tiene la app y los demás se pasan el móvil o miran la misma pantalla.' },
        { q: '¿Cuál es mejor para un grupo grande?', a: 'Bunker admite hasta 12 jugadores. Mafia y ¿Quién es más probable que…? admiten más, siempre que os oigáis bien.' },
      ],
    },
    fr: {
      title: '8 jeux de soirée à jouer avec un seul téléphone',
      description: "Huit jeux de groupe qui ne demandent qu'un téléphone : rien d'autre à télécharger, ni plateau ni cartes. Nombre de joueurs, principe et bon moment.",
      nav: 'Jeux sur un téléphone',
      h1: '8 jeux de soirée à jouer avec un seul téléphone',
      updated: UPDATED,
      intro: "Demander à huit personnes de télécharger la même app, c'est souvent la fin de la soirée jeux avant son début. Ces jeux demandent un téléphone pour toute la pièce. Certains utilisent une app, d'autres un simple minuteur.",
      sections: [
        {
          h: 'On se passe le téléphone',
          games: [
            { name: 'Bunker', meta: "4–12 joueurs · app (la nôtre) · iPhone", body: "Chaque joueur prend le téléphone, découvre un personnage secret et le passe au suivant. Ensuite, tout le monde débat de qui entre dans l'abri et vote sur le même téléphone." },
            { name: 'Loup-garou ou Mafia', meta: "6 joueurs ou plus · n'importe quelle app narratrice", body: 'Le téléphone distribue les rôles et mène la nuit : celui qui raconte toujours peut enfin jouer.' },
            { name: "L'imposteur", meta: '3–10 joueurs · app ou notes', body: 'Tout le monde voit le même mot secret, sauf une personne. Chacun donne un indice, puis le groupe vote pour désigner celui qui faisait semblant.' },
            { name: 'Téléphone dessiné', meta: "4 joueurs ou plus · n'importe quelle app de dessin", body: 'Dessinez une phrase, passez le téléphone, et la personne suivante écrit ce qu’elle voit. Continuez en alternant, puis remontez la chaîne.' },
          ],
        },
        {
          h: 'Un téléphone que tout le monde regarde',
          games: [
            { name: 'Le mot sur le front', meta: '3 joueurs ou plus · app', body: 'Tenez le téléphone sur votre front pendant que les autres décrivent ou miment le mot. Bruyant, rapide et adapté à tous les âges.' },
            { name: 'Blind test', meta: "3 joueurs ou plus · n'importe quelle app de musique", body: 'Un joueur lance un morceau au hasard. Le premier à le reconnaître prend le téléphone et choisit le suivant.' },
            { name: 'Qui serait capable de… ?', meta: '4 joueurs ou plus · app ou vos propres questions', body: "Lisez une question, comptez jusqu'à trois et désignez quelqu'un. La personne la plus pointée raconte l'histoire derrière." },
            { name: 'Expert en trente secondes', meta: '3 joueurs ou plus · un simple minuteur', body: "Donnez un sujet absurde à quelqu'un et lancez le minuteur. Il doit tenir une conférence de trente secondes sans s'arrêter." },
          ],
        },
        {
          h: 'Quel jeu pour quelle soirée',
          list: [
            'Des gens qui viennent de se rencontrer : le mot sur le front ou un blind test.',
            'De vieux amis qui aiment débattre : Bunker ou Loup-garou.',
            "Dix minutes avant le dîner : l'imposteur ou expert en trente secondes.",
            'Un long trajet en train : téléphone dessiné ou Bunker.',
          ],
        },
        {
          h: 'Trois choses à faire avant de commencer',
          list: [
            "Chargez le téléphone. Une longue partie avec l'écran allumé vide la batterie.",
            "Activez Ne pas déranger, pour qu'un message privé ne s'invite pas dans la partie.",
            "Allongez le délai de verrouillage, pour que l'écran ne s'éteigne pas entre deux joueurs.",
          ],
        },
      ],
      faqs: [
        { q: 'À quels jeux de groupe jouer avec un seul téléphone ?', a: "Bunker, Loup-garou avec une app narratrice, l'imposteur, le mot sur le front, le téléphone dessiné et le blind test se jouent avec un seul téléphone." },
        { q: "Tous les joueurs doivent-ils télécharger l'app ?", a: "Pas pour les jeux de cette liste. Une personne a l'app, les autres se passent le téléphone ou regardent le même écran." },
        { q: 'Quel jeu choisir pour un grand groupe ?', a: "Bunker accepte jusqu'à 12 joueurs. Loup-garou et Qui serait capable de… ? vont au-delà, tant que tout le monde s'entend." },
      ],
    },
  },
}
