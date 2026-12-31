import { useEffect, useRef, useState } from 'react';

// A scrolling row of tabs with arrow buttons, in the style of MUI's.
export default function Tabs({ tabs, value, onChange }) {
  const list = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // A finished location can be open without having a tab.
  const hasTab = tabs.some((tab) => tab.id === value);
  const focusable = hasTab ? value : tabs[0].id;

  const checkEnds = () => {
    const { scrollLeft, scrollWidth, clientWidth } = list.current;
    setAtStart(scrollLeft <= 1);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
  };

  // Every render, as ticks and the DLC option change how wide the row is.
  useEffect(checkEnds);

  useEffect(() => {
    const observer = new ResizeObserver(checkEnds);
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  // Scroll only when the open tab, plus a bit of its neighbours, is out of view.
  useEffect(() => {
    if (!hasTab) return;
    const row = list.current;
    const tab = document.getElementById(`tab-${value}`);
    const margin = Math.max(0, Math.min(80, (row.clientWidth - tab.offsetWidth) / 2));
    const left = tab.offsetLeft - margin;
    const right = tab.offsetLeft + tab.offsetWidth + margin;
    if (left < row.scrollLeft) row.scrollTo({ left });
    else if (right > row.scrollLeft + row.clientWidth) row.scrollTo({ left: right - row.clientWidth });
  }, [value, hasTab]);

  const page = (direction) => list.current.scrollBy({ left: direction * list.current.clientWidth * 0.8 });

  const onKeyDown = (event) => {
    const at = tabs.findIndex((tab) => tab.id === focusable);
    const next = {
      ArrowRight: tabs[at + 1] ?? tabs[0],
      ArrowLeft: tabs[at - 1] ?? tabs.at(-1),
      Home: tabs[0],
      End: tabs.at(-1),
    }[event.key];
    if (!next) return;
    event.preventDefault();
    onChange(next.id);
    document.getElementById(`tab-${next.id}`).focus({ preventScroll: true });
  };

  // The arrow buttons are for the mouse only. The keyboard has the arrow keys.
  const renderArrow = (direction, disabled, path) => (
    <button className="arrow" tabIndex={-1} aria-hidden="true" disabled={disabled} onClick={() => page(direction)}>
      <svg viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </button>
  );

  return (
    <div className="tabs">
      {renderArrow(-1, atStart, 'M15 6l-6 6 6 6')}
      <div ref={list} role="tablist" aria-label="Locations" onKeyDown={onKeyDown} onScroll={checkEnds}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={tab.id === value}
            aria-controls="panel"
            tabIndex={tab.id === focusable ? 0 : -1}
            style={tab.style}
            onClick={() => onChange(tab.id)}
          >
            {tab.name} <span className="score">{tab.score}</span>
          </button>
        ))}
      </div>
      {renderArrow(1, atEnd, 'M9 6l6 6-6 6')}
    </div>
  );
}
