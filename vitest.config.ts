import { configDefaults, defineConfig } from 'vitest/config';

// Claude Code keeps working copies of the repository under .claude/worktrees/.
// Without this, `npm test` would also run the tests inside those copies.
export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, '.claude/**'],
  },
});
