export async function getAllEvents() {
    const response = await fetch("/api/events");
    if (!response.ok) {
        throw new Error(`Nie udało się pobrać wydarzeń: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

export async function getAllOrganizers() {
      const response = await fetch("/api/organizers");
      if(!response.ok) {
        throw new Error(`Nie udało się pobrać organizatorów: ${response.status} ${response.statusText}`);
      }

      return response.json();
}

export function getEventsByOrganizerId(id) {

}