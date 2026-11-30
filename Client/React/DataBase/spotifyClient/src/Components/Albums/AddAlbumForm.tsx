import { useEffect, useState, type SubmitEvent } from "react";
import type { AlbumCreate } from "../../APIManagement/Album/Interfaces/AlbumCreate";
import type { GetArtist } from "../../APIManagement/Artist/interfices/Artist";
import { ENV } from "../../config/env";
import type { AddAlbumFormProps } from "./Types/AddAlbumFormProps";

const AddAlbumForm = (props: AddAlbumFormProps) => {
    const [artists, setArtists] = useState<GetArtist[]>([]);
    const [selectedArtist, setSelectedArtist] = useState(props.album?.artist_id ?? "");
    const [artistError, setArtistError] = useState("");

    useEffect(() => {
        async function loadArtists() {
            try {
                const response = await fetch(`${ENV.API_BASE_URL}/artists`);
                if (!response.ok) throw new Error("No s'han pogut carregar els artistes");

                const list: GetArtist[] = await response.json();
                setArtists(list);
            } catch (error) {
                setArtistError(error instanceof Error ? error.message : "Error inesperat");
            }
        }

        void loadArtists();
    }, []);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const album: AlbumCreate = {
            title: String(data.get("title") ?? "").trim(),
            artist_id: String(data.get("artist_id") ?? "").trim(),
            date: String(data.get("date") ?? "").trim(),
        };

        await props.submit(album);
    }

    return (
        <>
            <h2>{props.album ? "Modificar àlbum" : "Afegir àlbum"}</h2>
            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Títol: <input
                            type="text"
                            name="title"
                            defaultValue={props.album?.title}
                            maxLength={15}
                            required
                        />
                    </label>
                </p>
                <p>
                    <label>
                        Data: <input
                            type="date"
                            name="date"
                            defaultValue={props.album?.date.slice(0, 10) ?? ""}
                            required
                        />
                    </label>
                </p>
                <p>
                    <label>
                        Artista: <select
                            name="artist_id"
                            value={selectedArtist}
                            onChange={event => setSelectedArtist(event.currentTarget.value)}
                            required
                            disabled={artists.length === 0}
                        >
                            <option value="" disabled>Tria un artista</option>
                            {artists.map(artist => (
                                <option key={artist.id} value={artist.id}>
                                    {artist.name} — {artist.pseudonym}
                                </option>
                            ))}
                        </select>
                    </label>
                </p>
                {artistError && <p role="alert">{artistError}</p>}
                <button type="submit" disabled={artists.length === 0}>Desa</button>
            </form>
        </>
    );
};

export default AddAlbumForm;
