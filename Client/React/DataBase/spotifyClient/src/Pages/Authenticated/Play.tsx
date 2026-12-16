import { useState, useEffect } from "react";
import type { AddHistory } from "../../APIManagement/History/Interface/HistoryCreate";
import type { GETPlaylist } from "../../APIManagement/PlayList/Interface/playList";
import type { GetTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import PlaylistCard from "../../Components/LlistesReproduccio/PlayListCard";
import ListSongs from "../../Components/Songs/listSong";
import ReproductionCard from "../../Components/Songs/reproductionCard";
import type { reproductionView } from "../../Components/Songs/reproductionCard/reproductionView";
import SongCard from "../../Components/Songs/SongCard";
import type { trackView } from "../../Components/Songs/Types/trackView";
import { ENV } from "../../config/env";
import { getUser } from "../../utils/getUser";

const Play = () => {


    function timeMinu(duration: number): number {
        const minut = Math.floor(duration / 60);
        return minut;
    }
    function timeSecond(duration: number): number {
        const second = duration % 60;
        return second;
    }

    const [playlists, setPlaylist] = useState<GETPlaylist[]>([]);
    const [tracks, setTracks] = useState<GetTrack[]>([]);
    const [likedTrackIds, setLikedTrackIds] = useState<Set<string>>(new Set());
    const [likesLoaded, setLikesLoaded] = useState(false);
    const [savingLikeTrackId, setSavingLikeTrackId] = useState<string | null>(null);
    const [likeError, setLikeError] = useState<string | null>(null);
    const [likeCountState, setLikeCountState] = useState<{
        trackId: string;
        count: number | null;
        error: string | null;
    }>({ trackId: "", count: null, error: null });
    const [trackLoadError, setTrackLoadError] = useState<string | null>(null);

    let [hasPlayed, setHasPlayed] = useState(false);

    const [track, setTrack] = useState<trackView>({
        id: "",
        title: "",
        artist: "",
        duration: 0,
        totalReproduction: 0,
        likes: {
            like: false,
        },
    });

    async function chargeTrack() {
        try {
            const resposta = await fetch(`${ENV.API_BASE_URL}/tracks`);
            if (!resposta.ok) {
                throw new Error(`No s'han pogut carregar les cançons (${resposta.status}).`);
            }
            const listTrack: GetTrack[] = await resposta.json();

            setTracks(listTrack);
            setTrackLoadError(null);

            let userLikes = new Set<string>();
            try {
                const userId = encodeURIComponent(getUser());
                const likesResponse = await fetch(`${ENV.API_BASE_URL}/likes/user/${userId}`);
                if (!likesResponse.ok) {
                    throw new Error(`No s'han pogut carregar els favorits (${likesResponse.status}).`);
                }
                const likedIds: unknown = await likesResponse.json();
                if (!Array.isArray(likedIds) || !likedIds.every(id => typeof id === "string")) {
                    throw new Error("La resposta dels favorits no és vàlida.");
                }

                userLikes = new Set(likedIds);
                setLikedTrackIds(userLikes);
                setLikesLoaded(true);
                setLikeError(null);
            } catch (caught: unknown) {
                setLikeError(caught instanceof Error
                    ? caught.message
                    : "Error carregant els favorits.");
            }

            if (listTrack.length === 0) {
                return;
            }

            const initialTrack = listTrack[0];
            setTrack({
                ...initialTrack,
                totalReproduction: 0,
                likes: {
                    like: userLikes.has(initialTrack.id),
                },
            });
            setReproduction(prev => ({
                ...prev,
                title: initialTrack.title,
            }));
        } catch (caught: unknown) {
            setTrackLoadError(caught instanceof Error
                ? caught.message
                : "Error carregant les cançons.");
        }
    }
    useEffect(
        () => {
            chargeTrack();
            carregarDadesPlaylist();
        }, []);

    useEffect(() => {
        if (!track.id) {
            return;
        }

        let isCurrentTrack = true;
        async function loadLikeCount() {
            try {
                const response = await fetch(
                    `${ENV.API_BASE_URL}/likes/track/${encodeURIComponent(track.id)}/count`
                );
                if (!response.ok) {
                    throw new Error(`No s'ha pogut carregar el nombre de likes (${response.status}).`);
                }

                const result: unknown = await response.json();
                if (
                    typeof result !== "object" ||
                    result === null ||
                    !("count" in result) ||
                    typeof result.count !== "number" ||
                    !Number.isInteger(result.count) ||
                    result.count < 0
                ) {
                    throw new Error("La resposta del nombre de likes no és vàlida.");
                }

                if (isCurrentTrack) {
                    setLikeCountState({ trackId: track.id, count: result.count, error: null });
                }
            } catch (caught: unknown) {
                if (isCurrentTrack) {
                    setLikeCountState({
                        trackId: track.id,
                        count: null,
                        error: caught instanceof Error
                            ? caught.message
                            : "Error carregant el nombre de likes.",
                    });
                }
            }
        }

        void loadLikeCount();
        return () => {
            isCurrentTrack = false;
        };
    }, [track.id]);

    const [reproduction, setReproduction] = useState<reproductionView>(
        {
            volum: 0,
            title: track.title,
        }
    );



    async function carregarDadesPlaylist() {

        const userId = encodeURIComponent(getUser());
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playList/user/${userId}`);
        const listPlaylist: GETPlaylist[] = await resposta.json() as GETPlaylist[];
        setPlaylist(listPlaylist);
    }



    async function incrementReproduction(selectedTrack: GetTrack) {
        if (!selectedTrack.id) {
            return false;
        }

        setTrack(prev => ({
            ...prev,
            totalReproduction: prev.id === selectedTrack.id
                ? prev.totalReproduction + 1
                : 1,
        }));
        const newHistory: AddHistory = {
            user: getUser(),
            track: selectedTrack.id
        }
        const response: Response = await fetch(
            `${ENV.API_BASE_URL}/tracks/user/history`,
            {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(newHistory),
            })
        if (!response.ok) {
            return false;
        }
        const result = await response.json();
        console.log(result);

    }

    function stopSong() {
        setHasPlayed(false);
    }

    function incrementVolumSong() {
        const tr = (prev: reproductionView): reproductionView => {
            if (prev.volum != 100) {
                return {
                    volum: prev.volum + 1,
                    title: prev.title,

                }
            } else {
                return {
                    volum: 100,
                    title: prev.title

                }
            }
        }
        setReproduction(tr);
    }

    function disminucioVolumSong() {
        const tr = (prev: reproductionView): reproductionView => {
            if (prev.volum != 0) {
                return {
                    volum: prev.volum - 1,
                    title: prev.title,
                }
            } else {
                return {
                    volum: 0,
                    title: prev.title
                }
            }
        }
        setReproduction(tr);

    }

    async function playTrack(selectedTrack: GetTrack) {
        if (hasPlayed) return;

        setTrack(prev => ({
            ...selectedTrack,
            totalReproduction: prev.id === selectedTrack.id
                ? prev.totalReproduction
                : 0,
            likes: {
                like: likedTrackIds.has(selectedTrack.id),
            },
        }));
        setReproduction(prev => ({
            ...prev,
            title: selectedTrack.title,
        }));
        setHasPlayed(true);
        await incrementReproduction(selectedTrack);
    }

    function handleCklickRandom() {
        if (tracks.length === 0) return;

        const randomTrack = tracks[Math.floor(Math.random() * tracks.length)];
        void playTrack(randomTrack);
    };

    function handelClickReset() {
        const tr = (prev: trackView): trackView => {
            setHasPlayed(false);
            return {
                ...prev,
                totalReproduction: 0,
            }
        };
        setTrack(tr);
    }

    async function gestionarLikes() {
        if (!track.id || !likesLoaded || savingLikeTrackId !== null) {
            return;
        }

        const trackId = track.id;
        const userId = getUser();
        const isLiked = likedTrackIds.has(trackId);
        setSavingLikeTrackId(trackId);
        setLikeError(null);

        try {
            const response = isLiked
                ? await fetch(
                    `${ENV.API_BASE_URL}/likes/${encodeURIComponent(userId)}/${encodeURIComponent(trackId)}`,
                    { method: "DELETE" }
                )
                : await fetch(`${ENV.API_BASE_URL}/likes`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ user_id: userId, track_id: trackId }),
                });
            if (!response.ok) {
                throw new Error(`No s'ha pogut actualitzar el favorit (${response.status}).`);
            }

            const updatedLikes = new Set(likedTrackIds);
            if (isLiked) {
                updatedLikes.delete(trackId);
            } else {
                updatedLikes.add(trackId);
            }
            setLikedTrackIds(updatedLikes);
            setLikeCountState(current => current.trackId === trackId && current.count !== null
                ? { ...current, count: current.count + (isLiked ? -1 : 1) }
                : current);
            setTrack(current => current.id === trackId
                ? { ...current, likes: { like: !isLiked } }
                : current);
        } catch (caught: unknown) {
            setLikeError(caught instanceof Error
                ? caught.message
                : "Error desant el favorit.");
        } finally {
            setSavingLikeTrackId(null);
        }
    }

    return (
        <>
            <PlaylistCard
                playlists={playlists}
                refreshPlaylists={carregarDadesPlaylist}
            />
            <main className="play-page">
                {trackLoadError && <p role="alert">{trackLoadError}</p>}
                {
                    tracks.length > 0
                        ? <>
                            <button type="button" disabled={hasPlayed} onClick={handleCklickRandom}>
                                Canvia la cançó
                            </button>
                            <table className="track-table">
                                <thead>
                                    <tr>
                                        <th>Cançó</th>
                                        <th>Artista</th>
                                        <th>Duració</th>
                                        <th>Acció</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <ListSongs tracks={tracks} play={playTrack} playDisabled={hasPlayed} />
                                </tbody>
                            </table>
                        </> 
                        : <></>
                        
                }


                {track.id && (
                    <SongCard trackInfo={track} play={() => {
                        void playTrack({
                            id: track.id,
                            title: track.title,
                            artist: track.artist,
                            artist_id: "",
                            duration: track.duration,
                        });
                    }} playDisabled={hasPlayed} like={() => void gestionarLikes()} likeDisabled={!likesLoaded || savingLikeTrackId !== null} likeError={likeError} likeCount={likeCountState.trackId === track.id ? likeCountState.count : null} likeCountError={likeCountState.trackId === track.id ? likeCountState.error : null} reset={() => handelClickReset()} second={timeSecond} minut={timeMinu} />
                )}
                <hr />
                <ReproductionCard reproductionInfo={reproduction} augment={() => incrementVolumSong()} disminuir={() => disminucioVolumSong()} hasPlayed={hasPlayed} stop={() => stopSong()} />
            </main>
        </>
    )
}
export default Play;