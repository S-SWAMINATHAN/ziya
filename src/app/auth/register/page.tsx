'use client';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import AuthShell, { AuthField, RevealToggle, AuthSubmit, authLegal } from '@/components/auth/AuthShell';
import { IconMail, IconPetalLock, IconUser, IconCheck } from '@/components/icons/ZiyaIcons';

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: '6+ characters', pass: password.length >= 6 },
    { label: 'Uppercase', pass: /[A-Z]/.test(password) },
    { label: 'Number', pass: /\d/.test(password) },
  ];
  const score = checks.filter((c) => c.pass).length;
  const tone = score === 1 ? 'bg-rose-300' : score === 2 ? 'bg-amber-400' : 'bg-emerald-500';

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden"
    >
      <div className="space-y-1.5 px-1 pt-2">
        <div className="flex gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-rose-100">
              <span className={`block h-full origin-left rounded-full transition-transform duration-300 ease-smooth ${tone} ${i < score ? 'scale-x-100' : 'scale-x-0'}`} />
            </span>
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-3 gap-y-1" aria-label="Password requirements">
          {checks.map((c) => (
            <li key={c.label} className={`flex items-center gap-1 text-[11px] font-medium transition-colors ${c.pass ? 'text-emerald-600' : 'text-ink/45'}`}>
              <IconCheck className={`h-3 w-3 transition-opacity ${c.pass ? 'opacity-100' : 'opacity-30'}`} />
              {c.label}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function RegisterContent() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const passwordsMatch = form.confirmPassword.length > 0 && form.password === form.confirmPassword;
  const passwordsMismatch = form.confirmPassword.length > 0 && form.password !== form.confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Welcome to Ziya');
      router.push(redirect);
    } catch {
      toast.error('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      sub="Join Ziya for faster checkout and member offers."
      panelTitle={['Fall in love', 'with every find.']}
      panelLead="One account for your favourites, your orders and first look at every new collection."
      footer={
        <>
          <p className="text-sm text-ink/65">
            Already have an account?{' '}
            <Link
              href={`/auth/login${redirect !== '/' ? `?redirect=${redirect}` : ''}`}
              className="font-semibold text-rose-600 underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </p>
          {authLegal('creating an account')}
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          id="reg-name"
          label="Full name"
          icon={IconUser}
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          autoComplete="name"
        />
        <AuthField
          id="reg-email"
          label="Email address"
          type="email"
          icon={IconMail}
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          autoComplete="email"
          delay={0.06}
        />
        <div>
          <AuthField
            id="reg-password"
            label="Password"
            type={showPass ? 'text' : 'password'}
            icon={IconPetalLock}
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
            autoComplete="new-password"
            delay={0.12}
            suffix={<RevealToggle shown={showPass} onToggle={() => setShowPass(!showPass)} />}
          />
          <AnimatePresence>{form.password && <PasswordStrength password={form.password} />}</AnimatePresence>
        </div>
        <div>
          <AuthField
            id="reg-confirm-password"
            label="Confirm password"
            type={showConfirmPass ? 'text' : 'password'}
            icon={IconPetalLock}
            value={form.confirmPassword}
            onChange={(v) => setForm({ ...form, confirmPassword: v })}
            autoComplete="new-password"
            delay={0.18}
            invalid={passwordsMismatch}
            suffix={
              <span className="flex items-center gap-0.5">
                <AnimatePresence>
                  {passwordsMatch && (
                    <motion.span initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ type: 'spring', duration: 0.35, bounce: 0.3 }}>
                      <IconCheck className="h-4 w-4 text-emerald-500" />
                    </motion.span>
                  )}
                </AnimatePresence>
                <RevealToggle shown={showConfirmPass} onToggle={() => setShowConfirmPass(!showConfirmPass)} />
              </span>
            }
          />
          <AnimatePresence>
            {passwordsMismatch && (
              <motion.p
                role="alert"
                className="ml-1 mt-1.5 text-xs text-red-500"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
              >
                Passwords don&apos;t match
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <AuthSubmit loading={loading} disabled={passwordsMismatch} label="Create account" busyLabel="Creating account…" />
      </form>
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-[calc(100dvh-6rem)] bg-blush" />}>
      <RegisterContent />
    </Suspense>
  );
}
