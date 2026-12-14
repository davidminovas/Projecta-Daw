import { useEffect, useState } from "react";
import type { HistoryRecord } from "../../APIManagement/History/Interface/HistoryRecord";
import type { GETPlaylist } from "../../APIManagement/PlayList/Interface/playList";
import { ENV } from "../../config/env";
import { getUser } from "../../utils/getUser";

const Profile = () => {
    const [history, setHistory] = useState<HistoryRecord[]>([]);
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadProfile() {
            try {
                const userId = encodeURIComponent(getUser());
                const [historyResponse, playlistsResponse] = await Promise.all([
                    fetch(`${ENV.API_BASE_URL}/historys/user/${userId}`),
                    fetch(`${ENV.API_BASE_URL}/playList/user/${userId}`),
                ]);

                if (!historyResponse.ok || !playlistsResponse.ok) {
                    throw new Error("No s'han pogut carregar les dades del perfil.");
                }

                const [historyRecords, userPlaylists]: [HistoryRecord[], GETPlaylist[]] =
                    await Promise.all([
                        historyResponse.json(),
                        playlistsResponse.json(),
                    ]);

                if (isMounted) {
                    setHistory(historyRecords);
                    setPlaylists(userPlaylists);
                    setError("");
                }
            } catch (caught: unknown) {
                if (isMounted) {
                    setError(caught instanceof Error
                        ? caught.message
                        : "Error carregant el perfil.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        void loadProfile();
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <main className="profile-page">
            <h1>El meu perfil</h1>
            {error && <p role="alert">{error}</p>}
            {loading && <p>Carregant perfil...</p>}
            {!loading && !error && (
                <>
                    <section className="profile-section">
                        <h2>Les meves playlists</h2>
                        {playlists.length === 0
                            ? <p>No tens playlists.</p>
                            : (
                                <ul>
                                    {playlists.map(playlist => (
                                        <li key={playlist.id}>{playlist.title}</li>
                                    ))}
                                </ul>
                            )}
                    </section>
                    <section className="profile-section">
                        <h2>El meu historial</h2>
                        {history.length === 0
                            ? <p>No tens reproduccions a l'historial.</p>
                            : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Cançó</th>
                                            <th>Artista</th>
                                            <th>Data</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {history.map(record => (
                                            <tr key={record.id}>
                                                <td>{record.track_title}</td>
                                                <td>{record.artist}</td>
                                                <td>{new Date(record.date).toLocaleString("ca-ES")}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                    </section>
                </>
            )}
        </main>
    );
};

export default Profile;
