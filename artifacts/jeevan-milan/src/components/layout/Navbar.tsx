import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Menu, X, User as UserIcon } from "lucide-react";
import { useState } from "react";
import { useLogoutUser } from "@workspace/api-client-react";

export function Navbar() {
  const [location] = useLocation();
  const { logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logoutMutation = useLogoutUser();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, { onSuccess: () => logout() });
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Profiles", href: "/search" },
    { name: "Premium", href: "/premium" },
    { name: "Success Stories", href: "/success-stories" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/favicon.svg" alt="Jeevan Milan" className="h-8 w-8 rounded-lg" />
          <span className="font-serif font-bold text-xl tracking-tight text-foreground">Jeevan Milan</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-primary">
                Dashboard
              </Link>
              <div className="h-8 w-px bg-border mx-1" />
              <Button variant="ghost" size="sm" onClick={handleLogout}>Log out</Button>
              <Link href="/profile">
                <Button size="icon" variant="outline" className="rounded-full h-9 w-9">
                  <UserIcon className="h-4 w-4" />
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="rounded-full px-5">Register Free</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/98 backdrop-blur p-4 flex flex-col gap-3 shadow-xl absolute w-full">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium p-2.5 rounded-xl ${location === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px w-full bg-border my-1" />
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium p-2.5 rounded-xl text-foreground hover:bg-muted">Dashboard</Link>
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium p-2.5 rounded-xl text-foreground hover:bg-muted">My Profile</Link>
              <Button variant="outline" onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full justify-start">Log out</Button>
            </>
          ) : (
            <div className="flex flex-col gap-2">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full">Log in</Button>
              </Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full">Register Free</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
