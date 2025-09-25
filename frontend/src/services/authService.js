const TOKEN_KEY = 'crm_token';
export function setTokenToStorage(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}
export function getTokenFromStorage() {
  return localStorage.getItem(TOKEN_KEY);
}
