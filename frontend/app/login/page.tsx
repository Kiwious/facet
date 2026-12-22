import Card from "@/components/ui/card";
import Logo from "@/components/logo";
import LoginForm from "@/widgets/auth/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-[350px] max-sm:bg-transparent">
        <Logo />
        <div className="text-xl font-semibold text-center mb-4">Einloggen</div>
        <LoginForm />
      </Card>
    </div>
  );
}
