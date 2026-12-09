(() => {
  const soundtrackPath = location.pathname.includes('/individual_invitations/')
    ? '../soundtrack.mp3'
    : 'soundtrack.mp3';
  const soundtrack = new Audio(soundtrackPath);
  soundtrack.loop = true;
  soundtrack.preload = 'auto';
  soundtrack.volume = 0.5;

  function startSoundtrack() {
    if (!soundtrack.paused) return;

    const playback = soundtrack.play();
    if (!playback) return;
    playback.catch((error) => {
      if (error.name === 'NotAllowedError' || error.name === 'AbortError') return;
      console.error('Unable to play soundtrack.mp3.', error);
    });
  }

  startSoundtrack();
  document.addEventListener('pointerdown', startSoundtrack);
  document.addEventListener('keydown', startSoundtrack);
})();
