/**
 * Rujal Counselling Center — Breathing Exercise
 * Animated rings with start, pause, resume, reset
 */

const breathBox = document.getElementById('breathBox');
const breathText = document.getElementById('breathText');
const breathHint = document.getElementById('breathHint');
const breathStart = document.getElementById('breathStart');
const breathPause = document.getElementById('breathPause');
const breathReset = document.getElementById('breathReset');

const phases = [
  { name: 'inhale',  text: 'Inhale slowly',  hint: 'Breathe in for 4 seconds',  duration: 4000 },
  { name: 'hold',    text: 'Hold softly',    hint: 'Hold for 4 seconds',        duration: 4200 },
  { name: 'exhale',  text: 'Exhale slowly',  hint: 'Breathe out for 6 seconds', duration: 6200 },
  { name: 'rest',    text: 'Rest',           hint: 'Let your body settle',      duration: 1800 }
];

let isRunning = false;
let isPaused = false;
let phaseIndex = 0;
let phaseTimer = null;

function clearBreathPhases() {
  breathBox.classList.remove('breathing-active');
}

function runPhase() {
  if (!isRunning || isPaused) return;
  const phase = phases[phaseIndex];
  breathBox.classList.add('breathing-active');
  breathText.textContent = phase.text;
  breathHint.textContent = phase.hint;

  phaseTimer = setTimeout(() => {
    phaseIndex = (phaseIndex + 1) % phases.length;
    if (isRunning && !isPaused) {
      runPhase();
    }
  }, phase.duration);
}

function start() {
  isRunning = true;
  isPaused = false;
  phaseIndex = 0;
  breathStart.hidden = true;
  breathPause.hidden = false;
  breathReset.hidden = false;
  runPhase();
}

function pause() {
  isPaused = true;
  clearTimeout(phaseTimer);
  breathPause.textContent = 'Resume';
  breathPause.classList.remove('btn-secondary');
  breathPause.classList.add('btn-primary');
}

function resume() {
  isPaused = false;
  breathPause.textContent = 'Pause';
  breathPause.classList.remove('btn-primary');
  breathPause.classList.add('btn-secondary');
  runPhase();
}

function togglePause() {
  isPaused ? resume() : pause();
}

function reset() {
  isRunning = false;
  isPaused = false;
  clearTimeout(phaseTimer);
  clearBreathPhases();
  breathText.textContent = 'Ready';
  breathHint.textContent = '4 seconds in, hold, 6 seconds out';
  breathStart.hidden = false;
  breathPause.hidden = true;
  breathReset.hidden = true;
  breathPause.textContent = 'Pause';
  breathPause.classList.remove('btn-primary');
  breathPause.classList.add('btn-secondary');
  phaseIndex = 0;
}

breathStart?.addEventListener('click', start);
breathPause?.addEventListener('click', togglePause);
breathReset?.addEventListener('click', reset);

// Respect prefers-reduced-motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  breathStart?.addEventListener('click', () => {
    breathText.textContent = 'Breathe slowly';
    breathHint.textContent = 'Inhale 4s, hold 4s, exhale 6s';
  });
}
