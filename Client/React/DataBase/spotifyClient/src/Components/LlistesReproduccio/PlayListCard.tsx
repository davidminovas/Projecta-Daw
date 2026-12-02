
import { useState } from "react";
import { ENV } from "../../config/env";
import type { GetTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import AddTrackToPlaylistForm from "./AddTrackToPlaylistForm";
import type { PlaylistCardProps } from "./Types/PlayListCardProps";
import "./PlayListCard.css";

interface PlaylistTrack {
    id: string;
    playlist_id: string;
    track_id: string;
}

interface PlaylistTrackView {
    relationId: string;
    track: GetTrack;
}

const PlaylistCard = ({ playlists }: PlaylistCardProps) => {
    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
    const [tracks, setTracks] = useState<PlaylistTrackView[]>([]);
    const [loadingPlaylistId, setLoadingPlaylistId] = useState<string | null>(null);
    const [removingRelationId, setRemovingRelationId] = useState<string | null>(null);
    const [addingTrackToPlaylistId, setAddingTrackToPlaylistId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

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
                    return track ? [{ relationId: relation.id, track }] : [];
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

    async function removeTrack(relationId: string) {
        setRemovingRelationId(relationId);
        setError(null);

        try {
            const response = await fetch(`${ENV.API_BASE_URL}/playListTracks/${relationId}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                throw new Error("No s'ha pogut treure la cançó de la playlist.");
            }

            setTracks(current => current.filter(item => item.relationId !== relationId));
        } catch (caught: unknown) {
            setError(caught instanceof Error
                ? caught.message
                : "Error traient la cançó de la playlist.");
        } finally {
            setRemovingRelationId(null);
        }
    }

    return (
        <section className="playlist-card">
            <h2 className="playlist-card__heading">Les meves playlists</h2>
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
                                    {tracks.map(({ relationId, track }) => (
                                        <li className="playlist-card__track" key={relationId}>
                                            <span>
                                                {track.title} — {track.artist} ({track.duration})
                                            </span>
                                            <button
                                                className="playlist-card__button playlist-card__button--remove"
                                                type="button"
                                                disabled={removingRelationId !== null}
                                                onClick={() => void removeTrack(relationId)}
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