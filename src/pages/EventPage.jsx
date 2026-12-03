import { useLocation } from 'react-router-dom';
import "./DetailPage.css";

export function EventPage() {
    const { state } = useLocation();
    const event = state?.event;

    return (
        <div className="detail-page event-page">
            <span className="detail-page__eyebrow">Szczegóły wydarzenia</span>
            <h1>{event.title}</h1>
            <p className="detail-page__description">{event.description}</p>
            <div className="detail-page__meta">
                <span className="detail-page__meta-label">Organizator</span>
                <p className="detail-page__meta-value">{event.organizer}</p>
            </div>
        </div>
    )

}