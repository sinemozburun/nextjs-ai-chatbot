// Database migrations disabled for this deployment.
// You can safely delete or ignore this file.

export async function runMigrate() {
  console.log("MIGRATION SKIPPED: No database is being used.");
}

// If any code imports and calls runMigrate, it's now a harmless no-op.
