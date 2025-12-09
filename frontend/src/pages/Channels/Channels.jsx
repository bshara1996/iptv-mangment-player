import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import "./Channels.css";

export default function Channels() {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const res = await api.get("/channels");
        setChannels(res.data);
      } catch (err) {
        console.error("Failed to fetch channels", err);
      } finally {
        setLoading(false);
      }
    };
    fetchChannels();
  }, []);

  if (loading)
    return <div className="channels-loading">Loading channels...</div>;

  const categories = [
    "All",
    ...Array.from(new Set(channels.map((c) => c.category || "General"))),
  ];

  const filteredChannels = channels.filter((channel) => {
    const matchesSearch = channel.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      (channel.category || "General") === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="channels-container">
      <h1 className="channels-title">Live Channels</h1>

      <div className="channels-filters">
        <input
          type="text"
          placeholder="Search channels..."
          className="channels-search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="channels-category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setSearchTerm("");
            setSelectedCategory("All");
          }}
          className="channels-clear-btn"
        >
          Clear
        </button>
      </div>

      <div className="channels-grid">
        {filteredChannels.map((channel) => (
          <Link
            to={`/watch/channel/${channel.id}`}
            key={channel.id}
            className="channel-card"
          >
            <div className="channel-logo-container">
              {channel.logoUrl ? (
                <img
                  src={channel.logoUrl}
                  alt={channel.name}
                  className="channel-logo"
                />
              ) : (
                <span className="channel-logo-placeholder">📺</span>
              )}
            </div>
            <div className="channel-info">
              <h3 className="channel-name">{channel.name}</h3>
              <p className="channel-category">
                {channel.category || "General"}
              </p>
            </div>
          </Link>
        ))}
      </div>
      {filteredChannels.length === 0 && (
        <div className="channels-no-results">No channels found.</div>
      )}
    </div>
  );
}
