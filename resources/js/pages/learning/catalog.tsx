import React, { useMemo, useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useI18n } from '@/i18n';

type Language = {
    code: string;
    name_translations: Record<string, string>;
};

type Course = {
    id: number;
    target_language_code: string;
    level: string;
    title_translations: Record<string, string>;
    description_translations: Record<string, string> | null;
    lessons_count: number;
};

export default function LearningCatalog() {
    const { props } = usePage();
    const { locale } = useI18n();
    const languages = (props.languages ?? []) as Language[];
    const courses = (props.courses ?? []) as Course[];
    const [target, setTarget] = useState<string>('all');

    const filtered = useMemo(() => {
        if (target === 'all') {
            return courses;
        }
        return courses.filter((c) => c.target_language_code === target);
    }, [courses, target]);

    const titleOf = (t: Record<string, string>) => t?.[locale] ?? t?.en ?? '';

    return (
        <AppLayout title="Learn">
            <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Learn
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Choose a target language and start a leveled course.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link
                            href="/learn/recommendations"
                            className="rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                        >
                            Recommendations
                        </Link>
                        <Link
                            href="/learn/progress"
                            className="rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                        >
                            Progress
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="sm:max-w-xs w-full">
                        <label className="text-sm font-medium">
                            Target language
                        </label>
                        <select
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                        >
                            <option value="all">All</option>
                            {languages.map((l) => (
                                <option key={l.code} value={l.code}>
                                    {l.code}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filtered.map((course) => (
                        <Link
                            key={course.id}
                            href={`/learn/courses/${course.id}`}
                            className="group rounded-2xl border border-border bg-card p-6 shadow-sm hover:bg-muted/20 transition-colors"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                        {course.target_language_code} ·{' '}
                                        {course.level} · {course.lessons_count}{' '}
                                        lessons
                                    </p>
                                    <h2 className="mt-2 text-xl font-semibold tracking-tight">
                                        {titleOf(course.title_translations)}
                                    </h2>
                                    {course.description_translations ? (
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            {titleOf(
                                                course.description_translations,
                                            )}
                                        </p>
                                    ) : null}
                                </div>
                                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                            </div>
                        </Link>
                    ))}
                    {filtered.length === 0 ? (
                        <div className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground">
                            No courses found.
                        </div>
                    ) : null}
                </div>
            </div>
        </AppLayout>
    );
}

