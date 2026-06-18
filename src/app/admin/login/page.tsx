import { redirect } from "next/navigation";
import { auth, signIn } from "@/lib/auth";
import { AuthError } from "next-auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

async function loginAction(formData: FormData) {
  "use server";
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      redirect("/admin/login?error=invalid");
    }
    throw err;
  }
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  if (session?.user) redirect("/admin");
  const { error } = await searchParams;

  return (
    <main className="min-h-screen grid place-items-center px-6">
      <form
        action={loginAction}
        className="glass w-full max-w-sm rounded-2xl p-8 space-y-5"
      >
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-gradient">Admin login</h1>
          <p className="text-sm text-[color:var(--color-fg-muted)]">
            Sign in to manage the portfolio.
          </p>
        </header>

        <div className="space-y-3">
          <Input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
          <Input
            name="password"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
        </div>

        {error === "invalid" && (
          <p className="text-sm text-rose-400">Invalid email or password.</p>
        )}

        <Button type="submit" className="w-full" variant="primary">
          Sign in
        </Button>
      </form>
    </main>
  );
}
