'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Sparkles,
  PlusCircle,
  Search,
  Menu,
  X,
  LayoutDashboard,
  Store,
  FolderOpen,
  Receipt,
  LogOut,
  ChevronDown,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();

  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBarOpen, setSearchBarOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/resources?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchBarOpen(false);
    }
  };

  const navLinks = [
    { name: 'Marketplace', href: '/resources', icon: ShoppingBag },
    { name: 'AI', href: '/ai-chat', icon: Sparkles, highlight: true },
    { name: 'Sell', href: '/stores/create', icon: PlusCircle },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0D0B21]/95 backdrop-blur-md border-b border-purple-900/30 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-violet-400 p-0.5 shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform flex items-center justify-center">
            <div className="w-full h-full bg-[#0D0B21] rounded-[10px] flex items-center justify-center">
              <span className="font-extrabold text-xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-300">
                ∞
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center">
              Note<span className="text-purple-400">Loop</span>
            </span>
            <span className="text-[9px] text-purple-300/70 tracking-widest uppercase font-semibold">
              Student Hub
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.href === '/resources'
                ? pathname === '/resources' || pathname.startsWith('/resources/')
                : pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  link.highlight
                    ? 'text-purple-300 hover:text-white bg-purple-950/40 hover:bg-purple-900/50 border border-purple-500/30 shadow-sm'
                    : isActive
                    ? 'text-white bg-purple-600/20 border border-purple-500/40 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    link.highlight ? 'text-purple-400 animate-pulse' : 'text-slate-400'
                  }`}
                />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Quick Search toggle */}
          {searchBarOpen ? (
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                autoFocus
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => !searchQuery && setSearchBarOpen(false)}
                className="w-48 lg:w-64 pl-8 pr-3 py-1.5 text-xs bg-[#181538] border border-purple-500/40 rounded-full text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
              />
              <Search className="w-3.5 h-3.5 text-purple-400 absolute left-2.5 pointer-events-none" />
            </form>
          ) : (
            <button
              onClick={() => setSearchBarOpen(true)}
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          {/* Conditional Auth Rendering with Hydration Safety */}
          {!mounted ? (
            <div className="h-9 w-24 rounded-xl bg-white/5 animate-pulse" />
          ) : isLoggedIn && user ? (
            /* Logged-In User Profile Picture + Name with Dropdown */
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-[#181538] hover:bg-[#221d4d] border border-purple-500/30 text-white transition-all cursor-pointer shadow-sm group"
              >
                <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-purple-500/60 shrink-0">
                  <Image
                    src={user.avatarUrl}
                    alt={user.name}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-bold text-slate-200 group-hover:text-white max-w-[100px] truncate">
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    profileDropdownOpen ? 'rotate-180 text-purple-400' : ''
                  }`}
                />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#13112c] border border-slate-200 dark:border-purple-500/30 shadow-2xl py-2 text-slate-800 dark:text-slate-100 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {/* Top User Info Preview */}
                  <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-purple-500/40 shrink-0">
                        <Image
                          src={user.avatarUrl}
                          alt={user.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {user.name}
                          </p>
                          <CheckCircle className="w-3 h-3 text-purple-600 fill-purple-100 dark:fill-purple-950 shrink-0" />
                        </div>
                        <p className="text-[11px] text-purple-600 dark:text-purple-400 font-medium truncate">
                          @{user.username}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {user.university} · {user.department}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-1">
                    <Link
                      href={`/stores/${user.username}`}
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-purple-950/40 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                    >
                      <Store className="w-4 h-4 text-purple-500" />
                      <span>My Store</span>
                    </Link>

                    <Link
                      href="/account/dashboard"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-purple-950/40 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-purple-500" />
                      <span>Dashboard</span>
                    </Link>

                    <Link
                      href="/account/my-resources"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-purple-950/40 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                    >
                      <FolderOpen className="w-4 h-4 text-purple-500" />
                      <span>My Resources</span>
                    </Link>

                    <Link
                      href="/account/my-purchases"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-purple-950/40 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                    >
                      <ShoppingBag className="w-4 h-4 text-purple-500" />
                      <span>My Purchases</span>
                    </Link>

                    <Link
                      href="/account/transactions"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-purple-950/40 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                    >
                      <Receipt className="w-4 h-4 text-purple-500" />
                      <span>Transactions</span>
                    </Link>
                  </div>

                  {/* Divider and Logout */}
                  <div className="pt-1 mt-1 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => {
                        logout();
                        setProfileDropdownOpen(false);
                        router.push('/login');
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Logged-Out State: Log In & Sign Up buttons */
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-md shadow-purple-900/40 hover:shadow-purple-700/50 transition-all active:scale-95"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          {!mounted ? (
            <div className="w-8 h-8 rounded-full bg-white/5 animate-pulse" />
          ) : isLoggedIn && user ? (
            <Link
              href="/account/dashboard"
              className="relative w-8 h-8 rounded-full overflow-hidden border border-purple-500/60"
            >
              <Image
                src={user.avatarUrl}
                alt={user.name}
                fill
                sizes="32px"
                className="object-cover"
              />
            </Link>
          ) : (
            <Link
              href="/login"
              className="p-1.5 text-xs font-bold text-purple-300"
            >
              Log in
            </Link>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#13112C] border-b border-purple-900/40 px-4 pt-3 pb-6 space-y-3">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <input
              type="text"
              placeholder="Search subjects, universities, notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0D0B21] border border-purple-500/30 text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
            <Search className="w-4 h-4 text-purple-400 absolute left-3 top-3.5" />
          </form>

          <div className="grid grid-cols-3 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex flex-col sm:flex-row items-center justify-center gap-1.5 p-2.5 rounded-xl bg-[#181538] border border-purple-500/20 text-slate-200 text-xs font-semibold hover:bg-purple-950/40 text-center"
                >
                  <Icon className="w-4 h-4 text-purple-400" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-purple-900/40 flex flex-col gap-2">
            {!mounted ? null : isLoggedIn && user ? (
              <>
                <Link
                  href={`/stores/${user.username}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#181538] text-white text-xs font-semibold border border-purple-500/30"
                >
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-purple-400" />
                    <span>My Store ({user.storeName})</span>
                  </div>
                </Link>

                <Link
                  href="/account/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#181538] text-white text-xs font-semibold border border-purple-500/30"
                >
                  <div className="flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-purple-400" />
                    <span>Seller Dashboard</span>
                  </div>
                </Link>

                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    router.push('/login');
                  }}
                  className="w-full py-2.5 rounded-xl bg-rose-950/50 text-rose-300 text-xs font-bold border border-rose-800/40 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl bg-[#181538] text-center text-white text-xs font-semibold border border-purple-500/30"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl bg-purple-600 text-center text-white text-xs font-bold shadow-md"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
