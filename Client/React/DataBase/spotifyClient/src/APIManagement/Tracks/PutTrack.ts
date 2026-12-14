import type { TrackCreate } from "./Interfaces/TtrackCreate";

export async function PutTrack(newTrack: TrackCreate, id:string) {

    await fetch(
        `http://localhost:3000/tracks/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newTrack),
        })
}