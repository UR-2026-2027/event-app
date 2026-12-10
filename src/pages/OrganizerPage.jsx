import { useLocation } from 'react-router-dom';
import "./DetailPage.css";
import { getAllEventsForOrganizer } from '../api';
import { useState, useEffect } from 'react';
import { EventList } from '../components/EventList';

export function OrganizerPage() {
    const { state } = useLocation();
    const organizer = state?.organizer;
    const [events, setEvents] = useState([]);
    const [eventsError, setEventsError] = useState(null);

    useEffect(() => {
        getAllEventsForOrganizer(organizer.id)
        .then((data) => {
          setEvents(data);
        })
        .catch((error) => {
          console.error('Nie udało się pobrać wydarzeń:', error);
          setEventsError('Nie udało się wczytać wydarzeń. Sprawdź połączenie z API.');
        });
      }, []);

    return (
        <div className="detail-page organizer-page">
            <span className="detail-page__eyebrow">Organizator</span>
            <h1>{organizer.name}</h1>
            <p className="detail-page__description">{organizer.description}</p>
            <div className="detail-page__meta">
                <span className="detail-page__meta-label">Kontakt</span>
                <p className="detail-page__meta-value">{organizer.contact}</p>
            </div>

            {eventsError ? <p role="alert">{error}</p> : <EventList events={events} />}
        </div>
    )

}