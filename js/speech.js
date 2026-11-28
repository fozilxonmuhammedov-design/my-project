/* ============================================================
   SPEECH — Web Speech API (ovoz chiqarish)
   Version: 2.0 — Ovoz yuklanishi va xatoliklar tuzatildi
   ============================================================ */

(function () {
  'use strict';

  const synth = window.speechSynthesis;
  let currentUtterance = null;
  let voicesReady = false;
  let cachedVoice = null;

  function pickEnglishVoice() {
    if (!synth) return null;
    const voices = synth.getVoices();
    if (!voices || voices.length === 0) return null;
    // Ingliz ovozini tanlash (en-US afzal, keyin en-GB, keyin har qanday en)
    cachedVoice =
      voices.find(v => v.lang === 'en-US') ||
      voices.find(v => v.lang === 'en-GB') ||
      voices.find(v => v.lang && v.lang.startsWith('en')) ||
      null;
    return cachedVoice;
  }

  // Ovozlar yuklanishini kutish
  function initVoices() {
    if (!synth) return;
    pickEnglishVoice();
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = function () {
        voicesReady = true;
        pickEnglishVoice();
      };
    }
    // Ba'zi brauzerlarda birinchi chaqiruvda bo'sh bo'ladi
    setTimeout(pickEnglishVoice, 100);
    setTimeout(pickEnglishVoice, 500);
  }

  initVoices();

  window.speakWord = function (text, lang = 'en-US', rate = 0.9) {
    if (!synth) {
      console.warn('speechSynthesis qo\'llab-quvvatlanmaydi');
      showSpeechToast('Brauzeringiz ovozni qo\'llab-quvvatlamaydi');
      return;
    }
    if (!text || typeof text !== 'string') return;

    synth.cancel();
    currentUtterance = null;

    const clean = text.replace(/\//g, ', ');

    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voice = cachedVoice || pickEnglishVoice();
    if (voice) utterance.voice = voice;

    utterance.onend = function () {
      currentUtterance = null;
    };
    utterance.onerror = function (e) {
      currentUtterance = null;
      // "interrupted" xatosi odatiy hol — toast ko'rsatmaymiz
      if (e && e.error && e.error !== 'interrupted') {
        console.warn('Speech error:', e.error);
      }
    };

    currentUtterance = utterance;
    synth.speak(utterance);
  };

  window.speakThreeForms = function (base, past, pastParticiple) {
    if (!synth) {
      showSpeechToast('Brauzeringiz ovozni qo\'llab-quvvatlamaydi');
      return;
    }
    synth.cancel();

    const parts = [
      String(base || ''),
      String(past || '').replace(/\//g, ' or '),
      String(pastParticiple || '').replace(/\//g, ' or ')
    ].filter(Boolean);

    let index = 0;

    function speakNext() {
      if (index >= parts.length) return;
      const utterance = new SpeechSynthesisUtterance(parts[index]);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      utterance.pitch = 1;

      const voice = cachedVoice || pickEnglishVoice();
      if (voice) utterance.voice = voice;

      utterance.onend = function () {
        index++;
        if (index < parts.length) {
          setTimeout(speakNext, 250);
        }
      };
      utterance.onerror = function () {
        index++;
        if (index < parts.length) {
          setTimeout(speakNext, 250);
        }
      };

      synth.speak(utterance);
    }

    speakNext();
  };

  function showSpeechToast(message) {
    if (document.getElementById('speechToast')) return;
    const toast = document.createElement('div');
    toast.id = 'speechToast';
    toast.className = 'toast';
    toast.textContent = '🔇 ' + message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }
})();