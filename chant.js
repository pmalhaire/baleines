const sampler = (() => {
  const colors = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#38d9a9', '#4dabf7', '#9775fa', '#f783ac'];
  const symbols = [
    '<ellipse cx="12" cy="10" rx="7" ry="2.5"/><path d="M5 10v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6M8 3.5l3 5M16 3.5l-3 5"/>',
    '<path d="M2 13c3-6 6-6 9 0s6 6 9 0M4 20h16"/>',
    '<path d="M3 10v4h4l9 5V5l-9 5H3zM19.5 8.5a5 5 0 0 1 0 7"/>',
    '<path d="M3 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    '<path d="M2 12h4l1.3-4.5 1.7 9 1.6-7 1.6 5.5 1.5-4 1.3 2.5.9-1.5H22"/>',
    '<path d="M4 5h16v10H9l-5 4zM8 10c1.3-2 2.7-2 4 0s2.7 2 4 0"/>',
    '<path d="M3.5 9.5L20.5 5.5M4 9.6c3 1.2 11 -.7 16.2 -4M11 7.3c.2-1 1-1.6 2-1.6M12.5 8v12.5M9 21l3.5-3 3.5 3"/>',
    '<ellipse cx="12" cy="6.5" rx="8" ry="1.6"/><ellipse cx="12" cy="10" rx="8" ry="1.6"/><path d="M12 11.6V21M8.5 21h7"/>',
  ];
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
      const icon = `<svg class="soundIcon" viewBox="0 0 24 24" aria-hidden="true">${symbols[i]}</svg>`;
      for (const control of [key, button]) {
        control.style.setProperty('--tone', colors[i]);
        control.setAttribute('aria-keyshortcuts', String(i + 1));
      }
      key.title = (i + 1) + ' · ' + label;
      key.innerHTML = icon + '<kbd>' + (i + 1) + '</kbd>';
      key.setAttribute('aria-label', (i + 1) + ' · ' + label);
      key.onclick = () => button.click();
      keys.append(key);
      button.className = 'pad';
      const bars = peaks.map((h, x) =>
        `<rect x="${4*x}" y="${24-h/2}" width="2.5" height="${h}" rx="1"/>`).join('');
      button.innerHTML = `<span>${icon}<kbd>${i+1}</kbd></span><b aria-hidden="true"></b>
        <svg class="wave" aria-hidden="true" viewBox="0 0 192 48" preserveAspectRatio="none">${bars}</svg>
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
        document.querySelector('#modal[open], #welcome[open]') || event.target.matches('input,textarea,select')) return;
    const match = /^(?:Digit|Numpad)([1-8])$/.exec(event.code);
    if (match) grid.children[Number(match[1]) - 1].click();
  });
  return {open, close, colors};
})();
