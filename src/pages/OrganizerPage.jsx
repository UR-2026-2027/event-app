import { useLocation } from 'react-router-dom';
import "./DetailPage.css";

export function OrganizerPage() {
    const { state } = useLocation();
    const organizer = state?.organizer;

    return (
        <div className="detail-page organizer-page">
            <span className="detail-page__eyebrow">Organizator</span>
            <h1>{organizer.name}</h1>
            <p className="detail-page__description">{organizer.description}</p>
            <div className="detail-page__meta">
                <span className="detail-page__meta-label">Kontakt</span>
                <p className="detail-page__meta-value">{organizer.contact}</p>
            </div>
        </div>
    )

}