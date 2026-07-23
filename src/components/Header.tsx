import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Key, Check, Info, ExternalLink } from 'lucide-react';

interface HeaderProps {
  token: string;
  onSaveToken: (newToken: string) => void;
  isTokenModalOpen?: boolean;
  onOpenTokenModal?: () => void;
  onCloseTokenModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  token,
  onSaveToken,
  isTokenModalOpen,
  onOpenTokenModal,
  onCloseTokenModal,
}) => {
  const [internalShowTokenModal, setInternalShowTokenModal] = useState(false);
  const [inputToken, setInputToken] = useState(token);
  const [isSaved, setIsSaved] = useState(false);

  const showTokenModal = isTokenModalOpen !== undefined ? isTokenModalOpen : internalShowTokenModal;

  const handleOpenModal = () => {
    if (onOpenTokenModal) {
      onOpenTokenModal();
    } else {
      setInternalShowTokenModal(true);
    }
  };

  const handleCloseModal = () => {
    if (onCloseTokenModal) {
      onCloseTokenModal();
    } else {
      setInternalShowTokenModal(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveToken(inputToken);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      handleCloseModal();
    }, 1200);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 shadow-lg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl text-white shadow-md shadow-blue-500/20">
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              GitHub Repositories Explorer
            </h1>
            <p className="text-sm text-white font-medium hidden sm:block">
              Search users & explore public repositories effortlessly
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* GitHub Token Config Button */}
          <button
            onClick={handleOpenModal}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              token
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                : 'bg-slate-800/80 text-slate-300 border border-slate-700 hover:bg-slate-700/80 hover:text-white'
            }`}
            title="Configure GitHub Personal Access Token to avoid Rate Limits"
          >
            <Key className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{token ? 'Token Active' : 'API Token'}</span>
          </button>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-800"
            aria-label="GitHub Website"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* GitHub Token Modal */}
      {showTokenModal &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Key className="w-5 h-5 text-blue-400" />
                  <h3 className="text-lg font-semibold text-white">GitHub API Token</h3>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                GitHub limits unauthenticated API calls to <strong className="text-slate-200">60 requests/hour</strong>. 
                Adding your Personal Access Token increases your rate limit to <strong className="text-slate-200">5,000 requests/hour</strong>.
              </p>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Personal Access Token (PAT)
                  </label>
                  <input
                    type="password"
                    value={inputToken}
                    onChange={(e) => setInputToken(e.target.value)}
                    placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <a
                    href="https://github.com/settings/tokens"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-400 hover:underline flex items-center space-x-1"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Generate token on GitHub</span>
                  </a>

                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setInputToken('');
                        onSaveToken('');
                        handleCloseModal();
                      }}
                      className="px-3 py-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      Clear
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded-xl shadow-md transition-all flex items-center space-x-1.5"
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-300" />
                          <span>Saved!</span>
                        </>
                      ) : (
                        <span>Save Token</span>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
};
