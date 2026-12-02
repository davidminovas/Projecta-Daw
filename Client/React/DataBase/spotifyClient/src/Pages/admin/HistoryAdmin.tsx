import { useEffect, useState } from "react";
import type { HistoryRecord } from "../../APIManagement/History/Interface/HistoryRecord";
import { ENV } from "../../config/env";

const HistoryAdmin = () => {
    const [history, setHistory] = useState<HistoryRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadHistory() {
            try {
                const response = await fetch(`${ENV.API_BASE_URL}/historys`);
                if (!response.ok) throw new Error("No s'ha pogut carregar l'historial");

                const records: HistoryRecord[] = await response.json();
                if (isMounted) {
                    setHistory(records);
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

        void loadHistory();
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <main>
            <h1>Historial global de reproduccions</h1>
            {error && <p role="alert">{error}</p>}
            {loading && <p>Carregant historial...</p>}
            {!loading && history.length === 0 && !error && <p>No hi ha reproduccions a l'historial.</p>}
            {!loading && history.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Usuari</th>
                            <th>Cançó</th>
                            <th>Artista</th>
                            <th>Data</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map(record => (
                            <tr key={record.id}>
                                <td>{record.email}</td>
                                <td>{record.track_title}</td>
                                <td>{record.artist}</td>
                                <td>{new Date(record.date).toLocaleString("ca-ES")}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    );
};

export default HistoryAdmin;
