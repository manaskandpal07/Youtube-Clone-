// Video card: thumbnail, channel ka avatar, title, views, date
import { Link } from 'react-router-dom';

export default function VideoCard({ video }) {
    const name = video.owner?.name || 'User';
    return (
        <Link to={`/watch/${video._id}`}>
            <img className="thumb" src={video.thumbnailUrl} alt="" />
            <div className="card-info">
                <div className="avatar">{name[0]}</div>
                <div>
                    <h4>{video.title}</h4>
                    <div className="muted">{name}</div>
                    <div className="muted">{video.views} views • {new Date(video.createdAt).toLocaleDateString()}</div>
                </div>
            </div>
        </Link>
    );
}