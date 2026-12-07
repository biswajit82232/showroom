export function SiteFrame({
  children,
  home = false,
}: {
  children: React.ReactNode;
  home?: boolean;
}) {
  return (
    <div className="wrap">
      {home ? null : (
        <a className="brand" href="/">
          BISWAJIT POWER HUB
        </a>
      )}
      <main id="main">{children}</main>
      <footer className="footer">
        <p>Berhampore, West Bengal</p>
        <a href="/admin">Staff</a>
      </footer>
    </div>
  );
}
