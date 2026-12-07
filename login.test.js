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
