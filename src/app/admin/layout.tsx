// Pass-through. The dashboard's sidebar + auth check live in
// app/admin/(dash)/layout.tsx so they don't wrap the login page.
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
