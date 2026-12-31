import { describe, expect, it } from 'vitest';

import {
  NOTIFICATION_TEXT_BY_LOCALE,
  defaultNotificationTemplates,
  normalizeNotificationLocale,
  notificationTexts,
  withTemplateDefaults,
} from './template-locales.js';

const locales = Object.keys(NOTIFICATION_TEXT_BY_LOCALE);
const textFields = Object.keys(NOTIFICATION_TEXT_BY_LOCALE.en);

describe('notification template locales', () => {
  it('gives every locale the same fields and no empty ones', () => {
    for (const locale of locales) {
      const texts = NOTIFICATION_TEXT_BY_LOCALE[locale];
      expect(Object.keys(texts).sort()).toEqual([...textFields].sort());
      for (const field of textFields) {
        expect(texts[field].trim().length, `${locale}.${field}`).toBeGreaterThan(0);
      }
    }
  });

  it('keeps the notification template variables in every language', () => {
    for (const locale of locales) {
      const texts = NOTIFICATION_TEXT_BY_LOCALE[locale];
      expect(texts.readyTitle, locale).toContain('{agent_name}');
      expect(texts.readyMessage, locale).toContain('{model_name}');
    }
  });

  it('matches a language tag the way a runtime reports it', () => {
    expect(normalizeNotificationLocale('fr-CA')).toBe('fr');
    expect(normalizeNotificationLocale('FR_fr')).toBe('fr');
    expect(normalizeNotificationLocale('ha-NG')).toBe('ha');
    expect(normalizeNotificationLocale('diu')).toBe('diu');
    expect(normalizeNotificationLocale('mos')).toBe('mos');
    expect(normalizeNotificationLocale('en-GB')).toBe('en');
  });

  it('covers every interface language', async () => {
    const { LOCALES } = await import('../../../../ui/src/lib/i18n/runtime.ts');
    expect([...locales].sort()).toEqual([...LOCALES].sort());
  });

  it('falls back to English for a tag it does not know', () => {
    expect(normalizeNotificationLocale('')).toBe('en');
    expect(normalizeNotificationLocale(undefined)).toBe('en');
    expect(normalizeNotificationLocale('xx-YY')).toBe('en');
    expect(notificationTexts('xx-YY')).toBe(NOTIFICATION_TEXT_BY_LOCALE.en);
  });

  it('builds the four templates from the language of the caller', () => {
    const fr = defaultNotificationTemplates('fr');
    expect(fr.completion).toEqual({ title: '{agent_name} est prêt', message: '{model_name} a terminé la tâche' });
    expect(fr.subtask).toEqual(fr.completion);
    expect(fr.error).toEqual({ title: "Erreur d'outil", message: '{last_message}' });
    expect(fr.question).toEqual({ title: 'Entrée nécessaire', message: '{last_message}' });
  });

  it('takes the default for an empty field and keeps the one the user wrote', () => {
    const defaults = defaultNotificationTemplates('de');
    expect(withTemplateDefaults({ title: '', message: '' }, defaults.completion)).toEqual(defaults.completion);
    expect(withTemplateDefaults({ title: 'Fertig', message: '' }, defaults.completion))
      .toEqual({ title: 'Fertig', message: defaults.completion.message });
    expect(withTemplateDefaults({ title: '   ', message: 'Meins' }, defaults.completion))
      .toEqual({ title: defaults.completion.title, message: 'Meins' });
    expect(withTemplateDefaults(undefined, defaults.error)).toEqual(defaults.error);
  });
});

describe('notification defaults match the settings page', () => {
  // Compare the dictionaries the settings page uses with the server defaults.
  const readUiDefaults = async (locale) => {
    const settingsLocale = locale === 'ha' || locale === 'diu' || locale === 'mos' ? 'en' : locale;
    const { settingsDict } = await import(`../../../../ui/src/lib/i18n/messages/${settingsLocale}.settings.ts`);
    const value = (key) => settingsDict[`settings.notifications.page.template.defaults.${key}`];
    return {
      completion: { title: value('completion.title'), message: value('completion.message') },
      subtask: { title: value('subtask.title'), message: value('subtask.message') },
      errorTitle: value('error.title'),
      questionTitle: value('question.title'),
      workDoneLabel: settingsDict['settings.notifications.workDone.label'],
      waitingOnYouLabel: settingsDict['settings.notifications.waitingOnYou.label'],
    };
  };

  it('sends the text the placeholder promises, in every language', async () => {
    for (const locale of Object.keys(NOTIFICATION_TEXT_BY_LOCALE)) {
      const ui = await readUiDefaults(locale);
      const server = defaultNotificationTemplates(locale);
      expect(server.completion, locale).toEqual(ui.completion);
      expect(server.subtask, locale).toEqual(ui.subtask);
      expect(server.error, locale).toEqual({ title: ui.errorTitle, message: '{last_message}' });
      expect(server.question, locale).toEqual({ title: ui.questionTitle, message: '{last_message}' });
      expect(server.workDone.title, locale).toBe(ui.workDoneLabel);
      expect(server.waitingOnYou.title, locale).toBe(ui.waitingOnYouLabel);
    }
  });
});
