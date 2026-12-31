import { describe, expect, test } from 'bun:test';
import { Window } from 'happy-dom';

import { detectInitialLocale, getLocaleDirection, isRightToLeft, LOCALES, LOCALE_STORAGE_KEY, normalizeLocale } from './runtime';

const withWindow = async (run: (win: Window) => Promise<void> | void) => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const win = new Window({ url: 'http://localhost' });
  Object.defineProperty(globalThis, 'window', { value: win, configurable: true });
  try {
    await run(win);
  } finally {
    if (previous) Object.defineProperty(globalThis, 'window', previous);
    else Reflect.deleteProperty(globalThis, 'window');
    void win.happyDOM.close();
  }
};

const browserLanguages = (win: Window, values: string[]) => {
  Object.defineProperty(win.navigator, 'languages', { value: values, configurable: true });
};

describe('i18n runtime', () => {
  test('offers exactly the five fork languages', () => {
    expect([...LOCALES]).toEqual(['en', 'fr', 'ha', 'diu', 'mos']);
  });

  test('detects the first offered browser language and skips the rest', async () => {
    await withWindow((win) => {
      browserLanguages(win, ['ru-RU', 'uk-UA', 'de-DE', 'fr-FR']);
      expect(detectInitialLocale()).toBe('fr');
      browserLanguages(win, ['ha-NG', 'en-GB']);
      expect(detectInitialLocale()).toBe('ha');
      browserLanguages(win, ['dyu']);
      expect(detectInitialLocale()).toBe('diu');
      browserLanguages(win, ['mos']);
      expect(detectInitialLocale()).toBe('mos');
      browserLanguages(win, ['pt-PT', 'fr-CA']);
      expect(detectInitialLocale()).toBe('fr');
      browserLanguages(win, ['ru-RU']);
      expect(detectInitialLocale()).toBe('en');
      browserLanguages(win, []);
      expect(detectInitialLocale()).toBe('en');
    });
  });

  test('resolves the host language and the stored preference through the offered set', async () => {
    await withWindow((win) => {
      browserLanguages(win, ['fr-FR']);
      window.__OPENCHAMBER_HOST_LANGUAGE__ = 'de-DE';
      expect(detectInitialLocale()).toBe('en');
      window.__OPENCHAMBER_HOST_LANGUAGE__ = 'ha';
      expect(detectInitialLocale()).toBe('ha');
      delete window.__OPENCHAMBER_HOST_LANGUAGE__;

      win.localStorage.setItem(LOCALE_STORAGE_KEY, JSON.stringify({ locale: 'ha' }));
      expect(detectInitialLocale()).toBe('ha');

      win.localStorage.setItem(LOCALE_STORAGE_KEY, JSON.stringify({ locale: 'es' }));
      expect(detectInitialLocale()).toBe('fr');

      win.localStorage.setItem(LOCALE_STORAGE_KEY, '{broken');
      expect(detectInitialLocale()).toBe('fr');

      win.localStorage.removeItem(LOCALE_STORAGE_KEY);
      window.__OPENCHAMBER_HOST_LANGUAGE__ = 'unsupported';
      expect(detectInitialLocale()).toBe('en');
    });
  });

  test('retired language tags resolve to English', () => {
    for (const tag of ['ar', 'ar-EG', 'ar_SA', 'he-IL', 'iw', 'iw-IL', 'de', 'de-DE', 'uk', 'es', 'ja', 'ko', 'nl', 'it', 'gl', 'pt-BR', 'zh-CN', 'zh-TW', 'zh-Hant-HK', 'unsupported']) {
      expect(normalizeLocale(tag)).toBe('en');
    }
    expect(normalizeLocale(undefined)).toBe('en');
    expect(normalizeLocale(null)).toBe('en');
  });

  test('offered language tags resolve to themselves', () => {
    expect(normalizeLocale('en')).toBe('en');
    expect(normalizeLocale('en-GB')).toBe('en');
    expect(normalizeLocale('en_US')).toBe('en');
    expect(normalizeLocale('fr')).toBe('fr');
    expect(normalizeLocale('fr-CA')).toBe('fr');
    expect(normalizeLocale('ha')).toBe('ha');
    expect(normalizeLocale('ha-NG')).toBe('ha');
    expect(normalizeLocale('ha_ng')).toBe('ha');
    expect(normalizeLocale('diu')).toBe('diu');
    expect(normalizeLocale('dyu')).toBe('diu');
    expect(normalizeLocale('dyu-CI')).toBe('diu');
    expect(normalizeLocale('mos')).toBe('mos');
  });

  test('Arabic and Hebrew lay the app out right to left and every offered locale left to right', () => {
    expect(getLocaleDirection('ar')).toBe('rtl');
    expect(getLocaleDirection('he')).toBe('rtl');
    for (const locale of LOCALES) {
      expect(getLocaleDirection(locale)).toBe('ltr');
    }
  });

  test('an element takes the direction of its nearest explicit dir', () => {
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
    Object.defineProperty(globalThis, 'document', { value: new Window().document, configurable: true });
    try {
      document.documentElement.setAttribute('dir', 'rtl');
      document.body.innerHTML = '<div id="row"><span id="title" dir="auto">x</span></div><pre dir="ltr"><code id="code">x</code></pre>';
      const element = (id: string) => {
        const found = document.getElementById(id);
        if (!found) throw new Error(`missing #${id}`);
        return found;
      };
      expect(isRightToLeft(element('row'))).toBe(true);
      expect(isRightToLeft(element('title'))).toBe(true);
      expect(isRightToLeft(element('code'))).toBe(false);
      document.documentElement.setAttribute('dir', 'ltr');
      expect(isRightToLeft(element('row'))).toBe(false);
    } finally {
      if (previous) Object.defineProperty(globalThis, 'document', previous);
      else Reflect.deleteProperty(globalThis, 'document');
    }
  });
});