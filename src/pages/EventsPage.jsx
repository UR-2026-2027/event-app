import { EventList } from "../components/EventList";

export function EventsPage({ events, error }) {
    return (
        <>
            <h1>Wydarzenia</h1>
            {error ? <p role="alert">{error}</p> : <EventList events={events} />}
        </>
    )
}