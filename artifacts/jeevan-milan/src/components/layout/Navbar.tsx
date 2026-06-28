import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Heart, Menu, X, User as UserIcon } from "lucide-react";
import { useState } from "react";
import { useLogoutUser } from "@workspace/api-client-react";

export function Navbar() {
  const [location] = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const logoutMutation = useLogoutUser();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        logout();
      }
    });
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Premium", href: "/premium" },
    { name: "Success Stories", href: "/success-stories" },
    { name: "Search", href: "/search" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-full">
            <Heart className="h-5 w-5 text-primary-foreground fill-primary-foreground" />
          </div>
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

        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-primary">
                Dashboard
              </Link>
              <div className="h-8 w-px bg-border mx-2"></div>
              <Button variant="ghost" onClick={handleLogout}>Log out</Button>
              <Link href="/profile">
                <Button size="icon" variant="outline" className="rounded-full">
                  <UserIcon className="h-4 w-4" />
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link href="/register">
                <Button>Register Free</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 flex flex-col gap-4 shadow-lg absolute w-full">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium p-2 rounded-md ${location === link.href ? "bg-primary/10 text-primary" : "text-foreground"}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px w-full bg-border my-2"></div>
          {isAuthenticated ? (
            <>
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium p-2 rounded-md text-foreground">
                Dashboard
              </Link>
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium p-2 rounded-md text-foreground">
                My Profile
              </Link>
              <Button variant="outline" onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full justify-start">
                Log out
              </Button>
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
