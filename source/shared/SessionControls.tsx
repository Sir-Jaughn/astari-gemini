import { useEffect, useRef, useState } from 'react';

const preferenceKey = 'astari-session-audio-v1';
function preferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || '{}');
    return saved && typeof saved === 'object' ? saved : {};
  }
  catch { return {}; }
}

export default function SessionControls() {
  const menu = useRef<HTMLDetailsElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [volume, setVolume] = useState(() => {
    const value = Number(preferences().volume ?? .35);
    return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : .35;
  });
  const [loop, setLoop] = useState(() => preferences().loop !== false);
  const [muted, setMuted] = useState(() => preferences().muted === true);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const time = (seconds: number) => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2,'0');
  const embedded = window.parent !== window;
  useEffect(() => {
    if (embedded) return;
    const close = (event: Event) => {
      if (!menu.current?.open) return;
      if (event.type === 'keydown' && (event as KeyboardEvent).key === 'Escape') {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      } else if (event.type === 'pointerdown' && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    document.addEventListener('pointerdown',close);
    document.addEventListener('keydown',close);
    return () => { document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',close); };
  }, [embedded]);
  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
    try { localStorage.setItem(preferenceKey, JSON.stringify({ volume, loop, muted })); } catch {}
  }, [volume, loop, muted]);
  async function toggle() {
    const player = audio.current;
    if (!player || busy) return;
    setError('');
    if (!player.paused) { player.pause(); return; }
    setBusy(true);
    try { if (player.error) player.load(); await player.play(); }
    catch { setError('Music could not play. Try again.'); }
    finally { setBusy(false); }
  }
  if (embedded) return null;
  return <details ref={menu} className="session-audio">
    <summary aria-label="Music settings">
      <span className={'audio-signal' + (playing ? ' is-playing' : '')} aria-hidden="true"><i/><i/><i/></span>
      <span>Music <small>{playing ? 'on' : 'off'}</small></span>
    </summary>
    <div className="audio-popover">
      <p className="eyebrow">CAMPAIGN SOUNDSCAPE</p>
      <strong>Nebula</strong>
      <p>A little atmosphere for your next chapter.</p>
      <button type="button" className="audio-toggle" onClick={toggle} disabled={busy} aria-pressed={playing}>{busy ? 'Connecting…' : playing ? 'Turn music off' : 'Turn music on'}</button>
      <label className="audio-progress">Track position <output>{time(elapsed)} / {time(duration)}</output>
        <input type="range" aria-label="Track position" min="0" max={duration || 1} step="1" disabled={!duration} value={Math.min(elapsed,duration || 0)} onChange={event => {
          const next=Number(event.target.value);if(audio.current)audio.current.currentTime=next;setElapsed(next);
        }}/>
      </label>
      <button type="button" className="audio-mute" aria-pressed={muted} onClick={()=>setMuted(value=>!value)}>{muted?'Unmute music':'Mute music'}</button>
      <label>Volume <output>{Math.round(volume * 100)}%</output><input type="range" aria-label="Music volume" min="0" max="1" step="0.01" value={volume} onChange={event => setVolume(Number(event.target.value))}/></label>
      <label className="audio-loop"><input type="checkbox" checked={loop} onChange={event => setLoop(event.target.checked)}/> Loop track</label>
      <p className="audio-status" role="status">{error || (playing ? 'Playing · Nebula' : 'Music is off. Press play when you’re ready.')}</p>
      <audio ref={audio} src="assets/audio/nebula.mp3" preload="none" loop={loop} muted={muted} onTimeUpdate={event=>setElapsed(event.currentTarget.currentTime)} onDurationChange={event=>setDuration(Number.isFinite(event.currentTarget.duration)?event.currentTarget.duration:0)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setError('Track unavailable. Press Turn music on to retry.'); }}/>
    </div>
  </details>;
}
