import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/i18n';

type Course = {
    id: number;
    target_language_code: string;
    level: string;
    title_translations: Record<string, string>;
    description_translations: Record<string, string> | null;
};

type Lesson = {
    id: number;
    order: number;
    title_translations: Record<string, string>;
    summary_translations: Record<string, string> | null;
};

export default function LearningCourse() {
    const { props } = usePage();
    const { locale } = useI18n();
    const course = props.course as Course;
    const lessons = (props.lessons ?? []) as Lesson[];

    const textOf = (t: Record<string, string> | null) =>
        (t ?? {})[locale] ?? (t ?? {}).en ?? '';

    return (
        <AppLayout title="Learn - Course">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex items-center gap-4">
                    <Link
                        href="/learn"
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            {course.target_language_code} · {course.level}
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight">
                            {textOf(course.title_translations)}
                        </h1>
                        {course.description_translations ? (
                            <p className="text-muted-foreground mt-2">
                                {textOf(course.description_translations)}
                            </p>
                        ) : null}
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                    <div className="border-b border-border px-6 py-4">
                        <h2 className="font-semibold">Lessons</h2>
                    </div>
                    <div className="divide-y divide-border">
                        {lessons.length === 0 ? (
                            <div className="p-10 text-center text-muted-foreground">
                                No lessons yet.
                            </div>
                        ) : (
                            lessons.map((lesson) => (
                                <Link
                                    key={lesson.id}
                                    href={`/learn/lessons/${lesson.id}`}
                                    className="flex items-start justify-between gap-6 px-6 py-5 hover:bg-muted/30 transition-colors"
                                >
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                            Lesson {lesson.order}
                                        </p>
                                        <p className="mt-1 font-semibold truncate">
                                            {textOf(lesson.title_translations)}
                                        </p>
                                        {lesson.summary_translations ? (
                                            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                                                {textOf(
                                                    lesson.summary_translations,
                                                )}
                                            </p>
                                        ) : null}
                                    </div>
                                    <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

