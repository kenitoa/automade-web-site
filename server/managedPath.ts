import path from "node:path";
import { contained } from "./http";

/** Accept paths spelled with either the configured root or its realpath.
 * Callers must still check real containment and any link restrictions. */
export function managedRelative(root: string, realRoot: string, target: string): string | null {
  for (const base of [root, realRoot]) {
    if (contained(base, target)) return path.relative(path.resolve(base), path.resolve(target));
  }
  return null;
}
