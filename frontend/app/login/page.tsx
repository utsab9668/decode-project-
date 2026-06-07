import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(50,227,255,0.12),transparent_40%),radial-gradient(circle_at_bottom,_rgba(140,63,255,0.1),transparent_35%)] px-6 py-12">
      <LoginForm />
    </main>
  );
}
