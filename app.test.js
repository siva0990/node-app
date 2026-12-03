const { test } = require("node:test");
const assert = require("node:assert");
const { getMessage } = require("./app");

test("application message", () => {
    assert.strictEqual(
        getMessage(),
        "Hello from Node.js Application!"
    );
});
