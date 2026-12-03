import { Link } from "react-router-dom";
import "./OrganizersPage.css";
import { useEffect, useState } from "react";
import { getAllOrganizers } from "../api.js";

export function OrganizersPage() {

    const [organizers, setOrganizers] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        getAllOrganizers()
            .then(data => setOrganizers(data))
            .catch((error) => {
                console.error('Nie udało się pobrać organizatorów:', error);
                setError('Nie udało się wczytać organizatorów. Sprawdź połączenie z API.');
            });
    }, []);

    return (
        <>
            <h1>Organizatorzy</h1>
            {error ? <p role="alert">{error}</p> : 
            
            <ul className="organizers-list">
                {organizers.map(organizer => (
                        <li key={organizer.id}>
                            <Link to={`/organizer/${organizer.id}`} state={{ organizer }}>
                                {organizer.name}
                            </Link>
                        </li>
                ))}
            </ul>
            }
            
        </>
    )


}