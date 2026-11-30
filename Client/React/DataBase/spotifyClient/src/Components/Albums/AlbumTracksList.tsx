import { useEffect, useState } from "react";
import type { GetAlbumTrack } from "../../APIManagement/Album/Interfaces/AlbumTrack";
import { ENV } from "../../config/env";
import type { AlbumTracksListProps } from "./Types/AlbumTracksListProps";

const AlbumTracksList = (props: AlbumTracksListProps) => {
    const [tracks, setTracks] = useState<GetAlbumTrack[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [removingTrackId, setRemovingTrackId] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        let isMounted = true;

        async function loadTracks() {
            setLoading(true);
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
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        void loadTracks();
        return () => {
            isMounted = false;
        };
    }, [props.albumId, reloadKey]);

    async function removeTrack(albumTrackId: string) {
        setRemovingTrackId(albumTrackId);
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
        } finally {
            setRemovingTrackId(null);
        }
    }

    return (

    );
};

export default AlbumTracksList;
