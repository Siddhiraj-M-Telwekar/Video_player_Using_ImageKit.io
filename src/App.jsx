import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import VideoJs from './components/VideoJs'




function App() {
 const playerRef = useRef(null);
 

  const videoJsOptions = {
    autoplay: false,
    controls: true,
    muted:true,
    responsive: true,
    plabackrates:[0.25,0.5,1,1.5,2],
    fluid: true,
    sources: [{
      // src: 'https://ik.imagekit.io/0yb8uqta3/practice/35.Lookup%20in%20maongodb%20aggregation.mp4',
      // type: 'video/mp4'
      src:"https://ik.imagekit.io/0yb8uqta3/practice/35.Lookup%20in%20maongodb%20aggregation.mp4/ik-master.m3u8?tr=sr-240_360_480_720_1080",
      type:"application/x-mpegURL"
    }],
    poster:'https://ik.imagekit.io/0yb8uqta3/practice/35.Lookup%20in%20maongodb%20aggregation.mp4/ik-thumbnail.jpg?tr=so-35',
    tracks:[
      {
        kind:'captions',
        src:'/English.vtt',
        srcLang:'en',
        label:'English'
        },
        {
        kind:'captions',
        src:'/Hindi.vtt',
        srcLang:'hi',
        label:'Hindi'
        }
    ]
  };

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    // You can handle player events here, for example:
    player.on('waiting', () => {
      videojs.log('player is waiting');
    });

    player.on('dispose', () => {
      videojs.log('player will dispose');
    });
  };



  return (
    <>
      {/* <div className='vid'>
        <video src='https://ik.imagekit.io/0yb8uqta3/practice/35.Lookup%20in%20maongodb%20aggregation.mp4?tr-w-800'
        // 'https://ik.imagekit.io/0yb8uqta3/practice/35.Lookup%20in%20maongodb%20aggregation.mp4?tr-w-800,l-subtitles,i-practice/english.srt,l-end'
        width='800'
        controls 
        // autoPlay
        // muted
        loop
        poster='https://ik.imagekit.io/0yb8uqta3/practice/35.Lookup%20in%20maongodb%20aggregation.mp4/ik-thumbnail.jpg?tr=so-35'
        >
        <track
        kind='subtitles'
        src='/English.vtt'
        srcLang='en'
        label='English'
        />
        <track
        kind='subtitles'
        src='/Hindi.vtt'
        srcLang='hi'
        label='Hindi'
        />
        
        </video>
      </div> */}
      
         <div style={{maxWidth:'800px'}}>
      <VideoJs options={videoJsOptions} onReady={handlePlayerReady} />
      </div>

    </>
  )
}

export default App
