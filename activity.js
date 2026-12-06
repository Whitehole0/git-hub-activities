/** Fetch and print a short summary of a GitHub user's recent public activity. */
async function gitHubActivities(username) {
  try {
    if (!username) {
      console.log("Enter the username of the git-hub");
      return;
    }
    // GitHub's public events endpoint requires no token for basic lookups.
    const response = await fetch(
      `https://api.github.com/users/${username}/events`,
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    if (data.length === 0) {
      console.log(
        `there is not git-hub activity in these usename: ${username} `,
      );
      return;
    }
    // Keep the CLI output brief by showing only the four most recent events.
    const events = data.slice(0, 4);
    console.log(`Git-hub Activity for ${username}`);
    for (const event of events) {
      switch (event.type) {
        case "PushEvent": {
          console.log(
            `Pushed ${event.payload.size} commits to ${event.repo.name}`,
          );
          break;
        }
        case "WatchEvent": {
          console.log(`Starred ${event.repo.name}`);
          break;
        }
        case "IssuesEvent": {
          console.log(
            ` ${event.payload.action} an issue in ${event.repo.name}`,
          );
          break;
        }
        default:
          console.log(`${event.type} in ${event.repo.name}`);
          break;
      }
    }
  } catch (error) {
    console.log(error);
  }
}

const args = process.argv[2];

gitHubActivities(args);
