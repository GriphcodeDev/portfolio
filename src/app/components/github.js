import styles from "../page.module.css";

async function getRepos() {
  const res = await fetch("https://api.github.com/users/GriphcodeDev/repos?per_page=100&sort=pushed", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];
  const repos = await res.json();
  return repos.filter((r) => !r.fork && !r.private);
}

export default async function GitHubProjects() {
  const repos = await getRepos();

  if (repos.length === 0) {
    return <p>No public projects found.</p>;
  }

  return (
    <div className={styles.projectGrid}>
      {repos.map((repo) => (
        <a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.projectCard}
        >
          <h2 className={styles.projectName}>{repo.name}</h2>
          {repo.description && (
            <p className={styles.projectDesc}>{repo.description}</p>
          )}
          <div className={styles.projectMeta}>
            {repo.language && (
              <span className={styles.projectLang}>{repo.language}</span>
            )}
            <span className={styles.projectStars}>★ {repo.stargazers_count}</span>
          </div>
        </a>
      ))}
    </div>
  );
}
