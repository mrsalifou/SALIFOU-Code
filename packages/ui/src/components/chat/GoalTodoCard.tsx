import React from 'react';

import { Icon } from '@/components/icon/Icon';
import { useI18n } from '@/lib/i18n';
import { useSessionTodos, type SessionTodo } from '@/stores/useSessionTodosStore';
import { cn } from '@/lib/utils';
import { useLoadSessionTodos } from './work-status/useLoadSessionTodos';
import { TODO_STATUS_ICON } from './todoStatus';

const STATUS_RANK = {
    in_progress: 0,
    pending: 1,
    completed: 2,
    cancelled: 3,
} satisfies Record<SessionTodo['status'], number>;

type Props = {
    sessionId: string | null;
    directory: string | null;
    goalObjective: string | null;
};

export const GoalTodoCard: React.FC<Props> = ({ sessionId, directory, goalObjective }) => {
    const { t } = useI18n();
    const todos = useSessionTodos(sessionId);
    const [minimized, setMinimized] = React.useState(false);
    useLoadSessionTodos(sessionId, directory, true);

    const visibleTodos = React.useMemo(
        () => todos
            .filter((todo) => todo.status !== 'cancelled')
            .slice()
            .sort((left, right) => STATUS_RANK[left.status] - STATUS_RANK[right.status]),
        [todos],
    );

    if (visibleTodos.length === 0) return null;

    const doneCount = visibleTodos.filter((todo) => todo.status === 'completed').length;
    const allDone = doneCount === visibleTodos.length;
    const summary = `${doneCount}/${visibleTodos.length}`;
    const objective = goalObjective?.trim() ? goalObjective.trim() : null;
    const glassClass = 'rounded-[var(--oc-radius-panel)] border border-edge-muted bg-[color-mix(in_srgb,var(--oc-glass-surface)_85%,transparent)] shadow-[var(--oc-elevation-floating)] backdrop-blur-[var(--oc-glass-blur)]';

    if (minimized) {
        return (
            <div className="pointer-events-none absolute inset-e-3 top-2 z-30 flex justify-end">
                <button
                    type="button"
                    onClick={() => setMinimized(false)}
                    aria-label={t('chat.goalTodo.expand')}
                    className={cn('pointer-events-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold', glassClass)}
                >
                    <Icon name="list-check-2" className="size-3.5" style={{ color: 'var(--status-info)' }} />
                    <span>{t('chat.goalTodo.pill')}</span>
                    <span className="font-mono opacity-70">{summary}</span>
                </button>
            </div>
        );
    }

    return (
        <div className="pointer-events-none absolute inset-e-3 top-2 z-30 flex justify-end">
            <section
                aria-label={t('chat.goalTodo.aria')}
                className={cn('pointer-events-auto w-[min(320px,calc(100vw-2rem))] overflow-hidden', glassClass)}
            >
                <header className="flex items-start gap-1.5 px-3 pb-1.5 pt-2.5">
                    <span
                        dir="auto"
                        className={cn(
                            'min-w-0 flex-1 py-0.5 text-[0.8125rem] font-bold leading-snug',
                            objective ? 'line-clamp-2' : 'truncate',
                        )}
                    >
                        {objective ?? t('chat.goalTodo.title')}
                    </span>
                    <span
                        className={cn(
                            'shrink-0 rounded-full px-2 py-0.5 text-[0.66rem] font-bold',
                            allDone
                                ? 'bg-[color-mix(in_srgb,var(--status-success)_15%,transparent)] text-[var(--status-success)]'
                                : 'bg-[color-mix(in_srgb,var(--status-info)_15%,transparent)] text-[var(--status-info)]',
                        )}
                    >
                        {allDone ? t('chat.goalTodo.complete') : t('chat.goalTodo.inProgress')}
                    </span>
                    <span className="shrink-0 font-mono text-[0.66rem] opacity-60">{summary}</span>
                    <button
                        type="button"
                        onClick={() => setMinimized(true)}
                        aria-label={t('chat.goalTodo.minimize')}
                        className="shrink-0 rounded-md p-1 opacity-60 transition-opacity hover:opacity-100"
                    >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </button>
                </header>
                <ul className="flex flex-col gap-0.5 px-2 pb-2">
                    {visibleTodos.map((todo, index) => {
                        const done = todo.status === 'completed';
                        const icon = TODO_STATUS_ICON[todo.status];
                        return (
                            <li key={`${index}-${todo.content}`} className="flex items-start gap-2 rounded-lg px-1.5 py-1">
                                <span className="mt-px flex size-4 shrink-0 items-center justify-center">
                                    <Icon name={icon.name} className="size-3.5" style={icon.color ? { color: icon.color } : undefined} />
                                </span>
                                <span
                                    dir="auto"
                                    className={cn(
                                        'text-[0.78rem] leading-snug',
                                        done && 'text-[var(--surface-muted-foreground)] line-through',
                                        todo.status === 'in_progress' && 'font-semibold',
                                    )}
                                >
                                    {todo.content}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
};