import { usePage } from '@inertiajs/react';

type Dict = Record<string, string>;

export function translate(
    dict: Dict | undefined,
    key: string,
    params?: Record<string, string | number>,
) {
    const raw = dict?.[key] ?? key;

    if (!params) {
        return raw;
    }

    return Object.entries(params).reduce((acc, [name, value]) => {
        return acc.replaceAll(`:${name}`, String(value));
    }, raw);
}

export function useI18n() {
    const { locale, locales, i18n } = usePage().props as unknown as {
        locale: string;
        locales: string[];
        i18n: Dict;
    };

    return {
        locale,
        locales,
        t: (key: string, params?: Record<string, string | number>) =>
            translate(i18n, key, params),
    };
}

