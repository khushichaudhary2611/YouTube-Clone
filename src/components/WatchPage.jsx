import { useParams } from "react-router-dom";
import { saveToHistory } from "../utils/history";

export default function WatchPage() {
  const { id } = useParams();
    saveToHistory({ id });
  return (
    <div className="p-4">
      <iframe
        className="w-full h-[60vh] rounded-lg"
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube player"
        allowFullScreen
      ></iframe>
    </div>
  );
}
