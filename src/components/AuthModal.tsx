import { useState } from 'react';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || busy) return;

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Entre une adresse e-mail valide.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    setBusy(true);
    setError('');
    setNotice('');

    try {
      if (mode === 'signup') {
        const { data, error: signUpErr } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
        });
        if (signUpErr) {
          setError(signUpErr.message);
          return;
        }
        if (data.session) {
          onSuccess('Compte créé et synchronisé.');
          onClose();
        } else {
          setNotice(
            'Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse puis connecte-toi.',
          );
          setMode('login');
        }
      } else {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (signInErr) {
          setError('E-mail ou mot de passe incorrect.');
          return;
        }
        onSuccess('Connecté à ton compte.');
        onClose();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'login' ? 'Connexion' : 'Créer un compte'}
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
    >
      <div className="modal-in">
        <h2>{mode === 'login' ? 'Se connecter' : 'Créer un compte'}</h2>
        <p className="text-sm">
          Synchronise ta collection, ton profil et tes paquets sur tous tes
          appareils.
        </p>

        <form onSubmit={(e) => void handleSubmit(e)}>
          <input
            type="email"
            autoComplete="email"
            placeholder="Adresse e-mail"
            aria-label="Adresse e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={busy}
          />
          <input
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            placeholder="Mot de passe (6 caractères min.)"
            aria-label="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={busy}
          />

          {error && (
            <div className="err" role="alert">
              {error}
            </div>
          )}
          {notice && (
            <p className="mt-2 text-sm text-[#5ec8f8]" role="status">
              {notice}
            </p>
          )}

          <div className="mbtns mt-3">
            <button
              type="button"
              className="btn sec"
              disabled={busy}
              onClick={onClose}
            >
              Annuler
            </button>
            <button type="submit" className="btn" disabled={busy}>
              {busy
                ? 'Patiente…'
                : mode === 'login'
                  ? 'Connexion'
                  : 'Créer'}
            </button>
          </div>
        </form>

        <button
          type="button"
          className="mt-3 w-full py-2 text-center text-sm font-medium text-[#5ec8f8]"
          disabled={busy}
          onClick={() => {
            setError('');
            setNotice('');
            setMode((m) => (m === 'login' ? 'signup' : 'login'));
          }}
        >
          {mode === 'login'
            ? 'Pas encore de compte ? En créer un'
            : 'Déjà un compte ? Se connecter'}
        </button>
      </div>
    </div>
  );
}
