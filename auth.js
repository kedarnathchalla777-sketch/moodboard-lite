export function setAuth(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}
export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
export function getUser() {
  const u = localStorage.getItem('user');
  return u ? JSON.parse(u) : null;
}
export function isAuthenticated(){
  return !!localStorage.getItem('token');
}
