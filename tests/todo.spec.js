import { test, expect } from '@playwright/test';
import { BOXES, ITEMS, REGIONS } from '../src/data.js';
import { decode, encode, hashId, isValid } from '../src/snapshot-code.js';

const base = ITEMS.filter((item) => !item.dlc);
const items = (page) => page.locator('main li');
const openTab = (page, name) => page.getByRole('tab', { name }).click();

test('the base game list has every collectible', () => {
  const totals = {};
  for (const { category } of base) totals[category] = (totals[category] ?? 0) + 1;

  expect(totals).toEqual({
    fleas: 30,
    masks: 20,
    spools: 18,
    silkHearts: 3,
    abilities: 10,
    skills: 6,
    crests: 6,
    tools: 52,
    needle: 4,
    kits: 8,
    lockets: 20,
    craftmetal: 8,
    relics: 21,
    keys: 12,
    hearts: 4,
    mementos: 7,
  });
});

test('every item has its own id and a known box', () => {
  expect(new Set(ITEMS.map((item) => item.id)).size).toBe(ITEMS.length);
  expect(ITEMS.filter((item) => !BOXES[item.box])).toEqual([]);
});

test('each tab shows its own items, and All shows everything', async ({ page }) => {
  await page.goto('/');
  await expect(items(page)).toHaveCount(base.length);

  for (const area of REGIONS.filter((region) => !region.dlc).flatMap((region) => region.areas)) {
    await openTab(page, area.name);
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(area.name);
    await expect(items(page)).toHaveCount(base.filter((item) => item.area.id === area.id).length);
  }
});

test('All locations puts every item in six full-width boxes, from A to Z', async ({ page }) => {
  await page.goto('/');
  for (const [id, title] of Object.entries(BOXES)) {
    const list = base.filter((item) => item.box === id);
    const box = page.getByRole('group', { name: title, exact: true });
    const names = list.map((item) => item.name);
    await expect(box.locator('.name')).toHaveText(names.toSorted((a, b) => a.localeCompare(b, 'en', { numeric: true })));

    // Three columns, read from top to bottom and then left to right.
    const places = await box.locator('li').evaluateAll((rows) =>
      rows.map((row) => {
        const { x, y } = row.getBoundingClientRect();
        return { x, y };
      })
    );
    expect(new Set(places.map(({ x }) => x)).size).toBe(3);
    expect(places).toEqual(places.toSorted((a, b) => a.x - b.x || a.y - b.y));
  }
});

test('boxes on the All tab collapse, and stay collapsed', async ({ page }) => {
  await page.goto('/');
  const shops = page.getByRole('group', { name: 'Shops' });
  const title = shops.getByRole('button', { name: 'Shops' });

  await title.click();
  await expect(title).toHaveAttribute('aria-expanded', 'false');
  await expect(shops.locator('li')).toHaveCount(0);
  await expect(page.getByRole('group', { name: 'Upgrades' }).locator('li').first()).toBeInViewport();

  await page.reload();
  await expect(title).toHaveAttribute('aria-expanded', 'false');

  // Single locations always show everything.
  await openTab(page, 'Moss Grotto');
  await expect(shops.locator('li')).toHaveCount(5);
  await expect(title).toHaveCount(0);

  await openTab(page, /^All/);
  await title.click();
  await expect(shops.locator('li')).toHaveCount(base.filter((item) => item.box === 'shops').length);
});

test('everything sold in a location is in one Shops box', async ({ page }) => {
  await page.goto('/');
  await openTab(page, 'Moss Grotto');
  await expect(page.getByRole('group', { name: 'Shops' }).locator('.name')).toHaveText([
    'Mask Shard',
    'Compass',
    'Magnetite Brooch',
    'Craftmetal',
    'Simple Key',
  ]);
  await expect(page.getByRole('group', { name: 'Tools' }).locator('.name')).toHaveText(["Druid's Eye"]);
});

test('abilities, silk skills and crests share a Power-ups box', async ({ page }) => {
  await page.goto('/');
  await openTab(page, 'Moss Grotto');
  await expect(page.getByRole('group', { name: 'Power-ups' }).locator('.name')).toHaveText([
    'Everbloom',
    'Silkspear',
    'Wanderer Crest',
    'Shaman Crest',
  ]);
});

test('boxes stay in the same place in every location', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const places = () =>
    page.locator('.box').evaluateAll((boxes) =>
      boxes.map((box, i) => {
        const { x, y, width } = box.getBoundingClientRect();
        // The second row's height depends on the box above it.
        return [box.ariaLabel, x, width, i % 2 === 0 ? y : null];
      })
    );

  await openTab(page, 'The Marrow');
  const expected = await places();
  expect(expected.map(([title]) => title)).toEqual(Object.values(BOXES));

  for (const area of REGIONS.filter((region) => !region.dlc).flatMap((region) => region.areas)) {
    await openTab(page, area.name);
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(area.name);
    expect(await places(), area.name).toEqual(expected);
  }
});

test('ticks count on both tabs and survive a reload', async ({ page }) => {
  await page.goto('/');
  await openTab(page, 'Greymoor');
  await page.getByRole('checkbox', { name: 'Kratt' }).check();
  await expect(page.getByRole('tab', { name: 'Greymoor' })).toContainText('1/');

  await page.reload();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Greymoor');
  await expect(page.getByRole('checkbox', { name: 'Kratt' })).toBeChecked();

  await openTab(page, /^All/);
  await expect(page.getByText(`1 of ${base.length} found`)).toBeVisible();
  await page.getByRole('checkbox', { name: 'Kratt' }).uncheck();
  await expect(page.getByText(`0 of ${base.length} found`)).toBeVisible();
});

test('a second window picks up new ticks', async ({ page, context }) => {
  await page.goto('/');
  const other = await context.newPage();
  await other.goto('/');

  await page.getByRole('checkbox', { name: 'Kratt' }).check();
  await expect(other.getByRole('checkbox', { name: 'Kratt' })).toBeChecked();
});

test('hiding found items leaves the rest, then says all found', async ({ page }) => {
  await page.goto('/');
  await openTab(page, 'Cogwork Core');
  await page.getByLabel('Hide found').check();

  await items(page).first().getByRole('checkbox').click();
  await expect(items(page)).toHaveCount(1);
  await items(page).first().getByRole('checkbox').click();
  await expect(items(page)).toHaveCount(0);
  await expect(page.getByText('All found').first()).toBeVisible();
});

test('a finished location loses its tab at once, but stays open and in the sidebar', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const tab = page.getByRole('tab', { name: 'Cogwork Core' });
  await openTab(page, 'Cogwork Core');
  for (const box of await items(page).getByRole('checkbox').all()) await box.check();
  await expect(tab).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Cogwork Core');

  // The arrow keys still work with no tab selected.
  await page.getByRole('tab', { name: /^All/ }).press('ArrowRight');
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Moss Grotto and Bone Bottom');

  // The sidebar still opens it, and unticking an item brings the tab back.
  await page.getByRole('navigation', { name: 'Location list' }).getByRole('button', { name: 'Cogwork Core' }).click();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Cogwork Core');
  await expect(tab).toHaveCount(0);
  await items(page).first().getByRole('checkbox').uncheck();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  await expect(tab).toBeInViewport();
});

test('Sea of Sorrow is hidden until it is turned on', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('tab', { name: 'Pharloom Bay' })).toHaveCount(0);

  await page.getByLabel('Sea of Sorrow').check();
  await expect(items(page)).toHaveCount(ITEMS.length);
  await openTab(page, 'Pharloom Bay');

  await page.getByLabel('Sea of Sorrow').uncheck();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('All locations');
});

test('turning off Act 3 hides its items and empty locations', async ({ page }) => {
  const early = base.filter((item) => !item.act3);
  expect(base.length - early.length).toBe(26);

  await page.goto('/');
  await expect(page.getByLabel('Act 3', { exact: true })).toBeChecked();
  await openTab(page, 'The Abyss');

  await page.getByLabel('Act 3', { exact: true }).uncheck();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('All locations');
  await expect(items(page)).toHaveCount(early.length);
  await expect(page.getByRole('tab', { name: 'The Abyss' })).toHaveCount(0);

  await page.reload();
  await expect(items(page)).toHaveCount(early.length);
});

test('the sidebar opens locations and matches the tabs', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const sidebar = page.getByRole('navigation', { name: 'Location list' });
  await expect(sidebar.getByRole('button')).toHaveCount(await page.getByRole('tab').count());

  await sidebar.getByRole('button', { name: 'Greymoor' }).click();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Greymoor');
  await expect(page.getByRole('tab', { name: 'Greymoor' })).toHaveAttribute('aria-selected', 'true');

  await openTab(page, 'Bellhart');
  await expect(sidebar.locator('[aria-current]')).toContainText('Bellhart');

  await page.getByRole('tab', { name: 'Bellhart' }).press('End');
  await expect(sidebar.locator('[aria-current]')).toBeInViewport();

  await page.setViewportSize({ width: 768, height: 1024 });
  await expect(sidebar).toBeHidden();
});

test('a snapshot code gives back the same ticks', () => {
  const ids = ITEMS.map((item) => item.id);
  expect(new Set(ids.map(hashId)).size, 'two items share a hash').toBe(ids.length);

  for (const some of [[], ids.slice(0, 1), ids.filter((_, i) => i % 3 === 0), ids]) {
    expect(decode(encode(some), ids)).toEqual(some);
  }
  expect(encode([ids[1], ids[0]])).toBe(encode([ids[0], ids[1]]));

  const code = encode(ids.slice(0, 5));
  for (const bad of ['', 'nonsense', code.slice(0, -4), code.slice(0, -1), `${code}AAAA`, `${code}\nX=1`]) {
    expect(isValid(bad), bad).toBe(false);
  }
});

test('SILKSONG_SNAPSHOT sets the default ticks, and later ticks win', async ({ page }) => {
  const kratt = ITEMS.find((item) => item.name === 'Kratt').id;
  // Vite puts the value in the page's code, so change it there.
  await page.route('**/src/App.jsx*', async (route) => {
    const response = await route.fetch();
    const code = await response.text();
    const changed = code.replace(/("SILKSONG_SNAPSHOT":\s*)""/, `$1"${encode([kratt])}"`);
    expect(changed).not.toBe(code);
    await route.fulfill({ response, body: changed });
  });

  await page.goto('/');
  await expect(page.getByRole('checkbox', { name: 'Kratt' })).toBeChecked();
  await expect(page.getByText(`1 of ${base.length} found`)).toBeVisible();

  await page.getByRole('checkbox', { name: 'Kratt' }).uncheck();
  await page.reload();
  await expect(page.getByText(`0 of ${base.length} found`)).toBeVisible();
});

test('the copy button copies the code for the current ticks', async ({ page }) => {
  // A stand-in clipboard, so that the tests leave the real one alone.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          if (window.blocked) throw new Error('blocked');
          window.clip = text;
        },
      },
    });
  });
  await page.goto('/');
  await page.getByRole('checkbox', { name: 'Kratt' }).check();
  await page.getByRole('button', { name: 'Copy tick code' }).click();
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();

  const code = encode([ITEMS.find((item) => item.name === 'Kratt').id]);
  expect(await page.evaluate(() => window.clip)).toBe(code);

  // Another tick makes that copy out of date.
  await page.getByRole('checkbox', { name: 'Craw Lake' }).check();
  await expect(page.getByRole('button', { name: 'Copy tick code' })).toBeVisible();

  // With no clipboard, the code is shown instead.
  await page.evaluate(() => (window.blocked = true));
  const shown = page.waitForEvent('dialog').then(async (dialog) => {
    const text = dialog.defaultValue();
    await dialog.dismiss();
    return text;
  });
  await page.getByRole('button', { name: 'Copy tick code' }).click();
  expect(isValid(await shown)).toBe(true);
});

test('arrow keys move between tabs', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: /^All/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Moss Grotto' })).toBeFocused();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Moss Grotto and Bone Bottom');
});

test('the tabs sit under the options, and stay in view when scrolling', async ({ page }) => {
  await page.goto('/');
  const top = async (locator) => (await locator.boundingBox()).y;
  const tabs = page.getByRole('tablist');
  expect(await top(tabs)).toBeGreaterThan(await top(page.getByLabel('Hide found')));

  await page.evaluate(() => window.scrollTo(0, 5000));
  await expect.poll(() => top(tabs)).toBeLessThan(5);
  await openTab(page, 'Greymoor');
  await expect(items(page).first()).toBeInViewport();
});

test('the arrow buttons scroll the tabs', async ({ page }) => {
  await page.goto('/');
  const [back, forward] = [page.locator('.arrow').first(), page.locator('.arrow').last()];
  await expect(back).toBeDisabled();
  await expect(page.getByRole('tab', { name: 'The Marrow' })).toBeInViewport();

  await forward.click();
  await expect(back).toBeEnabled();
  await expect(page.getByRole('tab', { name: /^All/ })).not.toBeInViewport();
});

for (const [name, viewport] of Object.entries({
  phone: { width: 390, height: 844 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 },
})) {
  test(`fits a ${name} screen`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');

    await openTab(page, 'Deep Docks');
    await expect(page.getByRole('heading', { level: 2 })).toHaveText('Deep Docks');

    const box = await page.locator('.tabs').boundingBox();
    expect(box.x, 'tabs have a margin').toBeGreaterThan(10);
    expect(box.x + box.width).toBeLessThan(viewport.width - 10);

    const sideways = await page
      .locator('html')
      .evaluate((html) => html.scrollWidth - html.clientWidth);
    expect(sideways, 'page scrolls sideways').toBeLessThanOrEqual(0);
  });
}
