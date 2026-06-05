import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info.componentStack);
    }
  }

  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center gap-4">
          <h2 className="font-display text-4xl tracking-tight">
            Something broke.
          </h2>
          <p className="text-text-secondary max-w-md">
            We've logged the error. Refresh the page to try again — if this keeps
            happening, please reach out.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="glass-card--subtle px-5 py-2.5 rounded-full text-sm hover:bg-white/10 transition-colors"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
