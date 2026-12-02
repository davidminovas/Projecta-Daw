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

    );
};

export default HistoryAdmin;
