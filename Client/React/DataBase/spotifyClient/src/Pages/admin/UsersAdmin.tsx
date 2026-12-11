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
    const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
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

    async function deleteUser(user: AdminUser) {
        const confirmed = window.confirm(
            `Eliminar l'usuari ${user.email}?\nTambé s'eliminaran les seves playlists, l'historial i els favorits. Les cançons del catàleg es conservaran.`
        );
        if (!confirmed) return;

        setDeletingUserId(user.id);
        setError("");

        try {
            const response = await fetch(`${ENV.API_BASE_URL}/users/${user.id}`, {
                method: "DELETE",
            });
            if (!response.ok) {
                throw new Error(`No s'ha pogut eliminar l'usuari (${response.status}).`);
            }

            setUsers(current => current.filter(item => item.id !== user.id));
        } catch (caught: unknown) {
            setError(caught instanceof Error ? caught.message : "Error eliminant l'usuari.");
        } finally {
            setDeletingUserId(null);
        }
    }

    return (
        <main>
            <h1>Administració d'usuaris</h1>
            {error && <p role="alert">{error}</p>}
            {loading && <p>Carregant usuaris...</p>}
            {!loading && users.length === 0 && !error && <p>No hi ha usuaris registrats.</p>}
            {!loading && users.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Correu electrònic</th>
                            <th>País (ID)</th>
                            <th>Accions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.email}</td>
                                <td>{user.country_id}</td>
                                <td>
                                    <button
                                        type="button"
                                        disabled={deletingUserId !== null}
                                        onClick={() => void deleteUser(user)}
                                    >
                                        {deletingUserId === user.id ? "Eliminant..." : "Elimina"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </main>
    );
};

export default UsersAdmin;
