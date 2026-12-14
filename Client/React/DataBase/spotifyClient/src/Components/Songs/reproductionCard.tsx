import type { reproductionCardProps } from "./reproductionCard/reproductionCardProps";

const ReproductionCard = (props: reproductionCardProps) => {



    function incrementSong() {
        props.augment();
    }
    function disminuirSong() {
        props.disminuir();
    }
    function stopSong() {
        props.stop();
    }







    return (
        <section className="reproduction-card">
            <div className="reproduction-card__volume">
                <button type="button" aria-label="Augmenta el volum" onClick={incrementSong}>+</button>
                <span>{props.reproductionInfo.volum}</span>
                <button type="button" aria-label="Disminueix el volum" onClick={disminuirSong}>-</button>
            </div>
            <div className="reproduction-card__status">
                <p>{props.hasPlayed ? "Reproduint" : "Reproducció aturada"}</p>
                {props.hasPlayed && <strong>{props.reproductionInfo.title}</strong>}
                {props.hasPlayed && <button type="button" onClick={stopSong}>Stop</button>}
            </div>
        </section>
    )
}

export default ReproductionCard