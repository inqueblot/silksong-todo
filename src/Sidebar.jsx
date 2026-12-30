import { useEffect, useRef } from 'react';

// Every location in one list, grouped by region. It does the same as the tabs,
// and is only shown on wide screens.
export default function Sidebar({ all, regions, value, onChange }) {
  const list = useRef(null);

  // The list scrolls on its own, so keep the open location in view.
  useEffect(() => {
    const nav = list.current;
    const item = nav.querySelector('[aria-current]');
    const top = item.offsetTop - 40;
    const bottom = item.offsetTop + item.offsetHeight + 40;
    if (top < nav.scrollTop) nav.scrollTop = top;
    else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight;
  }, [value]);

  const renderItem = (entry) => (
    <li key={entry.id}>
      <button
        aria-current={entry.id === value ? 'true' : undefined}
        style={entry.style}
        onClick={() => onChange(entry.id)}
      >
        <span className="dot" />
        <span>{entry.name}</span>
        <span className="score">{entry.score}</span>
      </button>
    </li>
  );

  return (
    <nav ref={list} className="sidebar" aria-label="Location list">
      <ul>{renderItem(all)}</ul>
      {regions.map((region) => (
        <div key={region.name}>
          <p>{region.name}</p>
          <ul>{region.entries.map(renderItem)}</ul>
        </div>
      ))}
    </nav>
  );
}
