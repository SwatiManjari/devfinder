const Base_url = "https://api.github.com";

export async function getUser(username) {
  const response = await fetch(`${Base_url}/users/${username}`);

  if (!response.ok) {
    throw new Error("User not found!");
  }

  const data = await response.json();

  return data;
}

export async function getRepos(username) {
  const response = await fetch(
    `${Base_url}/users/${username}/repos?sort=updated&per_page=100`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch repositories");
  }

  const data = await response.json();

  return data;
}
