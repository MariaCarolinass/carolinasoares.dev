const repositoryCountFormat = new Intl.NumberFormat(document.documentElement.lang || "pt-BR");

async function showProjectMetrics(element) {
  const { repository, repositoryPlatform } = element.dataset;
  const isGitLab = repositoryPlatform === "gitlab";
  const url = isGitLab
    ? `https://gitlab.com/api/v4/projects/${encodeURIComponent(repository)}`
    : `https://api.github.com/repos/${repository}`;

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout?.(5000)
    });
    if (!response.ok) return;

    const data = await response.json();
    const stars = isGitLab ? data.star_count : data.stargazers_count;
    const forks = data.forks_count;
    if (!Number.isInteger(stars) || !Number.isInteger(forks)) return;

    const starLabel = stars === 1 ? "estrela" : "estrelas";
    const forkLabel = forks === 1 ? "fork" : "forks";
    const starCount = element.querySelector("[data-project-stars]");
    const forkCount = element.querySelector("[data-project-forks]");
    starCount.textContent = stars > 0 ? `${repositoryCountFormat.format(stars)} ${starLabel}` : "";
    forkCount.textContent = forks > 0 ? `${repositoryCountFormat.format(forks)} ${forkLabel}` : "";
    starCount.parentElement.hidden = stars <= 0;
    forkCount.parentElement.hidden = forks <= 0;
    element.removeAttribute("title");
    element.hidden = stars <= 0 && forks <= 0;
    return stars;
  } catch {
    // The project card remains usable when metrics are unavailable.
  }
}

async function sortProjectsByStars(list) {
  const projects = await Promise.all(Array.from(list.children, async card => {
    const metrics = card.querySelector("[data-repository-platform]");
    const currentStars = metrics ? await showProjectMetrics(metrics) : undefined;
    const stars = currentStars ?? Number(metrics?.dataset.stars ?? -1);
    return { card, stars };
  }));

  projects.sort((first, second) => second.stars - first.stars);
  projects.forEach(({ card }, index) => {
    const current = list.children[index];
    if (card !== current) list.insertBefore(card, current);
  });
}

document.querySelectorAll("[data-sort-projects]").forEach(sortProjectsByStars);
