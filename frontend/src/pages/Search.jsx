// Search results for the word in the URL (?q=...)
import { useSearchParams } from 'react-router-dom';
import VideoGrid from '../components/VideoGrid';
export default function Search() {
    const [params] = useSearchParams();
    return <VideoGrid url={`/videos?q=${encodeURIComponent(params.get('q') || '')}`} />;
}