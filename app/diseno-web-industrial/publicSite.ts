export function publicSite(text: string) {
  const raw = text.trim();
  if (!raw || /[\s\\]/.test(raw) || (/^[a-z]+:/i.test(raw) && !/^https?:\/\//i.test(raw))) return;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
    if (url.username || url.password || url.port || !/^(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i.test(url.hostname) || /\.(local|internal|localhost)$/.test(url.hostname)) return;
    return url.origin + url.pathname;
  } catch { return; }
}
