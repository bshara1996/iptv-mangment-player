import React, { useRef, useEffect, useState } from "react";
import Hls from "hls.js";
import mpegts from "mpegts.js";
import "./Player.css";

const Player = ({ src }) => {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const mpegtsRef = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset error when source changes
    setError(null);

    if (!src || !videoRef.current) return;

    const video = videoRef.current;

    // Visual error handler
    const handlePlayerError = (msg) => {
      console.error(msg);
      setError(msg);
    };

    // Native video error listener
    const onNativeError = (e) => {
      const err = video.error;
      let msg = "Unknown video error";
      if (err) {
        switch (err.code) {
          case 1:
            msg = "Playback aborted by user";
            break;
          case 2:
            msg = "Network error: Could not download video";
            break;
          case 3:
            msg = "Video decoding failed / corrupted";
            break;
          case 4:
            msg = "Video format not supported or source unavailable";
            break;
        }
      }
      handlePlayerError(msg);
    };
    video.addEventListener("error", onNativeError);

    // Function to determine the source type
    const isHls = (url) => url.includes(".m3u8");
    const isTs = (url) => url.includes(".ts");

    // Clean up previous instances
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
    if (mpegtsRef.current) {
      mpegtsRef.current.destroy();
      mpegtsRef.current = null;
    }

    // Handle different video formats
    if (isTs(src)) {
      // Use mpegts.js for direct .ts files
      if (mpegts.isSupported()) {
        console.log("Using mpegts.js for .ts stream");

        const player = mpegts.createPlayer(
          {
            type: "mpegts",
            url: src,
            isLive: true,
          },
          {
            enableWorker: true,
            lazyLoadMaxDuration: 3 * 60,
            enableStashBuffer: true,
            stashInitialSize: 128,
            liveBufferLatencyChasing: false,
            liveMaxLatencyDuration: 60,
            autoCleanupSourceBuffer: true,
          }
        );

        player.attachMediaElement(video);
        player.load();
        player.play().catch((e) => console.log("Auto-play blocked:", e));

        player.on(mpegts.Events.ERROR, (errorType, errorDetail) => {
          console.error("mpegts.js Error:", errorType, errorDetail);
          // Only show fatal errors
          if (errorType === mpegts.ErrorTypes.NETWORK_ERROR) {
            handlePlayerError(`Stream Error: ${errorDetail}`);
          }
        });

        mpegtsRef.current = player;
      } else {
        handlePlayerError("MPEGTS is not supported in this browser");
      }
    } else if (isHls(src)) {
      // Use HLS.js for .m3u8 streams
      if (Hls.isSupported()) {
        console.log("Using hls.js for HLS stream");

        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 90,
        });

        hls.loadSource(src);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          console.log("HLS manifest parsed successfully");
          video.play().catch((e) => console.log("Auto-play blocked:", e));
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                console.error(
                  "Fatal network error encountered, trying to recover"
                );
                hls.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                console.error(
                  "Fatal media error encountered, trying to recover"
                );
                hls.recoverMediaError();
                break;
              default:
                hls.destroy();
                handlePlayerError("Fatal stream error: Unable to load content");
                break;
            }
          }
        });

        hlsRef.current = hls;
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // For Safari, which has native HLS support
        console.log("Using native HLS support (Safari)");
        video.src = src;
        video.play().catch((e) => console.log("Auto-play blocked:", e));
      } else {
        handlePlayerError("HLS is not supported in this browser");
      }
    } else {
      // Use native video element for MP4, WebM, OGG
      console.log("Using native video element");
      video.src = src;
      video.play().catch((e) => console.log("Auto-play blocked:", e));
    }

    // Cleanup function
    return () => {
      if (video) video.removeEventListener("error", onNativeError);
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      if (mpegtsRef.current) {
        mpegtsRef.current.destroy();
        mpegtsRef.current = null;
      }
    };
  }, [src]);

  return (
    <div className="player-container">
      {error && (
        <div className="player-error-overlay">
          <div className="player-error-icon">⚠️</div>
          <div className="player-error-message">
            <h3>Playback Error</h3>
            <p>{error}</p>
          </div>
        </div>
      )}
      <video ref={videoRef} controls className="player-video" autoPlay={true}>
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default Player;
