import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                <span className="text-primary font-bold text-sm">C</span>
              </div>
              <span className="font-bold text-lg tracking-tight">COMMAND</span>
            </div>
            <p className="text-text-secondary text-sm max-w-sm">
              Organize the overwhelmed. Your AI Chief of Staff that protects what matters most.
            </p>
            <p className="text-text-secondary/60 text-xs mt-4">
              A{" "}
              <a
                href="https://vilmureventures.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Vilmure Ventures
              </a>{" "}
              Platform
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Product</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-text-secondary hover:text-primary transition-colors">Home</Link>
              <Link href="/pricing" className="block text-sm text-text-secondary hover:text-primary transition-colors">Pricing</Link>
              <Link href="/about" className="block text-sm text-text-secondary hover:text-primary transition-colors">About</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Account</h4>
            <div className="space-y-2">
              <Link href="/signup" className="block text-sm text-text-secondary hover:text-primary transition-colors">Sign Up</Link>
              <Link href="/login" className="block text-sm text-text-secondary hover:text-primary transition-colors">Log In</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-surface-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary/50">
            &copy; {new Date().getFullYear()} Vilmure Ventures, LLC. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary/40">
            Built by a human and an AI. Stevensville, Michigan.
          </p>
        </div>
      </div>
    </footer>
  );
}
