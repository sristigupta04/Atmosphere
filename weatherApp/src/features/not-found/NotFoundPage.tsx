import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export function NotFoundPage() {
  return (
    <Card padding="lg" className="mx-auto max-w-lg text-center">
      <p className="font-mono text-5xl font-medium text-[var(--accent)]">404</p>
      <h1 className="mt-3 text-xl font-bold">This page does not exist</h1>
      <p className="mt-1.5 text-sm text-[var(--text-2)]">The address may be wrong, or the page moved.</p>
      <Link to="/" className="btn btn-primary mt-5">
        <Home size={15} /> Back to overview
      </Link>
    </Card>
  );
}
