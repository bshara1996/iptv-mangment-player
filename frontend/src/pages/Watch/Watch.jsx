import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import Player from "../../components/Player/Player";
import "./Watch.css";

export default function Watch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [streamUrl, setStreamUrl] = useState(null);
  const [channel, setChannel] = useState(null);
  const [error, setError] = useState("");

  const isVod = window.location.pathname.includes("/watch/vod/");

  useEffect(() => {
    const fetchStream = async () => {
      try {
        if (!id) return;

        let data;
        if (isVod) {
          console.log("Fetching VOD with ID:", id);
          const vodRes = await api.get(`/vod/${id}`);
          data = vodRes.data;
          console.log("VOD API response:", data);
          console.log("VOD API stringified:", JSON.stringify(data, null, 2));
          console.log("Available keys:", Object.keys(data));

          // Check for video URL in the response
          let videoUrl = null;
          if (data.streamUrl) {
            videoUrl = data.streamUrl;
            console.log("Found streamUrl:", videoUrl);
          } else if (data.videoUrl) {
            videoUrl = data.videoUrl;
            console.log("Found videoUrl:", videoUrl);
          } else if (
            data.files &&
            Array.isArray(data.files) &&
            data.files.length > 0
          ) {
            videoUrl = data.files[0];
            console.log("Found files[0]:", videoUrl);
          } else if (data.stream_url) {
            videoUrl = data.stream_url;
            console.log("Found stream_url:", videoUrl);
          } else if (data.url) {
            videoUrl = data.url;
            console.log("Found url:", videoUrl);
          } else {
            console.error("❌ No valid video URL found in VOD data");
            console.error("Available keys:", Object.keys(data));
            console.error("Full data:", JSON.stringify(data, null, 2));
            setError("No video URL found for this VOD");
            return;
          }

          // Set the stream URL in state
          setStreamUrl(videoUrl);

          await api.post("/playback/token", {
            resourceType: "vod",
            resourceId: id,
          });
        } else {
          console.log("Fetching channel with ID:", id);
          const channelRes = await api.get(`/channels/${id}`);
          data = channelRes.data;
          console.log("Channel API response:", data);
          setStreamUrl(data.sourceUrl);
          await api.post("/playback/token", {
            resourceType: "channel",
            resourceId: id,
          });
        }

        console.log("Setting channel data:", data);
        setChannel(data);
      } catch (err) {
        console.error("Error fetching stream:", err);
        setError("Failed to load stream");
      }
    };
    fetchStream();
  }, [id, isVod]);

  if (error) return <div className="watch-error">{error}</div>;
  if (!streamUrl || !channel)
    return <div className="watch-loading">Loading stream...</div>;

  return (
    <div className="watch-container">
      <div className="watch-player-wrapper">
        <div className="watch-player-container">
          <Player src={streamUrl} />
        </div>
      </div>
      <div className="watch-info">
        <h1 className="watch-title">{channel.name || channel.title}</h1>
        <p className="watch-category">{channel.category}</p>
        <button
          onClick={() => navigate(isVod ? "/vod" : "/")}
          className="watch-back-btn"
        >
          &larr; Back to {isVod ? "VOD" : "Channels"}
        </button>
      </div>
    </div>
  );
}
