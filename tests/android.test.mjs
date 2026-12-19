import test from "node:test";
import assert from "node:assert/strict";
import { consumeReturn, returnUri } from "../src/lib/native-auth.ts";
import { connectDevice } from "../src/lib/device.ts";
import { defaultState, recordCount, vibrate } from "../src/lib/dhikr-store.ts";
import { importBackup, exportBackup } from "../src/lib/persistence.ts";

function pending(expires = 500) {
  let entry = JSON.stringify({
    nonce: "one",
    purpose: "login",
    expires,
    path: "https://external.invalid",
  });
  return {
    getItem: () => entry,
    removeItem: () => {
      entry = null;
    },
  };
}
const ok = returnUri + "?request=one&code=code-1234";
test("callback is bound to a single request, destination and lifetime", () => {
  const store = pending();
  for (const bad of [
    ok.replace("auth/", "auth.evil/"),
    ok.replace("one", "other"),
    ok.replace("/callback", "/another"),
    ok + "&request=two",
    ok + "&code=12345678",
    ok + "#access_token=value",
    ok.replace("auth/", "auth:8888/"),
  ]) {
    assert.equal(consumeReturn(bad, store, 100), undefined);
  }
  assert.equal(consumeReturn(ok, pending(99), 100), undefined);
  assert.deepEqual(consumeReturn(ok, store, 100), {
    code: "code-1234",
    purpose: "login",
    path: "/settings",
  });
  assert.equal(consumeReturn(ok, store, 100), undefined);
});
test("OAuth cancellation consumes state without exchanging a code", () => {
  const store = pending();
  assert.equal(
    consumeReturn(returnUri + "?request=one&error=access_denied", store, 100).code,
    null,
  );
  assert.equal(consumeReturn(ok, store, 100), undefined);
});
test("rapid counts survive JSON recovery with every palette", () => {
  let state = defaultState();
  for (let i = 0; i < 500; i++) state = recordCount(state).after;
  for (const theme of ["pearl", "charcoal", "ivory", "black", "emerald"]) {
    state.settings.theme = theme;
    const copy = importBackup(exportBackup(state));
    assert.equal(copy.settings.theme, theme);
    assert.equal(
      Object.values(copy.todayCounts).reduce((a, b) => a + b, 0),
      500,
    );
  }
});
test("native pulses use distinct effects without waiting for the device", () => {
  const pulses = [];
  connectDevice({
    pulse: async ({ kind }) => {
      pulses.push(kind);
    },
  });
  try {
    vibrate();
    vibrate(10, "complete");
    vibrate(10, "confirm");
    assert.deepEqual(pulses, ["tap", "complete", "confirm"]);
  } finally {
    connectDevice(undefined);
  }
});
