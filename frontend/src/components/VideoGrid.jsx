// Fetches a list of videos from the given URL and shows them as a grid
import { useEffect, useState } from 'react';
import api from '../api/axios';
import VideoCard from './VideoCard';

export default function VideoGrid({ url }) {
    const [videos, setVideos] = useState(null); // null means loading
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;
        setVideos(null);
        setError('');

        const load = async () => {
            for (let attempt = 1; attempt <= 3; attempt++) {
                try {
                    const res = await api.get(url);
                    if (!cancelled) setVideos(res.data);
                    return;
                } catch (err) {
                    if (attempt === 3) {
                        if (!cancelled) setError('Could not load videos. Please refresh and try again.');
                    } else {
                        await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
                    }
                }
            }
        };

        load();
        return () => {
            cancelled = true;
        };
    }, [url]);

    if (error) return <p className="error">{error}</p>;
    if (!videos) return <p>Loading...</p>;
    if (!videos.length) return <p>No videos yet.</p>;
    return <div className="grid">{videos.map((v) => <VideoCard key={v._id} video={v} />)}</div>;
}