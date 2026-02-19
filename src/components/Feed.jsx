import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import Shimmer from "./Shimmer";
import SideBar from "./SideBar";

export default function Feed() {
  const [videos, setVideos] = useState([]);
  const [pageToken, setPageToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Music");

  async function fetchVideos(token = "") {
    setLoading(true);
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${selectedCategory}&maxResults=12&type=video&pageToken=${token}&key=${import.meta.env.VITE_RAPID_API_KEY}`
    );

    const data = await res.json();

    const formatted = data.items.map(item => ({
      id: item.id.videoId,
      title: item.snippet.title,
      channel: item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails.high.url,
    }));

    setVideos(prev => [...prev, ...formatted]);
    setPageToken(data.nextPageToken);
    setLoading(false);
  }

  useEffect(() => {
    setVideos([]);
    fetchVideos();
  }, [selectedCategory]);

  // SCROLL DETECTION
  useEffect(() => {
    function handleScroll() {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100
      ) {
        if (!loading && pageToken) {
          fetchVideos(pageToken);
        }
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pageToken, loading]);

  return (
    <div className="flex">
      <SideBar setSelectedCategory={setSelectedCategory} />

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 flex-1">
        {videos.map(v => (
          <VideoCard key={v.id} video={v} />
        ))}
        {loading && <Shimmer />}
      </div>
    </div>
  );
}
