import { useState } from "react";
import type { AlbumCreate } from "../../APIManagement/Album/Interfaces/AlbumCreate";
import AddAlbumForm from "../../Components/Albums/AddAlbumForm";
import { ENV } from "../../config/env";
import type { Album } from "../../Model/Album";

const AlbumView = () => {
    const [showForm, setShowForm] = useState(false);
    const [showAlbums, setShowAlbums] = useState(false);
    const [albums, setAlbums] = useState<Album[]>([]);
    const [error, setError] = useState("");

    async function loadAlbums() {
        try {
            const response = await fetch(`${ENV.API_BASE_URL}/albums`);
            if (!response.ok) throw new Error("No s'han pogut carregar els àlbums");

            const list: Album[] = await response.json();
            setAlbums(list);
            setShowAlbums(true);
            setError("");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        }
    }

    async function saveAlbum(album: AlbumCreate) {
        try {
            const response = await fetch(`${ENV.API_BASE_URL}/albums`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(album),
            });

            if (!response.ok) throw new Error("No s'ha pogut afegir l'àlbum");

            setShowForm(false);
            setError("");
            if (showAlbums) await loadAlbums();
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        }
    }

    return (
        <main>
            <h1>Àlbum</h1>
            <button type="button" onClick={() => {
                setShowForm(true);
                setError("");
            }}>Add</button>
            <button type="button" onClick={loadAlbums}>Llista</button>

            {error && <p role="alert">{error}</p>}

            {showAlbums && (
                <ul>
                    {albums.map(album => (
                        <li key={album.id}>
                            {album.title} — {album.date.slice(0, 10)}
                        </li>
                    ))}
                </ul>
            )}

            {showForm && (
                <>
                    <AddAlbumForm submit={saveAlbum} />
                    <button type="button" onClick={() => setShowForm(false)}>
                        Cancel·la
                    </button>
                </>
            )}
        </main>
    );
};

export default AlbumView;
