import React from 'react';
import AppLayout from '@/layouts/AppLayout';
import { Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

type Module = {
    id: number;
    lesson: { id: number };
};

const splitLines = (value: string) =>
    value
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

export default function AdminExercisesCreate() {
    const { props } = usePage();
    const module = props.module as Module;

    const form = useForm({
        type: 'flashcard',
        prompt_translations: { en: '', ja: '', ko: '' },
        mcq_choices: { en: '', ja: '', ko: '' },
        correct_index: 0,
        answer_translations: { en: '', ja: '', ko: '' },
        skill_tags: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        form.transform((data) => {
            const skillTags = splitLines(data.skill_tags.replaceAll(',', '\n'));

            if (data.type === 'mcq') {
                return {
                    type: data.type,
                    prompt_translations: data.prompt_translations,
                    choices_translations: {
                        en: splitLines(data.mcq_choices.en),
                        ja: splitLines(data.mcq_choices.ja),
                        ko: splitLines(data.mcq_choices.ko),
                    },
                    answer_key: { correct_index: data.correct_index },
                    skill_tags: skillTags.length ? skillTags : null,
                };
            }

            return {
                type: data.type,
                prompt_translations: data.prompt_translations,
                choices_translations: null,
                answer_key: { answer_translations: data.answer_translations },
                skill_tags: skillTags.length ? skillTags : null,
            };
        });

        form.post(`/admin/modules/${module.id}/exercises`);
    };

    return (
        <AppLayout title="Admin - New Exercise">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Link
                        href={`/admin/modules/${module.id}/exercises`}
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            New Exercise
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Add an exercise and tag the target skills.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="text-sm font-medium">Type</label>
                            <select
                                value={form.data.type}
                                onChange={(e) =>
                                    form.setData('type', e.target.value)
                                }
                                className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                            >
                                <option value="flashcard">flashcard</option>
                                <option value="mcq">mcq</option>
                                <option value="text">text</option>
                            </select>
                        </div>

                        <div className="space-y-4">
                            <h2 className="font-semibold">Prompt</h2>
                            {(['en', 'ja', 'ko'] as const).map((code) => (
                                <div key={code}>
                                    <label className="text-sm font-medium">
                                        {code.toUpperCase()}
                                    </label>
                                    <textarea
                                        value={form.data.prompt_translations[code]}
                                        onChange={(e) =>
                                            form.setData('prompt_translations', {
                                                ...form.data.prompt_translations,
                                                [code]: e.target.value,
                                            })
                                        }
                                        className="mt-1 w-full min-h-20 rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                    />
                                </div>
                            ))}
                        </div>

                        {form.data.type === 'mcq' ? (
                            <div className="space-y-4">
                                <h2 className="font-semibold">Choices</h2>
                                <p className="text-sm text-muted-foreground">
                                    One choice per line.
                                </p>
                                {(['en', 'ja', 'ko'] as const).map((code) => (
                                    <div key={code}>
                                        <label className="text-sm font-medium">
                                            {code.toUpperCase()}
                                        </label>
                                        <textarea
                                            value={form.data.mcq_choices[code]}
                                            onChange={(e) =>
                                                form.setData('mcq_choices', {
                                                    ...form.data.mcq_choices,
                                                    [code]: e.target.value,
                                                })
                                            }
                                            className="mt-1 w-full min-h-20 rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                        />
                                    </div>
                                ))}
                                <div>
                                    <label className="text-sm font-medium">
                                        Correct index (0-based)
                                    </label>
                                    <input
                                        type="number"
                                        value={form.data.correct_index}
                                        onChange={(e) =>
                                            form.setData(
                                                'correct_index',
                                                Number(e.target.value),
                                            )
                                        }
                                        className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <h2 className="font-semibold">Answer</h2>
                                {(['en', 'ja', 'ko'] as const).map((code) => (
                                    <div key={code}>
                                        <label className="text-sm font-medium">
                                            {code.toUpperCase()}
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.answer_translations[code]}
                                            onChange={(e) =>
                                                form.setData(
                                                    'answer_translations',
                                                    {
                                                        ...form.data.answer_translations,
                                                        [code]: e.target.value,
                                                    },
                                                )
                                            }
                                            className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}

                        <div>
                            <label className="text-sm font-medium">
                                Skill tags
                            </label>
                            <input
                                type="text"
                                value={form.data.skill_tags}
                                onChange={(e) =>
                                    form.setData('skill_tags', e.target.value)
                                }
                                className="mt-1 w-full rounded-xl border border-input bg-background py-2.5 px-4 text-sm"
                                placeholder="particles, word-order, listening-detail"
                            />
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-8">
                            <Link
                                href={`/admin/modules/${module.id}/exercises`}
                                className="rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-muted border border-input"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50"
                            >
                                <Save className="h-4 w-4" />
                                {form.processing ? 'Saving...' : 'Save'}
                            </button>
                        </div>

                        {Object.keys(form.errors).length ? (
                            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                                Please fix the validation errors.
                            </div>
                        ) : null}
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}

