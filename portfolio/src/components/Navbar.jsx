import { cn } from "@/lib/utils";
import { useEffect, useState, useContext } from "react";
import { Menu, X, LogOut, User as UserIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext"; // Make sure path is correct

// Only scroll links go here!
const navItems = [
    {name: "Home", href: "#hero"},
    {name: "About", href: "#about"},
    {name: "Projects", href: "#projects"},
    {name: "Education", href: "#education"},
    {name: "Services", href: "#services"},
    {name: "Contact", href: "#contact"},
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false); // fixed default to false
    
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            // Fixed window.screenY to window.scrollY
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = () => {
        logout(); // Clears context and localStorage
        setIsMenuOpen(false);
        navigate("/"); // Redirect to home
    };

    return (
    <nav 
        className={cn(
            "fixed w-full z-40 bg-card border-b border-border/40 transition-all duration-300",
            isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
        )} 
        >
            <div className="container flex items-center justify-between">
                <a className="text-xl font-bold text-primary flex items-center gap-3 cursor-pointer group" href="#hero">
                    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 shadow-md group-hover:scale-105 transition-transform duration-300">
                        <div className="absolute -inset-0.5 rounded-xl bg-primary/40 blur-xs opacity-50" />
                        <span className="relative z-10 text-white text-base font-extrabold tracking-wider">
                            AJ
                        </span>
                    </div>
                    <span className="text-glow text-foreground font-semibold tracking-wide">
                        Portfolio
                    </span>
                </a>

                {/*Desktop Navigation*/}
                <div className="hidden md:flex items-center space-x-8">
                    
                    {/* Normal Scroll Links */}
                    {navItems.map((item, key) => (
                        <a key={key} href={item.href} className="text-foreground/80 hover:text-primary transition-colors duration-300">
                            {item.name}
                        </a>
                    ))}

                    {/* Conditional Auth Links */}
                    {user ? (
                        <div className="flex items-center gap-4 border-l pl-4 border-border">
                            <span className="flex items-center gap-2 text-sm font-medium text-primary">
                                <UserIcon size={16} /> 
                                {user.name} ({user.role})
                            </span>
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition-colors"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4 border-l pl-4 border-border">
                            <Link to="/signin" className="text-foreground/80 hover:text-primary transition-colors">
                                Sign In
                            </Link>
                            <Link to="/signup" className="cosmic-button py-2 px-4 text-sm">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>

                {/*Mobile Navigation Toggle*/}
                <button
  onClick={() => setIsMenuOpen((prev) => !prev)}
  aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
  className="md:hidden p-2 text-foreground z-50"
>

                    {isMenuOpen ? <X size={24}/> : <Menu size={24}/>}{" "}
                </button>

                {/*Mobile Menu*/}
                <div 
                    className={cn(
                        "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
                        "transition-all duration-300 md:hidden",
                        isMenuOpen 
                            ? "opacity-100 pointer-events-auto" 
                            : "opacity-0 pointer-events-none"
                    )}
                >
                    <div className="flex flex-col space-y-8 text-xl items-center">
                        {/* Scroll Links */}
                        {navItems.map((item, key) => (
                            <a 
                                key={key} 
                                href={item.href} 
                                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </a>
                        ))}

                        {/* Conditional Mobile Auth Links */}
                        {user ? (
                            <>
                                <span className="text-primary font-bold text-sm">
                                    Logged in as {user.name} ({user.role})
                                </span>
                                <button 
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 text-red-500 hover:text-red-600"
                                >
                                    <LogOut size={20} /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to="/signin" 
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-foreground/80 hover:text-primary"
                                >
                                    Sign In
                                </Link>
                                <Link 
                                    to="/signup" 
                                    onClick={() => setIsMenuOpen(false)}
                                    className="cosmic-button py-2 px-6"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
    </nav>
    );
};