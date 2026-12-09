
import { useState, type SubmitEvent } from "react";
import { ENV } from "../../config/env";
import type { GetTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import AddTrackToPlaylistForm from "./AddTrackToPlaylistForm";
import type { PlaylistCardProps } from "./Types/PlayListCardProps";
import "./PlayListCard.css";
import { getUser } from "../../utils/getUser";

interface PlaylistTrack {
    playlist_id: string;
    track_id: string;
}

interface PlaylistTrackView {
    track: GetTrack;
}

const PlaylistCard = ({ playlists, refreshPlaylists }: PlaylistCardProps) => {
    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
    const [tracks, setTracks] = useState<PlaylistTrackView[]>([]);
    const [loadingPlaylistId, setLoadingPlaylistId] = useState<string | null>(null);
    const [removingTrackId, setRemovingTrackId] = useState<string | null>(null);
    const [addingTrackToPlaylistId, setAddingTrackToPlaylistId] = useState<string | null>(null);
    const [creatingPlaylist, setCreatingPlaylist] = useState(false);
    const [editingPlaylistId, setEditingPlaylistId] = useState<string | null>(null);
    const [playlistTitle, setPlaylistTitle] = useState("");
    const [savingPlaylist, setSavingPlaylist] = useState(false);
    const [deletingPlaylistId, setDeletingPlaylistId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function savePlaylist(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const title = playlistTitle.trim();
        if (!title) {
            setError("El nom de la playlist és obligatori.");
            return;
        }

        const isEditing = editingPlaylistId !== null;
        setSavingPlaylist(true);
        setError(null);

        try {
            const response = await fetch(
                isEditing
                    ? `${ENV.API_BASE_URL}/playList/${editingPlaylistId}`
                    : `${ENV.API_BASE_URL}/playList`,
                {
                    method: isEditing ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        tittle: title,
                        user: getUser(),
                    }),
                }
            );
            if (!response.ok) {
                throw new Error(
                    `No s'ha pogut ${isEditing ? "modificar" : "crear"} la playlist (${response.status}).`
                );
            }

            setCreatingPlaylist(false);
            setEditingPlaylistId(null);
            setPlaylistTitle("");
            await refreshPlaylists();
        } catch (caught: unknown) {
            setError(caught instanceof Error
                ? caught.message
                : "Error desant la playlist.");
        } finally {
            setSavingPlaylist(false);
        }
    }

    async function deletePlaylist(playlistId: string) {
        const playlist = playlists.find(item => item.id === playlistId);
        if (!playlist || !window.confirm(`Vols eliminar la playlist "${playlist.title}"?`)) {
            return;
        }

        setDeletingPlaylistId(playlistId);
        setError(null);

        try {
            const response = await fetch(`${ENV.API_BASE_URL}/playList/${playlistId}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                throw new Error(`No s'ha pogut eliminar la playlist (${response.status}).`);
            }

            if (selectedPlaylistId === playlistId) {
                setSelectedPlaylistId(null);
                setTracks([]);
            }
            if (addingTrackToPlaylistId === playlistId) {
                setAddingTrackToPlaylistId(null);
            }
            if (editingPlaylistId === playlistId) {
                setEditingPlaylistId(null);
                setPlaylistTitle("");
            }
            await refreshPlaylists();
        } catch (caught: unknown) {
            setError(caught instanceof Error
                ? caught.message
                : "Error eliminant la playlist.");
        } finally {
            setDeletingPlaylistId(null);
        }
    }

    async function loadPlaylistTracks(playlistId: string) {
        setLoadingPlaylistId(playlistId);
        setSelectedPlaylistId(null);
        setError(null);

        try {
            const [relationsResponse, tracksResponse] = await Promise.all([
                fetch(`${ENV.API_BASE_URL}/playListTracks/${playlistId}`),
                fetch(`${ENV.API_BASE_URL}/tracks`),
            ]);
            if (!relationsResponse.ok || !tracksResponse.ok) {
                throw new Error("No s'han pogut carregar les cançons.");
            }

            const relations: PlaylistTrack[] = await relationsResponse.json();
            const allTracks: GetTrack[] = await tracksResponse.json();
            const playlistTracks: PlaylistTrackView[] = relations
                .filter(relation => relation.playlist_id.toLowerCase() === playlistId.toLowerCase())
                .flatMap(relation => {
                    const track = allTracks.find(
                        item => item.id.toLowerCase() === relation.track_id.toLowerCase()
                    );
                    return track ? [{ track }] : [];
                });

            setTracks(playlistTracks);
            setSelectedPlaylistId(playlistId);
        } catch (caught: unknown) {
            setError(caught instanceof Error
                ? caught.message
                : "Error carregant les cançons de la llista.");
        } finally {
            setLoadingPlaylistId(null);
        }
    }

    async function showTracks(playlistId: string) {
        if (selectedPlaylistId === playlistId) {
            setSelectedPlaylistId(null);
            return;
        }

        await loadPlaylistTracks(playlistId);
    }

    async function addTrack(playlistId: string, trackId: string) {
        setError(null);

        try {
            const response = await fetch(`${ENV.API_BASE_URL}/playListTracks`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    playlist_id: playlistId,
                    track_id: trackId,
                }),
            });
            if (!response.ok) {
                throw new Error(`No s'ha pogut afegir la cançó (${response.status})`);
            }

            setAddingTrackToPlaylistId(null);
            await loadPlaylistTracks(playlistId);
        } catch (caught: unknown) {
            setError(caught instanceof Error
                ? caught.message
                : "Error afegint la cançó a la playlist.");
        }
    }

    async function removeTrack(playlistId: string, trackId: string) {
        setRemovingTrackId(trackId);
        setError(null);

        try {
            const response = await fetch(
                `${ENV.API_BASE_URL}/playListTracks/${playlistId}/${trackId}`,
                {
                    method: "DELETE",
                }
            );
            if (!response.ok) {
                throw new Error("No s'ha pogut treure la cançó de la playlist.");
            }

            setTracks(current => current.filter(item => item.track.id !== trackId));
        } catch (caught: unknown) {
            setError(caught instanceof Error
                ? caught.message
                : "Error traient la cançó de la playlist.");
        } finally {
            setRemovingTrackId(null);
        }
    }

    return (
        <section className="playlist-card">
            <h2 className="playlist-card__heading">Les meves playlists</h2>
            <button
                className="playlist-card__button"
                type="button"
                disabled={savingPlaylist || deletingPlaylistId !== null}
                onClick={() => {
                    setCreatingPlaylist(true);
                    setEditingPlaylistId(null);
                    setAddingTrackToPlaylistId(null);
                    setPlaylistTitle("");
                    setError(null);
                }}
            >
                Crea playlist
            </button>
            {(creatingPlaylist || editingPlaylistId !== null) && (
                <form className="playlist-card__playlist-form" onSubmit={savePlaylist}>
                    <label>
                        Nom de la playlist
                        <input
                            type="text"
                            value={playlistTitle}
                            onChange={event => setPlaylistTitle(event.currentTarget.value)}
                            maxLength={15}
                            required
                        />
                    </label>
                    <div className="playlist-card__actions">
                        <button
                            className="playlist-card__button"
                            type="submit"
                            disabled={savingPlaylist}
                        >
                            {savingPlaylist ? "Desant..." : "Desa"}
                        </button>
                        <button
                            className="playlist-card__button playlist-card__button--secondary"
                            type="button"
                            disabled={savingPlaylist}
                            onClick={() => {
                                setCreatingPlaylist(false);
                                setEditingPlaylistId(null);
                                setPlaylistTitle("");
                            }}
                        >
                            Cancel·la
                        </button>
                    </div>
                </form>
            )}
            {playlists.map((playlist) => (
                <article className="playlist-card__item" key={playlist.id}>
                    <h3 className="playlist-card__title">{playlist.title}</h3>
                    <div className="playlist-card__actions">
                        <button
                            className="playlist-card__button"
                            type="button"
                            disabled={loadingPlaylistId !== null}
                            onClick={() => void showTracks(playlist.id)}
                        >
                            {loadingPlaylistId === playlist.id
                                ? "Carregant..."
                                : selectedPlaylistId === playlist.id
                                    ? "Amaga les cançons"
                                    : "Mostra les cançons"}
                        </button>
                        <button
                            className="playlist-card__button playlist-card__button--secondary"
                            type="button"
                            onClick={() => setAddingTrackToPlaylistId(current =>
                                current === playlist.id ? null : playlist.id
                            )}
                        >
                            {addingTrackToPlaylistId === playlist.id ? "Cancel·la" : "Afegeix cançó"}
                        </button>
                        <button
                            className="playlist-card__button playlist-card__button--secondary"
                            type="button"
                            disabled={savingPlaylist || deletingPlaylistId !== null}
                            onClick={() => {
                                setCreatingPlaylist(false);
                                setAddingTrackToPlaylistId(null);
                                setEditingPlaylistId(playlist.id);
                                setPlaylistTitle(playlist.title);
                                setError(null);
                            }}
                        >
                            Edita
                        </button>
                        <button
                            className="playlist-card__button playlist-card__button--remove"
                            type="button"
                            disabled={savingPlaylist || deletingPlaylistId !== null}
                            onClick={() => void deletePlaylist(playlist.id)}
                        >
                            {deletingPlaylistId === playlist.id ? "Eliminant..." : "Elimina"}
                        </button>
                    </div>
                    {addingTrackToPlaylistId === playlist.id && (
                        <AddTrackToPlaylistForm
                            submit={trackId => addTrack(playlist.id, trackId)}
                        />
                    )}
                    {selectedPlaylistId === playlist.id && (
                        tracks.length > 0
                            ? (
                                <ul className="playlist-card__tracks">
                                    {tracks.map(({ track }) => (
                                        <li className="playlist-card__track" key={track.id}>
                                            <span>
                                                {track.title} — {track.artist} ({track.duration})
                                            </span>
                                            <button
                                                className="playlist-card__button playlist-card__button--remove"
                                                type="button"
                                                disabled={removingTrackId !== null}
                                                onClick={() => void removeTrack(playlist.id, track.id)}
                                            >
                                                Treu de la playlist
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )
                            : <p>Aquesta llista no té cançons.</p>
                    )}
                </article>
            ))}
            {error && <p className="playlist-card__error" role="alert">{error}</p>}
        </section>
    );
};

export default PlaylistCard;