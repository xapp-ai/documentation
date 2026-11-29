const { execFileSync } = require("child_process");

const runGit = (args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });

// { commit, committedAt, builtAt } for the build being made. committedAt is the commit's own date,
// which for a squash merge is the merge time, so it shows whether a page is at least as new as a merge.
function readMarker({ env = process.env, git = runGit, now = () => new Date() } = {}) {
  let commit = env.GITHUB_SHA || null;
  let committedAt = null;
  try {
    if (!commit) commit = git(["rev-parse", "HEAD"]).trim();
    committedAt = new Date(git(["log", "-1", "--format=%cI", commit]).trim()).toISOString();
  } catch (e) {
    committedAt = null;
  }
  return { commit: commit || "unknown", committedAt, builtAt: now().toISOString() };
}

module.exports = { readMarker };
