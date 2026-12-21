/**
 * Parses any supported video URL (Google Drive, YouTube, Vimeo, or direct MP4/WebM/MOV)
 * so Portfolio cards, Hero background, Showreel, and VideoModal all work seamlessly.
 */
export function extractGoogleDriveId(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  const patterns = [
    /drive\.google\.com\/file\/d\/([A-Za-z0-9_-]{10,})/i,
    /drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([A-Za-z0-9_-]{10,})/i,
    /drive\.google\.com\/thumbnail\?(?:[^#]*&)?id=([A-Za-z0-9_-]{10,})/i,
  ];
  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match) return match[1];
  }
  return null;
}

export function getDriveThumbnail(id, size = 1200) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${size}`;
}

export function getDriveVideoUrl(id) {
  return `https://drive.google.com/file/d/${id}/view`;
}

export function parseVideoSource(url) {
  if (!url || typeof url !== 'string') {
    return { type: 'preview', src: '' };
  }

  const trimmed = url.trim();
  if (!trimmed) {
    return { type: 'preview', src: '' };
  }

  // Google Drive shared video links
  const driveId = extractGoogleDriveId(trimmed);
  if (driveId) {
    return {
      type: 'gdrive',
      id: driveId,
      embedUrl: `https://drive.google.com/file/d/${driveId}/preview`,
      viewUrl: `https://drive.google.com/file/d/${driveId}/view`,
      thumbnailFallback: getDriveThumbnail(driveId, 1200),
    };
  }

  // YouTube (watch, youtu.be, embed, shorts)
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
  );
  if (ytMatch) {
    const id = ytMatch[1];
    return {
      type: 'youtube',
      id,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&color=white`,
      bgEmbedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&rel=0&modestbranding=1`,
      thumbnailFallback: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
    };
  }

  // Vimeo (standard or player URL)
  const vimeoMatch = trimmed.match(/(?:vimeo\.com\/(?:video\/)?)(\d{6,12})/i);
  if (vimeoMatch) {
    const id = vimeoMatch[1];
    return {
      type: 'vimeo',
      id,
      embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&color=C6A76B`,
      bgEmbedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&muted=1&loop=1&background=1`,
    };
  }

  // Direct video file or relative /videos/*.mp4
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed) || trimmed.startsWith('/videos/')) {
    return {
      type: 'mp4',
      src: trimmed,
    };
  }

  // Default: treat as direct video stream URL
  return {
    type: 'mp4',
    src: trimmed,
  };
}

export function formatTimecode(seconds = 0, fps = 24) {
  const safe = Math.max(0, Number(seconds) || 0);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const frames = Math.floor((safe % 1) * fps);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

export function getSourceLabel(url, mediaType = 'video') {
  if (mediaType === 'gallery') return 'Photo Lookbook';
  const parsed = parseVideoSource(url);
  if (parsed.type === 'gdrive') return 'HD Cinema Stream';
  if (parsed.type === 'youtube') return 'YouTube 4K';
  if (parsed.type === 'vimeo') return 'Vimeo Cinema';
  if (parsed.type === 'mp4') return 'Direct Master';
  return 'Studio Preview';
}
