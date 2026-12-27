// Shows comments of a video and lets a logged-in user add one
import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function CommentSection({ videoId }) {
    const [comments, setComments] = useState([]);
    const [text, setText] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        api.get(`/videos/${videoId}/comments`).then((res) => setComments(res.data)).catch(() => { });
    }, [videoId]);

    const add = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        const { data } = await api.post(`/videos/${videoId}/comments`, { text });
        setComments([data, ...comments]); // newest on top
        setText('');
    };

    return (
        <section>
            <h3>{comments.length} comments</h3>
            {user && (
                <form onSubmit={add}>
                    <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment" />{' '}
                    <button>Comment</button>
                </form>
            )}
            {comments.map((c) => <p key={c._id}><b>{c.user?.name}</b><br />{c.text}</p>)}
        </section>
    );
}