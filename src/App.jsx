import { BOXES, COLUMNS, ITEMS, REGIONS } from './data.js';
import CopyCode from './CopyCode.jsx';
import Sidebar from './Sidebar.jsx';
import Tabs from './Tabs.jsx';
import { decode } from './snapshot-code.js';
import { useStored } from './useStored.js';

const ALL = { id: 'all', name: 'All locations', hue: 20, tint: 0.055 };

// Items that start ticked in a browser with no ticks of its own. Optional.
const DEFAULT_FOUND =
  decode(import.meta.env.SILKSONG_SNAPSHOT ?? '', ITEMS.map((item) => item.id)) ?? [];

const byName = (a, b) => a.name.localeCompare(b.name, 'en', { numeric: true });

const colours = ({ hue, tint }) => ({ '--accent': `oklch(0.8 ${tint * 2.4} ${hue})` });

export default function App() {
  const [found, setFound] = useStored('found', DEFAULT_FOUND);
  const [tab, setTab] = useStored('tab', ALL.id);
  const [hideFound, setHideFound] = useStored('hide-found', false);
  const [showAct3, setShowAct3] = useStored('show-act-3', true);
  const [collapsed, setCollapsed] = useStored('collapsed', []);
  const [showDlc, setShowDlc] = useStored('show-dlc', false);

  const isFound = new Set(found);
  const items = ITEMS.filter((item) => (showDlc || !item.dlc) && (showAct3 || !item.act3));

  // Areas with nothing to show, such as the Abyss before Act 3, get no tab.
  const locations = REGIONS.flatMap((region) => region.areas).filter((entry) =>
    items.some((item) => item.area === entry)
  );
  const areas = [ALL, ...locations];
  const area = areas.find(({ id }) => id === tab) ?? ALL;

  const itemsIn = ({ id }) => (id === ALL.id ? items : items.filter((item) => item.area.id === id));
  const countFound = (list) => list.filter((item) => isFound.has(item.id)).length;
  const score = (list) => `${countFound(list)}/${list.length}`;

  // Finished locations get no tab, but stay in the sidebar. Ticking the last item
  // of the open location removes its tab, but leaves the location open.
  const tabbed = areas.filter(
    (entry) => entry === ALL || itemsIn(entry).some((item) => !isFound.has(item.id))
  );

  // What the tabs and the sidebar show for a location.
  const toTab = (entry) => ({ ...entry, score: score(itemsIn(entry)), style: colours(entry) });

  const here = area === ALL ? items.toSorted(byName) : itemsIn(area);
  const isShown = (item) => !hideFound || !isFound.has(item.id);

  const openTab = (id) => {
    setTab(id);
    // If the tabs are stuck to the top, go back to the start of the list.
    const panel = document.getElementById('panel');
    const start = panel.offsetTop - panel.previousElementSibling.offsetHeight;
    window.scrollTo({ top: Math.min(window.scrollY, start), behavior: 'instant' });
  };

  const toggle = (id) =>
    setFound(isFound.has(id) ? found.filter((other) => other !== id) : [...found, id]);

  const renderItem = (item) => (
    <li key={item.id}>
      <label>
        <input type="checkbox" checked={isFound.has(item.id)} onChange={() => toggle(item.id)} />
        <span>
          <span className="name">{item.name}</span>
          <span className="where">{item.where}</span>
        </span>
      </label>
    </li>
  );

  const toggleBox = (box) =>
    setCollapsed(collapsed.includes(box) ? collapsed.filter((other) => other !== box) : [...collapsed, box]);

  // Every box is shown, even empty ones, so they never move.
  const renderBox = (box) => {
    const all = here.filter((item) => item.box === box);
    const list = all.filter(isShown);
    const title = (
      <>
        <span>{BOXES[box]}</span> {all.length > 0 && <span className="score">{score(all)}</span>}
      </>
    );

    // Boxes are long on the All locations tab, so there they can be collapsed.
    const canCollapse = area === ALL;
    const isOpen = !canCollapse || !collapsed.includes(box);

    return (
      <div key={box} className={list.length > 0 ? 'box' : 'box nothing'} role="group" aria-label={BOXES[box]}>
        <h3>
          {canCollapse ? (
            <button aria-expanded={isOpen} onClick={() => toggleBox(box)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
              {title}
            </button>
          ) : (
            title
          )}
        </h3>
        {isOpen && list.length === 0 && <p>{all.length > 0 ? 'All found' : 'None here'}</p>}
        {isOpen && <ul>{list.map(renderItem)}</ul>}
      </div>
    );
  };

  return (
    <div className="app" style={colours(area)}>
      <Sidebar
        all={toTab(ALL)}
        regions={REGIONS.map((region) => ({
          name: region.name,
          entries: region.areas.filter((entry) => locations.includes(entry)).map(toTab),
        })).filter((region) => region.entries.length > 0)}
        value={area.id}
        onChange={openTab}
      />

      <div className="page">
        <header>
          <h1>Silksong to-do</h1>

          <div className="title">
            <h2>{area.name}</h2>
            <p>
              {countFound(here)} of {here.length} found
            </p>
          </div>
          <Thread done={countFound(here)} total={here.length} />

          <div className="options">
            <label>
              <input type="checkbox" checked={hideFound} onChange={() => setHideFound(!hideFound)} />
              Hide found
            </label>
            <label>
              <input type="checkbox" checked={showAct3} onChange={() => setShowAct3(!showAct3)} />
              Act 3
            </label>
            <label>
              <input type="checkbox" checked={showDlc} onChange={() => setShowDlc(!showDlc)} />
              Sea of Sorrow (DLC)
            </label>
            <CopyCode found={found} />
          </div>
        </header>

        <Tabs
          tabs={tabbed.map(toTab)}
          value={area.id}
          onChange={openTab}
        />

        <main id="panel" role="tabpanel" aria-label={area.name}>
          {area === ALL ? (
            <div className="wide">{COLUMNS.flat().map(renderBox)}</div>
          ) : (
            <div className="columns">
              {COLUMNS.map((boxes) => (
                <div key={boxes[0]}>{boxes.map(renderBox)}</div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Progress as a line of stitches, with Hornet's needle at the front.
function Thread({ done, total }) {
  return (
    <div
      className="thread"
      role="progressbar"
      aria-label="Found"
      aria-valuenow={done}
      aria-valuemax={total}
      style={{ '--done': done / total }}
    >
      <svg viewBox="0 0 72 12" aria-hidden="true">
        <circle cx="6" cy="6" r="4" />
        <path d="M10 4.2 72 6 10 7.8z" />
      </svg>
    </div>
  );
}
