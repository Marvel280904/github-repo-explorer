import React, { useState } from 'react';
import { Search, X, AlertCircle, RotateCcw } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onReset?: () => void;
  isLoading: boolean;
  initialValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onReset,
  isLoading,
  initialValue = '',
}) => {
  const [query, setQuery] = useState(initialValue);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = query.trim();
    if (!cleanQuery) {
      setValidationError('Please enter a username to search');
      return;
    }
    setValidationError(null);
    onSearch(cleanQuery);
  };

  const handleClear = () => {
    setQuery('');
    setValidationError(null);
  };

  const handleResetAll = () => {
    setQuery('');
    setValidationError(null);
    if (onReset) {
      onReset();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center shadow-xl rounded-2xl overflow-hidden glass-panel border border-slate-700/60 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30 transition-all duration-300">
          {/* Search Icon */}
          <div className="pl-4.5 pr-2 text-white group-focus-within:text-blue-400 transition-colors">
            <Search className="w-5 h-5" />
          </div>

          {/* Input field */}
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (validationError && e.target.value.trim()) {
                setValidationError(null);
              }
            }}
            placeholder="Enter username (e.g. exampleuser, octocat)..."
            disabled={isLoading}
            className="w-full py-4 pr-12 text-sm sm:text-base bg-transparent text-white placeholder-slate-300 focus:outline-none disabled:opacity-50"
            aria-label="GitHub username search"
          />

          {/* Clear Text Button */}
          {query && !isLoading && (
            <button
              type="button"
              onClick={handleClear}
              className="p-2 text-slate-400 hover:text-slate-200 transition-colors mr-1 rounded-lg"
              title="Clear text"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Action Buttons */}
          <div className="p-1.5 pr-2 flex items-center space-x-2">
            {onReset && (
              <button
                type="button"
                onClick={handleResetAll}
                disabled={isLoading}
                className="px-3 py-2.5 bg-slate-800/90 hover:bg-slate-700 active:bg-slate-800 text-slate-300 hover:text-white font-medium text-xs sm:text-sm rounded-xl border border-slate-700/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-1.5 shadow-sm"
                title="Reset search"
              >
                <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-medium text-sm sm:text-base rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2"
            >
              <span>{isLoading ? 'Searching...' : 'Search'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Validation Message */}
      {validationError && (
        <div className="mt-2.5 px-3 flex items-center space-x-1.5 text-xs text-rose-400 animate-fadeIn">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{validationError}</span>
        </div>
      )}
    </div>
  );
};
