const KEY_ROWS = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM,.'];

export default function Desk({ count, hasDraft, onNew, onArchive, soundOn, onToggleSound }) {
  return (
    <main className="desk-scene">
      <div className="wall">
        <div className="map" aria-hidden="true">
          <span className="map-pin p1" /><span className="map-pin p2" /><span className="map-pin p3" />
          <span className="map-route" />
        </div>
        <h1 className="title">Nightwriter</h1>
        <p className="subtitle">department of records · room 14, lower basement</p>
      </div>

      <button className="sound-toggle" onClick={onToggleSound} title="Toggle typewriter sound">
        sound: {soundOn ? 'on' : 'off'}
      </button>

      <div className="desk">
        <div className="lamp" aria-hidden="true"><div className="lamp-shade" /><div className="lamp-stem" /><div className="lamp-base" /></div>
        <div className="lamp-glow" aria-hidden="true" />

        <button className="paper-stack left" onClick={onNew}>
          <span className="sheet s3" /><span className="sheet s2" /><span className="sheet s1" />
          <span className="stack-label">{hasDraft ? 'continue draft' : 'start new document'}</span>
        </button>

        <button className="typewriter" onClick={onNew} aria-label="Start writing on the typewriter">
          <span className="tw-paper">
            <span className="tw-paper-line">DEPARTMENT OF RECORDS</span>
            <span className="tw-paper-secret">SECRET</span>
            <span className="tw-paper-hint">click &amp; start typing…</span>
          </span>
          <span className="tw-carriage"><span className="tw-knob left" /><span className="tw-bar" /><span className="tw-knob right" /></span>
          <span className="tw-body">
            {KEY_ROWS.map((row) => (
              <span className="tw-row" key={row}>
                {row.split('').map((k) => <span className="tw-key" key={k}>{k}</span>)}
              </span>
            ))}
            <span className="tw-space" />
          </span>
        </button>

        <button className="paper-stack right" onClick={onArchive}>
          <span className="sheet s3" /><span className="sheet s2" /><span className="sheet s1 filed-sheet">FILED</span>
          <span className="stack-label">archive · {count} {count === 1 ? 'record' : 'records'}</span>
        </button>

        <div className="mug" aria-hidden="true" />
        <div className="stamp-tool" aria-hidden="true" />
        <div className="phone" aria-hidden="true"><span className="phone-dial" /></div>
      </div>

      <p className="desk-hint">click the blank paper or the typewriter to write · click the pile to open your archive</p>
    </main>
  );
}
