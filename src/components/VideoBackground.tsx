import { useEffect, useRef, useState } from 'react';

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // Slower playback for space effect
    }
  }, []);

  if (videoError) {
    return (
      <div className="fixed inset-0 -z-20 w-full h-full bg-black/70" />
    );
  }

  return (
    <div className="fixed inset-0 -z-20 w-full h-full overflow-hidden">
      <div className="absolute inset-0 bg-black/70 z-10" />
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        onError={() => setVideoError(true)}
        className="absolute w-full h-full object-cover"
        style={{ filter: 'brightness(0.6)' }}
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}