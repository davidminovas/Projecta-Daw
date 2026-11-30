import type { AlbumCreate } from "../../../APIManagement/Album/Interfaces/AlbumCreate";
import type { Album } from "../../../Model/Album";

export interface AddAlbumFormProps {
    submit: (album: AlbumCreate) => void;
    album?: Album;
}
