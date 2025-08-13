import React from 'react';
import { Head } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { AppHeader } from '@/components/app-header';
import { AppContent } from '@/components/app-content';

interface AppLayoutProps {
    children: React.ReactNode;
    title?: string;
    variant?: 'header' | 'sidebar';
}

export default function AppLayout({ children, title, variant = 'header' }: AppLayoutProps) {
    return (
        <>
            {title && <Head title={title} />}
            <AppShell variant={variant}>
                <AppHeader />
                <AppContent>{children}</AppContent>
            </AppShell>
        </>
    );
}