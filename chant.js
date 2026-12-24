const sampler = (() => {
  // Hauteurs des pics normalisées sur 48 intervalles de chaque extrait.
  const clips = [
    ['Percussion', 'EX_WS_perc_humpback_whale_stomp_Bb',
      [48,47,47,47,44,28,41,43,44,38,38,21,18,15,12,12,12,10,7,6,7,5,4,4,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2]],
    ['Grave', 'EX_WS_bass_humpback_whale_deep_C',
      [48,45,46,45,46,46,46,45,45,45,45,44,43,42,40,40,39,38,37,35,35,33,31,30,28,24,22,20,19,18,15,13,13,11,9,9,7,6,6,6,4,3,2,2,2,2,2,2]],
    ['Trompette', 'EX_WS_tone_humpback_whale_trumpet_B',
      [29,20,21,31,38,38,39,48,47,31,25,33,38,38,36,25,34,33,29,26,26,21,20,18,15,15,20,19,10,11,6,6,5,4,4,3,2,2,2,2,2,2,2,2,2,2,2,2]],
    ['Ambiance', 'EX_WS_texture_humpback_whale_ambience',
      [15,15,13,20,22,19,35,44,45,48,47,47,44,32,42,46,10,16,31,32,18,28,20,26,25,10,10,13,10,10,14,10,13,17,40,46,44,45,44,45,45,13,15,22,21,25,26,16]],
    ['Chœur', 'EX_WS_tonal_humpback_whale_multiple',
      [18,19,28,36,41,38,22,23,22,20,47,11,7,9,18,14,25,22,22,22,36,9,15,18,12,19,25,35,36,31,20,26,25,22,15,20,48,11,14,13,20,25,23,23,46,10,11,10]],
    ['Phrase grave', 'EX_WS_tonal_humpback_whale_deep_phrase',
      [48,48,48,48,48,48,46,48,45,45,48,48,48,48,48,48,48,47,48,48,48,48,48,48,48,48,48,43,44,45,42,36,32,30,27,21,12,13,8,7,6,6,6,4,3,4,3,2]],
    ['Glissade', 'EX_WS_tone_humpback_whale_zipper_F',
      [47,48,43,40,42,48,46,44,38,27,27,22,16,12,8,7,5,5,3,4,4,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2]],
    ['Claquement', 'EX_WS_clap_sperm_whale',
      [47,48,33,35,30,22,17,9,9,8,7,5,5,5,6,5,4,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2]],
  ];
  const panel = document.getElementById('sampler');
  const grid = document.getElementById('pads');
  const level = document.getElementById('level');
  const silence = document.getElementById('silence');
  const message = document.getElementById('soundError');
  const tracks = [];

  function volume() {
    level.style.setProperty('--progress', level.value + '%');
    tracks.forEach(audio => audio.volume = level.value / 100);
  }

  const help = document.getElementById('soundHelp');
  document.getElementById('helpSounds').onclick = () => help.showModal();
  document.getElementById('helpClose').onclick = () => help.close();
  const keys = document.getElementById('keys');
  let ocean;
  let canvas = document.getElementById('podCanvas');
  const status = document.getElementById('podStatus');
  async function loadOcean() {
    try {
      const probe = document.createElement('canvas');
      const gpu = probe.getContext('webgl2') || probe.getContext('webgl');
      gpu?.getExtension('WEBGL_lose_context')?.loseContext();
      if (gpu) {
        try {
          const scene = await import('./index.js');
          await scene.loadedScene;
          scene.show(!panel.hidden);
          ocean = scene;
        } catch (error) {
          console.warn('Passage au rendu logiciel', error);
          // Un canvas déjà associé à WebGL ne peut pas passer en mode 2D.
          const replacement = canvas.cloneNode(false);
          canvas.replaceWith(replacement);
          canvas = replacement;
        }
      }
      document.getElementById('podControls').hidden = !ocean;
      if (!ocean) {
        const scene = await import('./pod-cpu.js');
        await scene.loadedScene;
        scene.show(!panel.hidden);
        ocean = scene;
      }
      canvas.addEventListener('whaletap', event => grid.children[event.detail].click());
      status.hidden = true;
    } catch (error) {
      console.error(error);
      document.getElementById('pod').hidden = true;
      status.textContent = 'Vue 3D indisponible. Les huit sons restent accessibles avec les touches numérotées.';
    }
  }

  function open() {
    if (tracks.length) {
      ocean?.show(true);
      return;
    }
    loadOcean();
    clips.forEach(([label, file, peaks], i) => {
      const audio = new Audio('assets/sounds/' + file + '.mp3');
      tracks.push(audio);
      const button = document.createElement('button');
      const key = document.createElement('button');
      key.textContent = i + 1;
      key.setAttribute('aria-label', (i + 1) + ' · ' + label);
      key.onclick = () => button.click();
      keys.append(key);
      button.className = 'pad';
      button.setAttribute('aria-keyshortcuts', String(i + 1));
      const bars = peaks.map((h, x) =>
        `<rect x="${4*x}" y="${24-h/2}" width="2.5" height="${h}" rx="1"/>`).join('');
      button.innerHTML = `<kbd>${i+1}</kbd><b aria-hidden="true"></b>
        <svg aria-hidden="true" viewBox="0 0 192 48" preserveAspectRatio="none">${bars}</svg>
        <strong>${label}</strong><small>${file.includes('sperm') ? 'Cachalot' : 'Baleine à bosse'}</small>`;
      function update() {
        key.setAttribute('aria-pressed', String(!audio.paused));
        button.setAttribute('aria-pressed', String(!audio.paused));
        button.querySelector('b').textContent = audio.paused ? '▶' : 'Ⅱ';
        silence.disabled = tracks.every(track => track.paused);
      }
      button.onclick = async () => {
        message.textContent = '';
        if (!audio.paused) return audio.pause();
        audio.currentTime = 0;
        ocean?.jump(i);
        try {
          await audio.play();
        } catch (error) {
          if (error.name !== 'AbortError' && !panel.hidden)
            message.textContent = 'Lecture impossible pour « ' + label + ' ». Réessaie.';
          update();
        }
      };
      audio.onplay = audio.onpause = audio.onended = update;
      update();
      grid.append(button);
    });
    volume();
  }

  function stop() {
    tracks.forEach(audio => audio.pause());
    message.textContent = '';
  }
  level.oninput = volume;
  silence.onclick = stop;
  function close() {
    if (help.open) help.close();
    stop();
    ocean?.show(false);
  }
  window.addEventListener('pagehide', close);
  window.addEventListener('pageshow', () => {
    if (!panel.hidden) ocean?.show(true);
  });
  window.addEventListener('keydown', event => {
    if (panel.hidden || event.repeat || event.ctrlKey || event.metaKey || event.altKey ||
        document.querySelector('#modal[open]') || event.target.matches('input,textarea,select')) return;
    const match = /^(?:Digit|Numpad)([1-8])$/.exec(event.code);
    if (match) grid.children[Number(match[1]) - 1].click();
  });
  return {open, close};
})();
