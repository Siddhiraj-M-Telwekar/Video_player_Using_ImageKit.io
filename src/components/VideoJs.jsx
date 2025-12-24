import React, { useEffect, useRef } from 'react'
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import "videojs-contrib-quality-levels";  //Plugin the handle quality levels in HLS/DASH streams
import "videojs-http-source-selector";    //Plugin that adds quality selector UI to the player

const VideoJs = ({options, onReady}) => {
const videoRef = useRef(null);
  const playerRef = useRef(null);
  

  useEffect(() => {

    // Make sure Video.js player is only initialized once
    if (!playerRef.current) {
      // The Video.js player needs to be _inside_ the component el for React 18 Strict Mode. 
      const videoElement = document.createElement("video-js");

      videoElement.classList.add('vjs-big-play-centered');
      videoRef.current.appendChild(videoElement);

      const player = playerRef.current = videojs(videoElement, options, () => {
        videojs.log('player is ready');
        onReady && onReady(player);
      });
       console.log(player);

    //   Adaptive Bitrate Streaming (ABS) 
      player.ready(() => {
        if (typeof player.httpSourceSelector === "function") {
          player.httpSourceSelector({ default: "auto" });   // Let the player choose the best quality automatically
        }
      });
      playerRef.current = player;

    }
  }, [options, onReady]);

  // Dispose the Video.js player when the functional component unmounts to pevent memmory leaks
  useEffect(() => {
    const player = playerRef.current;

    return () => {
      if (player && !player.isDisposed()) {
        player.dispose();
        playerRef.current = null;
      }
    };
  }, []);


  return (
   <div data-vjs-player>
      <div ref={videoRef} />
    </div>
  )
}

export default VideoJs;