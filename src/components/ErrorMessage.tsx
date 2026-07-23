import React from 'react';
import { AlertTriangle, RefreshCw, Key } from 'lucide-react';
import type { ApiError } from '../types/github';

interface ErrorMessageProps {
  error: ApiError;
  onRetry: () => void;
  onOpenTokenModal?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  error,
  onRetry,
  onOpenTokenModal,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto my-6 p-6 rounded-2xl glass-card border border-rose-500/30 bg-rose-950/20 text-rose-200 shadow-xl animate-fadeIn">
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-rose-500/20 rounded-xl text-rose-400 flex-shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-base font-bold text-white mb-1">
            {error.isRateLimit ? 'GitHub API Rate Limit Reached' : 'Unable to Fetch Data'}
          </h4>
          <p className="text-xs sm:text-sm text-rose-200/90 leading-relaxed mb-4">
            {error.message}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-xl shadow-md transition-all flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>

            {error.isRateLimit && onOpenTokenModal && (
              <button
                onClick={onOpenTokenModal}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-blue-300 border border-blue-500/30 text-xs font-semibold rounded-xl transition-all flex items-center space-x-2"
              >
                <Key className="w-4 h-4 text-blue-400" />
                <span>Add GitHub API Token</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
