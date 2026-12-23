import { useEffect, useRef } from 'react';
import { formatDate, padFileNo } from '../lib/storage.js';
import { playBell, playClack } from '../lib/sound.js';

export default function WritingPage({ text, setText, fileNo, soundOn, filing, onFile, onDiscard }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  function handleKeyDown(e) {
    if (!soundOn) return;
    if (e.key === 'Enter') playBell();
    else if (e.key.length === 1 || e.key === 'Backspace') playClack();
  }

  return (
    <main className="page-scene">
      <div className={`paper ${filing ? 'filing' : ''}`}>
        <button className="close-x" onClick={onFile} title="File this record and return to the desk">×</button>
        <header className="paper-head">
          <div>
            <p className="dept">DEPARTMENT OF RECORDS</p>
            <p className="room">Room 14, Lower Basement</p>
          </div>
          <div className="secret-stamp">SECRET</div>
        </header>
        <div className="paper-meta">
          <span>File No. {padFileNo(fileNo)}</span>
          <span>Date&nbsp;&nbsp;{formatDate()}</span>
        </div>
        <textarea
          ref={ref}
          className="type-area"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="begin typing your record…"
          spellCheck={false}
          autoFocus
        />
        {filing && <div className="filed-stamp">FILED</div>}
        <footer className="paper-foot">
          <span>{words} {words === 1 ? 'word' : 'words'} · draft auto-saved</span>
          <span className="paper-actions">
            <button className="text-btn" onClick={onDiscard}>discard</button>
            <button className="stamp-btn" onClick={onFile}>file this record</button>
          </span>
        </footer>
      </div>
    </main>
  );
}
