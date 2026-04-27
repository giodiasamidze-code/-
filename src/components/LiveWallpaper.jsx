/**
 * Full-viewport animated mesh — sits behind all content (pointer-events: none).
 */
export function LiveWallpaper() {
  return (
    <div
      className="live-wallpaper pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="live-wallpaper__base absolute inset-0" />
      <div className="live-wallpaper__blob live-wallpaper__blob--1" />
      <div className="live-wallpaper__blob live-wallpaper__blob--2" />
      <div className="live-wallpaper__blob live-wallpaper__blob--3" />
      <div className="live-wallpaper__blob live-wallpaper__blob--4" />
      <div className="live-wallpaper__grain absolute inset-0 opacity-[0.04]" />
    </div>
  )
}
