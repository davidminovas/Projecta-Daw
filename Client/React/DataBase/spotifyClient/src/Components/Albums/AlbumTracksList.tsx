import { useEffect, useState } from "react";
import type { GetAlbumTrack } from "../../APIManagement/Album/Interfaces/AlbumTrack";
import { ENV } from "../../config/env";
import type { AlbumTracksListProps } from "./Types/AlbumTracksListProps";

const AlbumTracksList = (props: AlbumTracksListProps) => {
    const [tracks, setTracks] = useState<GetAlbumTrack[]>([]);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let isMounted = true;

        async function loadTracks() {
            try {
                const response = await fetch(`${ENV.API_BASE_URL}/albumsTracks/${props.albumId}`);
                if (!response.ok) throw new Error("No s'han pogut carregar les cançons de l'àlbum");

                const list: GetAlbumTrack[] = await response.json();
                if (isMounted) {
                    setTracks(list);
                    setError("");
                }
            } catch (error) {
                if (isMounted) {
                    setError(error instanceof Error ? error.message : "Error inesperat");
                }
            }
        }

        void loadTracks();
        return () => {
            isMounted = false;
        };
    }, [props.albumId, reloadKey]);

    async function removeTrack(albumTrackId: string) {
        try {
            const response = await fetch(`${ENV.API_BASE_URL}/albumsTracks/${albumTrackId}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                throw new Error(`No s'ha pogut treure la cançó de l'àlbum (${response.status})`);
            }

            setError("");
            setReloadKey(key => key + 1);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        }
    }

    return (
        <section>
            {error && <p role="alert">{error}</p>}
            {tracks.length === 0 && !error && <p>Aquest àlbum encara no té cançons.</p>}
            {tracks.length > 0 && (
                <ul>
                    {tracks.map(track => (
                        <li key={track.id}>
                            {track.title} — {track.artist} ({track.duration})
                            <button type="button" onClick={() => removeTrack(track.id)}>
                                Treu de l'àlbum
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default AlbumTracksList;
