import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

type Lesson = {
    id: number;
    course: { id: number };
};

type Module = {
    id: number;
    type: string;
    order: number;
    title_translations: Record<string, string>;
};

export default function AdminModulesEdit() {
    const { props } = usePage();
    const lesson = props.lesson as Lesson;
    const module = props.module as Module;

    const { data, setData, put, processing } = useForm({
        type: module.type,
        order: module.order,
        title_translations: {
            en: module.title_translations?.en ?? '',
            ja: module.title_translations?.ja ?? '',
            ko: module.title_translations?.ko ?? '',
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/lessons/${lesson.id}/modules/${module.id}`);
    };

    return (
        <AppLayout title="Admin - Edit Module">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link
                        href={`/admin/lessons/${lesson.id}/modules`}
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Edit Module
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Update module type and titles.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium">
                                    Type
                                </label>
                                <select
                                    value={data.type}
                                    onChange={(e) =>
                                        setData('type', e.target.value)
                                    }
                                    className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                >
                                    <option value="vocab">vocab</option>
                                    <option value="grammar">grammar</option>
                                    <option value="shadowing">shadowing</option>
                                    <option value="listening">listening</option>
                                </select>
                            </div>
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

                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link
                                href={`/admin/lessons/${lesson.id}/modules`}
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

