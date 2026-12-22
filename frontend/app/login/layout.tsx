export default function LoginLayout({ children }: LayoutProps<"/login">) {
  return (
    <main className="sm:mx-auto min-w-0 sm:max-w-6xl w-full flex-1">
      {children}
    </main>
  );
}
