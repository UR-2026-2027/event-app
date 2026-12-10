export async function getAllEvents() {
    const response = await fetch("/api/events");
    if (!response.ok) {
        throw new Error(`Nie udało się pobrać wydarzeń: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

export async function getAllOrganizers() {
    const response = await fetch("/api/organizers");
    if (!response.ok) {
        throw new Error(`Nie udało się pobrać organizatorów: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

export async function getAllEventsForOrganizer(id) {
    const response = await fetch("/api/organizers/" + id + "/events");
    if (!response.ok) {
        throw new Error(`Nie udało się pobrać wydarzeń: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

export async function signInRequest(creditentials) {
    const response = await fetch("/api/authenticate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(creditentials)
    })
    if(!response.ok) {
        throw new Error(`Nie udało się pobrać wydarzeń: ${response.status} ${response.statusText}`);
    }

    return response.json();
} 