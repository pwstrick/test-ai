export function createLogin(send) {
  let pending = false;
  return async function login() {
    if (pending) return;
    pending = true;
    try {
      await send();
    } finally {
      pending = false;
    }
  };
}
