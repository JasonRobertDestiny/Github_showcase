import { useState, useEffect } from 'react';

export function ApiTest() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const testApi = async () => {
      try {
        const username = import.meta.env.VITE_GITHUB_USERNAME || 'JasonRobertDestiny';
        const token = import.meta.env.VITE_GITHUB_TOKEN;
        
        const headers: Record<string, string> = {
          'Accept': 'application/vnd.github.v3+json',
        };

        if (token) {
          headers['Authorization'] = `token ${token}`;
        }

        const response = await fetch(
          `https://api.github.com/users/${username}/repos?per_page=5`,
          { headers }
        );

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const repos = await response.json();
        setData(repos);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    testApi();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>API Test Results</h2>
      <p>Found {data?.length || 0} repositories</p>
      <ul>
        {data?.map((repo: any) => (
          <li key={repo.id}>
            {repo.name} - {repo.stargazers_count} stars
          </li>
        ))}
      </ul>
    </div>
  );
}