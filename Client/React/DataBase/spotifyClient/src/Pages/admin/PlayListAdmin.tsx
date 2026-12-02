import { useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/PlayList/Interface/playList";
import { ENV } from "../../config/env";

const PlayListAdmin = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingPlaylistId, setDeletingPlaylistId] = useState<string | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadPlaylists() {
            try {
                const response = await fetch(`${ENV.API_BASE_URL}/playList`);
                if (!response.ok) throw new Error("No s'han pogut carregar les playlists");

                const list: GETPlaylist[] = await response.json();
                if (isMounted) {
                    setPlaylists(list);
                    setError("");
                }
            } catch (error) {
                if (isMounted) {
                    setError(error instanceof Error ? error.message : "Error inesperat");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        void loadPlaylists();
        return () => {
            isMounted = false;
        };
    }, []);

    async function deletePlaylist(playlist: GETPlaylist) {
        if (!window.confirm(`Vols eliminar la playlist "${playlist.title}"?`)) return;

        setDeletingPlaylistId(playlist.id);
        setError("");

        try {
            const response = await fetch(`${ENV.API_BASE_URL}/playList/${playlist.id}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                throw new Error(`No s'ha pogut eliminar la playlist (${response.status})`);
            }

            setPlaylists(current => current.filter(item => item.id !== playlist.id));
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        } finally {
            setDeletingPlaylistId(null);
        }
    }

    return (
        <main>
            <h1>Administració de playlists</h1>
            {error && <p role="alert">{error}</p>}
            {loading && <p>Carregant playlists...</p>}
            {!loading && playlists.length === 0 && !error && <p>No hi ha playlists.</p>}
            {!loading && playlists.length > 0 && (
                <ul>
                    {playlists.map(playlist => (
                        <li key={playlist.id}>
                            {playlist.title} — Propietari: {playlist.user_id}
                            <button
                                type="button"
                                disabled={deletingPlaylistId !== null}
                                onClick={() => void deletePlaylist(playlist)}
                            >
                                Elimina playlist
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
};

export default PlayListAdmin;
