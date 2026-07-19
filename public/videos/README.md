Add your showreel here as `showreel.mp4` (H.264, under ~8MB, 1080p or smaller,
ideally under 20 seconds since it loops muted in the monitor screens).

Recommended export settings for web:
- Codec: H.264 / MP4
- Resolution: 1280x800 or 1920x1200 (matches the 16:10 monitor frame)
- No audio track needed (it plays muted)
- Compress with Handbrake or ffmpeg, e.g.:
  ffmpeg -i source.mov -vf scale=1280:-2 -an -c:v libx264 -crf 24 -preset slow showreel.mp4
