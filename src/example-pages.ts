// Read the route filenames without importing their components into the palette.
const routes = Object.keys(import.meta.glob("./pages/{directory,profile}.astro"));
export const hasDirectory = routes.includes("./pages/directory.astro");
export const hasProfile = routes.includes("./pages/profile.astro");
