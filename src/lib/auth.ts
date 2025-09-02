/**
 * Very small client-side auth for demo purposes.
 * In production you'd replace this with real backend calls.
 */
const LS_KEY = "sw_demo_user";

export type User = { email: string; name: string };

export const register = async (
  email: string,
  name: string,
  password: string
) => {
  const raw = localStorage.getItem("sw_users");
  let users: Array<any> = [];

  // tenta parsear com segurança e garantir que users é um array
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        users = parsed;
      } else if (parsed && Array.isArray((parsed as any).users)) {
        // caso alguém tenha salvo { users: [...] } por engano
        users = (parsed as any).users;
      } else {
        users = [];
      }
    } catch (err) {
      // JSON inválido -> limpar para não quebrar
      users = [];
    }
  }

  // verifica se já existe
  if (users.some((u: any) => u.email === email)) {
    throw new Error("Email already registered");
  }

  // adiciona e salva corretamente (array)
  users.push({ email, name, password });
  localStorage.setItem("sw_users", JSON.stringify(users));

  // auto-login
  localStorage.setItem(LS_KEY, JSON.stringify({ email, name }));
  return { email, name };
};

export const login = async (email: string, password: string) => {
  const users = JSON.parse(localStorage.getItem("sw_users") || "[]");
  const user = users.find(
    (u: any) => u.email === email && u.password === password
  );
  if (!user) throw new Error("Invalid credentials");
  const publicUser = { email: user.email, name: user.name };
  localStorage.setItem(LS_KEY, JSON.stringify(publicUser));
  return publicUser;
};

export const logout = () => {
  localStorage.removeItem(LS_KEY);
};

export const currentUser = (): User | null => {
  const v = localStorage.getItem(LS_KEY);
  return v ? JSON.parse(v) : null;
};
