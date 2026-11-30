import { useState } from "react";
import type { AlbumCreate } from "../../APIManagement/Album/Interfaces/AlbumCreate";
import AddAlbumForm from "../../Components/Albums/AddAlbumForm";
import { ENV } from "../../config/env";

const AlbumView = () => {
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState("");

    async function saveAlbum(album: AlbumCreate) {
        try {
            const response = await fetch(`${ENV.API_BASE_URL}/albums`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(album),
            });

            if (!response.ok) throw new Error("No s'ha pogut afegir l'àlbum");

            setShowForm(false);
            setError("");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error inesperat");
        }
    }

    return (

    );
};

export default AlbumView;
