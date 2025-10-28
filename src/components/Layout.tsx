import { Outlet, Link, useLocation } from "react-router-dom";
import { Search, Upload, BookOpen, Download, Menu, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/components/ThemeProvider";

const Layout = () => {
  const location = useLocation();

  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const navigation = [
    { name: "Search", href: "/", icon: Search },
    { name: "Upload", href: "/upload", icon: Upload },
    { name: "Library", href: "/library", icon: BookOpen },
    { name: "Export", href: "/export", icon: Download },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const NavLinks = () => (
    <>
      {navigation.map((item) => (
        <Link
          key={item.name}
          to={item.href}
          className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
            isActive(item.href)
              ? "bg-primary text-primary-foreground shadow-md"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <item.icon className="h-5 w-5 mr-3" />
          {item.name}
        </Link>
      ))}
    </>
  );

  const ThemeToggleButton = () => (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      className="relative"
    >
      <Sun className="h-5 w-5 transition-all duration-300 ease-out rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 transition-all duration-300 ease-out rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent-deep rounded-lg flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <span className="font-heading font-bold text-xl">Research Analyzer</span>
              </Link>
            </div>

            <div className="flex items-center space-x-2">
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-2">
                <NavLinks />
              </nav>

              <ThemeToggleButton />

              {/* Mobile Navigation */}
              <Sheet>
                <SheetTrigger asChild className="md:hidden">
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-64">
                  <div className="flex flex-col space-y-2 mt-8">
                    <NavLinks />
                  </div>
                  <div className="mt-6 border-t pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Theme</span>
                      <ThemeToggleButton />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/30 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Research Analyzer. Empowering academic research through automation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;