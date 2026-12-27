// A user's channel page with their videos
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import VideoGrid from '../components/VideoGrid';
import SubscribeButton from '../components/SubscribeButton';

export default function Channel() {
    const { id } = useParams();
    const [channel, setChannel] = useState(null);

    useEffect(() => {
        api.get(`/users/${id}`).then((res) => setChannel(res.data)).catch(() => { });
    }, [id]);

    return (
        <>
            <h2>{channel?.name}</h2>
            <SubscribeButton key={id} channelId={id} />
            <VideoGrid url={`/users/${id}/videos`} />
        </>
    );
}