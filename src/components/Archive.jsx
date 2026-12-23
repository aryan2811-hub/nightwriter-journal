import { useState } from 'react';
import { padFileNo } from '../lib/storage.js';

export function downloadEntry(entry) {
  const content =
    `DEPARTMENT OF RECORDS\nRoom 14, Lower Basement\n` +
    `File No. ${padFileNo(entry.fileNo)}    Date ${entry.date}\n` +
    `${'-'.repeat(48)}\n\n${entry.text}\n`;
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `nightwriter-file-${padFileNo(entry.fileNo)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Archive({ entries, onOpen, onBack, onDelete }) {
  const [query, setQuery] = useState('');
  const shown = entries.filter((e) =>
    e.text.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="archive-scene">
      <header className="archive-head">
        <button className="text-btn light" onClick={onBack}>← back to desk</button>
        <h2>Archive — pile of records</h2>
        <input
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search records…"
        />
      </header>

      {entries.length === 0 ? (
        <p className="empty">No records filed yet. Go back to the desk and type your first one.</p>
      ) : shown.length === 0 ? (
        <p className="empty">No record matches “{query}”.</p>
      ) : (
        <div className="archive-grid">
          {shown.map((e) => (
            <article className="record-card" key={e.id} onClick={() => onOpen(e)}>
              <div className="record-top">
                <span>File No. {padFileNo(e.fileNo)}</span>
                <span>{e.date}</span>
              </div>
              <p className="record-preview">{e.text.split('\n')[0] || '(blank)'}</p>
              <div className="record-actions" onClick={(ev) => ev.stopPropagation()}>
                <button className="text-btn" onClick={() => downloadEntry(e)}>download .txt</button>
                <button
                  className="text-btn danger"
                  onClick={() => window.confirm(`Destroy File No. ${padFileNo(e.fileNo)}?`) && onDelete(e.id)}
                >
                  destroy
                </button>
              </div>
              <span className="mini-filed">FILED</span>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export function ReadRecord({ entry, onBack }) {
  return (
    <main className="page-scene">
      <div className="paper">
        <button className="close-x" onClick={onBack} title="Back to archive">×</button>
        <header className="paper-head">
          <div>
            <p className="dept">DEPARTMENT OF RECORDS</p>
            <p className="room">Room 14, Lower Basement</p>
          </div>
          <div className="secret-stamp">SECRET</div>
        </header>
        <div className="paper-meta">
          <span>File No. {padFileNo(entry.fileNo)}</span>
          <span>Date&nbsp;&nbsp;{entry.date}</span>
        </div>
        <div className="type-area read-only">{entry.text}</div>
        <div className="filed-stamp small">FILED</div>
        <footer className="paper-foot">
          <span>archived record</span>
          <button className="stamp-btn" onClick={() => downloadEntry(entry)}>download .txt</button>
        </footer>
      </div>
    </main>
  );
}
