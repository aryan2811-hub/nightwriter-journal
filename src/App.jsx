import { useEffect, useState } from 'react';
import Desk from './components/Desk.jsx';
import WritingPage from './components/WritingPage.jsx';
import Archive, { ReadRecord } from './components/Archive.jsx';
import {
  formatDate, loadDraft, loadEntries, loadSound, nextFileNo,
  saveDraft, saveEntries, saveSound,
} from './lib/storage.js';
import { playStamp } from './lib/sound.js';

// Views: 'desk' | 'write' | 'archive' | 'read'
export default function App() {
  const [view, setView] = useState('desk');
  const [entries, setEntries] = useState(loadEntries);
  const [draft, setDraft] = useState(loadDraft);
  const [soundOn, setSoundOn] = useState(loadSound);
  const [filing, setFiling] = useState(false);
  const [openEntry, setOpenEntry] = useState(null);

  // Persist everything automatically — this is the whole "database".
  useEffect(() => saveEntries(entries), [entries]);
  useEffect(() => saveDraft(draft), [draft]);
  useEffect(() => saveSound(soundOn), [soundOn]);

  function fileRecord() {
    if (filing) return;
    if (!draft.trim()) {
      setView('desk'); // blank page: nothing to file
      return;
    }
    setFiling(true);
    if (soundOn) playStamp();
    const entry = {
      id: Date.now(),
      fileNo: nextFileNo(entries),
      date: formatDate(),
      text: draft.trim(),
    };
    // Let the stamp + fold animation play, then land on the desk pile.
    setTimeout(() => {
      setEntries((prev) => [entry, ...prev]);
      setDraft('');
      setFiling(false);
      setView('desk');
    }, 950);
  }

  function discardDraft() {
    if (draft.trim() && !window.confirm('Discard this draft?')) return;
    setDraft('');
    setView('desk');
  }

  if (view === 'write') {
    return (
      <WritingPage
        text={draft}
        setText={setDraft}
        fileNo={nextFileNo(entries)}
        soundOn={soundOn}
        filing={filing}
        onFile={fileRecord}
        onDiscard={discardDraft}
      />
    );
  }

  if (view === 'archive') {
    return (
      <Archive
        entries={entries}
        onBack={() => setView('desk')}
        onOpen={(e) => { setOpenEntry(e); setView('read'); }}
        onDelete={(id) => setEntries((prev) => prev.filter((e) => e.id !== id))}
      />
    );
  }

  if (view === 'read' && openEntry) {
    return <ReadRecord entry={openEntry} onBack={() => setView('archive')} />;
  }

  return (
    <Desk
      count={entries.length}
      hasDraft={Boolean(draft.trim())}
      soundOn={soundOn}
      onToggleSound={() => setSoundOn((s) => !s)}
      onNew={() => setView('write')}
      onArchive={() => setView('archive')}
    />
  );
}
