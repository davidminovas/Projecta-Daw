import { useEffect, useState, type SubmitEvent } from "react";
import type { GetTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import { ENV } from "../../config/env";
import type { AddTrackToPlaylistFormProps } from "./Types/AddTrackToPlaylistFormProps";

const AddTrackToPlaylistForm = (props: AddTrackToPlaylistFormProps) => {
    const [tracks, setTracks] = useState<GetTrack[]>([]);
    const [selectedTrack, setSelectedTrack] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadTracks() {
            try {
                const response = await fetch(`${ENV.API_BASE_URL}/tracks`);
                if (!response.ok) throw new Error("No s'han pogut carregar les cançons");

                const list: GetTrack[] = await response.json();
                setTracks(list);
            } catch (error) {
                setError(error instanceof Error ? error.message : "Error inesperat");
            }
        }

        void loadTracks();
    }, []);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        await props.submit(selectedTrack);
    }

    return (
       
    );
};

export default AddTrackToPlaylistForm;
