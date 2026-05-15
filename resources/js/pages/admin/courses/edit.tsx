import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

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
    is_published: boolean;
};

export default function AdminCoursesEdit() {
    const { props } = usePage();
    const course = props.course as Course;
    const languages = (props.languages ?? []) as Language[];

    const { data, setData, put, processing, errors } = useForm({
        target_language_code: course.target_language_code,
        level: course.level,
        title_translations: {
            en: course.title_translations?.en ?? '',
            ja: course.title_translations?.ja ?? '',
            ko: course.title_translations?.ko ?? '',
        },
        description_translations: {
            en: course.description_translations?.en ?? '',
            ja: course.description_translations?.ja ?? '',
            ko: course.description_translations?.ko ?? '',
        },
        is_published: course.is_published,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/courses/${course.id}`);
    };

    return (
        <AppLayout title="Admin - Edit Course">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/courses"
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Edit Course
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Update course metadata and translations.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium">
                                    Target Language
                                </label>
                                <select
                                    value={data.target_language_code}
                                    onChange={(e) =>
                                        setData(
                                            'target_language_code',
                                            e.target.value,
                                        )
                                    }
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                >
                                    {languages.map((lang) => (
                                        <option
                                            key={lang.code}
                                            value={lang.code}
                                        >
                                            {lang.code}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-sm font-medium">
                                    Level
                                </label>
                                <input
                                    type="text"
                                    value={data.level}
                                    onChange={(e) =>
                                        setData('level', e.target.value)
                                    }
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-semibold">Titles</h2>
                            <div className="grid grid-cols-1 gap-4">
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
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-semibold">Descriptions</h2>
                            <div className="grid grid-cols-1 gap-4">
                                {(['en', 'ja', 'ko'] as const).map((code) => (
                                    <div key={code}>
                                        <label className="text-sm font-medium">
                                            {code.toUpperCase()}
                                        </label>
                                        <textarea
                                            value={
                                                data.description_translations[
                                                    code
                                                ]
                                            }
                                            onChange={(e) =>
                                                setData(
                                                    'description_translations',
                                                    {
                                                        ...data.description_translations,
                                                        [code]: e.target.value,
                                                    },
                                                )
                                            }
                                            className="mt-1 w-full min-h-24 rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                        />
                                    </div>
                                ))}
                            </div>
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

                        {Object.keys(errors).length ? (
                            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                                Please fix the validation errors.
                            </div>
                        ) : null}

                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link
                                href="/admin/courses"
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

