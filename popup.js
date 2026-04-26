// popup.js
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('n');
  const videos = document.getElementById('videos');

  chrome.storage.local.get({ triggerN: 3, eduVideos: [] }, (res) => {
    input.value = res.triggerN || 3;
    videos.value = (res.eduVideos && res.eduVideos.length) ? res.eduVideos.join('\n') : '';
  });
  


  document.getElementById('save').addEventListener('click', () => {
    const arr = videos.value.split('\n').map(s => s.trim()).filter(s => s);
    chrome.storage.local.set({
      triggerN: parseInt(input.value, 10) || 3,
      eduVideos: arr
    }, () => {
      window.close();
    });
  });

  document.getElementById('reset').addEventListener('click', () => {
    chrome.runtime.sendMessage({ type: 'reset' }, () => { window.close(); });
  });
});
