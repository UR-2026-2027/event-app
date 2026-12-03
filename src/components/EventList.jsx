import { Link } from "react-router-dom"
import './EventList.css'

export function EventList({ events }) {
    return (
        <ul className="event-list">
            {
                events.map((event) => (
                    <li key={event.id}>
                        <Link to={`/event/${event.id}`} state={{ event }}>
                            <strong>{event.title}</strong>
                            <span>{event.description}</span>
                            <span>{"Organizator: " + event.organizer}</span>
                        </Link>
                    </li>
                ))
            }
        </ul>
    )
}