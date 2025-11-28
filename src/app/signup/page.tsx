
import { SignupForm } from "@/components/auth/signup-form";
import { Logo } from "@/components/logo";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted">
      <div className="w-full max-w-sm">
        <Logo className="mx-auto text-center text-4xl mb-8" />
        <SignupForm />
      </div>
    </main>
  );
}
