import { useState } from "react";
import { Link } from "react-router";

const Menu = () => {
    const [section, setSection] = useState<"user" | "admin" | null>(null);

    return (
        <>
            <nav aria-label="Selecció d'àrea">
                <button
                    type="button"
                    aria-pressed={section === "user"}
                    onClick={() => setSection("user")}
                >
                    Usuari
                </button>
                <button
                    type="button"
                    aria-pressed={section === "admin"}
                    onClick={() => setSection("admin")}
                >
                    Admin
                </button>
            </nav>
            {section === "user" && (
                <nav aria-label="Secció d'usuari">
                    <Link to="/Play">Reproducció</Link>
                    <Link to="/Profile">Perfil</Link>
                </nav>
            )}
            {section === "admin" && (
                <nav aria-label="Secció d'administració">
                    <Link to="/Song">Cançons</Link>
                    <Link to="/Artist">Artistes</Link>
                    <Link to="/Album">Àlbums</Link>
                    <Link to="/PlayListAdmin">Playlists</Link>
                    <Link to="/HistoryAdmin">Historial</Link>
                </nav>
            )}
        </>
    );
};

export default Menu;