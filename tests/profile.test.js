const test = require("node:test");
const assert = require("node:assert/strict");
const update = require("../backend/updateProfilePhoto");

const pic = "https://res.cloudinary.com/dow3bm9uo/image/upload/v1/avatar.jpg";
async function run(user, body, model = async () => ({ pic })) {
  const calls = [];
  const res = {
    code: 200,
    status(code) { this.code = code; return this; },
    json(value) { this.body = value; },
  };
  await update({ findByIdAndUpdate(...args) { calls.push(args); return model(); } })(
    { user, body }, res, (err) => { res.error = err; }
  );
  return { res, calls };
}

test("requires a resolved account", async () => {
  const { res, calls } = await run(null, { pic });
  assert.equal(res.code, 401);
  assert.equal(calls.length, 0);
});

test("uses the signed-in account and only persists the photo", async () => {
  const { res, calls } = await run({ _id: "current" }, { pic, user: { _id: "other" } });
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], "current");
  assert.deepEqual(calls[0][1], { $set: { pic } });
  assert.deepEqual(res.body, { pic });
});

test("rejects missing or unrelated image sources before writing", async () => {
  for (const value of [null, "", "https://example.com/avatar.jpg", pic.replace("https:", "http:")]) {
    const { res, calls } = await run({ _id: "current" }, { pic: value });
    assert.equal(res.code, 400);
    assert.equal(calls.length, 0);
  }
});

test("does not report success on missing accounts or failed writes", async () => {
  const user = { _id: "current" };
  assert.equal((await run(user, { pic }, async () => null)).res.code, 404);
  const error = new Error("offline");
  const { res } = await run(user, { pic }, async () => { throw error; });
  assert.equal(res.error, error);
  assert.equal(res.body, undefined);
});
