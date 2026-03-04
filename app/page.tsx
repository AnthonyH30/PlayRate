import { LoginForm } from "@/components/login-form";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10 bg-primary">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm />
        <Link className="text-green-500" href="/home">
          Home
        </Link>
      </div>
    </div>
  );
}
