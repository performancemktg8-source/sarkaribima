"use client";
import { useState } from "react";

// Shows a cover image + play button; the video loads only after the click (keeps the page fast).
export default function VideoEmbed({ ytId, mp4, thumb }: { ytId?: string | null; mp4?: string; thumb?: string }) {
  const [on, setOn] = useState(false);
  const cover = thumb || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : undefined);
  const canPlay = !!(ytId || mp4);

  if (on && ytId) {
    return (
      <div className="vthumb" style={{ background: "#000" }}>
        <iframe src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`} title="SarkariBima video"
          allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />
      </div>
    );
  }
  if (on && mp4) {
    return <div className="vthumb" style={{ background: "#000" }}><video src={mp4} controls autoPlay playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }} /></div>;
  }
  return (
    <div className={"vthumb" + (cover ? "" : " imgslot")} style={cover ? { background: "#0a3a5c" } : undefined}>
      {cover ? <img src={cover} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /> : <><b>Add your video / thumbnail</b><span>Add the video link in the admin panel</span></>}
      {canPlay && (
        <div className="vplay" onClick={() => setOn(true)} role="button" aria-label="Play video">
          <span className="pbtn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
        </div>
      )}
    </div>
  );
}
