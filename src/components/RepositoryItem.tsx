import React from 'react';
import type { GitHubRepo } from '../types/github';
import { Star, GitFork, ExternalLink, Calendar, BookOpen } from 'lucide-react';

interface RepositoryItemProps {
  repo: GitHubRepo;
}

export const RepositoryItem: React.FC<RepositoryItemProps> = ({ repo }) => {
  const formattedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="group glass-card p-4 rounded-xl border border-slate-800/80 hover:border-slate-700/80 hover:bg-slate-800/50 transition-all duration-200 shadow-sm flex flex-col justify-between">
      <div>
        {/* Top Header: Title & Star Count */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 font-semibold text-base text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-1 break-all"
            title={repo.name}
          >
            <BookOpen className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <span className="truncate">{repo.name}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 flex-shrink-0" />
          </a>

          {/* Star Count Badge */}
          <div className="flex items-center space-x-1 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold rounded-lg flex-shrink-0">
            <span className="text-amber-400">{repo.stargazers_count}</span>
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-400 mb-4 line-clamp-2 leading-relaxed">
          {repo.description || (
            <span className="italic text-slate-500">No description provided for this repository.</span>
          )}
        </p>
      </div>

      {/* Footer Meta Details */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/60 text-xs text-slate-400">
        <div className="flex items-center space-x-3">
          {/* Language Badge */}
          {repo.language && (
            <span className="flex items-center space-x-1.5 font-medium text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
              <span>{repo.language}</span>
            </span>
          )}

          {/* Fork Count */}
          <span className="flex items-center space-x-1 text-slate-400" title="Forks">
            <GitFork className="w-3.5 h-3.5" />
            <span>{repo.forks_count}</span>
          </span>
        </div>

        {/* Updated Date */}
        <span className="flex items-center space-x-1 text-slate-400 text-[11px]" title="Last updated">
          <Calendar className="w-3 h-3" />
          <span>Updated {formattedDate}</span>
        </span>
      </div>
    </div>
  );
};
