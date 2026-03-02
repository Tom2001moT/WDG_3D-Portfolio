import { useEffect, useState } from 'react';

export interface Repository {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    language: string | null;
}

export function useGithubRepos(username: string) {
    const [repos, setRepos] = useState<Repository[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchRepos() {
            try {
                setLoading(true);
                const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);

                if (!response.ok) {
                    throw new Error('Failed to fetch repositories');
                }

                const data = await response.json();
                const formattedRepos = data
                    .filter((repo: any) => !repo.fork) // Filter out forks if preferred
                    .map((repo: any) => ({
                        id: repo.id,
                        name: repo.name,
                        description: repo.description,
                        html_url: repo.html_url,
                        stargazers_count: repo.stargazers_count,
                        language: repo.language,
                    }));
                // Manually inject the private "FreshtoCook" repository 
                // since the public GitHub API cannot fetch it without authentication.
                const privateRepo: Repository = {
                    id: 999999999, // Arbitrary high ID to avoid collisions
                    name: 'FreshtoCook',
                    description: 'Private Full-Stack E-Commerce & Delivery Platform',
                    html_url: 'https://github.com/Tom2001moT/FreshtoCook',
                    stargazers_count: 0,
                    language: 'TypeScript'
                };

                // Add it to the beginning or end of the list
                setRepos([privateRepo, ...formattedRepos]);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        if (username) {
            fetchRepos();
        }
    }, [username]);

    return { repos, loading, error };
}
