// Speech module - Wrapper cho Web Speech API (TTS + Speech Recognition)

const synth = window.speechSynthesis;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
if (SR) {
  recognition = new SR();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 5;
}

function isSpeechSupported() {
  return !!recognition;
}

function normalize(s) {
  return s.toLowerCase()
    .replace(/\b15\b/g, 'fifteen')
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Strict matching: spoken text must contain the full answer phrase (no partial credit)
function matches(spoken, target, alts) {
  alts = alts || [];
  const sp = normalize(spoken);
  if (!sp) return false;
  const candidates = [target].concat(alts).map(normalize);
  return candidates.some(c => sp === c || sp.includes(c));
}

function speak(text, rate) {
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB';
  u.rate = rate || 0.9;
  synth.speak(u);
}

function stopSpeaking() {
  synth.cancel();
}

// listen(onResult, onEnd): trả về mảng alternatives (string[]) qua onResult
function listen(onResult, onError, onEnd) {
  if (!recognition) {
    if (onError) onError('not-supported');
    return false;
  }
  recognition.onresult = function(e) {
    const alts = Array.from(e.results[0]).map(r => r.transcript);
    onResult(alts);
  };
  recognition.onerror = function(e) {
    if (onError) onError(e.error);
  };
  recognition.onend = function() {
    if (onEnd) onEnd();
  };
  try {
    recognition.start();
    return true;
  } catch (e) {
    if (onError) onError('busy');
    return false;
  }
}
