import { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { UserAccordionItem } from './components/UserAccordionItem';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorMessage } from './components/ErrorMessage';
import type { GitHubUser, ApiError } from './types/github';
import { searchUsers } from './services/githubApi';
import { Search, Sparkles, Code2, AlertCircle } from 'lucide-react';

export default function App() {
  const [query, setQuery] = useState('');
  const [searchedQuery, setSearchedQuery] = useState('');
  const [users, setUsers] = useState<GitHubUser[]>([]);
  const [expandedUserId, setExpandedUserId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);

  // Read saved GitHub Token from localStorage
  const [token, setToken] = useState<string>(() => {
    return localStorage.getItem('github_explorer_token') || '';
  });

  const handleSaveToken = (newToken: string) => {
    setToken(newToken);
    if (newToken) {
      localStorage.setItem('github_explorer_token', newToken);
    } else {
      localStorage.removeItem('github_explorer_token');
    }
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setError(null);
    setQuery(searchQuery);
    setExpandedUserId(null);

    try {
      const results = await searchUsers(searchQuery, token);
      setUsers(results);
      setSearchedQuery(searchQuery);
      setHasSearched(true);
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      setError(apiErr);
      setUsers([]);
      setHasSearched(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetSearch = () => {
    setQuery('');
    setSearchedQuery('');
    setUsers([]);
    setExpandedUserId(null);
    setError(null);
    setHasSearched(false);
  };

  const handleToggleAccordion = (userId: number) => {
    setExpandedUserId((prev) => (prev === userId ? null : userId));
  };

  // Quick preset search chips
  const sampleUsers = ['octocat', 'gaearon', 'torvalds', 'dan-abramov'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Sticky Header */}
      <Header
        token={token}
        onSaveToken={handleSaveToken}
        isTokenModalOpen={isTokenModalOpen}
        onOpenTokenModal={() => setIsTokenModalOpen(true)}
        onCloseTokenModal={() => setIsTokenModalOpen(false)}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Search Bar Component */}
        <SearchBar
          onSearch={handleSearch}
          onReset={handleResetSearch}
          isLoading={isLoading}
          initialValue={query}
        />

        {/* Dynamic Content Area */}
        <div className="w-full max-w-2xl mx-auto">
          {/* Initial State (Before Searching) */}
          {!hasSearched && !isLoading && !error && (
            <div className="text-center py-12 px-6 glass-panel rounded-3xl border border-slate-800/80 shadow-2xl animate-fadeIn">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
                <Search className="w-8 h-8" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Explore GitHub Users & Repositories
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto mb-6 leading-relaxed">
                Enter a username above to search for up to 5 GitHub users and instantly view their full repository collections.
              </p>

              {/* Sample Quick Search Chips */}
              <div className="pt-4 border-t border-slate-500/80">
                <p className="text-xs text-slate-300 mb-3 flex items-center justify-center space-x-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>Try searching popular accounts:</span>
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {sampleUsers.map((sample) => (
                    <button
                      key={sample}
                      onClick={() => handleSearch(sample)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-blue-600 hover:text-white text-slate-300 text-xs font-medium border border-slate-500 hover:border-blue-500 transition-all duration-200 shadow-sm"
                    >
                      @{sample}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoading && <LoadingSkeleton />}

          {/* Error Banner */}
          {error && !isLoading && (
            <ErrorMessage
              error={error}
              onRetry={() => handleSearch(query)}
              onOpenTokenModal={() => setIsTokenModalOpen(true)}
            />
          )}

          {/* Search Results Display */}
          {!isLoading && !error && hasSearched && (
            <div>
              {/* Search Result Banner Header */}
              <div className="flex items-center justify-between mb-4 px-1">
                <p className="text-sm sm:text-sm font-medium text-slate-400">
                  Showing users for <strong className="text-white font-semibold">"{searchedQuery}"</strong>
                </p>
                <span className="text-sm text-slate-300 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
                  {users.length} {users.length === 1 ? 'user' : 'users'} found (Max 5)
                </span>
              </div>

              {/* Empty Search Result (No Users Found) */}
              {users.length === 0 ? (
                <div className="py-12 text-center glass-panel rounded-2xl border border-slate-800 p-8">
                  <AlertCircle className="w-10 h-10 mx-auto text-slate-200 mb-3" />
                  <h3 className="text-base font-semibold text-slate-200 mb-1">
                    No users found
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto">
                    We couldn't find any GitHub users matching "{searchedQuery}". Try checking for typos or searching a different name.
                  </p>
                </div>
              ) : (
                /* Accordion User List */
                <div className="space-y-3">
                  {users.map((user) => (
                    <UserAccordionItem
                      key={user.id}
                      user={user}
                      token={token}
                      isExpanded={expandedUserId === user.id}
                      onToggle={() => handleToggleAccordion(user.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-900 bg-slate-950 py-6 text-center text-sm text-slate-300 mt-auto">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Code2 className="w-4 h-4 text-blue-400" />
            <span>Maspion IT Developer Recruitment Task</span>
          </div>
          <span>Built with React + TypeScript + Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
