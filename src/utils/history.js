const HISTORY_KEY = "yt_history";

export function saveToHistory(video) {
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

  // remove duplicate
  const filtered = history.filter(v => v.id !== video.id);

  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify([video, ...filtered])
  );
}

export function getHistory() {
  return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
}
