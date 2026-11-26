import { useState } from 'react'
import './App.css'
import { Routes, Route, NavLink, Link } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { EventsPage } from './pages/EventsPage';

function App() {

  const events = [
    {
      "id": 1,
      "title": "Wykład: Wprowadzenie do sztucznej inteligencji",
      "description": "Omówienie podstaw uczenia maszynowego oraz praktycznych zastosowań modeli językowych w projektach studenckich.",
      "organizer": "Pan Janusz"
    },
    {
      "id": 2,
      "title": "Warsztaty z Git i pracy zespołowej",
      "description": "Praktyczne ćwiczenia z gałęzi, pull requestów oraz rozwiązywania konfliktów w kodzie przed projektem grupowym.",
      "organizer": "Koło Naukowe DevLab"
    },
    {
      "id": 3,
      "title": "Dzień Kół Naukowych",
      "description": "Przegląd studenckich zespołów badawczych i projektowych – możliwość dołączenia do wybranych inicjatyw.",
      "organizer": "Samorząd Studentów"
    },
    {
      "id": 4,
      "title": "Spotkanie z rekruterami IT",
      "description": "Krótkie prelekcje o procesach rekrutacyjnych na staże juniorskie oraz przegląd przykładowych CV.",
      "organizer": "Biuro Karier"
    },
    {
      "id": 5,
      "title": "Maraton programowania (Hackathon)",
      "description": "24-godzinne tworzenie aplikacji w zespołach na zadany temat z mentoringiem i finałowymi prezentacjami.",
      "organizer": "Koło Naukowe DevLab"
    },
    {
      "id": 6,
      "title": "Seminarium z pisania prac dyplomowych",
      "description": "Wskazówki dotyczące doboru literatury, struktury pracy inżynierskiej lub magisterskiej oraz cytowań.",
      "organizer": "Dr Anna Kowalska"
    },
    {
      "id": 7,
      "title": "Wieczór gier planszowych w akademiku",
      "description": "Integracyjne spotkanie po zajęciach z grami planszowymi i karcianymi – nie trzeba mieć własnych gier.",
      "organizer": "Samorząd Studentów"
    }
  ];

  return (
    <div className="app">
      <header>
        <Link to="/" end="true" className="brand">Kalendarz Studencki</Link>
        <nav>
          <NavLink to="/" end>Start</NavLink>
          <NavLink to="/events">Wydarzenia</NavLink>
          <NavLink to="/organizers">Organizatorzy</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={ <HomePage events={ events.slice(0,3) } /> } />
          <Route path="/events" element={ <EventsPage events={ events } /> } />
          <Route path="/organizers" element={<div></div>} />
        </Routes>
      </main>
      <footer>
        Apka eventowa
      </footer>
    </div>
  )
}

export default App
