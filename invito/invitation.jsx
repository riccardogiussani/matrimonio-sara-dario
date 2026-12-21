import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import { wedding, programme } from '../src/content.js'
import calendar from '../src/assets/sara-e-dario.ics?url'
import names from './assets/sara-dario.png'
import building from './assets/arsenale.svg'
import './invitation.css'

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
      </nav>
    </header>
  )
}

function Programme() {
  return (
    <section id="programma">
      <h2>La nostra giornata</h2>
      <p className="subtitle">Il tempo di stare insieme</p>
      <ol>
        {programme.map(({ time, title, description }) => (
          <li key={title}>
            <span className="time">{time}</span>
            <h3>{title}</h3>
            <p>{description}</p>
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
          <address>{wedding.address} · Torino</address>
          <a className="button" href={wedding.venueMap}>Indicazioni per il Sermig</a>
        </div>
        <div className="copy">
          <h3>Dove si costruivano armi,<br />oggi si costruisce pace.</h3>
          <p>Il 2 agosto 1983 l’ex arsenale militare di Torino viene affidato ai giovani del Sermig. Migliaia di volontari lo trasformano in una casa aperta a chi è in difficoltà.</p>
          <p>Qui celebreremo il nostro matrimonio e resteremo insieme per tutta la festa.</p>
          <a href={wedding.historyUrl}>La storia sul sito del Sermig</a>
        </div>
      </section>
      <section id="parcheggio" className="columns">
        <div>
          <h2>Come arrivare</h2>
          <p className="subtitle">Parcheggio riservato agli invitati</p>
        </div>
        <div className="copy">
          <p>Per voi sarà riservato il parcheggio di una scuola accanto al Sermig. La mappa indica il punto esatto da raggiungere in auto.</p>
          <a href={wedding.parkingMap}>Apri la mappa del parcheggio</a>
        </div>
      </section>
    </>
  )
}

function GuestCounter({ label, count, minimum, onChange }) {
  return (
    <div className="counter" role="group" aria-label={label}>
      <span>{label}</span>
      <button type="button" aria-label={`Riduci il numero di ${label.toLowerCase()}`}
        disabled={count <= minimum} onClick={() => onChange(count - 1)}>−</button>
      <strong>{count}</strong>
      <button type="button" aria-label={`Aumenta il numero di ${label.toLowerCase()}`}
        onClick={() => onChange(count + 1)}>+</button>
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
          <GuestCounter label="Adulti" minimum={1} count={adults}
            onChange={value => { setAdults(value); onEdit() }} />
          <GuestCounter label="Bambini" minimum={0} count={children}
            onChange={value => { setChildren(value); onEdit() }} />
        </div>
        <p className="total" role="status">Totale: {total} {total === 1 ? 'persona' : 'persone'}</p>
      </fieldset>
      <fieldset>
        <legend>Ci sono allergie, intolleranze o esigenze alimentari?</legend>
        <div className="choices">
          <label><input type="radio" name="diet" value="no" required onChange={() => setHasDietaryNeeds(false)} /> No</label>
          <label><input type="radio" name="diet" value="yes" onChange={() => setHasDietaryNeeds(true)} /> Sì</label>
        </div>
        {hasDietaryNeeds && (
          <div className="note-field">
            <label htmlFor="diet-details">Quali e per chi?</label>
            <p className="hint" id="diet-hint">Indica in un unico messaggio il nome di ciascuna persona e gli alimenti da evitare.</p>
            <textarea id="diet-details" rows={3} required aria-describedby="diet-hint"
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

function ResponsePreview() {
  const [attending, setAttending] = useState(false)
  const [checked, setChecked] = useState(false)

  function checkResponse(event) {
    event.preventDefault()
    setChecked(true)
  }

  return (
    <section id="rsvp" className="ornament">
      <h2>Sarai con noi?</h2>
      <p className="subtitle">Conferma la tua partecipazione</p>
      <form onSubmit={checkResponse} onChange={() => setChecked(false)} aria-describedby="preview-note">
        <label htmlFor="guest">Nome e cognome</label>
        <input id="guest" type="text" autoComplete="off" required pattern=".*\S.*" title="Inserisci il tuo nome e cognome" />
        <fieldset>
          <legend>Parteciperai?</legend>
          <div className="choices">
            <label><input type="radio" name="attending" value="yes" required onChange={() => setAttending(true)} /> Sì, ci sarò</label>
            <label><input type="radio" name="attending" value="no" onChange={() => setAttending(false)} /> Non potrò esserci</label>
          </div>
        </fieldset>
        {attending && <GroupDetails onEdit={() => setChecked(false)} />}
        <div className="note-field">
          <label htmlFor="message">Un messaggio per gli sposi (facoltativo)</label>
          <textarea id="message" rows={3} />
        </div>
        <button className="button" type="submit">Verifica la risposta</button>
        <p id="preview-note" role="status">{checked
          ? 'Campi compilati. Nessuna risposta è stata inviata o salvata.'
          : 'Anteprima del modulo. Le risposte non vengono inviate né salvate.'}</p>
      </form>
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
        <ResponsePreview />
      </main>
      <footer>
        <p className="subtitle">Non vediamo l’ora di festeggiare<br />insieme a voi.</p>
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
