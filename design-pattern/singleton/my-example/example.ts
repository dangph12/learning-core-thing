import { ConfigStore } from "./config-store.ts";

const config = ConfigStore.getInstance();
config.set("theme", "dark");

const anotherCaller = ConfigStore.getInstance();
console.log(`Theme from another caller: ${anotherCaller.get("theme")}`);
