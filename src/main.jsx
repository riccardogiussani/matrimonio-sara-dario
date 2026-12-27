import { StrictMode, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import { wedding, programme } from './content.js'
import calendar from './assets/sara-e-dario.ics?url'
import names from './assets/sara-dario.png'
import building from './assets/arsenale.svg'
import courtyard from './assets/sermig.png'
import './styles.css'

function Invitation() {
  return (
    <header id="inizio">
      <div className="invitation">
        <p className="intro">Siamo felici di invitarvi<br />al nostro matrimonio</p>
        <h1><img src={names} alt={wedding.couple} /></h1>
        <p>Vi aspettiamo</p>
        <p className="date">{wedding.day} {wedding.date}<br />ore {programme[0].time}</p>
        <p className="dedication">in un luogo molto speciale per noi</p>
        <p className="venue-name">{wedding.venue}<br />{wedding.organisation} Torino</p>
        <p className="address">P.za Borgo Dora, 61, Torino</p>
        <img className="facade" src={building} alt="" />
        <a className="button" href="#rsvp">Conferma la presenza</a>
        <a className="calendar" href={calendar} download="sara-e-dario.ics">Salva la data</a>
      </div>
      <nav aria-label="Sezioni dell’invito">
        <a href="#programma">Programma</a>
        <a href="#luogo">Il luogo</a>
        <a href="#parcheggio">Parcheggio</a>
        <a href="#rsvp">RSVP</a>
        <a href="#dono">Un dono</a>
        <a href="#contatti">Contatti</a>
      </nav>
    </header>
  )
}

function Programme() {
  return (
    <section id="programma">
      <h2>La giornata</h2>
      <ol>
        {programme.map(({ time, title }) => (
          <li key={title}>
            <span className="time">{time}</span>
            <h3>{title}</h3>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Directions() {
  return (
    <>
      <section id="luogo" className="columns ornament">
        <div>
          <h2>{wedding.venue}</h2>
          <img className="facade" src={building} alt="Facciata dell’Arsenale della Pace" />
          <address><a href={wedding.venueMap} target="_blank" rel="noopener noreferrer">{wedding.address} · Torino</a></address>
          <p>Qui celebreremo la S. Messa e festeggeremo insieme.</p>
        </div>
        <div className="copy">
          <h3>Dove si costruivano armi,<br />oggi si costruisce pace.</h3>
          <p>Il 2 agosto 1983 l’ex arsenale militare di Torino viene affidato ai giovani del Sermig. Migliaia di volontari lo trasformano in una casa aperta a chi è in difficoltà.</p>
          <div className="story-links">
            <a href={wedding.historyUrl} target="_blank" rel="noopener noreferrer">La storia del Sermig</a>
            <span aria-hidden="true">·</span>
            <a href={wedding.videoUrl} target="_blank" rel="noopener noreferrer" aria-label="Video sulla storia del Sermig">Video</a>
          </div>
        </div>
      </section>
      <section id="perche" className="letter">
        <img src={courtyard} loading="lazy" alt="" />
        <h2>Perché proprio qui</h2>
        <p>In un mondo che corre veloce, pieno di incertezza, instabilità ed egoismo, qui abbiamo trovato un luogo dove fermarci, guardarci dentro, guardarci attorno con occhi diversi. Abbiamo visto la Luce nello sguardo di tante persone che ogni giorno si spendono per aiutare chi ha bisogno. Qui ci siamo sentiti accolti, coinvolti, contenti. Qui abbiamo visto che davvero il mondo si può cambiare, un pizzico alla volta.</p>
        <p>Per questo siamo felici di dire proprio qui il nostro Sì: per ringraziare di tutto il Bene che abbiamo ricevuto e guardare avanti con Fiducia e Speranza. E perché anche il nostro Sì sia, nel suo piccolo, <em>un pizzico di luce</em>.</p>
        <p className="subtitle">Sara e Dario</p>
      </section>
      <section id="parcheggio" className="columns">
        <div>
          <h2>Come arrivare</h2>
          <p className="subtitle">Parcheggio riservato agli invitati</p>
        </div>
        <div className="copy">
          <p>Per voi sarà riservato il parcheggio di una scuola accanto al Sermig. La mappa indica il punto esatto da raggiungere in auto.</p>
          <a className="button" href={wedding.parkingMap} target="_blank" rel="noopener noreferrer">Apri la mappa del parcheggio</a>
          <p className="market-note">Il sabato a Borgo Dora c’è il Balon, lo storico mercato delle pulci di Torino. Nelle vie intorno al Sermig potreste trovare più traffico e più gente del solito ma il parcheggio non sarà un problema.</p>
        </div>
      </section>
    </>
  )
}

function Gift() {
  return (
    <section id="dono" className="ornament">
      <h2>Un pizzico di luce in più</h2>
      <h3 className="subtitle">Un dono per l’Arsenale della Pace</h3>
      <p>Il regalo più bello è avervi con noi. Se desiderate aggiungere un pizzico di luce a questo giorno, vi invitiamo a farlo con un dono al Sermig.</p>
      <p>Tutto ciò che raccoglieremo andrà all’Arsenale della Pace, perché la sua porta resti sempre aperta a chi ha bisogno. Che sia un letto, un cappotto, una medicina, un amico, una casa…</p>
      <dl>
        <dt>Intestatario</dt>
        <dd>{wedding.accountHolder}</dd>
        <dt>IBAN</dt>
        <dd className="iban">{wedding.iban}</dd>
      </dl>
    </section>
  )
}

function Contacts() {
  return (
    <section id="contatti" className="ornament">
      <h2>Avete bisogno di noi?</h2>
      <p>Per una domanda, un imprevisto o una modifica alla conferma, scriveteci o chiamateci.</p>
      <div className="contacts">
        {wedding.contacts.map(({ name, phone }) => (
          <a key={name} href={`tel:+39${phone.replaceAll(' ', '')}`}>{name} {phone}</a>
        ))}
      </div>
    </section>
  )
}

function GuestCounter({ name, label, count, minimum, onChange }) {
  return (
    <div className="counter" role="group" aria-label={label}>
      <span>{label}</span>
      <button type="button" aria-label={`Riduci il numero di ${label.toLowerCase()}`}
        disabled={count <= minimum} onClick={() => onChange(count - 1)}>−</button>
      <input type="hidden" name={name} value={count} />
      <strong>{count}</strong>
      <button type="button" aria-label={`Aumenta il numero di ${label.toLowerCase()}`}
        disabled={count >= 9} onClick={() => onChange(count + 1)}>+</button>
    </div>
  )
}

function GroupDetails({ onEdit }) {
  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [hasDietaryNeeds, setHasDietaryNeeds] = useState(false)
  const total = adults + children

  return (
    <>
      <fieldset>
        <legend>In quanti sarete?</legend>
        <p className="hint">Includi anche te nel conteggio.</p>
        <div className="counters">
          <GuestCounter name="adults" label="Adulti" minimum={1} count={adults}
            onChange={value => { setAdults(value); onEdit() }} />
          <GuestCounter name="children" label="Bambini" minimum={0} count={children}
            onChange={value => { setChildren(value); onEdit() }} />
        </div>
        <p className="total" role="status">Totale: {total} {total === 1 ? 'persona' : 'persone'}</p>
      </fieldset>
      <fieldset>
        <legend>Ci sono allergie o intolleranze?</legend>
        <div className="choices">
          <label><input type="radio" name="diet" value="no" required onChange={() => setHasDietaryNeeds(false)} /> No</label>
          <label><input type="radio" name="diet" value="yes" onChange={() => setHasDietaryNeeds(true)} /> Sì</label>
        </div>
        {hasDietaryNeeds && (
          <div className="note-field">
            <label htmlFor="diet-details">Quali e per chi?</label>
            <p className="hint" id="diet-hint">Indica in un unico messaggio il nome di ciascuna persona e gli alimenti da evitare.</p>
            <textarea id="diet-details" name="diet-details" rows={3} maxLength={2000} required aria-describedby="diet-hint"
              onInput={event => {
                const field = event.currentTarget
                field.setCustomValidity(field.value.trim() ? '' : 'Indica le esigenze alimentari del gruppo.')
              }} />
          </div>
        )}
      </fieldset>
    </>
  )
}

const live = import.meta.env.PROD
const endpoint = import.meta.env.VITE_RSVP_URL
if (live && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)) {
  throw new Error('Missing or invalid VITE_RSVP_URL')
}

function ResponseForm() {
  const [attending, setAttending] = useState(false)
  const [response, setResponse] = useState(null)

  const [delivery, setDelivery] = useState('idle')
  const requestId = useRef(null)

  function clearResponse() {
    setResponse(null)
    setDelivery('idle')
    requestId.current = null
  }

  async function checkResponse(event) {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    if (!live) {
      setResponse(fields)
      return
    }
    if (delivery === 'sending' || delivery === 'saved') return

    setDelivery('sending')
    try {
      requestId.current ??= crypto.randomUUID()
      const result = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        body: new URLSearchParams({ ...fields, requestId: requestId.current }),
        signal: AbortSignal.timeout(30000),
      })
      const receipt = await result.json()
      if (!result.ok || !receipt.saved || receipt.requestId !== requestId.current) {
        setDelivery('error')
        return
      }
      setDelivery('saved')
    } catch {
      setDelivery('error')
    }
  }

  const locked = delivery === 'sending' || delivery === 'saved'

  return (
    <section id="rsvp" className="ornament">
      <h2>Sarai con noi?</h2>
      <p className="subtitle">Conferma la tua partecipazione entro il 31 Marzo 2027</p>
      <form onSubmit={checkResponse} onChange={clearResponse} aria-describedby="response-note">
        <fieldset className="response-fields" disabled={locked}>
          <label htmlFor="guest">Nome e cognome</label>
          <input id="guest" name="guest" type="text" maxLength={150} autoComplete="off" required pattern=".*\S.*" title="Inserisci il tuo nome e cognome" />
          <fieldset>
            <legend>Parteciperai?</legend>
            <div className="choices">
              <label><input type="radio" name="attending" value="yes" required onChange={() => setAttending(true)} /> Sì, ci sarò</label>
              <label><input type="radio" name="attending" value="no" onChange={() => setAttending(false)} /> Non potrò esserci</label>
            </div>
          </fieldset>
          {attending && <GroupDetails onEdit={clearResponse} />}
          <div className="note-field">
            <label htmlFor="message">Un messaggio per gli sposi (facoltativo)</label>
            <textarea id="message" name="message" rows={3} maxLength={2000} />
          </div>
          <button className="button" type="submit">Conferma</button>
        </fieldset>
        <div role="status">
          {response && (
            <div className="response-summary">
              <h3>La tua risposta</h3>
              <p>{response.guest} · {response.attending === 'yes' ? 'Sì, ci sarò' : 'Non potrò esserci'}</p>
              {response.attending === 'yes' && (
                <>
                  <p>Adulti: {response.adults} · Bambini: {response.children}</p>
                  <p>Esigenze alimentari: {response['diet-details'] || 'Nessuna'}</p>
                </>
              )}
              {response.message.trim() && <p>Messaggio per gli sposi: {response.message}</p>}
            </div>
          )}
          <p id="response-note">
            {!live && 'Anteprima del modulo. Le risposte non vengono inviate né salvate.'}
            {delivery === 'sending' && 'Stiamo salvando la tua risposta…'}
            {delivery === 'saved' && 'Grazie di cuore! Abbiamo ricevuto la tua risposta.'}
            {delivery === 'error' && 'Non possiamo confermare il salvataggio. Riprova senza modificare i dati.'}
          </p>
        </div>
      </form>
      <p className="overnight">
        Per chi desidera fermarsi una notte a Torino, il Sermig ci ha messo a disposizione alcuni posti letto nella sua ospiteria. Se vi interessa, <a href="#contatti">contattateci</a> per conoscere la disponibilità.
      </p>
    </section>
  )
}

function WeddingPage() {
  return (
    <>
      <a className="skip" href="#programma">Vai al programma</a>
      <Invitation />
      <main>
        <Programme />
        <Directions />
        <ResponseForm />
        <Gift />
        <Contacts />
      </main>
      <footer>
        <p className="subtitle">Siamo molto felici di poter condividere questo momento con voi.</p>
        <img src={names} alt={wedding.couple} />
        <p>{wedding.date} · Torino</p>
        <a href="#inizio">Torna all’inizio</a>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode><WeddingPage /></StrictMode>,
)
