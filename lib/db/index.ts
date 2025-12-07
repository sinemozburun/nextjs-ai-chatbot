// Database disabled — returning mock client.

export const db = {
  insert: () => Promise.resolve(),
  select: () => Promise.resolve([]),
  update: () => Promise.resolve(),
};

// This mock prevents Drizzle/PG calls during Vercel build or runtime when a real
// database is not available. Replace with real client when enabling DB.
