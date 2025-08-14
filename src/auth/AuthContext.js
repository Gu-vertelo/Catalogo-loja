import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const signIn = async ({ email, password }) => {
    if (!email || !password) throw new Error('Preencha e-mail e senha.');
    const emailOk = /.+@.+\..+/.test(email);
    if (!emailOk) throw new Error('E-mail inválido.');
    setUser({ email });
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);