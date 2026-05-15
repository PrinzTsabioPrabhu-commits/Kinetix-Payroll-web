import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Plus, Settings2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/i18n';

type Lesson = {
    id: number;
    course: { id: number; title_translations: Record<string, string> };
    title_translations: Record<string, string>;
};

type Module = {
    id: number;
    type: string;
    order: number;
    title_translations: Record<string, string>;
};

export default function AdminModulesIndex() {
    const { props } = usePage();
    const { locale } = useI18n();
    const lesson = props.lesson as Lesson;
    const modules = (props.modules ?? []) as Module[];

    const titleOf = (t: Record<string, string>) => t?.[locale] ?? t?.en ?? '';

    return (
        <AppLayout title="Admin - Modules">
            <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href={`/admin/courses/${lesson.course.id}/lessons`}
                            className="p-2 hover:bg-muted rounded-xl transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">
                                Modules
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                {titleOf(lesson.course.title_translations)} ·{' '}
                                {titleOf(lesson.title_translations)}
                            </p>
                        </div>
                    </div>
                    <Link
                        href={`/admin/lessons/${lesson.id}/modules/create`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 active:scale-95"
                    >
                        <Plus className="h-4 w-4" />
                        New Module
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
                                    <th className="h-12 px-6 font-medium text-muted-foreground">
                                        Type
                                    </th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {modules.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="text-center py-10 text-muted-foreground"
                                        >
                                            No modules yet.
                                        </td>
                                    </tr>
                                ) : (
                                    modules.map((module) => (
                                        <tr
                                            key={module.id}
                                            className="hover:bg-muted/30 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-muted-foreground">
                                                {module.order}
                                            </td>
                                            <td className="px-6 py-4 font-medium">
                                                {titleOf(
                                                    module.title_translations,
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-muted-foreground">
                                                <span
                                                    className={cn(
                                                        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide bg-primary/10 text-primary',
                                                    )}
                                                >
                                                    {module.type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <Link
                                                        href={`/admin/modules/${module.id}/exercises`}
                                                        className="h-9 w-9 rounded-lg border border-border bg-card text-muted-foreground flex items-center justify-center hover:bg-muted transition-colors"
                                                        title="Exercises"
                                                    >
                                                        <Settings2 className="h-4 w-4" />
                                                    </Link>
                                                    <Link
                                                        href={`/admin/lessons/${lesson.id}/modules/${module.id}/edit`}
                                                        className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <Link
                                                        href={`/admin/lessons/${lesson.id}/modules/${module.id}`}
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

