import type { GitHubUser, GitHubSearchUsersResponse, GitHubRepo, ApiError } from '../types/github';

const BASE_URL = 'https://api.github.com';

/**
 * Creates custom headers, optionally including a GitHub Personal Access Token (PAT)
 */
const getHeaders = (token?: string): HeadersInit => {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
  };
  if (token && token.trim()) {
    const cleanToken = token.trim();
    headers['Authorization'] = cleanToken.startsWith('Bearer ') || cleanToken.startsWith('token ')
      ? cleanToken
      : `Bearer ${cleanToken}`;
  }
  return headers;
};

/**
 * Handles HTTP response status and throws formatted ApiError
 */
const handleResponse = async (response: Response): Promise<unknown> => {
  if (response.ok) {
    return response.json();
  }

  let errorMessage = `API Error: ${response.status} ${response.statusText}`;
  let isRateLimit = false;

  if (response.status === 403) {
    const rateLimitRemaining = response.headers.get('x-ratelimit-remaining');
    if (rateLimitRemaining === '0') {
      isRateLimit = true;
      errorMessage =
        'GitHub API rate limit exceeded (60 requests/hour for unauthenticated users). Please add an optional GitHub Personal Access Token in the settings header or wait a few minutes.';
    } else {
      errorMessage = 'Access forbidden by GitHub API (403).';
    }
  } else if (response.status === 404) {
    errorMessage = 'Requested resource or user not found on GitHub.';
  } else {
    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      }
    } catch {
      // Use fallback error message
    }
  }

  const error: ApiError = {
    message: errorMessage,
    isRateLimit,
    status: response.status,
  };

  throw error;
};

/**
 * Search for GitHub users matching the given username query (Max 5 results)
 */
export const searchUsers = async (query: string, token?: string): Promise<GitHubUser[]> => {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const url = `${BASE_URL}/search/users?q=${encodeURIComponent(cleanQuery)}&per_page=5`;

  try {
    const response = await fetch(url, { headers: getHeaders(token) });
    const data = (await handleResponse(response)) as GitHubSearchUsersResponse;
    return data.items || [];
  } catch (err: unknown) {
    if ((err as ApiError).message) {
      throw err;
    }
    throw {
      message: 'Failed to connect to GitHub API. Please check your internet connection.',
      status: 0,
    } as ApiError;
  }
};

/**
 * Fetch all repositories for a given GitHub username
 */
export const getUserRepos = async (username: string, token?: string): Promise<GitHubRepo[]> => {
  const cleanUsername = username.trim();
  if (!cleanUsername) return [];

  let page = 1;
  const perPage = 100; // GitHub max per page
  let allRepos: GitHubRepo[] = [];
  let fetchMore = true;

  try {
    // Fetch repositories until all pages are retrieved or limit reached
    while (fetchMore) {
      const url = `${BASE_URL}/users/${encodeURIComponent(
        cleanUsername
      )}/repos?per_page=${perPage}&page=${page}&sort=updated`;

      const response = await fetch(url, { headers: getHeaders(token) });
      const repos = (await handleResponse(response)) as GitHubRepo[];

      if (Array.isArray(repos)) {
        allRepos = [...allRepos, ...repos];
        if (repos.length < perPage || page >= 5) {
          // Stop if less than perPage returned or max 500 repos fetched to keep browser fast
          fetchMore = false;
        } else {
          page++;
        }
      } else {
        fetchMore = false;
      }
    }

    return allRepos;
  } catch (err: unknown) {
    if ((err as ApiError).message) {
      throw err;
    }
    throw {
      message: `Failed to load repositories for ${username}.`,
      status: 0,
    } as ApiError;
  }
};
