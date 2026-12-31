
const en = {
  readyTitle: '{agent_name} is ready',
  readyMessage: '{model_name} completed the task',
  errorTitle: 'Tool error',
  errorBody: 'An error occurred',
  questionTitle: 'Input needed',
  questionBody: 'Agent is waiting for your response',
  permissionTitle: 'Permission required',
  permissionBody: 'Agent is waiting for your approval',
  planModeTitle: 'Switch to plan mode',
  buildModeTitle: 'Switch to build mode',
  reviewCleanTitle: 'Review finished',
  reviewCleanBody: 'No findings left',
  reviewDisputedTitle: 'Review needs your decision',
  reviewDisputedBody: 'Some findings are still disputed',
  reviewLimitTitle: 'Review stopped after five rounds',
  reviewLimitBody: 'Findings are still open',
  reviewFailedTitle: 'Review failed',
  goalCompleteTitle: 'Goal complete',
  goalBudgetTitle: 'Goal budget reached',
  goalBlockedTitle: 'Goal blocked',
  shareAnswerTitle: '{label} answered “{title}”',
  shareAnswersTitle: '{count} answers to shared pages',
};

const fr = {
  readyTitle: '{agent_name} est prêt',
  readyMessage: '{model_name} a terminé la tâche',
  errorTitle: "Erreur d'outil",
  errorBody: 'Une erreur est survenue',
  questionTitle: 'Entrée nécessaire',
  questionBody: "L'agent attend votre réponse",
  permissionTitle: 'Autorisation requise',
  permissionBody: "L'agent attend votre autorisation",
  planModeTitle: 'Passer en mode plan',
  buildModeTitle: 'Passer en mode build',
  reviewCleanTitle: 'Revue terminée',
  reviewCleanBody: 'Plus aucun point en suspens',
  reviewDisputedTitle: 'La revue attend ta décision',
  reviewDisputedBody: 'Certains points restent contestés',
  reviewLimitTitle: 'Revue arrêtée après cinq tours',
  reviewLimitBody: 'Des points restent ouverts',
  reviewFailedTitle: 'La revue a échoué',
  goalCompleteTitle: 'Objectif terminé',
  goalBudgetTitle: "Budget de l'objectif atteint",
  goalBlockedTitle: 'Objectif bloqué',
  shareAnswerTitle: '{label} a répondu à « {title} »',
  shareAnswersTitle: '{count} réponses aux pages partagées',
};

export const NOTIFICATION_TEXT_BY_LOCALE = {
  en,
  fr,
  ha: en,
  diu: en,
  mos: en,
};

const DEFAULT_NOTIFICATION_LOCALE = 'en';

const EN_TURN_TITLES = { workDone: 'Work looks done', waitingOnYou: 'Waiting on you' };

const TURN_NOTIFICATION_TITLES = {
  en: EN_TURN_TITLES,
  fr: { workDone: 'Le travail semble terminé', waitingOnYou: 'L’agent attend votre réponse' },
  ha: EN_TURN_TITLES,
  diu: EN_TURN_TITLES,
  mos: EN_TURN_TITLES,
} satisfies Record<keyof typeof NOTIFICATION_TEXT_BY_LOCALE, { workDone: string; waitingOnYou: string }>;

const isNotificationLocale = (value: string): value is keyof typeof NOTIFICATION_TEXT_BY_LOCALE =>
  Object.hasOwn(NOTIFICATION_TEXT_BY_LOCALE, value);

export function normalizeNotificationLocale(value: string | null | undefined) {
  const requested = value?.trim?.();
  if (!requested) return DEFAULT_NOTIFICATION_LOCALE;
  if (isNotificationLocale(requested)) return requested;

  const normalized = requested.toLowerCase().replace(/_/g, '-');
  const tags = Object.keys(NOTIFICATION_TEXT_BY_LOCALE).filter(isNotificationLocale);
  const exact = tags.find((tag) => tag.toLowerCase() === normalized);
  if (exact) return exact;
  const regional = tags.find((tag) => normalized.startsWith(`${tag.toLowerCase()}-`));
  if (regional) return regional;
  const base = normalized.split('-')[0];
  return tags.find((tag) => tag.toLowerCase() === base) ?? DEFAULT_NOTIFICATION_LOCALE;
}

export function notificationTexts(locale: string | null | undefined) {
  return NOTIFICATION_TEXT_BY_LOCALE[normalizeNotificationLocale(locale)];
}

export function defaultNotificationTemplates(locale: string | null | undefined) {
  const texts = notificationTexts(locale);
  const turnTitles = TURN_NOTIFICATION_TITLES[normalizeNotificationLocale(locale)];
  return {
    completion: { title: texts.readyTitle, message: texts.readyMessage },
    error: { title: texts.errorTitle, message: '{last_message}' },
    question: { title: texts.questionTitle, message: '{last_message}' },
    subtask: { title: texts.readyTitle, message: texts.readyMessage },
    workDone: { title: turnTitles.workDone, message: '{last_message}' },
    waitingOnYou: { title: turnTitles.waitingOnYou, message: '{last_message}' },
  };
}

export function renderNotificationText(template: string, variables: { [key: string]: string | number | null | undefined }) {
  return template.replace(/\{(\w+)\}/g, (_match, key) => {
    const value = variables[key];
    if (value === undefined || value === null) return '';
    return String(value);
  });
}

export interface NotificationTemplate {
  title: string;
  message: string;
}

export function withTemplateDefaults(entry: Partial<NotificationTemplate> | null | undefined, defaults: NotificationTemplate) {
  const pick = (candidate: string | null | undefined, fallback: string) => (candidate?.trim?.() ? candidate : fallback);
  return {
    title: pick(entry?.title, defaults.title),
    message: pick(entry?.message, defaults.message),
  };
}
