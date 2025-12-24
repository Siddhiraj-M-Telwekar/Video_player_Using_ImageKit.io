# React Video Streaming Player (Video.js + HLS + ImageKit)

A modern **React video streaming player** built using **Video.js** with
**HLS adaptive streaming**, **ImageKit.io CDN**, **quality selector**,
and **multi-language subtitles**.

------------------------------------------------------------------------

## 🚀 Features

-   🎥 HLS video playback (`.m3u8`)
-   ⚡ ImageKit.io CDN for optimized video delivery
-   📊 Adaptive Bitrate Streaming (240p--1080p)
-   🎚️ Manual quality selector + Auto mode
-   📝 Multi-language subtitles (English & Hindi)
-   🖼️ Poster thumbnail via ImageKit
-   📱 Fully responsive & fluid layout
-   ♻️ Clean player lifecycle handling (no memory leaks)

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   **React (Vite)**
-   **Video.js**
-   **ImageKit.io** (Video CDN & transformations)
-   `videojs-http-source-selector`
-   `videojs-contrib-quality-levels`
-   HLS Streaming

------------------------------------------------------------------------

## 🖼️ ImageKit.io Usage

-   Video streaming via **ImageKit HLS (`.m3u8`)**
-   On-the-fly resolution switching (240p, 360p, 480p, 720p, 1080p)
-   Optimized **poster thumbnails**
-   Reduced buffering & faster global delivery using CDN

------------------------------------------------------------------------

## 📂 Project Structure

    src/
     ├── components/
     │    └── VideoJs.jsx
     ├── App.jsx
     ├── App.css
     └── assets/

------------------------------------------------------------------------

## 📺 Player Configuration

-   **Source**: ImageKit HLS (`.m3u8`)
-   **Poster**: ImageKit thumbnail
-   **Subtitles**: `.vtt` (English & Hindi)
-   **Playback Rates**: 0.25x -- 2x

------------------------------------------------------------------------

## 🧠 Key Learnings

-   Integrating **Video.js with React 18**
-   Using **ImageKit.io for video streaming & CDN**
-   Implementing **adaptive bitrate streaming**
-   Managing Video.js lifecycle using React hooks

------------------------------------------------------------------------

## 📌 Future Enhancements

-   Playback resume
-   Custom UI controls
-   Watch-time analytics
-   DRM support

------------------------------------------------------------------------

