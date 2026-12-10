import './App.css'
import { Routes, Route, NavLink, Link } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { EventsPage } from './pages/EventsPage';
import { OrganizersPage } from './pages/OrganizersPage';
import { EventPage } from './pages/EventPage';
import { OrganizerPage } from './pages/OrganizerPage';
import { getAllEvents } from './api.js';
import { useEffect, useState } from 'react';
import { LoginPage } from './pages/LoginPage.jsx';

function App() {

  const [events, setEvents] = useState([]);
  const [eventsError, setEventsError] = useState(null);

  useEffect(() => {
    getAllEvents()
    .then((data) => {
      setEvents(data);
    })
    .catch((error) => {
      console.error('Nie udało się pobrać wydarzeń:', error);
      setEventsError('Nie udało się wczytać wydarzeń. Sprawdź połączenie z API.');
    });
  }, []);

  return (
    <div className="app">
      <header>
        <Link to="/" end="true" className="brand">Kalendarz Studencki</Link>
        <nav>
          <NavLink to="/" end>Start</NavLink>
          <NavLink to="/events">Wydarzenia</NavLink>
          <NavLink to="/organizers">Organizatorzy</NavLink>
          <NavLink to="/login">Zaloguj</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={ <HomePage events={ events.slice(0,3) } error={ eventsError } /> } />
          <Route path="/events" element={ <EventsPage events={ events } error={ eventsError } /> } />
          <Route path="/organizers" element={ <OrganizersPage/> } />
          <Route path="/event/:id" element={ <EventPage/> } />
          <Route path="/organizer/:id" element={ <OrganizerPage/> } />
          <Route path="/login" element={ <LoginPage/> } />
        </Routes>
      </main>
      <footer>
        Apka eventowa
      </footer>
    </div>
  )
}

export default App
