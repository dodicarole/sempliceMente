'use client'
import { useState } from 'react'
import Link from 'next/link'
import s from './page.module.css'

const WHATSAPP_TEXT = encodeURIComponent(
  'Ho trovato questa app gratuita per bambini 🌟\n' +
  'Si chiama SempliceMente Bimbi: aiuta i bambini a essere più autonomi nella giornata (zaino, routine, agenda) e a imparare giocando, ' +
  'con la lettura, le parole, i numeri e l\'inglese. Tutto con immagini, colori e la voce che legge.\n' +
  'Dai un\'occhiata: https://semplicementebimbi.it'
)

type Feature = { emoji: string; title: string; desc: string }
/** Le funzioni, divise come le cartelle della home */
const GROUPS: { emoji: string; color: string; name: string; items: Feature[] }[] = [
  { emoji: '🗓️', color: '#F08C00', name: 'La mia giornata', items: [
    { emoji: '🎒', title: 'Zaino Pronto', desc: 'Una lista visiva per ogni giorno della settimana, anche con quello che serve a scuola: il bambino sa cosa mettere nello zaino, senza dimenticare nulla.' },
    { emoji: '🌅', title: 'Routine', desc: 'Ogni passo della mattina e della sera diventa una sequenza chiara con foto e icone.' },
    { emoji: '📅', title: 'Agenda di oggi', desc: 'Cosa c’è adesso, cosa viene dopo e cosa è già passato, in una timeline da guardare.' },
    { emoji: '🔄', title: 'Prima… poi…', desc: 'Due sole caselle, «prima i compiti, poi il gioco», per i momenti in cui l’agenda completa è troppo.' },
    { emoji: '💬', title: 'Le mie parole', desc: 'Immagini per dire come mi sento e cosa voglio: mangiare, bere, una pausa.' },
    { emoji: '🌬️', title: 'L’angolo della calma', desc: 'Respirare con Tedo, la nostra ranocchia, quando le emozioni sono troppo grandi.' },
    { emoji: '⏱️', title: 'Timer visivo', desc: 'Un conto alla rovescia animato per vedere quanto tempo resta.' },
    { emoji: '⭐', title: 'Le stelline', desc: 'Le stelle guadagnate con le attività e gli esercizi, da raccogliere e festeggiare.' },
    { emoji: '📔', title: 'Diario di scuola', desc: 'I compiti e gli appuntamenti della scuola, anche con la foto della pagina del diario.' },
  ] },
  { emoji: '📖', color: '#1C7ED6', name: 'Leggere e capire', items: [
    { emoji: '🔎', title: 'Leggo e capisco', desc: 'I testi di scuola divisi in pezzetti, ognuno con un’immagine o una foto, le domande, le parole nuove, i momenti in ordine e un quiz di ripasso.' },
    { emoji: '🖼️', title: 'Guarda, leggi, rispondi', desc: 'Una scena e una frase: chi? cosa? dove? quando? Una domanda alla volta, con la parola-domanda sempre dello stesso colore.' },
    { emoji: '👤', title: 'Solo «Chi?» e «Cosa fa?»', desc: 'Passo dopo passo, per capire chi fa l’azione e che cosa fa, con quattro livelli e il modellaggio della frase.' },
    { emoji: '📷', title: 'Le mie domande', desc: 'Le foto di casa, della gita o del libro, con le domande scelte dal genitore.' },
    { emoji: '❓', title: 'Cosa mi chiede la domanda?', desc: 'Per capire che risposta cerca ogni domanda, prima ancora di rispondere.' },
    { emoji: '📚', title: 'Storie e fumetti', desc: 'Storie sociali e a fumetti con gli amici di Tedo, lette ad alta voce, per prepararsi alle situazioni nuove.' },
    { emoji: '🎭', title: 'La poesia e la recita', desc: 'Un verso alla volta finché si sa a memoria; e la propria parte nella recita, scena per scena, con il gesto e il suggeritore.' },
  ] },
  { emoji: '✏️', color: '#C2255C', name: 'Scrivere bene', items: [
    { emoji: '🧩', title: 'Le sillabe', desc: 'Pezzetti di parole da ascoltare e comporre.' },
    { emoji: '✌️', title: 'Le doppie', desc: 'Ascoltare la differenza tra «pala» e «palla», anche giocando con i palloncini da scoppiare.' },
    { emoji: '🅷', title: 'Ho o o? Ha o a?', desc: 'Con la h o senza: con un trucco facile da ricordare.' },
    { emoji: '👩‍⚕️', title: 'Il femminile', desc: 'Dottore → dottoressa, in italiano e in francese, famiglia per famiglia.' },
    { emoji: '🔗', title: 'Le preposizioni', desc: 'Di, a, da, in, con, su, per, tra, fra: ognuna con il suo colore, la sua domanda e il suo gesto.' },
    { emoji: '🏷️', title: 'Nomi e contrari', desc: 'Persone, animali e cose; grande e piccolo.' },
  ] },
  { emoji: '🔢', color: '#2F9E44', name: 'I numeri', items: [
    { emoji: '🐸', title: 'Maggiore, minore, uguale', desc: 'Con le torri e le cifre colorate (centinaia verdi, decine rosse, unità blu), che si tolgono quando non servono più.' },
    { emoji: '🤝', title: 'Gli amici del 10', desc: 'Dagli amici del 2 fino a quelli del 1000, con i mattoncini da toccare e il gioco di Tedo mangione.' },
    { emoji: '🔤', title: 'Dalle lettere alle cifre', desc: '«trecentoquarantasette» → 347: un pezzo della parola, una casetta. In italiano, francese e inglese.' },
    { emoji: '🏆', title: 'Il più grande, il più piccolo', desc: 'Tra tanti numeri, con le cifre colorate.' },
    { emoji: '✖️', title: 'Tabelline, scomposizione e tanto altro', desc: 'Prima e dopo, le tabelline una alla volta, centinaia-decine-unità, l’orologio e i soldi.' },
  ] },
  { emoji: '🌍', color: '#0B7285', name: 'Il mondo', items: [
    { emoji: '🔧', title: 'A cosa serve?', desc: 'Gli oggetti e il loro lavoro, anche in francese.' },
    { emoji: '🐣', title: 'Mamme e cuccioli', desc: 'La mucca e il vitello, la gallina e il pulcino, e come cresce la rana. In tre lingue.' },
    { emoji: '🇬🇧', title: 'English time', desc: 'Le prime parole in inglese, il meteo, Spell it! per scrivere le parole, i numeri e i cuccioli, con l’accento britannico o americano.' },
    { emoji: '🎲', title: 'I giochi', desc: 'Undici giochi per imparare divertendosi, in italiano e in francese.' },
  ] },
  { emoji: '👩', color: '#7048E8', name: 'Per i genitori', items: [
    { emoji: '🌱', title: 'Le sezioni giuste per ogni bambino', desc: 'Non conta l’età ma a che punto è in ogni area: 🌱 primi passi, 🌿 sto imparando, 🌳 vado sicuro. Il bambino vede solo poche cartelle colorate.' },
    { emoji: '📋', title: 'Il piano di lavoro e le scadenze', desc: 'Le tappe di ogni giorno, e per una verifica o una recita l’app prepara da sola il percorso fino alla data, con «Come sta andando».' },
    { emoji: '🪄', title: 'Aiuti che si tolgono piano piano', desc: 'Quando il bambino diventa sicuro, l’app propone di togliere un aiuto. Decide sempre il genitore.' },
    { emoji: '🔁', title: 'Quando sbaglia: «Riprova»', desc: 'Nessuna frase negativa: se il bambino sbaglia, l’app dice «Riprova» e gli dà un piccolo aiuto per trovare la risposta.' },
    { emoji: '🔊', title: 'Lettura ad alta voce', desc: 'La voce legge testi, domande e storie, con calma, anche per chi non sa ancora leggere.' },
    { emoji: '👧', title: 'Più bambini e condivisione', desc: 'Un profilo per ogni figlio, e la possibilità di farlo seguire anche da nonni, educatori o insegnanti.' },
    { emoji: '♿', title: 'Facile da vedere, anche offline', desc: 'Testo grandissimo, contrasto forte, maiuscole se servono; e molte sezioni funzionano anche senza connessione.' },
    { emoji: '🇫🇷', title: 'In italiano e in francese', desc: 'L’app si usa in tutte e due le lingue.' },
    { emoji: '🎁', title: 'Pronta da subito', desc: 'Ogni sezione è già piena di esempi, da modificare o cancellare come preferisci.' },
  ] },
]

const FUTURE = [
  { emoji: '🔍', title: 'Trova chi', desc: 'Una scena piena di personaggi: «trova chi mangia la mela», e il bambino lo tocca. La domanda «Chi?» fatta con il dito.' },
  { emoji: '🐸', title: 'Nuovi giochi di Tedo', desc: 'Tedo mangione anche per maggiore e minore, e altri giochi collegati alle sezioni, sempre con un’idea sola per giro.' },
  { emoji: '🧪', title: 'La mini-prova', desc: 'Il giorno prima della verifica, due minuti per vedere com’è messo e ripassare solo quello che serve.' },
  { emoji: '📒', title: 'Dal diario alle scadenze', desc: 'Una verifica scritta nel diario diventa con un tocco un percorso di ripasso nel piano di lavoro.' },
  { emoji: '🖨️', title: 'Stampa della routine', desc: 'Per appenderla in cameretta o portarla sempre con sé.' },
  { emoji: '🔔', title: 'Promemoria', desc: 'Un avviso sul telefono quando sta per iniziare un’attività dell’agenda o della routine.' },
]

export default function SosteniPage() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'SempliceMente Bimbi', url: 'https://semplicementebimbi.it' })
      } else {
        await navigator.clipboard.writeText('https://semplicementebimbi.it')
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      }
    } catch {
      // ignorato
    }
  }

  return (
    <main className={s.page}>

      {/* Hero */}
      <section className={s.hero}>
        <div className={s.heroEmoji}>🌟</div>
        <h1 className={s.heroTitle}>SempliceMente Bimbi</h1>
        <p className={s.heroSub}>
          Un&apos;app gratuita per aiutare i bambini<br />
          a essere più autonomi e a imparare giocando
        </p>
        <Link href="/" className={s.heroBtn}>Prova l&apos;app →</Link>
      </section>

      {/* Storia */}
      <section className={s.section}>
        <p className={s.sectionEye}>Il progetto</p>
        <h2 className={s.sectionTitle}>Perché esiste questa app</h2>
        <div className={s.storyCard}>
          <p>
            Alcuni bambini hanno spesso difficoltà con i cambiamenti, le sequenze e le
            attività quotidiane — non perché non vogliano fare le cose, ma perché il mondo
            attorno a loro non sempre comunica in modo che riescano a capire facilmente.
          </p>
          <p>
            SempliceMente Bimbi nasce per rendere prevedibile e visiva la giornata di ogni
            bambino. Con immagini, icone e una struttura chiara, ogni routine diventa
            qualcosa che il bambino può seguire da solo — un piccolo passo verso
            l&apos;autonomia, ogni giorno.
          </p>
          <p>
            Poi sono arrivati la scuola e i compiti: leggere e capire un testo, le doppie,
            i numeri, l&apos;inglese. Ogni esercizio procede a piccoli passi, con i colori,
            la voce che legge e gli aiuti che si tolgono piano piano, quando il bambino è
            pronto. Quando sbaglia, l&apos;app dice «Riprova».
          </p>
          <p>
            È un progetto indipendente, costruito con amore, completamente gratuito e
            senza pubblicità. Ogni funzionalità è pensata insieme a chi vive questa realtà
            tutti i giorni.
          </p>
        </div>
      </section>

      {/* Funzionalità attuali */}
      <section className={s.section}>
        <p className={s.sectionEye}>Già disponibile</p>
        <h2 className={s.sectionTitle}>Cosa puoi fare adesso</h2>
        {GROUPS.map(g => (
          <div key={g.name} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: g.color }}>{g.emoji} {g.name}</h3>
            <div className={s.futureGrid}>
              {g.items.map(f => (
                <div key={f.title} className={s.futureCard} style={{ border: '2px solid #E3E7F5', borderLeft: `6px solid ${g.color}` }}>
                  <span className={s.futureEmoji}>{f.emoji}</span>
                  <div>
                    <h3 className={s.futureName}>{f.title}</h3>
                    <p className={s.futureDesc}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Idee future */}
      <section className={s.section}>
        <p className={s.sectionEye}>In costruzione</p>
        <h2 className={s.sectionTitle}>Cosa voglio realizzare</h2>
        <div className={s.futureGrid}>
          {FUTURE.map(f => (
            <div key={f.title} className={s.futureCard}>
              <span className={s.futureEmoji}>{f.emoji}</span>
              <div>
                <h3 className={s.futureName}>{f.title}</h3>
                <p className={s.futureDesc}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Come installare */}
      <section className={s.section}>
        <p className={s.sectionEye}>Nessun App Store</p>
        <h2 className={s.sectionTitle}>Come installare l&apos;app</h2>
        <p className={s.supportIntro}>
          Si installa direttamente dal browser in pochi secondi, gratis.
        </p>
        <div className={s.installGrid}>
          <div className={s.installCard}>
            <span className={s.installIcon}>🍎</span>
            <h3 className={s.installName}>iPhone</h3>
            <ol className={s.installSteps}>
              <li>Apri <strong>semplicementebimbi.it</strong> in Safari</li>
              <li>Tocca il pulsante <strong>Condividi</strong> (quadrato con freccia)</li>
              <li>Tocca <strong>&quot;Aggiungi a schermata Home&quot;</strong></li>
              <li>Tocca <strong>Aggiungi</strong></li>
            </ol>
          </div>
          <div className={s.installCard}>
            <span className={s.installIcon}>🤖</span>
            <h3 className={s.installName}>Android</h3>
            <ol className={s.installSteps}>
              <li>Apri <strong>semplicementebimbi.it</strong> in Chrome</li>
              <li>Tocca il banner <strong>&quot;Installa app&quot;</strong> in basso</li>
              <li>Oppure tocca i tre puntini → <strong>&quot;Aggiungi a schermata Home&quot;</strong></li>
            </ol>
          </div>
        </div>
      </section>

      {/* Come aiutare */}
      <section className={s.section}>
        <p className={s.sectionEye}>Sostieni il progetto</p>
        <h2 className={s.sectionTitle}>Come puoi aiutare</h2>
        <p className={s.supportIntro}>
          Non servono soldi. Il modo più prezioso per aiutare è <strong>far conoscere
          l&apos;app ad altri genitori</strong>. Ogni famiglia che la scopre è un bambino
          in più che può beneficiarne.
        </p>

        <div className={s.supportCards}>

          <div className={s.supportCard}>
            <span className={s.supportIcon}>📲</span>
            <h3 className={s.supportName}>Condividi con altri genitori</h3>
            <p className={s.supportDesc}>Un messaggio su WhatsApp può fare la differenza per una famiglia.</p>
            <div className={s.supportBtns}>
              <a
                className={`${s.supportBtn} ${s.whatsappBtn}`}
                href={`https://wa.me/?text=${WHATSAPP_TEXT}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <button className={s.supportBtn} onClick={handleCopy}>
                {copied ? '✓ Copiato!' : 'Copia link'}
              </button>
            </div>
          </div>

          <div className={s.supportCard}>
            <span className={s.supportIcon}>✉️</span>
            <h3 className={s.supportName}>Scrivi un messaggio</h3>
            <p className={s.supportDesc}>Hai un&apos;idea, un feedback o vuoi raccontarmi la tua esperienza? Scrivimi.</p>
            <a
              className={s.supportBtn}
              href="mailto:info@semplicementebimbi.it"
            >
              Manda un&apos;email
            </a>
          </div>

          <div className={`${s.supportCard} ${s.donateCard}`}>
            <span className={s.supportIcon}>☕</span>
            <h3 className={s.supportName}>Offri un caffè</h3>
            <p className={s.supportDesc}>Se vuoi contribuire allo sviluppo, presto sarà possibile fare una piccola donazione.</p>
            <span className={s.comingSoon}>Prossimamente</span>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className={s.footer}>
        <Link href="/" className={s.footerLink}>← Torna all&apos;app</Link>
        <span className={s.footerText}>Fatto con ❤️ per i bambini e le loro famiglie</span>
      </footer>

    </main>
  )
}
