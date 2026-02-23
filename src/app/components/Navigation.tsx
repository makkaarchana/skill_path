import { Link, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { Button } from "@/app/components/ui/button";
import { Moon, Sun, Menu, User, Home, Target, GitCompare, Info } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/app/components/ui/sheet";
import { useState } from "react";

export function Navigation() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <Target className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl">SkillPath</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/" active={isActive("/")}>
            <Home className="h-4 w-4 mr-2" />
            Home
          </NavLink>
          <NavLink to="/quiz" active={isActive("/quiz")}>
            <Target className="h-4 w-4 mr-2" />
            Quiz
          </NavLink>
          <NavLink to="/compare" active={isActive("/compare")}>
            <GitCompare className="h-4 w-4 mr-2" />
            Compare
          </NavLink>
          <NavLink to="/about" active={isActive("/about")}>
            <Info className="h-4 w-4 mr-2" />
            About
          </NavLink>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Button variant="ghost" size="icon" asChild className="hidden md:flex">
            <Link to="/profile">
              <User className="h-5 w-5" />
            </Link>
          </Button>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-8">
                <MobileNavLink to="/" onClick={() => setOpen(false)}>
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </MobileNavLink>
                <MobileNavLink to="/quiz" onClick={() => setOpen(false)}>
                  <Target className="h-4 w-4 mr-2" />
                  Take Quiz
                </MobileNavLink>
                <MobileNavLink to="/dashboard" onClick={() => setOpen(false)}>
                  <Target className="h-4 w-4 mr-2" />
                  Dashboard
                </MobileNavLink>
                <MobileNavLink to="/compare" onClick={() => setOpen(false)}>
                  <GitCompare className="h-4 w-4 mr-2" />
                  Compare
                </MobileNavLink>
                <MobileNavLink to="/about" onClick={() => setOpen(false)}>
                  <Info className="h-4 w-4 mr-2" />
                  About
                </MobileNavLink>
                <MobileNavLink to="/profile" onClick={() => setOpen(false)}>
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </MobileNavLink>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  to,
  active,
  children,
}: {
  to: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      className={`flex items-center text-sm font-medium transition-colors hover:text-primary ${
        active ? "text-primary" : "text-muted-foreground"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({
  to,
  onClick,
  children,
}: {
  to: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
    >
      {children}
    </Link>
  );
}
