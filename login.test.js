import test from "node:test";
import assert from "node:assert/strict";
import { createLogin } from "./login.js";

test("请求进行中再次点击只发送一次", async () => {
  let requests = 0;
  const login = createLogin(async () => {
    requests++;
  });
  await Promise.all([login(), login()]);
  assert.equal(requests, 1);
});

test("请求失败后可以重试", async () => {
  let requests = 0;
  const login = createLogin(async () => {
    if (++requests === 1) throw new Error("登录失败");
  });
  await assert.rejects(login(), /登录失败/);
  await login();
  assert.equal(requests, 2);
});

test("登录成功后可以再次登录", async () => {
  let requests = 0;
  const login = createLogin(async () => {
    requests++;
  });
  await login();
  await login();
  assert.equal(requests, 2);
});

test("登录成功后返回用户信息", async () => {
  const login = createLogin(async () => ({ id: 42, name: "小林" }));
  assert.deepEqual(await login(), { id: 42, name: "小林" });
});

test("不同登录实例可以同时发送请求", async () => {
  let finishA;
  const loginA = createLogin(() => new Promise((resolve) => {
    finishA = resolve;
  }));
  let requestsB = 0;
  const userB = { id: 42, name: "小林" };
  const loginB = createLogin(async () => {
    requestsB++;
    return userB;
  });

  const pendingA = loginA();
  try {
    const resultB = await loginB();
    assert.equal(requestsB, 1);
    assert.deepEqual(resultB, userB);
  } finally {
    finishA();
    await pendingA;
  }
});
