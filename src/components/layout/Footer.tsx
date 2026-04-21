export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="container-page py-8 text-sm text-gray-600">
        <p>© {new Date().getFullYear()} NovaCart. Built with Next.js 16, tRPC, and TypeScript.</p>
      </div>
    </footer>
  );
}
