import { getHistory } from "../utils/history";
import VideoCard from "./VideoCard";

export default function History() {
  const history = getHistory();

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {history.length === 0 && <p>No history yet</p>}
      {history.map(v => (
        <VideoCard key={v.id} video={v} />
      ))}
    </div>
  );
}
