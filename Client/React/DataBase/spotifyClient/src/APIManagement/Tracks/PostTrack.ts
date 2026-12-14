import type { TrackCreate } from "./Interfaces/TtrackCreate";

export async function PostTrack(newTrack: TrackCreate) {

    await fetch(
        'http://localhost:3000/tracks',
        {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newTrack),
        })
}