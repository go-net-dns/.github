// Renovate for this organisation, and only this one.
//
// One organisation is a few repositories, so a run never comes near the five
// thousand API requests an hour a token has. A shared runner over hundreds of
// organisations does, and the tail of its list is then never reached.
//
// Each repository extends default.json beside this file, which is where the
// policy lives.
module.exports = {
  platform: 'github',
  // The account blocks pushes that expose a non-noreply email, and Renovate's
  // default author is bot@renovateapp.com. Left alone, every branch push is
  // rejected and the run still reports success.
  gitAuthor: 'tannevaled <tannevaled@users.noreply.github.com>',
  autodiscover: true,
  autodiscoverFilter: ['go-net-dns/**'],
  onboarding: false,
  requireConfig: 'optional',
  dependencyDashboard: { enabled: true },
  repositoryCache: 'enabled',
  // default.json is a preset: on its own it reaches only the repositories that
  // name it in `extends`. Inheriting it applies the policy to a repository
  // that carries no Renovate file too, instead of Renovate's defaults.
  inheritConfig: true,
  inheritConfigRepoName: '{{parentOrg}}/.github',
  inheritConfigFileName: 'default.json',
  // Loud when absent. Left at its default of false, Renovate proceeds silently
  // when the file is missing.
  inheritConfigStrict: true,
};
