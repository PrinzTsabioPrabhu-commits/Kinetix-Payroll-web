import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Plus } from 'lucide-react';

type Module = {
    id: number;
    type: string;
    lesson: { id: number; course: { id: number } };
    title_translations: Record<string, string>;
};

type Exercise = {
    id: number;
    type: string;
    skill_tags: string[] | null;
};

export default function AdminExercisesIndex() {
    const { props } = usePage();
    const module = props.module as Module;
    const exercises = (props.exercises ?? []) as Exercise[];

    return (
        <AppLayout title="Admin - Exercises">
            <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href={`/admin/lessons/${module.lesson.id}/modules`}
                            className="p-2 hover:bg-muted rounded-xl transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">
                                Exercises
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                Module: {module.type}
                            </p>
                        </div>
                    </div>
                    <Link
                        href={`/admin/modules/${module.id}/exercises/create`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 active:scale-95"
                    >
                        <Plus className="h-4 w-4" />
                        New Exercise
                    </Link>
                </div>

                <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-muted/50 border-b border-border">
                                <tr>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">
                                        ID
                                    </th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">
                                        Type
                                    </th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground">
                                        Skills
                                    </th>
                                    <th className="h-12 px-6 font-medium text-muted-foreground text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {exercises.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="text-center py-10 text-muted-foreground"
                                        >
                                            No exercises yet.
                                        </td>
                                    </tr>
                                ) : (
                                    exercises.map((exercise) => (
                                        <tr
                                            key={exercise.id}
                                            className="hover:bg-muted/30 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-muted-foreground">
                                                {exercise.id}
                                            </td>
                                            <td className="px-6 py-4 font-medium">
                                                {exercise.type}
                                            </td>
                                            <td className="px-6 py-4 text-muted-foreground">
                                                {(exercise.skill_tags ?? []).join(
                                                    ', ',
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <Link
                                                        href={`/admin/modules/${module.id}/exercises/${exercise.id}/edit`}
                                                        className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <Link
                                                        href={`/admin/modules/${module.id}/exercises/${exercise.id}`}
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

