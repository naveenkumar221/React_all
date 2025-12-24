import Uppi from "../Audio/Audio2.mp3"

export default function Audioinse(){
    return(
        <>
        <h1> Audio inserting using the public folder</h1>
        <audio controls>
            <source src="Audio1.mp3"></source>
        </audio>

        <h1> Audio inserting using the another folder </h1>
        <audio controls>
            <source src={Uppi}></source>
        </audio>
        </>
    );

}

export function Videoinse(){
    return(
        <>
        <h1> This is the video place </h1>
        <video controls>
            <source src="Audio1.mp3"></source>
        </video>
        </>
    );
}