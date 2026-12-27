// Plays one video with like, subscribe and comments
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import VideoPlayer from '../components/VideoPlayer';
import SubscribeButton from '../components/SubscribeButton';
import CommentSection from '../components/CommentSection';

export default function Watch() {
    const { id } = useParams(); // video id from the URL
    const [video, setVideo] = useState(null);
    const [error, setError] = useState('');
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        setVideo(null);
        api.get(`/videos/${id}`).then((res) => setVideo(res.data)).catch(() => setError('Video not found.'));
    }, [id]);

    const like = async () => {
        if (!user) return navigate('/login');
        const { data } = await api.post(`/videos/${id}/like`);
        setVideo({ ...video, likes: data.likes });
    };

    if (error) return <p className="error">{error}</p>;
    if (!video) return <p>Loading...</p>;

    return (
        <>
            <VideoPlayer src={video.videoUrl} />
            <h2>{video.title}</h2>
            <p>
                <Link to={`/channel/${video.owner._id}`}><b>{video.owner.name}</b></Link>{' '}
                <SubscribeButton channelId={video.owner._id} />{' '}
                <button onClick={like}>👍 {video.likes || 0}</button>
            </p>
            <p className="muted">{video.views} views</p>
            <p>{video.description}</p>
            <CommentSection videoId={id} />
        </>
    );
}