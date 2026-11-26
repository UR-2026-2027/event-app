import { EventList } from "../components/EventList";

export function HomePage({ events }) {

    return (
        <>
            <h1>Wydarzenia studenckie</h1>
            <p>Przegladaj wydarzenia organizowane przez koła naukowe, samorząd i jednostki uczelni</p>
            <EventList events={ events }/>
        </>
    )
}