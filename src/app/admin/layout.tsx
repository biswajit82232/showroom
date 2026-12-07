import type { Metadata } from "next";
import { logout } from "@/app/admin/actions";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Staff · BISWAJIT POWER HUB",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAdmin();

  return (
    <div className="wrap">
      <header className="admin-bar">
        <a className="brand" href="/">
          BISWAJIT POWER HUB
        </a>
        {authed ? (
          <form action={logout}>
            <button className="btn" type="submit">
              Log out
            </button>
          </form>
        ) : null}
      </header>
      <main id="main">{children}</main>
    </div>
  );
}
