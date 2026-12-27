// Subscribe or unsubscribe a channel
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function SubscribeButton({ channelId }) {
    const [subscribed, setSubscribed] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    const toggle = async () => {
        if (!user) return navigate('/login');
        const { data } = await api.post(`/users/${channelId}/subscribe`);
        setSubscribed(data.subscribed);
    };

    return <button onClick={toggle}>{subscribed ? 'Subscribed' : 'Subscribe'}</button>;
}