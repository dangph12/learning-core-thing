// Naive: comment "What" vô nghĩa, thiếu "Why"
export async function sync(ids: string[]): Promise<void> {
  if (ids.length === 0) return; // Return if empty
  ids.sort(); // Sort ascending
  await send(ids); // Send ids
  await sleep(300); // Wait 300ms
}
async function send(_ids: string[]) {}
async function sleep(ms: number) {
  await new Promise(r => setTimeout(r, ms));
}
