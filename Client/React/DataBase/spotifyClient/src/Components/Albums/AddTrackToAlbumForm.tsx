import { useEffect, useState, type SubmitEvent } from "react";
import type { GetTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import { ENV } from "../../config/env";
import type { AddTrackToAlbumFormProps } from "./Types/AddTrackToAlbumFormProps";

const AddTrackToAlbumForm = (props: AddTrackToAlbumFormProps) => {
    const [tracks, setTracks] = useState<GetTrack[]>([]);
    const [selectedTrack, setSelectedTrack] = useState("");
    const [error, setError] = useState("");

  

    return (

    );
};

export default AddTrackToAlbumForm;
