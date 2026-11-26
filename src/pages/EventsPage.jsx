import { EventList } from "../components/EventList";

export function EventsPage({ events }) {
    return (
        <>
            <h1>Wydarzenia</h1>
            <EventList events={events} />
        </>
    )
}