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
        <section className="song-card">
            <div className="song-card__details">
                <h1>{props.trackInfo.title}</h1>
                <p className="song-card__artist">{props.trackInfo.artist}</p>
                <p>Duració: {props.minut(props.trackInfo.duration)}:{props.second(props.trackInfo.duration).toString().padStart(2, "0")}</p>
                <p>Total reproduccions: {props.trackInfo.totalReproduction}</p>
                {props.likeCount !== null && <p>Likes: {props.likeCount}</p>}
                {props.likeCountError && <p role="alert">{props.likeCountError}</p>}
            </div>
            <div className="song-card__actions">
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
                <button type="button" disabled={props.playDisabled} onClick={handeleClickPlay}>Play</button>
                <button type="button" onClick={handelClickReset}>Reset</button>
            </div>
        </section>
    )
}

export default SongCerd
