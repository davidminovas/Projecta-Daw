import type { SongCardProps } from "./Types/songCardProps"
import like from "../../assets/like.jpg"
import dislike from "../../assets/dislike.jpg"


const SongCerd = (props: SongCardProps) => {



    function handeleClickPlay() {
        props.play();
    }


    function handelClickLike() {
        props.like();
    }
    function handelClickReset() {
        props.reset();
    }

    



    return (
        <>
            <h1> {props.trackInfo.title}</h1>
            <p>{props.trackInfo.artist}</p>
            <p> duration: {props.minut(props.trackInfo.duration)} : {props.second(props.trackInfo.duration)}</p>
            <p> Total reproducio: {props.trackInfo.totalReproduction}</p>
            <p>
                <button
                    type="button"
                    className="song-reaction-button"
                    aria-label={props.trackInfo.likes.like ? "Treu dels favorits" : "Afegeix als favorits"}
                    aria-pressed={props.trackInfo.likes.like}
                    disabled={props.likeDisabled}
                    onClick={handelClickLike}
                >
                    <img
                        className="song-reaction-image"
                        src={props.trackInfo.likes.like ? like : dislike}
                        alt=""
                    />
                </button>
                {props.likeError && <span role="alert">{props.likeError}</span>}
            </p>
            <p><button onClick={() => handeleClickPlay()}>Play</button></p>
            <p><button onClick={() => handelClickReset()}>Reset</button></p>
        </>
    )
}

export default SongCerd
