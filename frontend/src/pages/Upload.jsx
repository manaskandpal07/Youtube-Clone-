// Upload a new video with a thumbnail
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Upload() {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            // FormData is needed to send files
            const { data } = await api.post('/videos', new FormData(e.target));
            navigate(`/watch/${data._id}`);
        } catch {
            setError('Upload failed. Please try again.');
            setBusy(false);
        }
    };

    return (
        <form className="form" onSubmit={submit}>
            <h2>Upload video</h2>
            <input name="title" placeholder="Title" required />
            <textarea name="description" placeholder="Description" />
            <label>Video <input type="file" name="video" accept="video/*" required /></label>
            <label>Thumbnail <input type="file" name="thumbnail" accept="image/*" required /></label>
            {error && <p className="error">{error}</p>}
            <button disabled={busy}>{busy ? 'Uploading...' : 'Upload'}</button>
        </form>
    );
}