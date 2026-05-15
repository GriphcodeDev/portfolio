import styles from "../page.module.css";

async function getRepos() {
  const res = await fetch(
    "https://api.github.com/users/GriphcodeDev/repos?sort=pushed&per_page=30",
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data.filter((r) => !r.fork && !r.private) : [];
}

async function getCommits(repoName) {
  const res = await fetch(
    `https://api.github.com/repos/GriphcodeDev/${repoName}/commits?per_page=50`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  const data = await res.json();
  if (!Array.isArray(data)) return [];
  return data.map((c) => ({
    sha: c.sha,
    message: c.commit.message.split("\n")[0],
    date: c.commit.author.date,
    url: c.html_url,
    repo: repoName,
  }));
}

function groupByDate(commits) {
  const groups = new Map();
  for (const c of commits) {
    const day = c.date.slice(0, 10);
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day).push(c);
  }
  return [...groups.entries()].sort((a, b) => b[0].localeCompare(a[0]));
}

function formatDate(dateStr) {
  return new Date(dateStr + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  const wk = Math.floor(d / 7);
  if (wk < 16) return `${wk}w ago`;
  return `${Math.floor(d / 30)}mo ago`;
}

export default async function GitHubUpdates() {
  const repos = await getRepos();

  if (!repos.length) {
    return <p className={styles.gitEmpty}>No repositories found.</p>;
  }

  const allArrays = await Promise.all(
    repos.slice(0, 10).map((r) => getCommits(r.name))
  );

  const seen = new Set();
  const commits = allArrays
    .flat()
    .filter((c) => {
      if (seen.has(c.sha)) return false;
      seen.add(c.sha);
      return true;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!commits.length) {
    return <p className={styles.gitEmpty}>No commits found.</p>;
  }

  const grouped = groupByDate(commits);

  return (
    <div className={styles.gitTree}>
      <div className={styles.gitBranch}>
        {grouped.map(([date, dayCommits]) => (
          <div key={date} className={styles.gitGroup}>
            <div className={styles.gitDateLabel}>{formatDate(date)}</div>
            {dayCommits.map((c) => (
              <a
                key={c.sha}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.gitCommit}
              >
                <span className={styles.gitDot} />
                <span className={styles.gitRepoTag}>{c.repo}</span>
                <span className={styles.gitMsg}>{c.message}</span>
                <span className={styles.gitRight}>
                  <span className={styles.gitTime}>{timeAgo(c.date)}</span>
                  <span className={styles.gitSha}>{c.sha.slice(0, 7)}</span>
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
