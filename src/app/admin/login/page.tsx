import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto mt-16 max-w-sm rounded-2xl border border-border bg-white p-8">
      <h1 className="text-2xl font-bold text-forest">Admin sign in</h1>
      <p className="mt-2 text-sm text-body">Malaysia Grass Cutting &amp; Cleaning</p>
      <LoginForm />
    </div>
  );
}
