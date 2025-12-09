import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import "./VOD.css";

const VOD = () => {
  const navigate = useNavigate();
  const [vods, setVods] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    api
      .get("/vod")
      .then((res) => setVods(res.data))
      .catch(console.error);
  }, []);

  const filteredVods = vods.filter((vod) =>
    vod.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="vod-container">
      <h2 className="vod-title">Video On Demand</h2>

      <div className="vod-filters">
        <input
          type="text"
          placeholder="Search movies..."
          className="vod-search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={() => setSearchTerm("")} className="vod-clear-btn">
          Clear
        </button>
      </div>

      <div className="vod-grid">
        {filteredVods.map((vod) => (
          <div
            key={vod.id}
            onClick={() => navigate(`/watch/vod/${vod.id}`)}
            className="vod-card"
          >
            {vod.thumbnails && (
              <img
                src={vod.thumbnails}
                alt={vod.title}
                className="vod-thumbnail"
              />
            )}
            <div className="vod-info">
              <h3 className="vod-card-title">{vod.title}</h3>
              <p className="vod-description">{vod.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VOD;
