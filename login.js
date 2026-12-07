export function createLogin(send) {
  return async function login() {
    await send();
  };
}
