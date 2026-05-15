import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

type Course = {
    id: number;
};

type Lesson = {
    id: number;
    order: number;
    title_translations: Record<string, string>;
    summary_translations: Record<string, string> | null;
    is_published: boolean;
};

export default function AdminLessonsEdit() {
    const { props } = usePage();
    const course = props.course as Course;
    const lesson = props.lesson as Lesson;

    const { data, setData, put, processing } = useForm({
        order: lesson.order,
        title_translations: {
            en: lesson.title_translations?.en ?? '',
            ja: lesson.title_translations?.ja ?? '',
            ko: lesson.title_translations?.ko ?? '',
        },
        summary_translations: {
            en: lesson.summary_translations?.en ?? '',
            ja: lesson.summary_translations?.ja ?? '',
            ko: lesson.summary_translations?.ko ?? '',
        },
        is_published: lesson.is_published,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/courses/${course.id}/lessons/${lesson.id}`);
    };

    return (
        <AppLayout title="Admin - Edit Lesson">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link
                        href={`/admin/courses/${course.id}/lessons`}
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Edit Lesson
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Update lesson order and translations.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="text-sm font-medium">
                                Order
                            </label>
                            <input
                                type="number"
                                value={data.order}
                                onChange={(e) =>
                                    setData('order', Number(e.target.value))
                                }
                                className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                            />
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-semibold">Titles</h2>
                            {(['en', 'ja', 'ko'] as const).map((code) => (
                                <div key={code}>
                                    <label className="text-sm font-medium">
                                        {code.toUpperCase()}
                                    </label>
                                    <input
                                        type="text"
                                        value={data.title_translations[code]}
                                        onChange={(e) =>
                                            setData('title_translations', {
                                                ...data.title_translations,
                                                [code]: e.target.value,
                                            })
                                        }
                                        className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-semibold">Summaries</h2>
                            {(['en', 'ja', 'ko'] as const).map((code) => (
                                <div key={code}>
                                    <label className="text-sm font-medium">
                                        {code.toUpperCase()}
                                    </label>
                                    <textarea
                                        value={
                                            data.summary_translations[code]
                                        }
                                        onChange={(e) =>
                                            setData('summary_translations', {
                                                ...data.summary_translations,
                                                [code]: e.target.value,
                                            })
                                        }
                                        className="mt-1 w-full min-h-20 rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                    />
                                </div>
                            ))}
                        </div>

                        <label className="flex items-center gap-3 text-sm font-medium">
                            <input
                                type="checkbox"
                                checked={data.is_published}
                                onChange={(e) =>
                                    setData('is_published', e.target.checked)
                                }
                                className="h-4 w-4 rounded border-input"
                            />
                            Publish
                        </label>

                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link
                                href={`/admin/courses/${course.id}/lessons`}
                                className="rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-muted border border-input"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50"
                            >
                                <Save className="h-4 w-4" />
                                {processing ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}

