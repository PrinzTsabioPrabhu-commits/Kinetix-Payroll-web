import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Plus, Settings2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/i18n';

type Course = {
    id: number;
    level: string;
    target_language_code: string;
    title_translations: Record<string, string>;
};

type Lesson = {
    id: number;
    order: number;
    title_translations: Record<string, string>;
    is_published: boolean;
};

export default function AdminLessonsIndex() {
    const { props } = usePage();
    const { locale } = useI18n();
    const course = props.course as Course;
    const lessons = (props.lessons ?? []) as Lesson[];

    const titleOf = (translations: Record<string, string>) =>
        translations?.[locale] ?? translations?.en ?? '';

    return (
        <AppLayout title="Admin - Lessons">
            <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/courses"
                            className="p-2 hover:bg-muted rounded-xl transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">
                                Lessons
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                {titleOf(course.title_translations)} ·{' '}
                                {course.target_language_code} · {course.level}
                            </p>
                        </div>
                    </div>
                    <Link
                        href={`/admin/courses/${course.id}/lessons/create`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 active:scale-95"
                    >
                        <Plus className="h-4 w-4" />
                        New Lesson
                    </Link>
                </div>

                <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-muted/50 border-b border-border">
                                <tr>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">
                                        Order
                                    </th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">
                                        Title
                                    </th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground text-right">
                                        Status
                                    </th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {lessons.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="text-center py-10 text-muted-foreground"
                                        >
                                            No lessons yet.
                                        </td>
                                    </tr>
                                ) : (
                                    lessons.map((lesson) => (
                                        <tr
                                            key={lesson.id}
                                            className="hover:bg-muted/30 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-muted-foreground">
                                                {lesson.order}
                                            </td>
                                            <td className="px-6 py-4 font-medium">
                                                {titleOf(
                                                    lesson.title_translations,
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <span
                                                    className={cn(
                                                        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide',
                                                        lesson.is_published
                                                            ? 'bg-emerald-500/10 text-emerald-600'
                                                            : 'bg-amber-500/10 text-amber-600',
                                                    )}
                                                >
                                                    {lesson.is_published
                                                        ? 'Published'
                                                        : 'Draft'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <Link
                                                        href={`/admin/lessons/${lesson.id}/modules`}
                                                        className="h-9 w-9 rounded-lg border border-border bg-card text-muted-foreground flex items-center justify-center hover:bg-muted transition-colors"
                                                        title="Modules"
                                                    >
                                                        <Settings2 className="h-4 w-4" />
                                                    </Link>
                                                    <Link
                                                        href={`/admin/courses/${course.id}/lessons/${lesson.id}/edit`}
                                                        className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <Link
                                                        href={`/admin/courses/${course.id}/lessons/${lesson.id}`}
                                                        method="delete"
                                                        as="button"
                                                        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100 transition-colors"
                                                    >
                                                        Delete
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

