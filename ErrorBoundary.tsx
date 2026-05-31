"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, RotateCcw } from "lucide-react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: (error: Error, retry: () => void) => React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  retry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return this.props.fallback ? (
        this.props.fallback(this.state.error!, this.retry)
      ) : (
        <ErrorFallback error={this.state.error!} retry={this.retry} />
      );
    }

    return this.props.children;
  }
}

interface ErrorFallbackProps {
  error: Error;
  retry: () => void;
}

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  retry,
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="rounded-xl p-8 bg-red-500/10 border border-red-500/30 backdrop-blur-md"
  >
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0">
        <AlertCircle className="w-6 h-6 text-red-500" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-red-400 mb-2">
          Oops! Something went wrong
        </h3>
        <p className="text-red-300/80 text-sm mb-4">{error.message}</p>
        <button
          onClick={retry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-lg text-red-400 font-medium transition-colors"
        >
          <RotateCcw size={16} />
          Try Again
        </button>
      </div>
    </div>
  </motion.div>
);
