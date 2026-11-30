import { useEffect, useState } from "react";
import type { AlbumCreate } from "../../APIManagement/Album/Interfaces/AlbumCreate";
import AlbumTracksList from "../../Components/Albums/AlbumTracksList";
import AddAlbumForm from "../../Components/Albums/AddAlbumForm";
import AddTrackToAlbumForm from "../../Components/Albums/AddTrackToAlbumForm";
import { ENV } from "../../config/env";
import type { Album } from "../../Model/Album";

const AlbumView = () => {
    const [showForm, setShowForm] = useState(false);
    const [showAlbums, setShowAlbums] = useState(false);
    const [albums, setAlbums] = useState<Album[]>([]);
    const [editingAlbum, setEditingAlbum] = useState<Album | null>(null);
    const [addingTrackToAlbum, setAddingTrackToAlbum] = useState<Album | null>(null);
    const [viewingTracksForAlbum, setViewingTracksForAlbum] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let isMounted = true;

        async function loadAlbums() {
            try {
                const response = await fetch(`${ENV.API_BASE_URL}/albums`);
                if (!response.ok) throw new Error("No s'han pogut carregar els àlbums");

                const list: Album[] = await response.json();
                if (isMounted) {
                    setAlbums(list);
                    setShowAlbums(true);
                    setError("");
                }
            } catch (error) {
                if (isMounted) {
                    setError(error instanceof Error ? error.message : "Error inesperat");
                }
            }
        }

        void loadAlbums();
        return () => {
            isMounted = false;
        };
    }, [reloadKey]);

    async function saveAlbum(album: AlbumCreate) {
        try {
            const isEditing = editingAlbum !== null;
            const url = isEditing
                ? `${ENV.API_BASE_URL}/albums/${editingAlbum.id}`
                : `${ENV.API_BASE_URL}/albums`;
            const response = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(album),
            });

            if (!response.ok) {
                const contentType = response.headers.get("content-type") ?? "";
                if (contentType.includes("application/json")) {
                    const errorBody: unknown = await response.json();
                    if (
                        typeof errorBody === "object" &&
                        errorBody !== null &&
                        "message" in errorBody &&
                        typeof errorBody.message === "string"
                    ) {
                        throw new Error(errorBody.message);
                    }
                }

                throw new Error(
                    `${isEditing ? "No s'ha pogut modificar" : "No s'ha pogut afegir"} l'àlbum (${response.status})`
                );
            }

            setShowForm(false);
            setEditingAlbum(null);
            setError("");
            setReloadKey(key => key + 1);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        }
    }

    async function deleteAlbum(albumId: string) {
        try {
            const response = await fetch(`${ENV.API_BASE_URL}/albums/${albumId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error(`No s'ha pogut eliminar l'àlbum (${response.status})`);
            }

            setError("");
            setReloadKey(key => key + 1);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        }
    }

    async function addTrackToAlbum(trackId: string) {
        if (!addingTrackToAlbum) return;

        try {
            const response = await fetch(`${ENV.API_BASE_URL}/albumsTracks`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    album_id: addingTrackToAlbum.id,
                    track_id: trackId,
                }),
            });

            if (!response.ok) {
                throw new Error(`No s'ha pogut afegir la cançó (${response.status})`);
            }

            setAddingTrackToAlbum(null);
            setShowAlbums(true);
            setViewingTracksForAlbum(addingTrackToAlbum.id);
            setMessage("Cançó afegida a l'àlbum.");
            setError("");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        }
    }

    return (
        <main>
            <h1>Àlbum</h1>
            <button type="button" onClick={() => {
                setEditingAlbum(null);
                setAddingTrackToAlbum(null);
                setViewingTracksForAlbum(null);
                setShowForm(true);
                setError("");
                setMessage("");
            }}>Add</button>
            <button type="button" onClick={() => setReloadKey(key => key + 1)}>
                Actualitza llista
            </button>

            {error && <p role="alert">{error}</p>}
            {message && <p role="status">{message}</p>}

            {showAlbums && albums.length === 0 && <p>No hi ha àlbums per mostrar.</p>}

            {showAlbums && albums.length > 0 && (
                <ul>
                    {albums.map(album => (
                        <li key={album.id}>
                            {album.title} — {album.date.slice(0, 10)}
                            <button type="button" onClick={() => {
                                setEditingAlbum(album);
                                setAddingTrackToAlbum(null);
                                setViewingTracksForAlbum(null);
                                setShowAlbums(false);
                                setShowForm(true);
                                setError("");
                                setMessage("");
                            }}>
                                Edit
                            </button>
                            <button type="button" onClick={() => deleteAlbum(album.id)}>
                                Delete
                            </button>
                            <button type="button" onClick={() => {
                                setAddingTrackToAlbum(album);
                                setEditingAlbum(null);
                                setViewingTracksForAlbum(null);
                                setShowAlbums(false);
                                setShowForm(false);
                                setError("");
                                setMessage("");
                            }}>
                                Afegir cançó
                            </button>
                            <button type="button" onClick={() => {
                                setViewingTracksForAlbum(current =>
                                    current === album.id ? null : album.id
                                );
                            }}>
                                {viewingTracksForAlbum === album.id ? "Amaga cançons" : "Veure cançons"}
                            </button>
                            {viewingTracksForAlbum === album.id && (
                                <AlbumTracksList albumId={album.id} />
                            )}
                        </li>
                    ))}
                </ul>
            )}

            {showForm && (
                <>
                    <AddAlbumForm album={editingAlbum ?? undefined} submit={saveAlbum} />
                    <button type="button" onClick={() => {
                        setShowForm(false);
                        setEditingAlbum(null);
                        setShowAlbums(true);
                    }}>
                        Cancel·la
                    </button>
                </>
            )}

            {addingTrackToAlbum && (
                <>
                    <h2>Afegir cançó a {addingTrackToAlbum.title}</h2>
                    <AddTrackToAlbumForm submit={addTrackToAlbum} />
                    <button type="button" onClick={() => {
                        setAddingTrackToAlbum(null);
                        setShowAlbums(true);
                        setViewingTracksForAlbum(addingTrackToAlbum.id);
                    }}>
                        Cancel·la
                    </button>
                </>
            )}
        </main>
    );
};

export default AlbumView;
