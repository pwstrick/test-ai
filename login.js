export function createLogin(send) {
  let pending = false;
  return async function login() {
    if (pending) return;
    pending = true;
    try {
      return await send();
    } finally {
      pending = false;
    }
  };
}
