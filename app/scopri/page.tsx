import type { Metadata } from 'next'
import Link from 'next/link'
import s from './page.module.css'

/** La pagina pubblica di presentazione: quella che Google legge e mostra nelle ricerche */

const TITLE = 'Supporto visivo passo-passo per la giornata e la scuola'
const DESC = 'SempliceMente Bimbi è un’app gratuita con routine visive, agenda, timer visivo, storie sociali e lettura a piccoli passi. Immagini chiare, zero stimoli caotici: niente pubblicità, niente suoni invasivi.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/scopri' },
  openGraph: { url: 'https://semplicementebimbi.it/scopri', title: 'SempliceMente Bimbi · ' + TITLE, description: DESC },
}

const PILLARS = [
  { e: '🧭', c: '#5468D8', t: 'Prevedibilità',
    d: 'Supporto visivo passo-passo per ridurre l’ansia da transizione e dare prevedibilità alla giornata.' },
  { e: '🍃', c: '#2F9E6B', t: 'Calma',
    d: 'Routine strutturate con immagini chiare, tempi visivi e zero stimoli caotici: niente pubblicità, niente suoni invasivi.' },
  { e: '🌱', c: '#E8590C', t: 'Passaggi graduali',
    d: 'Pensata per bambini che hanno bisogno di chiarezza visiva, calma e passaggi graduali, anche in contesti di neurodivergenza e bisogni educativi speciali.' },
]

const AREAS = [
  { e: '🗓️', c: '#F08C00', t: 'La giornata', d: 'Sapere cosa succede adesso e cosa viene dopo.',
    items: ['Routine con foto e icone', 'Agenda di oggi', 'Prima… poi…', 'Timer visivo', 'Zaino pronto', 'L’angolo della calma', 'Le mie parole per dire come mi sento'] },
  { e: '🐸', c: '#2F9E6B', t: 'Le storie di Meky', d: 'Storie sociali illustrate per prepararsi alle cose nuove.',
    items: ['Oggi niente parco: quando cambiano i programmi', 'Meky e la verifica', 'La torre di Meky cade', 'Meky ha paura del buio', 'Il mondo è bello perché siamo diversi'] },
  { e: '📖', c: '#1C7ED6', t: 'Leggere e capire', d: 'I testi di scuola divisi in pezzetti, con un’immagine per ogni parte.',
    items: ['Leggo e capisco', 'Chi? Cosa? Dove? Quando?', 'La mia rubrica delle parole', 'La poesia, strofa per strofa'] },
  { e: '✏️', c: '#AE3EC9', t: 'Parole e numeri', d: 'Esercizi brevi, una cosa alla volta.',
    items: ['Le sillabe e le doppie', 'Ho o o? Ha o a?', 'I numeri e gli amici del 10', 'English time'] },
]

const STEPS = [
  { n: '1', t: 'L’adulto prepara', d: 'Sceglie le sezioni giuste per quel bambino, aggiunge le foto della routine e i testi di scuola.' },
  { n: '2', t: 'Il bambino segue', d: 'Una cosa alla volta, con immagini, colori sempre uguali e la voce che legge.' },
  { n: '3', t: 'Gli aiuti si tolgono', d: 'Piano piano, quando il bambino è pronto. Si va avanti a livelli, non per età.' },
]

const PROMISES = [
  { e: '🚫', t: 'Niente pubblicità' },
  { e: '🔈', t: 'Niente suoni improvvisi' },
  { e: '💚', t: 'Gratis' },
  { e: '🔁', t: 'Quando sbaglia, solo «Riprova»' },
  { e: '📱', t: 'Telefono, tablet e computer' },
  { e: '🇮🇹', t: 'In italiano e in francese' },
]

const FAQ = [
  { q: 'SempliceMente Bimbi è gratuita?',
    a: 'Sì, è gratuita e senza pubblicità. È un progetto indipendente.' },
  { q: 'Bisogna scaricarla da un app store?',
    a: 'No. Si apre dal browser su semplicementebimbi.it e si può aggiungere alla schermata Home del telefono o del tablet, come un’app.' },
  { q: 'Per quali bambini è pensata?',
    a: 'Per i bambini che hanno bisogno di chiarezza visiva, calma e passaggi graduali, anche in contesti di neurodivergenza e bisogni educativi speciali. Ma può aiutare qualsiasi bambino a essere più autonomo.' },
  { q: 'Da che età si può usare?',
    a: 'L’età non decide cosa un bambino sa fare. Ogni sezione va avanti a passi e livelli, e l’adulto sceglie da dove partire.' },
  { q: 'Possono usarla anche insegnanti ed educatori?',
    a: 'Sì. Si possono seguire più bambini, ognuno con le sue sezioni e le sue impostazioni.' },
]

const AMICI = [
  { f: 'tedo', n: 'Tedo' }, { f: 'meky', n: 'Meky' }, { f: 'zoe', n: 'Zoe' },
  { f: 'amina', n: 'Amina' }, { f: 'nico', n: 'Nico' }, { f: 'lila', n: 'Lila' },
]

const JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'SempliceMente Bimbi',
      url: 'https://semplicementebimbi.it',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, Android, iOS',
      inLanguage: ['it', 'fr'],
      description: DESC,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      audience: { '@type': 'EducationalAudience', educationalRole: ['parent', 'teacher'] },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

export default function ScopriPage() {
  return (
    <main className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }} />

      <header className={s.hero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.heroImg} src="/icons/icon-192.png" alt="Tedo, la ranocchia di SempliceMente Bimbi" width={112} height={112} />
        <p className={s.eye}>SempliceMente Bimbi</p>
        <h1 className={s.h1}>La giornata e la scuola, <span>un passo alla volta</span></h1>
        <p className={s.lead}>Supporto visivo passo-passo per bambini: routine con immagini chiare, tempi visivi e storie che preparano alle cose nuove. Calma, prevedibile, senza distrazioni.</p>
        <div className={s.ctaRow}>
          <Link href="/" className={s.cta}>Prova l’app gratis</Link>
          <a href="#come" className={s.ctaSoft}>Come funziona</a>
        </div>
      </header>

      <section className={s.section} aria-labelledby="perche">
        <h2 id="perche" className={s.h2}>Perché è diversa</h2>
        <div className={s.pillars}>
          {PILLARS.map(p => (
            <article key={p.t} className={s.pillar} style={{ '--c': p.c } as React.CSSProperties}>
              <span className={s.pillarE} aria-hidden>{p.e}</span>
              <h3 className={s.h3}>{p.t}</h3>
              <p>{p.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.section} aria-labelledby="cosa">
        <h2 id="cosa" className={s.h2}>Cosa trovi nell’app</h2>
        <div className={s.areas}>
          {AREAS.map(a => (
            <article key={a.t} className={s.area} style={{ '--c': a.c } as React.CSSProperties}>
              <div className={s.areaHead}><span aria-hidden>{a.e}</span><h3 className={s.h3}>{a.t}</h3></div>
              <p className={s.areaD}>{a.d}</p>
              <ul>{a.items.map(i => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className={s.section} aria-labelledby="come-t" id="come">
        <h2 className={s.h2} id="come-t">Come funziona</h2>
        <ol className={s.steps}>
          {STEPS.map(x => (
            <li key={x.n} className={s.step}>
              <span className={s.stepN} aria-hidden>{x.n}</span>
              <div><h3 className={s.h3}>{x.t}</h3><p>{x.d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section} aria-labelledby="amici">
        <h2 id="amici" className={s.h2}>Gli amici che accompagnano il bambino</h2>
        <ul className={s.amici}>
          {AMICI.map(a => (
            <li key={a.f}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/amici/${a.f}.png`} alt={a.n} width={84} height={84} loading="lazy" />
              <span>{a.n}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.section} aria-labelledby="promesse">
        <h2 id="promesse" className={s.h2}>Le nostre promesse</h2>
        <ul className={s.promises}>
          {PROMISES.map(p => <li key={p.t}><span aria-hidden>{p.e}</span>{p.t}</li>)}
        </ul>
      </section>

      <section className={s.section} aria-labelledby="faq">
        <h2 id="faq" className={s.h2}>Domande frequenti</h2>
        <div className={s.faq}>
          {FAQ.map(f => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={s.final}>
        <h2 className={s.h2}>Proviamo insieme?</h2>
        <p>Si apre subito, senza registrarsi, in modalità prova.</p>
        <Link href="/" className={s.cta}>Apri SempliceMente Bimbi</Link>
      </section>

      <footer className={s.footer}>
        <Link href="/sostieni">Il progetto e come sostenerlo</Link>
        <span>Fatto con ❤️ per i bambini e le loro famiglie</span>
      </footer>
    </main>
  )
}
