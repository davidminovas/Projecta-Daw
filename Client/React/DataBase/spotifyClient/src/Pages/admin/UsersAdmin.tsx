import { useEffect, useState } from "react";
import { ENV } from "../../config/env";

interface AdminUser {
    id: string;
    email: string;
    country_id: string;
}

const UsersAdmin = () => {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadUsers() {
            try {
                const response = await fetch(`${ENV.API_BASE_URL}/users`);
                if (!response.ok) {
                    throw new Error(`No s'han pogut carregar els usuaris (${response.status}).`);
                }

                const list: AdminUser[] = await response.json();
                if (isMounted) {
                    setUsers(list);
                    setError("");
                }
            } catch (caught: unknown) {
                if (isMounted) {
                    setError(caught instanceof Error ? caught.message : "Error carregant usuaris.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        void loadUsers();
        return () => {
            isMounted = false;
        };
    }, []);



    return (
    );
};

export default UsersAdmin;
