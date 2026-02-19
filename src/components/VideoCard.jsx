import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <Link to={`/watch/${video.id}`}>
      <div className="bg-black rounded-lg overflow-hidden hover:scale-105 transition">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-3">
          <h3 className="text-sm font-semibold line-clamp-2">
            {video.title}
          </h3>
          <p className="text-gray-400 text-xs mt-1">{video.channel}</p>
        </div>
      </div>
    </Link>
  );
}
