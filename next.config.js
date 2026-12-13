/** @type {import("next").NextConfig} */
module.exports = {
    // Both are needed to stop "next dev" from generating an AGENTS.md in the project
    agentRules: false,
    experimental: { agentUpgrade: false },
    sassOptions: {
        // Turbopack doesn't resolve Bootstrap 4's nested @imports (e.g. "vendor/rfs") without this
        loadPaths: ["node_modules/bootstrap/scss"],
        // Bootstrap 4 predates the Sass module system, so its deprecation warnings aren't actionable here
        quietDeps: true,
        silenceDeprecations: ["import"]
    }
};
