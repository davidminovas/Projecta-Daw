import { useState, useEffect } from "react";
import type { AddHistory } from "../../APIManagement/History/Interface/HistoryCreate";
import type { GETPlaylist } from "../../APIManagement/PlayList/Interface/playList";
import type { GetTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import PlaylistCard from "../../Components/LlistesReproduccio/PlayListCard";
import ListSongs from "../../Components/Songs/listSong";
import ReproductionCard from "../../Components/Songs/reproductionCard";
import type { reproductionView } from "../../Components/Songs/reproductionCard/reproductionView";
import SongCard from "../../Components/Songs/SongCard";
import type { Like } from "../../Components/Songs/Types/like";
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

    let [hasPlayed, setHasPlayed] = useState(false);

    const [track, setTrack] = useState<trackView>({
        id: "",
        title: "",
        artist: "",
        duration: 0,
        totalReproduction: 0,
        likes: {
            like: false,
            totalLikes: 0,
        },
    });

    async function chargeTrack() {
        const resposta = await fetch(`${ENV.API_BASE_URL}/tracks`);
        const listTrack: GetTrack[] = await resposta.json();

        setTracks(listTrack);

        if (listTrack.length === 0) {
            return;
        }

        const initialTrack = listTrack[0];

        setTrack({
            ...initialTrack,
            totalReproduction: 0,
            likes: {
                like: false,
                totalLikes: 0,
            },
        });

        setReproduction(prev => ({
            ...prev,
            title: initialTrack.title,
        }));
    }
    useEffect(
        () => {
            chargeTrack();
            carregarDadesPlaylist();
        }, []);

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



    async function incrementReproduction() {
        if (!track.id) {
            return false;
        }

        const tr = (prev: trackView): trackView => {
            return {
                ...prev,
                totalReproduction: prev.totalReproduction + 1,
            }
        }
        setTrack(tr);
        const newHistory: AddHistory = {
            user: getUser(),
            track: track.id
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
        setHasPlayed(!hasPlayed);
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

    function handleCklickRandom() {
        setHasPlayed(false);
        const trackRandom: trackView = {

            ...tracks[(Math.floor(Math.random() * tracks.length))],
            totalReproduction: Math.floor(Math.random() * 100000),
            likes: {
                like: true,
                totalLikes: 100

            }

        }
        const tr = (prev: reproductionView): reproductionView => {
            return {
                volum: prev.volum,
                title: prev.title
            }
        }
        setTrack(trackRandom);
        setReproduction(tr);
    };

    function handelClickReset() {
        const tr = (prev: trackView): trackView => {
            setHasPlayed(false);
            return {
                ...prev,
                totalReproduction: 0,
                likes: {
                    like: false,
                    totalLikes: 0
                }
            }
        };
        setTrack(tr);
    }

    function gestionarLikes() {
        const tr = (prev: trackView): trackView => {


            let increment: number = 1;
            if (prev.likes.like) {
                increment = -1;

            }
            const likeObj: Like = {
                like: !prev.likes.like,
                totalLikes: prev.likes.totalLikes + increment
            };


            return {
                ...prev,
                likes: likeObj
            }
        }
        setTrack(tr);

    }

    return (
        <>
            <PlaylistCard
                playlists={playlists}
                refreshPlaylists={carregarDadesPlaylist}
            />
            <main>
                {
                    tracks.length > 0
                        ? <>
                            <button type="button" onClick={handleCklickRandom}>
                                Canvia la cançó
                            </button>
                            <table>
                                <thead>
                                    <title></title>
                                </thead>
                                <tbody>
                                    <ListSongs tracks={tracks} />
                                </tbody>
                            </table>
                        </> 
                        : <></>
                        
                }


                {track.id && (
                    <SongCard trackInfo={track} play={() => {
                        incrementReproduction();
                        setReproduction(prev => ({
                            ...prev,
                            title: track.title,
                        }));
                        setHasPlayed(prev => !prev);
                    }} like={() => gestionarLikes()} reset={() => handelClickReset()} second={timeSecond} minut={timeMinu} />
                )}
                <hr />
                <ReproductionCard reproductionInfo={reproduction} augment={() => incrementVolumSong()} disminuir={() => disminucioVolumSong()} hasPlayed={hasPlayed} stop={() => stopSong()} />
            </main>
        </>
    )
}
export default Play;