import { redirect } from "next/navigation";
import { LoginForm } from "@/app/admin/login/login-form";
import { adminConfigured, isAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <div className="narrow stack">
      <p className="eyebrow">Staff</p>
      <h1 className="model-name">Sign in</h1>
      {adminConfigured() ? (
        <>
          <p className="lede">Enter the showroom password.</p>
          {process.env.NODE_ENV !== "production" ? (
            <p className="hint">Local development uses the password written in the README until ADMIN_PASSWORD is set.</p>
          ) : null}
          <LoginForm />
        </>
      ) : (
        <p className="lede">This panel is locked until ADMIN_PASSWORD is set.</p>
      )}
    </div>
  );
}
