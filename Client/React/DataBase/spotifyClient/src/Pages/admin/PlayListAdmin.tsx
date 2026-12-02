import { useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/PlayList/Interface/playList";
import { ENV } from "../../config/env";

const PlayListAdmin = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [loading, setLoading] = useState(true);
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



    return (

    );
};

export default PlayListAdmin;
