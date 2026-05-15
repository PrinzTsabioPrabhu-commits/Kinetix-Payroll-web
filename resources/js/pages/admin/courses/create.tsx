import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

type Language = {
    code: string;
    name_translations: Record<string, string>;
};

export default function AdminCoursesCreate() {
    const { props } = usePage();
    const languages = (props.languages ?? []) as Language[];

    const { data, setData, post, processing, errors } = useForm({
        target_language_code: languages[0]?.code ?? 'en',
        level: 'A1',
        title_translations: { en: '', ja: '', ko: '' },
        description_translations: { en: '', ja: '', ko: '' },
        is_published: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/courses');
    };

    return (
        <AppLayout title="Admin - New Course">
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
                            New Course
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Create a leveled course for a target language.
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
                                {errors.target_language_code ? (
                                    <p className="text-xs text-destructive mt-1">
                                        {errors.target_language_code}
                                    </p>
                                ) : null}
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
                                    placeholder="A1"
                                />
                                {errors.level ? (
                                    <p className="text-xs text-destructive mt-1">
                                        {errors.level}
                                    </p>
                                ) : null}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-semibold">Titles</h2>
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="text-sm font-medium">
                                        English
                                    </label>
                                    <input
                                        type="text"
                                        value={data.title_translations.en}
                                        onChange={(e) =>
                                            setData('title_translations', {
                                                ...data.title_translations,
                                                en: e.target.value,
                                            })
                                        }
                                        className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                    />
                                    {errors['title_translations.en'] ? (
                                        <p className="text-xs text-destructive mt-1">
                                            {errors['title_translations.en']}
                                        </p>
                                    ) : null}
                                </div>
                                <div>
                                    <label className="text-sm font-medium">
                                        Japanese
                                    </label>
                                    <input
                                        type="text"
                                        value={data.title_translations.ja}
                                        onChange={(e) =>
                                            setData('title_translations', {
                                                ...data.title_translations,
                                                ja: e.target.value,
                                            })
                                        }
                                        className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                    />
                                    {errors['title_translations.ja'] ? (
                                        <p className="text-xs text-destructive mt-1">
                                            {errors['title_translations.ja']}
                                        </p>
                                    ) : null}
                                </div>
                                <div>
                                    <label className="text-sm font-medium">
                                        Korean
                                    </label>
                                    <input
                                        type="text"
                                        value={data.title_translations.ko}
                                        onChange={(e) =>
                                            setData('title_translations', {
                                                ...data.title_translations,
                                                ko: e.target.value,
                                            })
                                        }
                                        className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                    />
                                    {errors['title_translations.ko'] ? (
                                        <p className="text-xs text-destructive mt-1">
                                            {errors['title_translations.ko']}
                                        </p>
                                    ) : null}
                                </div>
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

