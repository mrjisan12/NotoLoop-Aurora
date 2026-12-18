'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Compass,
  BookOpen,
  Users,
  Bot,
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
  Sparkles,
  ArrowRight,
  FileText,
  HelpCircle,
  GraduationCap,
  Layers,
  Mail,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';
import { Logo } from '@/components/shared/Logo';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { useGetInstitutionsQuery } from '@/store/api/endpoints';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();

  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [exploreDropdownOpen, setExploreDropdownOpen] = useState(false);
  const { data: popularInstitutionsData } = useGetInstitutionsQuery({
    popular_only: true,
    limit: 6,
  });
  const topUniversities = (popularInstitutionsData || []).map((inst) => ({
    id: inst.id,
    label: inst.short_name || inst.name,
    query: inst.slug || inst.short_name || inst.name,
    logoUrl: resolveMediaUrl(inst.logo_url),
  }));
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBarOpen, setSearchBarOpen] = useState(false);

  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const exploreDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }
      if (
        exploreDropdownRef.current &&
        !exploreDropdownRef.current.contains(event.target as Node)
      ) {
        setExploreDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    setExploreDropdownOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/resources?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchBarOpen(false);
    }
  };

  const isExploreActive =
    pathname === '/resources' || pathname.startsWith('/resources/');
  const isBlogActive = pathname === '/blog' || pathname.startsWith('/blog/');
  const isCommunityActive =
    pathname === '/community' || pathname.startsWith('/community/');
  const isContactActive =
    pathname === '/contact' || pathname.startsWith('/contact/');

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 text-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 lg:gap-4">
        {/* Brand Logo on Left */}
        <div className="flex items-center justify-start shrink-0">
          <Logo variant="light" size="md" showTagline={true} />
        </div>

        {/* Desktop Navigation Links in Center */}
        <nav className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1.5 shrink-0">
          {/* 1. Explore with rich dropdown */}
          <div className="relative" ref={exploreDropdownRef}>
            <button
              onClick={() => setExploreDropdownOpen(!exploreDropdownOpen)}
              onMouseEnter={() => setExploreDropdownOpen(true)}
              className={`flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${isExploreActive
                ? 'text-[#003366] bg-slate-100 font-bold'
                : 'text-slate-600 hover:text-[#003366] hover:bg-slate-50'
                }`}
            >
              <Compass className="w-4 h-4 text-[#84CC16]" />
              <span>Explore</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${exploreDropdownOpen ? 'rotate-180 text-[#84CC16]' : 'text-slate-400'
                  }`}
              />
            </button>

            {/* Explore Mega-Dropdown */}
            {exploreDropdownOpen && (
              <div
                onMouseLeave={() => setExploreDropdownOpen(false)}
                className="absolute left-0 mt-2 w-[480px] max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="grid grid-cols-2 gap-4 pb-3 border-b border-slate-100">
                  {/* Column 1: Document Types */}
                  <div className="space-y-1">
                    <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Study Materials
                    </p>
                    <Link
                      href="/resources"
                      className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-[#003366] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#84CC16] flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">All Notes & Guides</p>
                        <p className="text-[10px] text-slate-400 font-normal">Syllabus-aligned lecture notes</p>
                      </div>
                    </Link>

                    <Link
                      href="/resources?type=Question+Bank"
                      className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-[#003366] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-lg bg-sky-50 text-[#009CD4] flex items-center justify-center shrink-0">
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">Exam Question Banks</p>
                        <p className="text-[10px] text-slate-400 font-normal">Past midterms & finals solved</p>
                      </div>
                    </Link>

                    <Link
                      href="/resources?type=Formula+Sheet"
                      className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-[#003366] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-lg bg-lime-50 text-[#65A30D] flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">Formula Sheets</p>
                        <p className="text-[10px] text-slate-400 font-normal">1-page cheat sheets</p>
                      </div>
                    </Link>
                  </div>

                  {/* Column 2: Browse By University */}
                  <div className="space-y-1">
                    <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Top Universities
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      {topUniversities.map((uni) => (
                        <Link
                          key={uni.id}
                          href={`/resources?university=${encodeURIComponent(uni.query)}`}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200/80 hover:border-[#84CC16] hover:bg-emerald-50/50 text-[11px] font-bold text-slate-700 hover:text-[#003366] transition-all flex items-center justify-between gap-1.5"
                        >
                          <span className="flex items-center gap-1.5 min-w-0">
                            {uni.logoUrl ? (
                              <img
                                src={uni.logoUrl}
                                alt={uni.label}
                                width={18}
                                height={18}
                                className="w-4.5 h-4.5 rounded object-contain bg-white shrink-0"
                              />
                            ) : (
                              <span className="w-4.5 h-4.5 rounded bg-emerald-50 text-[#65A30D] text-[9px] font-black flex items-center justify-center shrink-0">
                                {uni.label.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                            <span className="truncate">{uni.label}</span>
                          </span>
                          <span className="text-[9px] text-slate-400 font-normal shrink-0">Notes</span>
                        </Link>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href="/resources?price=free"
                        className="flex items-center justify-between p-2 rounded-xl bg-[#8BD81B]/15 hover:bg-[#8BD81B]/25 text-[#003366] text-xs font-bold transition-colors"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#84CC16] animate-pulse" />
                          Free Student Resources
                        </span>
                        <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-[#15803D]">
                          Free
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Dropdown Footer */}
                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-500 text-[11px]">
                    Over 1,200+ verified notes across Bangladesh
                  </span>
                  <Link
                    href="/resources"
                    className="font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 transition-colors"
                  >
                    <span>View All Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. Blog */}
          <Link
            href="/blog"
            className={`flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${isBlogActive
              ? 'text-[#003366] bg-slate-100 font-bold'
              : 'text-slate-600 hover:text-[#003366] hover:bg-slate-50'
              }`}
          >
            <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Blog</span>
          </Link>

          {/* 3. Community */}
          <Link
            href="/community"
            className={`flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${isCommunityActive
              ? 'text-[#003366] bg-slate-100 font-bold'
              : 'text-slate-600 hover:text-[#003366] hover:bg-slate-50'
              }`}
          >
            <Users className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Community</span>
          </Link>

          {/* 4. Contact Us */}
          <Link
            href="/contact"
            className={`flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${isContactActive
              ? 'text-[#003366] bg-slate-100 font-bold'
              : 'text-slate-600 hover:text-[#003366] hover:bg-slate-50'
              }`}
          >
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Contact Us</span>
          </Link>

          {/* 5. NotoAITutor (Coming Soon - Non-navigating) */}
          <span
            aria-disabled="true"
            title="NotoAITutor is coming soon"
            className="flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3 py-1.5 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap bg-slate-50/80 border border-slate-200/80 text-[#003366] cursor-default select-none"
          >
            <div className="relative w-5 h-5 xl:w-6 xl:h-6 rounded-full overflow-hidden shrink-0 shadow-2xs ring-1 ring-[#84CC16]/40">
              <Image
                src="/images/noto-ai-tutor.png"
                alt="NotoAITutor Logo"
                width={24}
                height={24}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-[#003366]">NotoAITutor</span>
            <span className="px-1.5 xl:px-2 py-0.5 rounded-full text-[9px] xl:text-[10px] font-extrabold tracking-wide bg-amber-100 text-amber-800 border border-amber-200">
              Coming soon
            </span>
          </span>
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden lg:flex items-center justify-end gap-2 xl:gap-3 shrink-0">
          {/* Quick Search toggle */}
          {searchBarOpen ? (
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                autoFocus
                placeholder="Search notes, subjects, unis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => !searchQuery && setSearchBarOpen(false)}
                className="w-40 xl:w-56 pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-full text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
            </form>
          ) : (
            <button
              onClick={() => setSearchBarOpen(true)}
              className="p-2 rounded-full text-slate-500 hover:text-[#003366] hover:bg-slate-100 transition-colors cursor-pointer"
              title="Search"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          {/* Conditional Auth Rendering */}
          {!mounted ? (
            <div className="h-9 w-24 rounded-xl bg-slate-100 animate-pulse" />
          ) : isLoggedIn && user ? (
            /* Logged-In User Profile Picture + Dropdown */
            <div className="relative" ref={profileDropdownRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-900 transition-all cursor-pointer shadow-xs group"
              >
                <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#84CC16] shrink-0">
                  <Image
                    src={user.avatarUrl || user.avatar || DEFAULT_AVATAR_URL}
                    alt={user.name}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-bold text-slate-800 group-hover:text-[#003366] max-w-[100px] truncate">
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180 text-[#84CC16]' : ''
                    }`}
                />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-2xl py-2 text-slate-800 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {/* Top User Info Preview */}
                  <div className="px-4 py-3 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#84CC16]/50 shrink-0">
                        <Image
                          src={user.avatarUrl || user.avatar || DEFAULT_AVATAR_URL}
                          alt={user.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {user.name}
                          </p>
                          <CheckCircle className="w-3.5 h-3.5 text-[#84CC16] fill-emerald-50 shrink-0" />
                        </div>
                        <p className="text-[11px] text-[#009CD4] font-medium truncate">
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
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                    >
                      <Store className="w-4 h-4 text-[#84CC16]" />
                      <span>My Store</span>
                    </Link>

                    <Link
                      href="/account/dashboard"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#009CD4]" />
                      <span>My Dashboard</span>
                    </Link>

                    <Link
                      href="/account/my-resources"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                    >
                      <FolderOpen className="w-4 h-4 text-[#65A30D]" />
                      <span>My Uploaded Notes</span>
                    </Link>

                    <Link
                      href="/account/my-purchases"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-indigo-500" />
                      <span>My Purchased Notes</span>
                    </Link>

                    <Link
                      href="/account/transactions"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                    >
                      <Receipt className="w-4 h-4 text-amber-500" />
                      <span>Transactions &amp; Payouts</span>
                    </Link>
                  </div>

                  {/* Divider and Logout */}
                  <div className="pt-1 mt-1 border-t border-slate-100">
                    <button
                      onClick={() => {
                        logout();
                        setProfileDropdownOpen(false);
                        router.push('/login');
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Logged-Out State: Navy Blue filled / Lemon Green accent borders */
            <div className="flex items-center gap-1.5 xl:gap-2.5 shrink-0">
              <Link
                href="/login"
                className="px-3 xl:px-4 py-2 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap text-slate-700 hover:text-[#003366] hover:bg-slate-100 transition-colors"
              >
                Sign In
              </Link>

              <Link
                href="/signup"
                className="px-3.5 xl:px-4 py-2 rounded-xl text-xs xl:text-sm font-extrabold whitespace-nowrap bg-gradient-to-r from-[#A3E635] via-[#84CC16] to-[#65A30D] hover:from-[#BEF264] hover:via-[#84CC16] hover:to-[#4D7C0F] text-[#0B1B3D] border border-[#4D7C0F]/50 shadow-sm shadow-[#84CC16]/30 hover:shadow-md transition-all active:scale-95 flex items-center gap-1.5 shrink-0"
              >
                <span>Sign-Up Free</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0B1B3D] shrink-0" />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile & Tablet menu hamburger button */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          {!mounted ? (
            <div className="w-8 h-8 rounded-full bg-slate-100 animate-pulse" />
          ) : isLoggedIn && user ? (
            <Link
              href="/account/dashboard"
              className="relative w-8 h-8 rounded-full overflow-hidden border border-[#84CC16]"
            >
              <Image
                src={user.avatarUrl || user.avatar || DEFAULT_AVATAR_URL}
                alt={user.name}
                fill
                sizes="32px"
                className="object-cover"
              />
            </Link>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/login"
                className="hidden sm:inline-flex p-1.5 text-xs font-bold whitespace-nowrap text-[#003366]"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#A3E635] via-[#84CC16] to-[#65A30D] hover:from-[#BEF264] hover:via-[#84CC16] hover:to-[#4D7C0F] text-[#0B1B3D] text-xs font-extrabold whitespace-nowrap border border-[#4D7C0F]/50 shadow-xs transition-all"
              >
                <span>Signup Free</span>
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 hover:text-[#003366] hover:bg-slate-100"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 max-h-[calc(100dvh-4rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-150">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <input
              type="text"
              placeholder="Search subjects, universities, notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          </form>

          {/* Nav links */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/resources"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold hover:bg-emerald-50"
            >
              <Compass className="w-4 h-4 text-[#84CC16]" />
              <span>Explore Notes</span>
            </Link>

            <div
              aria-disabled="true"
              className="flex items-center justify-between gap-1.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[#003366] text-xs font-bold cursor-default select-none"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0 shadow-2xs">
                  <Image
                    src="/images/noto-ai-tutor.png"
                    alt="NotoAITutor"
                    width={20}
                    height={20}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="truncate">NotoAITutor</span>
              </div>
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                Coming soon
              </span>
            </div>

            <Link
              href="/community"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold hover:bg-sky-50"
            >
              <Users className="w-4 h-4 text-[#009CD4]" />
              <span>Community Q&amp;A</span>
            </Link>

            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-100"
            >
              <BookOpen className="w-4 h-4 text-slate-600" />
              <span>Academic Blog</span>
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold hover:bg-emerald-50"
            >
              <Mail className="w-4 h-4 text-[#003366]" />
              <span>Contact Us</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
            {!mounted ? null : isLoggedIn && user ? (
              <>
                <Link
                  href={`/stores/${user.username}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 text-slate-900 text-xs font-semibold border border-slate-200"
                >
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-[#84CC16]" />
                    <span>My Store ({user.storeName})</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>

                <Link
                  href="/account/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 text-slate-900 text-xs font-semibold border border-slate-200"
                >
                  <div className="flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-[#009CD4]" />
                    <span>My Dashboard</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>

                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    router.push('/login');
                  }}
                  className="w-full py-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold border border-rose-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl bg-slate-100 text-center text-slate-800 text-xs font-semibold border border-slate-200"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl bg-gradient-to-r from-[#A3E635] via-[#84CC16] to-[#65A30D] hover:from-[#BEF264] hover:via-[#84CC16] hover:to-[#4D7C0F] text-center text-[#0B1B3D] text-xs font-extrabold border border-[#4D7C0F]/50 shadow-sm whitespace-nowrap transition-all"
                >
                  Sign-Up Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
