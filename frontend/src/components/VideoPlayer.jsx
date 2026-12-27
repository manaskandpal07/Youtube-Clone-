// The video player with play, pause and volume controls
export default function VideoPlayer({ src }) {
    return <video src={src} controls autoPlay />;
}