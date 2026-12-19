import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/core/cache/queryClient';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
