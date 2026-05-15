import type { Auth } from '@/types/auth';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            locale: string;
            locales: string[];
            i18n: Record<string, string>;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
