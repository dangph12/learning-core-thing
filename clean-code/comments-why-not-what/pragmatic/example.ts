// Pragmatic: Contract + Why + Warning
/** Idempotent per id; does not mutate caller array. */
export async function sync(ids: readonly string[]): Promise<void> {
  if (ids.length === 0) return;
  // WHY: Partner locks rows in payload order; sorting prevents deadlocks (#412).
  await send([...ids].sort());
  // WARNING: Do not remove/parallelize; WAF bans IP above ~3 req/s.
  await sleep(300);
}
async function send(_ids: string[]) {}
async function sleep(ms: number) {
  await new Promise(r => setTimeout(r, ms));
}
