// Repo type only lists the four fields. GitHub send dozens more, and we simply ignore the rest.
type Repo = {
  name: string;
  html_url: string;
  description: string | null; // union type
  fork: boolean;
};

// Promise<Repo[]> is the return type of an async function. It means "a promise that will give you an array of Repo."
const getRepos = async (username: string): Promise<Repo[]> => {
  const response = await fetch(
    "https://api.github.com/users/swapnanara/repos?sort=updated&per_page=6",
  );
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status}`);
  }

  /* promise made to TypeScript, not to check. response.json() can return anything and 
     TypeScript trusts. If GitHub changed the shape of its data, TypeScript wouldn't notice
     until something broke while running. Types protect you from your own mistakes inside
     the code; they don't verify data from outside. Later, on the backend, FastAPI's
     Pydantic models will validate incoming data properly. */
  const repos: Repo[] = await response.json();
  return repos.filter((repo) => !repo.fork);
};

const main = async () => {
  try {
    const repos = await getRepos("swapnanara");
    repos.forEach((repo) => {
      console.log(`${repo.name}: ${repo.description ?? "No description yet."}`);
    });
  } catch (error) {
    console.error("Failed to load repos:", error);
  }
};

main();
