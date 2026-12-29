/*************************************
*************************************** 
Output:  status: 200
        swapnanara has 1 public repos
***************************************
const getProfile = async () => {
  const response = await fetch("https://api.github.com/users/swapnanara");
  console.log("status:", response.status);

  const data = await response.json();
  console.log(data.login, "has", data.public_repos, "public repos");
};

getProfile();
**************************************/

const getProfile = async () => {
  try {
    const response = await fetch("https://api.github.com/users/swapnanara");
    if (!response.ok) {
      throw new Error(`Server said ${response.status}`);
    }
    const data = await response.json();
    console.log(data.login, "has", data.public_repos, "public repos");
  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
};

getProfile();
