// Fetches a list of videos from the given URL and shows them as a grid
import { useEffect, useState } from 'react';
import api from '../api/axios';
import VideoCard from './VideoCard';

export default function VideoGrid({ url }) {
    const [videos, setVideos] = useState(null); // null means loading
    const [error, setError] = useState('');

    useEffect(() => {
        setVideos(null);
        setError('');
        api.get(url)
            .then((res) => setVideos(res.data))
            .catch(() => setError('Could not load videos. Check that the backend is running.'));
    }, [url]);

    if (error) return <p className="error">{error}</p>;
    if (!videos) return <p>Loading...</p>;
    if (!videos.length) return <p>No videos yet.</p>;
    return <div className="grid">{videos.map((v) => <VideoCard key={v._id} video={v} />)}</div>;
}