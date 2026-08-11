const USER_KEY = 'devsync_user';

const demoUser = {
  id: 'demo-user',
  username: 'demo_dev',
  displayName: 'Alex Chen',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
};

export function getUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loginDemo() {
  localStorage.setItem(USER_KEY, JSON.stringify(demoUser));
  return demoUser;
}

export function logout() {
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated() {
  return !!getUser();
}
