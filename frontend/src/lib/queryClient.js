import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes: instant navigation from cache
            gcTime: 1000 * 60 * 30, // 30 minutes garbage collection
            refetchOnWindowFocus: false,
            retry: (failureCount, error) => {
                const status = error?.response?.status;
                // Do not retry client/auth errors (4xx); only retry transient network or 5xx errors once
                if (status && status < 500) return false;
                return failureCount < 1;
            },
        },
    },
});

export const QUERY_KEYS = {
    publicProjects: ['projects', 'public'],
    publicProjectDetail: (slug) => ['projects', 'public', slug],
    publicProfile: ['profile', 'public'],
    publicResume: ['resume', 'public'],
    adminProjects: ['projects', 'admin'],
    adminMessages: ['messages', 'admin'],
};
