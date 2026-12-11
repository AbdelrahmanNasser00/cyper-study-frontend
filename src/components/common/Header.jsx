import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Heart,
  BookOpen,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  Sparkles,
  Settings,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  logout,
  selectCurrentUser,
  selectIsAuthenticated,
  selectIsInstructor,
  selectIsStudent,
} from "@/store/Slices/authSlice";
import { clearCart } from "@/store/Slices/cartSlice";
import { setWishlistItems } from "@/store/Slices/wishListSlice";
import { baseApi } from "@/services/baseApi";
import { useGetProfileQuery } from "@/services/profileApi";
import { useGetWishlistQuery } from "@/services/wishlistApi";
import { useGetCartQuery } from "@/services/cartApi";
import { CATEGORIES } from "@/utils/constants";
import { getUserInitials } from "@/utils/courseHelpers";
import BrandLogo from "./BrandLogo";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = useSelector(selectIsAuthenticated);
  const currentUser = useSelector(selectCurrentUser);
  const isInstructor = useSelector(selectIsInstructor);
  const isStudent = useSelector(selectIsStudent);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileQuery, setMobileQuery] = useState("");

  const { data: profile } = useGetProfileQuery(undefined, {
    skip: !isLoggedIn,
  });

  const { data: wishlistData } = useGetWishlistQuery(undefined, {
    skip: !isLoggedIn || !isStudent,
  });

  const { data: cartData } = useGetCartQuery(undefined, {
    skip: !isLoggedIn || !isStudent,
  });

  const wishlistCount = Array.isArray(wishlistData) ? wishlistData.length : 0;
  const cartItems = Array.isArray(cartData)
    ? cartData
    : Array.isArray(cartData?.items)
    ? cartData.items
    : [];
  const cartCount = cartItems.length;

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    dispatch(setWishlistItems([]));
    dispatch(baseApi.util.resetApiState());
    setIsMenuOpen(false);
    toast.success("Signed out successfully");
    navigate("/");
  };

  const handleMobileSearch = (e) => {
    e.preventDefault();
    const trimmed = mobileQuery.trim();
    setIsMenuOpen(false);
    if (trimmed) {
      navigate(`/courses?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/courses");
    }
  };

  const displayName =
    [profile?.firstname, profile?.lastname].filter(Boolean).join(" ").trim() ||
    currentUser?.email ||
    "Account";
  const initials = getUserInitials(profile || currentUser);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? "text-primary font-semibold"
        : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Brand & Primary Nav */}
          <div className="flex items-center gap-8">
            <BrandLogo />

            <nav className="hidden lg:flex items-center gap-6">
              <NavLink to="/courses" className={navLinkClass}>
                Explore Courses
              </NavLink>

              <DropdownMenu>
                <DropdownMenuTrigger className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors outline-none cursor-pointer">
                  Categories
                  <ChevronDown className="size-3.5 opacity-70" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-60 p-1.5">
                  <DropdownMenuLabel className="text-xs text-muted-foreground">
                    Browse by Topic
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {CATEGORIES.map((cat) => (
                    <DropdownMenuItem key={cat.id} asChild>
                      <Link
                        to={`/categories/${encodeURIComponent(cat.slug)}`}
                        className="cursor-pointer"
                      >
                        {cat.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link
                      to="/categories"
                      className="cursor-pointer font-medium text-primary"
                    >
                      View All Categories
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>

              {!isInstructor && (
                <NavLink to="/join" className={navLinkClass}>
                  Teach
                </NavLink>
              )}
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />

            {isLoggedIn ? (
              <>
                {isStudent && (
                  <>
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="relative rounded-full text-muted-foreground hover:text-foreground"
                    >
                      <Link to="/wishlist" aria-label="Wishlist">
                        <Heart className="size-5" />
                        {wishlistCount > 0 && (
                          <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold min-w-4.5 h-4.5 px-1 rounded-full flex items-center justify-center shadow-xs">
                            {wishlistCount}
                          </span>
                        )}
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="relative rounded-full text-muted-foreground hover:text-foreground"
                    >
                      <Link to="/cart" aria-label="Shopping cart">
                        <ShoppingCart className="size-5" />
                        {cartCount > 0 && (
                          <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold min-w-4.5 h-4.5 px-1 rounded-full flex items-center justify-center shadow-xs">
                            {cartCount}
                          </span>
                        )}
                      </Link>
                    </Button>
                  </>
                )}

                {isInstructor && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="ml-1 hidden lg:inline-flex"
                  >
                    <Link to="/instructor/dashboard">
                      <LayoutDashboard className="size-4" />
                      Instructor Studio
                    </Link>
                  </Button>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      aria-label="Account menu"
                      className="ml-1 rounded-full p-0.5 ring-2 ring-transparent hover:ring-primary/30 focus-visible:ring-primary transition-all cursor-pointer outline-none"
                    >
                      <Avatar className="size-9 border border-border">
                        <AvatarImage
                          src={profile?.profilePicture || ""}
                          alt={displayName}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 p-1.5">
                    <div className="px-2.5 py-2">
                      <p className="text-sm font-semibold truncate">
                        {displayName}
                      </p>
                      {profile?.email && (
                        <p className="text-xs text-muted-foreground truncate">
                          {profile.email}
                        </p>
                      )}
                    </div>
                    <DropdownMenuSeparator />

                    {isStudent && (
                      <DropdownMenuItem asChild>
                        <Link
                          to="/student/dashboard"
                          className="cursor-pointer flex items-center gap-2"
                        >
                          <BookOpen className="size-4 text-muted-foreground" />
                          My Learning
                        </Link>
                      </DropdownMenuItem>
                    )}

                    {isInstructor && (
                      <DropdownMenuItem asChild>
                        <Link
                          to="/instructor/dashboard"
                          className="cursor-pointer flex items-center gap-2"
                        >
                          <LayoutDashboard className="size-4 text-muted-foreground" />
                          Instructor Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}

                    <DropdownMenuItem asChild>
                      <Link
                        to="/profile/details"
                        className="cursor-pointer flex items-center gap-2"
                      >
                        <Settings className="size-4 text-muted-foreground" />
                        Account Settings
                      </Link>
                    </DropdownMenuItem>

                    {isStudent && (
                      <>
                        <DropdownMenuItem asChild>
                          <Link
                            to="/wishlist"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <Heart className="size-4 text-muted-foreground" />
                            Wishlist
                            {wishlistCount > 0 && (
                              <span className="ml-auto text-xs text-muted-foreground">
                                {wishlistCount}
                              </span>
                            )}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            to="/cart"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <ShoppingCart className="size-4 text-muted-foreground" />
                            Cart
                            {cartCount > 0 && (
                              <span className="ml-auto text-xs text-muted-foreground">
                                {cartCount}
                              </span>
                            )}
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}

                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={handleLogout}
                      className="cursor-pointer text-destructive focus:text-destructive flex items-center gap-2"
                    >
                      <LogOut className="size-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center gap-2 ml-1">
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">Sign In</Link>
                </Button>
                <Button asChild size="sm" className="rounded-lg shadow-sm">
                  <Link to="/register">
                    <Sparkles className="size-3.5" />
                    Get Started
                  </Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Trigger */}
          <div className="flex md:hidden items-center gap-1.5">
            <ThemeToggle />
            {isLoggedIn && isStudent && (
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="relative rounded-full"
              >
                <Link to="/cart" aria-label="Cart">
                  <ShoppingCart className="size-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-card/95 backdrop-blur-xl">
          <div className="container py-4 space-y-4 max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <form onSubmit={handleMobileSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="search"
                value={mobileQuery}
                onChange={(e) => setMobileQuery(e.target.value)}
                placeholder="Search courses..."
                className="pl-9 bg-background"
              />
            </form>

            <div className="grid grid-cols-1 gap-1">
              <Link
                to="/courses"
                className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
              >
                Explore All Courses
              </Link>
              <Link
                to="/categories"
                className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
              >
                Browse Categories
              </Link>
              <Link
                to="/about"
                className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
              >
                About Cyber Study
              </Link>
              {!isInstructor && (
                <Link
                  to="/join"
                  className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  Become an Instructor
                </Link>
              )}
            </div>

            <div className="border-t pt-3">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Popular Topics
              </p>
              <div className="flex flex-wrap gap-1.5 px-2">
                {CATEGORIES.slice(0, 6).map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/categories/${encodeURIComponent(cat.slug)}`}
                    className="text-xs px-2.5 py-1.5 rounded-full border bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t pt-3">
              {isLoggedIn ? (
                <div className="space-y-1">
                  <div className="flex items-center gap-3 px-3 py-2 mb-1">
                    <Avatar className="size-9 border">
                      <AvatarImage
                        src={profile?.profilePicture || ""}
                        alt={displayName}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">
                        {displayName}
                      </p>
                      {profile?.email && (
                        <p className="text-xs text-muted-foreground truncate">
                          {profile.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {isStudent && (
                    <>
                      <Link
                        to="/student/dashboard"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent"
                      >
                        <BookOpen className="size-4 text-primary" />
                        Student Dashboard
                      </Link>
                      <Link
                        to="/wishlist"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent"
                      >
                        <Heart className="size-4 text-primary" />
                        Wishlist ({wishlistCount})
                      </Link>
                      <Link
                        to="/cart"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent"
                      >
                        <ShoppingCart className="size-4 text-primary" />
                        Shopping Cart ({cartCount})
                      </Link>
                    </>
                  )}

                  {isInstructor && (
                    <Link
                      to="/instructor/dashboard"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent"
                    >
                      <LayoutDashboard className="size-4 text-primary" />
                      Instructor Dashboard
                    </Link>
                  )}

                  <Link
                    to="/profile/details"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent"
                  >
                    <User className="size-4 text-primary" />
                    Account Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                  >
                    <LogOut className="size-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/login">Sign In</Link>
                  </Button>
                  <Button asChild className="w-full">
                    <Link to="/register">Get Started</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
