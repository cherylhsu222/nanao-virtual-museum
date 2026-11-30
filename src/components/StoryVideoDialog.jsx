import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Pop-up player for an interview video. Wheel / touch / key events are kept
// inside the dialog so the page's step navigation does not move behind it.
export default function StoryVideoDialog({ video, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    const stop = event => event.stopPropagation();
    const events = ['wheel', 'touchstart', 'touchmove', 'touchend', 'keydown'];
    events.forEach(name => dialog.addEventListener(name, stop));
    return () => {
      events.forEach(name => dialog.removeEventListener(name, stop));
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const src = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`;

  return createPortal(<dialog ref={dialogRef} className="story-video-dialog" aria-label={video.title}
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === dialogRef.current) onClose(); }}>
    <div className="story-video-frame">
      <iframe src={src} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </div>
    <div className="story-video-caption">
      <span>{video.title}</span>
      <a href={`https://youtu.be/${video.youtubeId}`} target="_blank" rel="noreferrer">在 YouTube 觀看 ↗</a>
    </div>
    <button type="button" className="story-video-close" onClick={onClose} aria-label="關閉影片">×</button>
  </dialog>, document.body);
}
