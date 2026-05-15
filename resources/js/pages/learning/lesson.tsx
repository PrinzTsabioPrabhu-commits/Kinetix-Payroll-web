import React, { useMemo, useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, ChevronRight, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/i18n';

type Exercise = {
    id: number;
    type: string;
    prompt_translations: Record<string, string>;
    choices_translations: Record<string, string[]> | null;
    answer_key: any;
};

type Module = {
    id: number;
    type: string;
    order: number;
    title_translations: Record<string, string>;
    exercises: Exercise[];
};

type Lesson = {
    id: number;
    course: { id: number; target_language_code: string; level: string };
    title_translations: Record<string, string>;
    modules: Module[];
};

export default function LearningLesson() {
    const { props } = usePage();
    const { locale } = useI18n();
    const lesson = props.lesson as Lesson;
    const attemptedExerciseIds = (props.attemptedExerciseIds ??
        []) as number[];

    const exercises = useMemo(() => {
        const flat: Array<{ module: Module; exercise: Exercise }> = [];
        for (const module of lesson.modules ?? []) {
            for (const exercise of module.exercises ?? []) {
                flat.push({ module, exercise });
            }
        }
        return flat;
    }, [lesson.modules]);

    const firstUnattemptedIndex = useMemo(() => {
        const attempted = new Set(attemptedExerciseIds);
        const idx = exercises.findIndex((x) => !attempted.has(x.exercise.id));
        return idx === -1 ? 0 : idx;
    }, [attemptedExerciseIds, exercises]);

    const [index, setIndex] = useState(firstUnattemptedIndex);
    const [reveal, setReveal] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [busy, setBusy] = useState(false);

    const current = exercises[index];
    const isDone = !current;
    const attemptedSet = useMemo(
        () => new Set(attemptedExerciseIds),
        [attemptedExerciseIds],
    );

    const textOf = (t: Record<string, any> | null | undefined) =>
        (t ?? {})[locale] ?? (t ?? {}).en ?? '';

    const submitAttempt = async (
        exercise: Exercise,
        payload: Record<string, any>,
    ) => {
        setBusy(true);
        try {
            router.post(`/learn/exercises/${exercise.id}/attempt`, payload, {
                preserveScroll: true,
                onFinish: () => setBusy(false),
                onSuccess: () => {
                    const next = Math.min(index + 1, exercises.length);
                    setReveal(false);
                    setSelectedIndex(null);
                    setIndex(next);
                },
            });
        } catch {
            setBusy(false);
        }
    };

    if (isDone) {
        return (
            <AppLayout title="Learn - Lesson">
                <div className="max-w-3xl mx-auto space-y-6">
                    <div className="flex items-center gap-4">
                        <Link
                            href={`/learn/courses/${lesson.course.id}`}
                            className="p-2 hover:bg-muted rounded-xl transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">
                                {textOf(lesson.title_translations)}
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                No exercises in this lesson yet.
                            </p>
                        </div>
                    </div>
                </div>
            </AppLayout>
        );
    }

    const { module, exercise } = current;
    const alreadyAttempted = attemptedSet.has(exercise.id);
    const prompt = textOf(exercise.prompt_translations);

    const answerTranslations =
        exercise.answer_key?.answer_translations ?? null;
    const answer = answerTranslations ? textOf(answerTranslations) : '';

    const choices = exercise.choices_translations
        ? (exercise.choices_translations[locale] ??
              exercise.choices_translations.en ??
              []) ?? []
        : [];

    return (
        <AppLayout title="Learn - Lesson">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href={`/learn/courses/${lesson.course.id}`}
                            className="p-2 hover:bg-muted rounded-xl transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                {module.type} · {index + 1}/{exercises.length}
                            </p>
                            <h1 className="text-2xl font-bold tracking-tight">
                                {textOf(lesson.title_translations)}
                            </h1>
                        </div>
                    </div>
                    <Link
                        href="/learn/progress"
                        className="rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                    >
                        Progress
                    </Link>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            {module.type} · Exercise #{exercise.id}
                        </p>
                        <h2 className="mt-2 text-xl font-semibold">
                            {textOf(module.title_translations)}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-border bg-background p-6">
                        <p className="text-sm font-semibold text-muted-foreground">
                            Prompt
                        </p>
                        <p className="mt-2 text-lg leading-relaxed">
                            {prompt}
                        </p>
                    </div>

                    {exercise.type === 'mcq' ? (
                        <div className="space-y-3">
                            <p className="text-sm font-semibold text-muted-foreground">
                                Choose one
                            </p>
                            <div className="grid grid-cols-1 gap-3">
                                {choices.map((choice, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        disabled={busy || alreadyAttempted}
                                        onClick={() => setSelectedIndex(i)}
                                        className={cn(
                                            'w-full text-left rounded-xl border px-4 py-3 text-sm font-medium transition-colors',
                                            selectedIndex === i
                                                ? 'border-primary bg-primary/5'
                                                : 'border-border hover:bg-muted/30',
                                            alreadyAttempted
                                                ? 'opacity-60'
                                                : '',
                                        )}
                                    >
                                        {choice}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <p className="text-sm font-semibold text-muted-foreground">
                                Answer
                            </p>
                            <div className="rounded-2xl border border-border bg-background p-6">
                                {reveal ? (
                                    <p className="text-lg font-semibold">
                                        {answer || '—'}
                                    </p>
                                ) : (
                                    <button
                                        type="button"
                                        className="rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                                        onClick={() => setReveal(true)}
                                        disabled={alreadyAttempted}
                                    >
                                        Reveal
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                        <div className="text-sm text-muted-foreground">
                            {alreadyAttempted ? (
                                <span className="inline-flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4" />
                                    Already attempted
                                </span>
                            ) : null}
                        </div>

                        <div className="flex items-center gap-2 justify-end">
                            {exercise.type === 'mcq' ? (
                                <button
                                    type="button"
                                    disabled={
                                        busy ||
                                        alreadyAttempted ||
                                        selectedIndex === null
                                    }
                                    onClick={() =>
                                        submitAttempt(exercise, {
                                            selected_index: selectedIndex,
                                        })
                                    }
                                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50"
                                >
                                    Submit
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        disabled={
                                            busy ||
                                            alreadyAttempted ||
                                            !reveal
                                        }
                                        onClick={() =>
                                            submitAttempt(exercise, {
                                                is_correct: false,
                                            })
                                        }
                                        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                                    >
                                        <XCircle className="h-4 w-4" />
                                        Missed
                                    </button>
                                    <button
                                        type="button"
                                        disabled={
                                            busy ||
                                            alreadyAttempted ||
                                            !reveal
                                        }
                                        onClick={() =>
                                            submitAttempt(exercise, {
                                                is_correct: true,
                                            })
                                        }
                                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50"
                                    >
                                        <CheckCircle2 className="h-4 w-4" />
                                        Got it
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

