'use client';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import AuthShell, { AuthField, RevealToggle, AuthSubmit, authLegal } from '@/components/auth/AuthShell';
import { IconMail, IconPetalLock } from '@/components/icons/ZiyaIcons';

function LoginContent() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back');
      router.push(redirect);
    } catch {
      toast.error('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      sub="Sign in to continue shopping with Ziya."
      panelTitle={['Your style,', 'curated for you.']}
      panelLead="Sign in for your wishlist, order history and the newest drops before anyone else."
      footer={
        <>
          <p className="text-sm text-ink/65">
            New to ZiyaKart?{' '}
            <Link
              href={`/auth/register${redirect !== '/' ? `?redirect=${redirect}` : ''}`}
              className="font-semibold text-rose-600 underline-offset-4 hover:underline"
            >
              Create an account
            </Link>
          </p>
          {authLegal('signing in')}
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          id="login-email"
          label="Email address"
          type="email"
          icon={IconMail}
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          autoComplete="email"
        />
        <AuthField
          id="login-password"
          label="Password"
          type={showPass ? 'text' : 'password'}
          icon={IconPetalLock}
          value={form.password}
          onChange={(v) => setForm({ ...form, password: v })}
          autoComplete="current-password"
          delay={0.08}
          suffix={<RevealToggle shown={showPass} onToggle={() => setShowPass(!showPass)} />}
        />
        <div className="flex justify-end">
          <Link href="/auth/forgot-password" className="text-xs font-medium text-rose-600 underline-offset-4 hover:underline">
            Forgot password?
          </Link>
        </div>
        <AuthSubmit loading={loading} label="Sign in" busyLabel="Signing in…" />
      </form>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[calc(100dvh-6rem)] bg-blush" />}>
      <LoginContent />
    </Suspense>
  );
}
