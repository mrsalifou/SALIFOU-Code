import { afterEach, expect, spyOn, test } from 'bun:test';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Window } from 'happy-dom';

import type { RuntimeAPIs } from '@/lib/api/types';
import { registerRuntimeAPIs } from '@/contexts/runtimeAPIRegistry';
import { I18nContext, type I18nContextValue } from '@/lib/i18n/react-context';
import { useSessionTodosStore, type SessionTodo } from '@/stores/useSessionTodosStore';

type CardProps = { sessionId: string | null; directory: string | null; goalObjective: string | null };

const i18nValue: I18nContextValue = {
  locale: 'en',
  direction: 'ltr',
  locales: ['en'],
  setLocale: () => undefined,
  label: (locale) => locale,
  t: (key) => key,
};

const unavailable = (): never => { throw new Error('not used'); };
const runtimeApis = (): RuntimeAPIs => ({
  runtime: { platform: 'web', isDesktop: false, isVSCode: false },
  get terminal() { return unavailable(); }, get git() { return unavailable(); },
  get files() { return unavailable(); }, get settings() { return unavailable(); },
  get notifications() { return unavailable(); },
  get sourceControl() { return unavailable(); },
});

const serveTodos = () => {
  const reads: string[] = [];
  const fetchSpy = spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const url = input instanceof Request ? input.url : String(input);
    const sessionId = decodeURIComponent(/\/api\/session-todos\/([^?]+)/.exec(url)?.[1] ?? '');
    reads.push(sessionId);
    return Response.json({ revision: 5, state: 'ready', todos: [{ content: `fresh ${sessionId}`, status: 'in_progress' }] });
  });
  return { reads, restore: () => fetchSpy.mockRestore() };
};

const settle = () => act(async () => { for (let i = 0; i < 5; i += 1) await Promise.resolve(); });

const mount = async (props: CardProps) => {
  const { GoalTodoCard } = await import('./GoalTodoCard');
  const dom = new Window({ url: 'http://todos.test' });
  const originals = new Map<string, PropertyDescriptor | undefined>();
  for (const [key, value] of Object.entries({ window: dom, document: dom.document, IS_REACT_ACT_ENVIRONMENT: true })) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  }
  const node = document.createElement('div');
  const root = createRoot(node);
  const render = async (next: CardProps) => {
    const nextTree = <I18nContext.Provider value={i18nValue}><GoalTodoCard {...next} /></I18nContext.Provider>;
    await act(async () => root.render(nextTree));
    await settle();
  };
  await render(props);
  return {
    node,
    render,
    unmount: async () => {
      await act(async () => root.unmount());
      for (const [key, descriptor] of originals) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
      }
    },
  };
};

const ready = (todos: SessionTodo[]) => ({ directory: '/repo', state: 'ready' as const, todos, revision: 1, failures: 0 });

afterEach(() => {
  registerRuntimeAPIs(null);
  useSessionTodosStore.getState().reset();
});

test('the card loads its own todos on mount and shows the goal objective as its title', async () => {
  registerRuntimeAPIs(runtimeApis());
  const server = serveTodos();
  const card = await mount({ sessionId: 'ses_1', directory: '/repo', goalObjective: 'Ship the glass card' });
  try {
    expect(server.reads).toEqual(['ses_1']);
    expect(card.node.textContent).toContain('Ship the glass card');
    expect(card.node.textContent).toContain('fresh ses_1');
    expect(card.node.textContent).toContain('chat.goalTodo.inProgress');
  } finally {
    await card.unmount();
    server.restore();
  }
});

test('without an armed goal the card keeps its static title', async () => {
  registerRuntimeAPIs(runtimeApis());
  useSessionTodosStore.setState({ entries: { ses_1: ready([{ content: 'step', status: 'pending' }]) } });
  const card = await mount({ sessionId: 'ses_1', directory: '/repo', goalObjective: null });
  try {
    expect(card.node.textContent).toContain('chat.goalTodo.title');
    expect(card.node.textContent).toContain('step');
  } finally {
    await card.unmount();
  }
});

test('a session without steps renders nothing', async () => {
  registerRuntimeAPIs(runtimeApis());
  const card = await mount({ sessionId: 'ses_1', directory: '/repo', goalObjective: null });
  try {
    expect(card.node.textContent).toBe('');
  } finally {
    await card.unmount();
  }
});

test('minimizing collapses the card to the pill and restoring brings the steps back', async () => {
  registerRuntimeAPIs(runtimeApis());
  useSessionTodosStore.setState({ entries: { ses_1: ready([{ content: 'step one', status: 'pending' }]) } });
  const card = await mount({ sessionId: 'ses_1', directory: '/repo', goalObjective: null });
  try {
    const minimize = [...card.node.querySelectorAll('button')].find((button) => button.getAttribute('aria-label') === 'chat.goalTodo.minimize');
    expect(minimize).toBeTruthy();
    await act(async () => minimize!.dispatchEvent(new window.MouseEvent('click', { bubbles: true })));
    await settle();
    expect(card.node.textContent).toContain('chat.goalTodo.pill');
    expect(card.node.textContent).not.toContain('step one');
    const pill = [...card.node.querySelectorAll('button')].find((button) => button.getAttribute('aria-label') === 'chat.goalTodo.expand');
    await act(async () => pill!.dispatchEvent(new window.MouseEvent('click', { bubbles: true })));
    await settle();
    expect(card.node.textContent).toContain('step one');
  } finally {
    await card.unmount();
  }
});
