// Pages Function for /go/* (roadmap #20). Logic lives in /lib/go-core.js (unit-tested with node --test).
// Binding: D1 database bound as CLICKS (see dasteh/README.md). Table: dasteh/schema.sql.
import { handle } from "../../lib/go-core.js";

export function onRequest(context) {
  return handle(context.request, context.env, (p) => context.waitUntil(p));
}
