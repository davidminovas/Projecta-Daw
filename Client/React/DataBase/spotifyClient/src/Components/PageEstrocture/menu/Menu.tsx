import { useState } from "react";
import { Link } from "react-router";
import "./Menu.css";

const Menu = () => {
    const [section, setSection] = useState<"user" | "admin" | null>(null);

    return (
        <div className="area-menu">
            <nav className="area-menu__selector" aria-label="Selecció d'àrea">
                <button
                    type="button"
                    className="area-menu__option"
                    aria-pressed={section === "user"}
                    onClick={() => setSection("user")}
                >
                    Usuari
                </button>
                <button
                    type="button"
                    className="area-menu__option"
                    aria-pressed={section === "admin"}
                    onClick={() => setSection("admin")}
                >
                    Admin
                </button>
            </nav>
            {section === "user" && (
                <nav className="area-menu__links" aria-label="Secció d'usuari">
                    <Link className="area-menu__link" to="/Play">Reproducció</Link>
                    <Link className="area-menu__link" to="/Profile">Perfil</Link>
                </nav>
            )}
            {section === "admin" && (
                <nav className="area-menu__links" aria-label="Secció d'administració">
                    <Link className="area-menu__link" to="/Song">Cançons</Link>
                    <Link className="area-menu__link" to="/Artist">Artistes</Link>
                    <Link className="area-menu__link" to="/Album">Àlbums</Link>
                    <Link className="area-menu__link" to="/PlayListAdmin">Playlists</Link>
                    <Link className="area-menu__link" to="/HistoryAdmin">Historial</Link>
                    <Link className="area-menu__link" to="/UsersAdmin">Usuaris</Link>
                </nav>
            )}
        </div>
    );
};

export default Menu;