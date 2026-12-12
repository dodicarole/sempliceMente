import type { Story } from '@/types'
import type { Lang } from '@/lib/i18n'

/**
 * Storie sociali già pronte, incluse nell'app, in italiano e in francese.
 * Sono visibili a tutti (modalità demo e genitori registrati) e non si possono
 * modificare o cancellare dall'area Genitore. Le immagini stanno in /public/storie.
 */

type Text = Record<Lang, string>
interface BuiltinPage { icon: string; image?: string; text: Text }
interface BuiltinStory { slug: string; title: Text; icon: string; pages: BuiltinPage[] }

const nb = '\u00a0' // spazio indivisibile prima di ! ? : in francese

const STORIES: BuiltinStory[] = [
  {
    slug: 'meky-senza-pannolino',
    title: { it: 'Meky dorme senza pannolino', fr: 'Meky dort sans couche' },
    icon: '🌙',
    pages: [
      { icon: '🌟', image: '/storie/meky/01-crescere.png', text: {
        it: 'Meky sta crescendo. Quando si cresce, si imparano tante cose nuove.',
        fr: 'Meky grandit. Quand on grandit, on apprend plein de choses nouvelles.' } },
      { icon: '🩲', image: '/storie/meky/02-mutandine.png', text: {
        it: 'Adesso Meky dorme senza pannolino. Di notte mette le mutandine e il pigiama, come i bambini grandi.',
        fr: 'Maintenant, Meky dort sans couche. La nuit, il met son slip et son pyjama, comme les grands.' } },
      { icon: '🚽', image: '/storie/meky/03-bagno.png', text: {
        it: 'Prima di andare a letto, Meky fa la pipì nel water. Così la pancia è leggera e si dorme tranquilli.',
        fr: 'Avant d’aller au lit, Meky fait pipi aux toilettes. Comme ça, le ventre est léger et on dort tranquille.' } },
      { icon: '🛏️', image: '/storie/meky/04-buonanotte.png', text: {
        it: 'Poi Meky va a letto. La mamma o il papà gli danno il bacio della buonanotte.',
        fr: 'Puis Meky va au lit. Maman ou papa lui fait un bisou pour lui dire bonne nuit.' } },
      { icon: '💡', image: '/storie/meky/05-lucina.png', text: {
        it: 'Se di notte Meky sente la pipì, si alza e va in bagno. La lucina accesa lo aiuta a trovare la strada. Meky può anche chiamare la mamma o il papà.',
        fr: 'Si la nuit Meky a envie de faire pipi, il se lève et va aux toilettes. La petite veilleuse l’aide à trouver le chemin. Meky peut aussi appeler maman ou papa.' } },
      { icon: '💧', image: '/storie/meky/06-lenzuola.png', text: {
        it: 'A volte può succedere di bagnare il letto. Va bene così: succede a tanti bambini mentre imparano. Il papà o la mamma cambiano le lenzuola e Meky torna a dormire.',
        fr: `Parfois, il peut arriver de mouiller le lit. Ce n’est pas grave${nb}: ça arrive à beaucoup d’enfants pendant qu’ils apprennent. Papa ou maman change les draps et Meky se rendort.` } },
      { icon: '☀️', image: '/storie/meky/07-mattino.png', text: {
        it: 'Al mattino, appena sveglio, Meky va subito a fare la pipì nel water.',
        fr: 'Le matin, dès qu’il se réveille, Meky va tout de suite faire pipi aux toilettes.' } },
      { icon: '🎉', image: '/storie/meky/08-felici.png', text: {
        it: 'Ogni notte Meky impara un po\' di più. La mamma e il papà sono felici. E anche Meky è felice di dormire senza pannolino!',
        fr: `Chaque nuit, Meky apprend un peu plus. Maman et papa sont contents. Et Meky aussi est content de dormir sans couche${nb}!` } },
    ],
  },
  {
    slug: 'meky-paura-del-buio',
    title: { it: 'Meky ha paura del buio', fr: 'Meky a peur du noir' },
    icon: '🌌',
    pages: [
      { icon: '🌙', image: '/storie/meky-buio/01-sera.png', text: {
        it: 'Quando arriva la sera, fuori diventa buio. Il buio arriva ogni notte, ed è una cosa normale.',
        fr: 'Quand le soir arrive, dehors il fait noir. Le noir arrive chaque nuit, et c’est normal.' } },
      { icon: '😟', image: '/storie/meky-buio/02-paura.png', text: {
        it: "A volte Meky ha un po' di paura del buio. Anche tanti altri bambini hanno paura del buio. Va bene sentirsi così.",
        fr: 'Parfois, Meky a un peu peur du noir. Beaucoup d’autres enfants ont peur du noir aussi. C’est normal de se sentir comme ça.' } },
      { icon: '🛏️', image: '/storie/meky-buio/03-cameretta.png', text: {
        it: "Al buio la cameretta di Meky è la stessa di sempre. L'armadio, i giochi e il letto restano al loro posto.",
        fr: 'Dans le noir, la chambre de Meky est la même que d’habitude. L’armoire, les jouets et le lit restent à leur place.' } },
      { icon: '💡', image: '/storie/meky-buio/04-lucina.png', text: {
        it: "Vicino al letto di Meky c'è una lucina. La sua luce morbida lo aiuta a sentirsi tranquillo.",
        fr: 'Près du lit de Meky, il y a une petite veilleuse. Sa lumière douce l’aide à se sentir tranquille.' } },
      { icon: '🧸', image: '/storie/meky-buio/05-orsetto.png', text: {
        it: "Meky dorme abbracciato al suo orsetto. L'orsetto gli fa compagnia tutta la notte.",
        fr: 'Meky dort en serrant son nounours. Le nounours lui tient compagnie toute la nuit.' } },
      { icon: '🌬️', image: '/storie/meky-buio/06-respiri.png', text: {
        it: 'Se Meky sente la paura, fa dei respiri lenti: annusa il fiore e soffia sulla candelina. Piano piano si calma.',
        fr: `Quand Meky a peur, il respire lentement${nb}: il sent la fleur et il souffle sur la bougie. Petit à petit, il se calme.` } },
      { icon: '🤗', image: '/storie/meky-buio/07-chiamare.png', text: {
        it: 'Se la paura non passa, Meky può chiamare la mamma o il papà. Loro sono vicini e arrivano subito.',
        fr: 'Si la peur ne part pas, Meky peut appeler maman ou papa. Ils sont tout près et ils arrivent vite.' } },
      { icon: '⭐', image: '/storie/meky-buio/08-mattino.png', text: {
        it: "Al mattino il buio se ne va e torna il sole. Meky è stato coraggioso! E ogni notte diventa un po' più facile.",
        fr: `Le matin, le noir s’en va et le soleil revient. Meky a été courageux${nb}! Et chaque nuit, c’est un peu plus facile.` } },
    ],
  },
  {
    slug: 'meky-torre-cade',
    title: { it: 'La torre di Meky cade', fr: 'La tour de Meky tombe' },
    icon: '🧱',
    pages: [
      { icon: '🧱', image: '/storie/meky-torre/01-costruire.png', text: {
        it: 'Meky ama costruire torri. Oggi vuole fare la torre più alta di tutte.',
        fr: 'Meky adore construire des tours. Aujourd’hui, il veut faire la tour la plus haute de toutes.' } },
      { icon: '⬆️', image: '/storie/meky-torre/02-altissima.png', text: {
        it: 'Mette un mattoncino sopra l’altro, piano piano. La torre è altissima!',
        fr: `Il pose une brique sur l’autre, doucement. La tour est très très haute${nb}!` } },
      { icon: '💥', image: '/storie/meky-torre/03-crash.png', text: {
        it: 'Ma poi… crash! La torre cade. I mattoncini sono tutti per terra.',
        fr: `Mais tout à coup… crac${nb}! La tour tombe. Les briques sont toutes par terre.` } },
      { icon: '😠', image: '/storie/meky-torre/04-arrabbiato.png', text: {
        it: 'Meky è molto arrabbiato. Sente caldo in faccia e ha voglia di urlare.',
        fr: 'Meky est très en colère. Il a chaud au visage et il a envie de crier.' } },
      { icon: '🌬️', image: '/storie/meky-torre/05-respira.png', text: {
        it: 'Essere arrabbiati va bene. Meky si ferma e respira con Tedo: annusa il fiore, soffia sulla candela. Tre volte.',
        fr: `Être en colère, c’est normal. Meky s’arrête et respire avec Tedo${nb}: il sent la fleur, il souffle sur la bougie. Trois fois.` } },
      { icon: '🙂', image: '/storie/meky-torre/06-calmo.png', text: {
        it: 'Ora Meky è più calmo. Guarda i mattoncini: sono ancora tutti lì, interi.',
        fr: `Maintenant, Meky est plus calme. Il regarde les briques${nb}: elles sont toutes là, entières.` } },
      { icon: '🏗️', image: '/storie/meky-torre/07-ricostruisce.png', text: {
        it: 'Meky ricostruisce la torre. Questa volta mette i mattoncini grandi sotto: così la torre è più forte.',
        fr: `Meky reconstruit la tour. Cette fois, il met les grandes briques en bas${nb}: comme ça, la tour est plus solide.` } },
      { icon: '⭐', image: '/storie/meky-torre/08-ci-riprovo.png', text: {
        it: 'Quando una cosa va storta: mi fermo, respiro e ci riprovo.',
        fr: `Quand quelque chose ne marche pas${nb}: je m’arrête, je respire et je réessaie.` } },
    ],
  },
  {
    slug: 'meky-verifica',
    title: { it: 'Meky e la verifica', fr: 'Meky et le contrôle' },
    icon: '📝',
    pages: [
      { icon: '📅', image: '/storie/meky-verifica/01-venerdi.png', text: {
        it: 'Venerdì a scuola c’è la verifica di geografia.',
        fr: 'Vendredi, à l’école, il y a un contrôle de géographie.' } },
      { icon: '😟', image: '/storie/meky-verifica/02-pancia.png', text: {
        it: 'Meky ha la pancia stretta. Pensa: «E se mi dimentico tutto?»',
        fr: `Meky a le ventre noué. Il pense${nb}: «${nb}Et si j’oublie tout${nb}?${nb}»` } },
      { icon: '🧩', image: '/storie/meky-verifica/03-mamma.png', text: {
        it: 'La mamma dice: «È normale sentirsi un po’ agitati. Ci prepariamo insieme, a piccoli pezzi.»',
        fr: `Maman dit${nb}: «${nb}C’est normal d’être un peu inquiet. On se prépare ensemble, par petits morceaux.${nb}»` } },
      { icon: '📖', image: '/storie/meky-verifica/04-pezzetto.png', text: {
        it: 'Ogni giorno Meky ripassa un pezzetto, per pochi minuti. Poi gioca.',
        fr: 'Chaque jour, Meky révise un petit morceau, pendant quelques minutes. Puis il joue.' } },
      { icon: '🌙', image: '/storie/meky-verifica/05-sera.png', text: {
        it: 'Giovedì sera prepara lo zaino e va a dormire presto.',
        fr: 'Jeudi soir, il prépare son cartable et va se coucher tôt.' } },
      { icon: '🌬️', image: '/storie/meky-verifica/06-respira.png', text: {
        it: 'Venerdì, in classe, Meky respira piano e legge una domanda alla volta.',
        fr: 'Vendredi, en classe, Meky respire doucement et lit une question à la fois.' } },
      { icon: '➡️', image: '/storie/meky-verifica/07-prossima.png', text: {
        it: 'Una domanda è difficile. Meky passa alla prossima, e dopo ci torna.',
        fr: 'Une question est difficile. Meky passe à la suivante, et il y revient après.' } },
      { icon: '⭐', image: '/storie/meky-verifica/08-meglio.png', text: {
        it: 'Alla verifica: respiro, leggo piano, e se una domanda è difficile passo alla prossima. Ho fatto del mio meglio!',
        fr: `Au contrôle${nb}: je respire, je lis doucement, et si une question est difficile, je passe à la suivante. J’ai fait de mon mieux${nb}!` } },
    ],
  },
  {
    slug: 'meky-calcio',
    title: { it: 'Meky gioca a calcio', fr: 'Meky joue au foot' },
    icon: '⚽',
    pages: [
      { icon: '⚽', image: '/storie/meky-calcio/01-parco.png', text: {
        it: "Oggi Meky gioca a calcio con i suoi amici al parco.",
        fr: `Aujourd’hui, Meky joue au foot avec ses amis au parc.` } },
      { icon: '👕', image: '/storie/meky-calcio/02-squadre.png', text: {
        it: "Prima di cominciare, si fanno due squadre. Meky è nella squadra blu, con Zoe ed Elio.",
        fr: `Avant de commencer, on fait deux équipes. Meky est dans l’équipe bleue, avec Zoe et Elio.` } },
      { icon: '🤔', image: '/storie/meky-calcio/03-sempre.png', text: {
        it: "Meky vorrebbe avere sempre la palla. Ma la palla corre da un bambino all’altro.",
        fr: `Meky voudrait toujours avoir le ballon. Mais le ballon passe d’un enfant à l’autre.` } },
      { icon: '🤝', image: '/storie/meky-calcio/04-passaggio.png', text: {
        it: "Meky aspetta e corre insieme ai compagni. Poi Zoe gli passa la palla!",
        fr: `Meky attend et court avec ses copains. Puis Zoe lui passe le ballon${nb}!` } },
      { icon: '😕', image: '/storie/meky-calcio/05-fuori.png', text: {
        it: "Meky tira… e la palla va fuori. Meky è un po’ triste.",
        fr: `Meky tire… et le ballon sort. Meky est un peu triste.` } },
      { icon: '💪', image: '/storie/meky-calcio/06-riproviamo.png', text: {
        it: "Elio dice: «Bel tiro, Meky! Riproviamo!» La squadra gioca insieme.",
        fr: `Elio dit${nb}: «${nb}Joli tir, Meky${nb}! On recommence${nb}!${nb}» L’équipe joue ensemble.` } },
      { icon: '✋', image: '/storie/meky-calcio/07-bella-partita.png', text: {
        it: "Alla fine vince la squadra rossa. Meky respira e dice: «Bella partita!», e dà il cinque a tutti.",
        fr: `À la fin, l’équipe rouge gagne. Meky respire et dit${nb}: «${nb}Beau match${nb}!${nb}», et il tape dans la main de tout le monde.` } },
      { icon: '⭐', image: '/storie/meky-calcio/08-insieme.png', text: {
        it: "Nel calcio: passo la palla, aspetto il mio turno, e quando perdo dico «Bella partita!».",
        fr: `Au foot${nb}: je passe le ballon, j’attends mon tour, et quand je perds, je dis «${nb}Beau match${nb}!${nb}».` } },
    ],
  },
  {
    slug: 'meky-niente-parco',
    title: { it: 'Oggi niente parco', fr: 'Pas de parc aujourd’hui' },
    icon: '🌧️',
    pages: [
      { icon: '☀️', image: '/storie/meky-parco/01-sabato.png', text: {
        it: "È sabato. Meky è contento: oggi va al parco con la mamma.",
        fr: `C’est samedi. Meky est content${nb}: aujourd’hui, il va au parc avec maman.` } },
      { icon: '🌧️', image: '/storie/meky-parco/02-piove.png', text: {
        it: "Ma fuori piove forte. La mamma dice: «Oggi niente parco.»",
        fr: `Mais dehors, il pleut fort. Maman dit${nb}: «${nb}Aujourd’hui, pas de parc.${nb}»` } },
      { icon: '😞', image: '/storie/meky-parco/03-deluso.png', text: {
        it: "Meky è deluso. Aveva tanta voglia di andare sullo scivolo.",
        fr: `Meky est déçu. Il avait très envie d’aller sur le toboggan.` } },
      { icon: '🅱️', image: '/storie/meky-parco/04-piano-b.png', text: {
        it: "La mamma dice: «Quando un programma cambia, possiamo scegliere un piano B.»",
        fr: `Maman dit${nb}: «${nb}Quand un programme change, on peut choisir un plan B.${nb}»` } },
      { icon: '📅', image: '/storie/meky-parco/05-agenda.png', text: {
        it: "Meky guarda la sua agenda. Il parco era dopo il pranzo.",
        fr: `Meky regarde son agenda. Le parc était après le déjeuner.` } },
      { icon: '➡️', image: '/storie/meky-parco/06-sposta.png', text: {
        it: "Meky sposta l’immagine del parco a domani. Al suo posto mette i mattoncini.",
        fr: `Meky déplace l’image du parc à demain. À sa place, il met les briques.` } },
      { icon: '🧱', image: '/storie/meky-parco/07-torre.png', text: {
        it: "Meky e la mamma costruiscono una torre in salotto. Che bello!",
        fr: `Meky et maman construisent une tour dans le salon. Trop bien${nb}!` } },
      { icon: '🌈', image: '/storie/meky-parco/08-piano-b.png', text: {
        it: "Quando un programma cambia: respiro, guardo l’agenda e scelgo un piano B.",
        fr: `Quand un programme change${nb}: je respire, je regarde mon agenda et je choisis un plan B.` } },
    ],
  },
  {
    slug: 'meky-recita-natale',
    title: { it: 'Meky e la recita di Natale', fr: 'Meky et le spectacle de Noël' },
    icon: '🎄',
    pages: [
      { icon: '🎄', image: '/storie/meky-recita/01-recita.png', text: {
        it: "A scuola facciamo la recita di Natale. Meky fa la stella!",
        fr: `À l’école, on fait le spectacle de Noël. Meky joue l’étoile${nb}!` } },
      { icon: '😳', image: '/storie/meky-recita/02-timido.png', text: {
        it: "Meky è un po’ timido. Ha paura di sbagliare davanti a tutti.",
        fr: `Meky est un peu timide. Il a peur de se tromper devant tout le monde.` } },
      { icon: '👩‍🏫', image: '/storie/meky-recita/03-prove.png', text: {
        it: "La maestra dice: «Va bene avere un po’ di paura. Proviamo insieme.» Ogni giorno Meky prova la sua frase.",
        fr: `La maîtresse dit${nb}: «${nb}C’est normal d’avoir un peu peur. On répète ensemble.${nb}» Chaque jour, Meky répète sa phrase.` } },
      { icon: '🏠', image: '/storie/meky-recita/04-casa.png', text: {
        it: "A casa Meky prova con la mamma. Più prova, più diventa facile.",
        fr: `À la maison, Meky répète avec maman. Plus il répète, plus c’est facile.` } },
      { icon: '💓', image: '/storie/meky-recita/05-gente.png', text: {
        it: "Il giorno della recita c’è tanta gente. Il cuore di Meky batte forte. Cerca la mamma: lei lo saluta.",
        fr: `Le jour du spectacle, il y a beaucoup de monde. Le cœur de Meky bat fort. Il cherche maman${nb}: elle lui fait coucou.` } },
      { icon: '🌬️', image: '/storie/meky-recita/06-frase.png', text: {
        it: "Meky fa un respiro lungo e dice la sua frase: «Buon Natale a tutti!»",
        fr: `Meky respire longuement et dit sa phrase${nb}: «${nb}Joyeux Noël à tous${nb}!${nb}»` } },
      { icon: '👏', image: '/storie/meky-recita/07-applausi.png', text: {
        it: "Alla fine tutti applaudono. Meky sorride: ce l’ha fatta!",
        fr: `À la fin, tout le monde applaudit. Meky sourit${nb}: il a réussi${nb}!` } },
      { icon: '⭐', image: '/storie/meky-recita/08-ce-la-faccio.png', text: {
        it: "Avere un po’ di paura è normale. Provo tante volte, respiro e ce la faccio.",
        fr: `Avoir un peu peur, c’est normal. Je répète plein de fois, je respire et j’y arrive.` } },
    ],
  },
  {
    slug: 'siamo-diversi',
    title: { it: 'Il mondo è bello perché siamo diversi', fr: 'Le monde est beau parce que nous sommes différents' },
    icon: '🌈',
    pages: [
      { icon: '🌍', image: '/storie/siamo-diversi/01-mondo.png', text: {
        it: 'Nel mondo ci sono tantissimi bambini. Meky ha tanti amici, e nessuno è uguale a un altro: è proprio questo che rende ognuno speciale.',
        fr: `Dans le monde, il y a plein d’enfants. Meky a beaucoup d’amis, et aucun n’est pareil qu’un autre${nb}: c’est justement ce qui rend chacun unique.` } },
      { icon: '😊', image: '/storie/siamo-diversi/02-aspetto.png', text: {
        it: "Ognuno ha il suo aspetto: Zoe ha i capelli ricci, Lila le lentiggini, Amina gli occhiali. C'è chi ha la pelle chiara e chi scura. Ogni viso è bello così com'è.",
        fr: `Chacun a son apparence${nb}: Zoe a les cheveux frisés, Lila des taches de rousseur, Amina des lunettes. Certains ont la peau claire, d’autres foncée. Chaque visage est beau comme il est.` } },
      { icon: '🎨', image: '/storie/siamo-diversi/03-talenti.png', text: {
        it: 'Ognuno sa fare cose diverse. Zoe corre velocissima, Lila disegna benissimo e Meky costruisce torri altissime.',
        fr: 'Chacun sait faire des choses différentes. Zoe court très vite, Lila dessine très bien et Meky construit des tours très hautes.' } },
      { icon: '🐢', image: '/storie/siamo-diversi/04-tempi.png', text: {
        it: "Ognuno ha i suoi tempi. Amina ha bisogno di più tempo per leggere, ma ricorda tutte le storie. Va bene così: l'importante è provarci.",
        fr: `Chacun a son rythme. Amina a besoin de plus de temps pour lire, mais elle se souvient de toutes les histoires. C’est bien comme ça${nb}: l’important, c’est d’essayer.` } },
      { icon: '🎧', image: '/storie/siamo-diversi/05-sentire.png', text: {
        it: 'Ognuno sente il mondo a modo suo. A Nico i rumori forti danno fastidio, e allora mette le cuffie. Lila parla poco, e a volte usa le immagini per dire come si sente.',
        fr: 'Chacun ressent le monde à sa façon. Nico n’aime pas les bruits forts, alors il met un casque. Lila parle peu, et parfois elle utilise des images pour dire ce qu’elle ressent.' } },
      { icon: '⚽', image: '/storie/siamo-diversi/06-insieme.png', text: {
        it: 'Zoe corre, Meky cammina, Elio si muove con la sedia a rotelle. E tutti insieme si gioca a palla!',
        fr: `Zoe court, Meky marche, Elio se déplace en fauteuil roulant. Et tous ensemble, on joue au ballon${nb}!` } },
      { icon: '💛', image: '/storie/siamo-diversi/07-specchio.png', text: {
        it: "Anche Meky è speciale, proprio così com'è. Non deve diventare come gli altri per essere bravo e per essere voluto bene.",
        fr: 'Meky aussi est unique, juste comme il est. Il n’a pas besoin de devenir comme les autres pour être génial et pour être aimé.' } },
      { icon: '🤝', image: '/storie/siamo-diversi/08-aiutarsi.png', text: {
        it: 'Quando siamo diversi, possiamo imparare gli uni dagli altri e darci una mano. Nour, che parla due lingue, insegna agli amici parole nuove.',
        fr: 'Quand on est différents, on peut apprendre les uns des autres et s’entraider. Nour, qui parle deux langues, apprend de nouveaux mots à ses amis.' } },
      { icon: '🌈', image: '/storie/siamo-diversi/09-arcobaleno.png', text: {
        it: 'Il mondo è bello perché siamo tutti diversi. E tu vai benissimo così come sei!',
        fr: `Le monde est beau parce que nous sommes tous différents. Et toi, tu es très bien comme tu es${nb}!` } },
      { icon: '❓', image: '/storie/siamo-diversi/10-e-tu.png', text: {
        it: 'E tu? Che cosa ti rende speciale? Raccontalo a chi sta leggendo con te.',
        fr: `Et toi${nb}? Qu’est-ce qui te rend unique${nb}? Raconte-le à la personne qui lit avec toi.` } },
    ],
  },
]

/** Le storie già pronte nella lingua scelta */
export function builtinStories(lang: Lang): Story[] {
  return STORIES.map((story, i) => ({
    id: `builtin-${story.slug}`,
    title: story.title[lang],
    icon: story.icon,
    sort_order: 1000 + i, // dopo le storie del genitore
    pages: story.pages.map((page, j) => ({
      id: `builtin-${story.slug}-${j}`,
      story_id: `builtin-${story.slug}`,
      text: page.text[lang],
      icon: page.icon,
      photo_url: page.image ?? null,
      sort_order: j,
    })),
  }))
}
