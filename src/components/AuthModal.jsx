import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  UserPlus,
  LogIn,
  Eye,
  EyeOff,
  Lock,
  Phone,
  Mail,
  Calendar,
  User,
  X,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import {
  sanitizeInput,
  hashPassword,
  generateSalt,
  checkPasswordStrength,
  validateIndianPhone,
  validateEmail,
  calculateAge,
} from '../utils/security';

const USERS_STORAGE_KEY = 'vlh_users_v1';
const SESSION_STORAGE_KEY = 'vlh_session_v1';
const LOCKOUT_KEY = 'vlh_lockout_v1';

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function getSavedSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

export function clearSavedSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [mode, setMode] = useState('signup'); // 'signin' | 'signup'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [lockSeconds, setLockSeconds] = useState(0);

  useEffect(() => {
    const checkLock = () => {
      try {
        const lockData = JSON.parse(localStorage.getItem(LOCKOUT_KEY) || '{}');
        if (lockData.until && lockData.until > Date.now()) {
          setLockSeconds(Math.ceil((lockData.until - Date.now()) / 1000));
        } else {
          setLockSeconds(0);
        }
      } catch {
        setLockSeconds(0);
      }
    };
    checkLock();
    const timer = setInterval(checkLock, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const strength = checkPasswordStrength(password);

  const handleDemoLogin = () => {
    const demoUser = {
      id: 'demo_citizen_1',
      name: 'Rajesh Kumar',
      phone: '9876543210',
      email: 'rajesh.citizen@example.in',
      dob: '1994-05-15',
      verified: true,
    };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(demoUser));
    onAuthSuccess(demoUser);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (lockSeconds > 0) {
      setError(`Too many failed attempts. Try again in ${lockSeconds}s.`);
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    const cleanEmail = sanitizeInput(email).toLowerCase();

    if (mode === 'signup') {
      const cleanName = sanitizeInput(name);
      if (cleanName.length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      if (!validateIndianPhone(cleanPhone)) {
        setError('Please enter a valid 10-digit Indian mobile number.');
        return;
      }
      if (!validateEmail(cleanEmail)) {
        setError('Please enter a valid email address.');
        return;
      }
      if (!dob) {
        setError('Please select your Date of Birth.');
        return;
      }
      const age = calculateAge(dob);
      if (age === null || age < 13 || age > 120) {
        setError('Please enter a valid Date of Birth (minimum age 13).');
        return;
      }
      if (strength.score < 2) {
        setError(
          'Password is too weak. Use at least 8 characters with numbers or uppercase letters.'
        );
        return;
      }

      const users = loadUsers();
      const exists = users.some(
        (u) => u.phone === cleanPhone || u.email === cleanEmail
      );
      if (exists) {
        setError('An account with this phone or email already exists. Please Sign In.');
        return;
      }

      const salt = generateSalt();
      const passwordHash = await hashPassword(password, salt);
      const newUser = {
        id: `usr_${Date.now()}`,
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        dob,
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

      const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        phone: newUser.phone,
        email: newUser.email,
        dob: newUser.dob,
      };
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
      onAuthSuccess(sessionUser);
      onClose();
      return;
    }

    // Sign In
    const identifier = sanitizeInput(email || phone).toLowerCase();
    if (!identifier || !password) {
      setError('Please enter your email/phone and password.');
      return;
    }

    const users = loadUsers();
    const found = users.find(
      (u) =>
        u.email === identifier ||
        u.phone === identifier.replace(/\D/g, '')
    );

    let valid = false;
    if (found) {
      const candidateHash = await hashPassword(password, found.salt);
      valid = candidateHash === found.passwordHash;
    }

    if (!valid) {
      const lockData = JSON.parse(localStorage.getItem(LOCKOUT_KEY) || '{}');
      const attempts = (lockData.attempts || 0) + 1;
      if (attempts >= 5) {
        localStorage.setItem(
          LOCKOUT_KEY,
          JSON.stringify({ attempts: 0, until: Date.now() + 30000 })
        );
        setLockSeconds(30);
        setError('5 failed attempts. Login locked for 30 seconds for security.');
      } else {
        localStorage.setItem(LOCKOUT_KEY, JSON.stringify({ attempts }));
        setError(`Invalid credentials (${5 - attempts} attempts remaining).`);
      }
      return;
    }

    localStorage.removeItem(LOCKOUT_KEY);
    const sessionUser = {
      id: found.id,
      name: found.name,
      phone: found.phone,
      email: found.email,
      dob: found.dob,
    };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    onAuthSuccess(sessionUser);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="User Authentication"
    >
      <div className="relative my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] text-white">
            <ShieldCheck className="h-6 w-6 text-emerald-300" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#1E3A8A]">
              {mode === 'signup' ? 'Citizen Sign Up (नया खाता)' : 'Citizen Sign In (लॉगिन)'}
            </h2>
            <p className="text-xs text-slate-500">
              SHA-256 Encrypted • Auto-fills your legal letters
            </p>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              mode === 'signup'
                ? 'bg-white text-[#1E3A8A] shadow-xs'
                : 'text-slate-600'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            <span>Sign Up</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setError('');
            }}
            className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              mode === 'signin'
                ? 'bg-white text-[#1E3A8A] shadow-xs'
                : 'text-slate-600'
            }`}
          >
            <LogIn className="h-4 w-4" />
            <span>Sign In</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {mode === 'signup' && (
            <>
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">
                  Full Name (पूरा नाम)
                </label>
                <div className="relative">
                  <User className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ramesh Verma"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 pr-3 pl-9 text-base focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    Phone (मोबाइल)
                  </label>
                  <div className="relative">
                    <Phone className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 pr-3 pl-9 text-base focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    Date of Birth (जन्म तिथि)
                  </label>
                  <div className="relative">
                    <Calendar className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 pr-2 pl-9 text-sm focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              {mode === 'signup' ? 'Email Address' : 'Email or 10-digit Phone'}
            </label>
            <div className="relative">
              <Mail className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type={mode === 'signup' ? 'email' : 'text'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  mode === 'signup' ? 'you@example.com' : 'Email or 98XXXXXXXX'
                }
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 pr-3 pl-9 text-base focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">
              Password (पासवर्ड)
            </label>
            <div className="relative">
              <Lock className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 chars, number & uppercase"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 pr-10 pl-9 text-base focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label="Toggle password visibility"
                className="absolute top-2.5 right-2.5 p-1 text-slate-500 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Password Strength Meter */}
            {mode === 'signup' && password.length > 0 && (
              <div className="mt-2 space-y-1">
                <div className="flex gap-1">
                  {[0, 1, 2, 3].map((idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 flex-1 rounded-full ${
                        idx < strength.score ? strength.color : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs font-medium text-slate-600">
                  Strength: <span className="font-bold">{strength.label}</span>{' '}
                  (8+ chars, A-Z, 0-9, symbol)
                </p>
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={lockSeconds > 0}
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#059669] px-4 py-2.5 text-base font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
          >
            {lockSeconds > 0
              ? `Locked (${lockSeconds}s)`
              : mode === 'signup'
                ? 'Create Secure Account'
                : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 border-t border-slate-200 pt-3">
          <button
            type="button"
            onClick={handleDemoLogin}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-bold text-[#1E3A8A] hover:bg-blue-100 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#059669]" />
            <span>Instant Demo Citizen Login (For Testing / Judges)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
