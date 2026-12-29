const repoList = document.querySelector("#repo-list");

const loadRepos = async () => {
  repoList.textContent = "Loading...";
  try {
    const response = await fetch(
      "https://api.github.com/users/swapnanara/repos?sort=updated&per_page=6",
    );

    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status}`);
    }

    const repos = await response.json();
    const ownRepos = repos.filter((repo) => !repo.fork);
    if (ownRepos.length === 0) {
      repoList.textContent = "No public repositories yet.";
      return;
    }

    repoList.textContent = "";
    ownRepos.forEach((repo) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const title = document.createElement("h3");
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.textContent = repo.name;
      title.append(link);

      const description = document.createElement("p");
      description.textContent = repo.description ?? "No description yet.";

      card.append(title, description);
      repoList.append(card);
    });
  } catch (error) {
    console.error("Failed to load repos:", error);
    repoList.textContent = "Could not load repositories right now.";
  }
};

loadRepos();
