const SHORTCUTS = [
  { keys: 'Space', action: 'Play or pause' },
  { keys: 'Left, Right', action: 'Seek 5 seconds' },
  { keys: 'M', action: 'Mute' },
  { keys: 'Esc', action: 'Close this panel' },
];

export function ShortcutLegend() {
  return (
    <dl className="border-hairline text-mute grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t pt-5">
      {SHORTCUTS.map(({ keys, action }) => (
        <div key={keys} className="contents">
          <dt className="timecode text-ink leading-5">{keys}</dt>
          <dd>{action}</dd>
        </div>
      ))}
    </dl>
  );
}
