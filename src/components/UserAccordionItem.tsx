import React, { useState, useEffect } from 'react';
import type { GitHubUser, GitHubRepo, ApiError } from '../types/github';
import { getUserRepos } from '../services/githubApi';
import { RepositoryItem } from './RepositoryItem';
import { ChevronDown, ExternalLink, FolderGit2, Loader2, RefreshCw } from 'lucide-react';

interface UserAccordionItemProps {
  user: GitHubUser;
  token?: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export const UserAccordionItem: React.FC<UserAccordionItemProps> = ({
  user,
  token,
  isExpanded,
  onToggle,
}) => {
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRepos = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getUserRepos(user.login, token);
      setRepos(data);
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      setError(apiErr.message || 'Failed to fetch repositories.');
    } finally {
      setIsLoading(false);
    }
  };

  // Automatically fetch repos on component mount to display repos count immediately
  useEffect(() => {
    fetchRepos();
  }, [user.login, token]);

  const handleHeaderClick = () => {
    if (repos === null && !isLoading && error) {
      fetchRepos();
    }
    onToggle();
  };

  return (
    <div className="w-full mb-3 rounded-2xl glass-panel border border-slate-800/80 overflow-hidden shadow-md transition-all duration-300">
      {/* Accordion Header (User Row) */}
      <button
        onClick={handleHeaderClick}
        className={`w-full px-4 sm:px-6 py-4 flex items-center justify-between transition-colors text-left focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
          isExpanded ? 'bg-slate-800/80' : 'bg-slate-900/60 hover:bg-slate-800/40'
        }`}
        aria-expanded={isExpanded}
      >
        <div className="flex items-center space-x-3.5 min-w-0">
          {/* User Avatar */}
          <img
            src={user.avatar_url}
            alt={`${user.login}'s avatar`}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-slate-700 object-cover flex-shrink-0 shadow-sm"
          />

          {/* Username & GitHub Badge */}
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-white truncate group-hover:text-blue-400">
              {user.login}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 capitalize">{user.type || 'User'}</span>
              <span className="text-slate-600">•</span>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center space-x-0.5 hover:underline"
              >
                <span>View Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Action Controls & Chevron Indicator */}
        <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
          {isLoading && (
            <span className="px-2.5 py-1 bg-slate-800/80 text-slate-400 text-xs font-medium rounded-full border border-slate-700/60 flex items-center space-x-1">
              <Loader2 className="w-3 h-3 animate-spin text-blue-400" />
              <span className="hidden sm:inline">Loading...</span>
            </span>
          )}

          {!isLoading && repos !== null && (
            <span className="px-2.5 py-1 bg-slate-800 text-slate-300 text-xs font-semibold rounded-full border border-slate-700 shadow-sm">
              {repos.length} {repos.length === 1 ? 'repo' : 'repos'}
            </span>
          )}

          <div
            className={`p-2 rounded-xl text-slate-400 transition-transform duration-300 ${
              isExpanded ? 'rotate-180 bg-blue-500/10 text-blue-400' : 'bg-slate-800/50'
            }`}
          >
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
      </button>

      {/* Accordion Content Panel (Repositories) */}
      {isExpanded && (
        <div className="p-4 sm:p-6 border-t border-slate-800/80 bg-slate-950/40">
          {/* Loading State */}
          {isLoading && (
            <div className="py-8 flex flex-col items-center justify-center space-y-3 text-slate-400">
              <Loader2 className="w-7 h-7 animate-spin text-blue-500" />
              <p className="text-xs sm:text-sm">Fetching repositories for {user.login}...</p>
            </div>
          )}

          {/* Error State */}
          {error && !isLoading && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <span>{error}</span>
              <button
                onClick={fetchRepos}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-medium flex items-center space-x-1 transition-colors flex-shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Empty State (No Repositories) */}
          {!isLoading && !error && repos && repos.length === 0 && (
            <div className="py-8 text-center text-slate-400 glass-card rounded-xl p-6 border border-dashed border-slate-800">
              <FolderGit2 className="w-10 h-10 mx-auto text-slate-600 mb-2" />
              <p className="text-sm font-medium text-slate-300">Pengguna ini belum memiliki repositori</p>
              <p className="text-xs text-slate-500 mt-1">
                User @{user.login} does not have any public repositories yet.
              </p>
            </div>
          )}

          {/* Repository List Grid */}
          {!isLoading && !error && repos && repos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {repos.map((repo) => (
                <RepositoryItem key={repo.id} repo={repo} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
