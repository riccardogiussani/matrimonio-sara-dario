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

function ResponsePreview() {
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
            <label><input type="radio" name="attending" value="yes" required /> Sì, ci sarò</label>
            <label><input type="radio" name="attending" value="no" /> Non potrò esserci</label>
          </div>
        </fieldset>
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
