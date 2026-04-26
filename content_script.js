(function() {
  const ATTACH_INTERVAL_MS = 2000;
  const VIDEO_SELECTOR = 'video';
  let attached = new WeakSet();

  function attachListenersToVideos() {
    const videos = document.querySelectorAll(VIDEO_SELECTOR);
    videos.forEach(v => {
      if (attached.has(v)) return;
      try {
        v.addEventListener('play', onVideoPlay, { passive: true });
        attached.add(v);
      } catch (e) {}
    });
  }

  function onVideoPlay(e) {
    chrome.runtime.sendMessage({ type: "increment" });
  }

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "triggerBreak") {
      showFocusOverlay();
    }
  });

  function toEmbedUrl(url) {
    if (!url) return url;
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes('youtu.be')) {
        const id = parsed.pathname.slice(1);
        return `https://www.youtube.com/embed/${id}?rel=0&autoplay=1&mute=1`;
      }
      if (parsed.hostname.includes('youtube.com')) {
        const v = parsed.searchParams.get('v');
        if (v) return `https://www.youtube.com/embed/${v}?rel=0&autoplay=1&mute=1`;
      }
    } catch (e) {}
    return url;
  }

  function showFocusOverlay() {
    if (document.getElementById('focus-breaker-overlay')) return;

    chrome.storage.local.get({ eduVideos: [] }, (res) => {
      const defaultVideos = [
        "https://www.youtube.com/watch?v=ofhkv3ANQ6U", "https://www.youtube.com/watch?v=civsAFvcCxs", "https://www.youtube.com/watch?v=Up6Top1Ft5w", "https://www.youtube.com/watch?v=xPbTVjP5bZ8", "https://www.youtube.com/watch?v=o8yHmzbciPg", "https://www.youtube.com/watch?v=5896nl6Bcc0", "https://www.youtube.com/watch?v=hA8OWpinpRI", "https://www.youtube.com/watch?v=PyyggEHvmOA", "https://www.youtube.com/watch?v=HHuaADnZLIc", "https://www.youtube.com/watch?v=SUcONb_4ANs", "https://www.youtube.com/watch?v=XNGFUdz4v7Q", "https://www.youtube.com/watch?v=TCfLE0hjLjg", "https://www.youtube.com/watch?v=660XeGFTrVg", "https://www.youtube.com/watch?v=F6hVdxFwQvQ", "https://www.youtube.com/watch?v=mVjPm6b3x9E", "https://www.youtube.com/watch?v=CkFYh2r0mJQ", "https://www.youtube.com/watch?v=jD8z_qs5j_w", "https://www.youtube.com/watch?v=zvFLAz2DBi8", "https://www.youtube.com/watch?v=yH-ijWP7Tew", "https://www.youtube.com/watch?v=Uw9kdhVXRCA", "https://www.youtube.com/watch?v=5MgBikgcWnY", "https://www.youtube.com/watch?v=H14bBuluwB8", "https://www.youtube.com/watch?v=UF8uR6Z6KLc", "https://www.youtube.com/watch?v=QGvR_0mNpWM", "https://www.youtube.com/watch?v=KxGRhd_iWuE"
      ];
      const list = (res.eduVideos.length) ? res.eduVideos : defaultVideos;
      const raw = list[Math.floor(Math.random() * list.length)];
      const embed = toEmbedUrl(raw);

      const overlay = document.createElement('div');
      overlay.id = 'focus-breaker-overlay';
      overlay.style.position = 'fixed';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.zIndex = '9999999';
      overlay.style.background = 'rgba(0,0,0,0.95)';
      overlay.style.display = 'flex';
      overlay.style.alignItems = 'center';
      overlay.style.justifyContent = 'center';
      overlay.style.padding = '20px';

      overlay.innerHTML = `
        <div style="width:100%;max-width:900px;">
          <h2 style="color:#fff;margin-bottom:12px;text-align:center;">Focus Break — Watch & Learn 📚</h2>
          <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:6px;">
            <iframe src="${embed}"
              style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
          <div style="text-align:center;margin-top:12px;">
            <button id="mb-continue" style="padding:10px 18px;font-size:16px;border:none;border-radius:6px;background:#4CAF50;color:#fff;cursor:pointer;">
              Continue Scrolling →
            </button>
          </div>
        </div>
      `;

      document.documentElement.appendChild(overlay);

      document.getElementById('mb-continue').addEventListener('click', () => {
        overlay.remove();
      });
    });
  }

  setInterval(() => {
    attachListenersToVideos();
  }, ATTACH_INTERVAL_MS);
})();
