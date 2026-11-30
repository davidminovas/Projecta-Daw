import { useEffect, useState, type SubmitEvent } from "react";
import type { GetArtist } from "../../APIManagement/Artist/interfices/Artist";
import { ENV } from "../../config/env";
import type { AddAlbumFormProps } from "./Types/AddAlbumFormProps";

const AddAlbumForm = (props: AddAlbumFormProps) => {
    const [artists, setArtists] = useState<GetArtist[]>([]);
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


    return (
        <>

        </>
    );
};

export default AddAlbumForm;
