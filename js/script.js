(function () {
  'use strict';

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in-view'); });
    }
  }

  /* ---------- hero menu follows scroll position, like a game menu cursor ---------- */
  var menuItems = document.querySelectorAll('.menu-item');
  var trackedSections = document.querySelectorAll('section[id]:not(.hero), footer[id]');
  if (menuItems.length && trackedSections.length && 'IntersectionObserver' in window) {
    var menuByHash = {};
    menuItems.forEach(function (item) { menuByHash[item.getAttribute('href')] = item; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var link = menuByHash['#' + entry.target.id];
        if (!link) return;
        menuItems.forEach(function (item) { item.classList.remove('selected'); });
        link.classList.add('selected');
      });
    }, { threshold: 0, rootMargin: '-45% 0px -45% 0px' });
    trackedSections.forEach(function (sec) { sectionObserver.observe(sec); });
  }

  /* ---------- hero video: use it if assets/hero-bg.mp4 exists, else keep the CSS scene ---------- */
  var heroVideo = document.getElementById('heroVideo');
  if (heroVideo) {
    heroVideo.addEventListener('loadeddata', function () {
      document.body.classList.add('has-video');
    });
    var playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () { /* autoplay blocked; fallback scene stays visible */ });
    }
  }

  /* ---------- audio toggle: real track if assets/theme.mp3 exists, else a generated synth pad ---------- */
  var audioBtn = document.getElementById('audioBtn');
  var themeAudio = document.getElementById('themeAudio');
  var iconOn = audioBtn ? audioBtn.querySelector('.icon-on') : null;
  var iconOff = audioBtn ? audioBtn.querySelector('.icon-off') : null;
  var audioOn = false;
  var usingRealTrack = false;

  function updateIcon() {
    if (!iconOn || !iconOff) return;
    iconOn.classList.toggle('hidden', !audioOn);
    iconOff.classList.toggle('hidden', audioOn);
  }

  function realTrackIsPlayable() {
    return new Promise(function (resolve) {
      if (!themeAudio) return resolve(false);
      if (themeAudio.error) return resolve(false);
      if (themeAudio.readyState >= 2) return resolve(true);
      var settled = false;
      function done(ok) {
        if (settled) return;
        settled = true;
        themeAudio.removeEventListener('canplaythrough', onReady);
        themeAudio.removeEventListener('error', onFail);
        resolve(ok);
      }
      function onReady() { done(true); }
      function onFail() { done(false); }
      themeAudio.addEventListener('canplaythrough', onReady, { once: true });
      themeAudio.addEventListener('error', onFail, { once: true });
      themeAudio.load();
      setTimeout(function () { done(themeAudio.readyState >= 2); }, 1200);
    });
  }

  /* Web Audio fallback: a small generated synthwave-style pad, used only when no real track is present */
  var audioCtx = null, master = null, filter = null, lfo = null, oscs = null, arpTimer = null;

  function startSynthAmbience() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    master = audioCtx.createGain();
    master.gain.value = 0.05;
    master.connect(audioCtx.destination);

    filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 700;
    filter.connect(master);

    var notes = [55, 82.41, 110];
    oscs = notes.map(function (f, i) {
      var o = audioCtx.createOscillator();
      o.type = i === 0 ? 'sawtooth' : 'triangle';
      o.frequency.value = f;
      var g = audioCtx.createGain();
      g.gain.value = 0.5 / notes.length;
      o.connect(g);
      g.connect(filter);
      o.start();
      return o;
    });

    lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.07;
    var lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    var step = 0;
    var arp = [220, 277.18, 329.63, 277.18];
    arpTimer = setInterval(function () {
      var o = audioCtx.createOscillator();
      o.type = 'square';
      o.frequency.value = arp[step % arp.length];
      step++;
      var g = audioCtx.createGain();
      g.gain.value = 0.0001;
      o.connect(g);
      g.connect(master);
      var t = audioCtx.currentTime;
      g.gain.linearRampToValueAtTime(0.05, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.start(t);
      o.stop(t + 0.2);
    }, 260);
  }

  function stopSynthAmbience() {
    if (arpTimer) clearInterval(arpTimer);
    arpTimer = null;
    if (oscs) oscs.forEach(function (o) { try { o.stop(); } catch (e) {} });
    oscs = null;
    if (lfo) { try { lfo.stop(); } catch (e) {} }
    lfo = null;
    if (filter) { try { filter.disconnect(); } catch (e) {} }
    filter = null;
    if (master) { try { master.disconnect(); } catch (e) {} }
    master = null;
  }

  if (audioBtn) {
    audioBtn.addEventListener('click', function () {
      if (audioOn) {
        if (usingRealTrack) { themeAudio.pause(); } else { stopSynthAmbience(); }
        audioOn = false;
      } else {
        realTrackIsPlayable().then(function (ok) {
          if (ok) {
            themeAudio.play().catch(function () {});
            usingRealTrack = true;
          } else {
            startSynthAmbience();
            usingRealTrack = false;
          }
          audioOn = true;
          updateIcon();
        });
        return;
      }
      updateIcon();
    });
  }
})();
