import { afterEach, beforeEach, expect, jest, test } from 'bun:test';
import { Window } from 'happy-dom';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { I18nProvider } from '@/lib/i18n';
import { OpenChamberLogo } from './OpenChamberLogo';

const browser = new Window({ url: 'http://localhost/' });
Object.assign(globalThis, {
  window: browser, document: browser.document, navigator: browser.navigator,
  HTMLElement: browser.HTMLElement, getComputedStyle: browser.getComputedStyle.bind(browser),
  IS_REACT_ACT_ENVIRONMENT: true,
});

let root: Root;
let host: HTMLDivElement;

const render = (element: React.ReactElement) => act(async () => {
  root.render(<I18nProvider>{element}</I18nProvider>);
});
const advance = (ms: number) => act(async () => {
  jest.advanceTimersByTime(ms);
});
// happy-dom varies in how it exposes inline styles; read every channel it may
// have taken so the assertion does not depend on that detail.
const maskOf = (logo: HTMLElement) => [
  logo.style.maskImage,
  logo.style.getPropertyValue('mask-image'),
  logo.getAttribute('style'),
].filter(Boolean).join(' ');
const opacityOf = (logo: HTMLElement) => logo.style.opacity || logo.style.getPropertyValue('opacity');
const logos = () => [...host.querySelectorAll<HTMLElement>('[role="img"]')];

beforeEach(() => {
  jest.useFakeTimers();
  host = document.createElement('div');
  document.body.append(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  jest.useRealTimers();
});

test('a still logo shows the mark at full opacity and keeps it', async () => {
  await render(<OpenChamberLogo />);
  const [logo] = logos();
  expect(logo.getAttribute('aria-label')).toBeTruthy();
  expect(maskOf(logo)).toContain('salifou-mark-mask.png');
  expect(opacityOf(logo)).toBe('1');

  await advance(3000);
  expect(opacityOf(logo)).toBe('1');
});

test('a loading logo pulses once a second through three phases', async () => {
  await render(<OpenChamberLogo isAnimated />);
  const [logo] = logos();
  const seen = [opacityOf(logo)];
  for (let step = 0; step < 3; step += 1) {
    await advance(1000);
    seen.push(opacityOf(logo));
  }
  expect(new Set(seen.slice(0, 3)).size).toBe(3);
  expect(seen[3]).toBe(seen[0]);
});

test('two logos on one page each carry the mark mask', async () => {
  await render(<><OpenChamberLogo /><OpenChamberLogo /></>);
  const rendered = logos();
  expect(rendered).toHaveLength(2);
  for (const logo of rendered) {
    expect(maskOf(logo)).toContain('salifou-mark-mask.png');
  }
});