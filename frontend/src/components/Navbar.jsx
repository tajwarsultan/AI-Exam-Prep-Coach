import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMoon, HiSun, HiMenuAlt3, HiX, HiTranslate, HiSparkles } from 'react-icons/hi';
import { useAppContext } from '../hooks/useAppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { DropdownMenu } from './ui';

const Navbar = () => {
    const { state, actions } = useAppContext();
    const { language } = state;
    const { setLanguage } = actions;
    const [isDark, setIsDark] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const languages = [
        { code: 'English', label: 'EN', flag: '🇺🇸' },
        { code: 'Spanish', label: 'ES', flag: '🇪🇸' },
        { code: 'French', label: 'FR', flag: '🇫🇷' },
        { code: 'German', label: 'DE', flag: '🇩🇪' },
        { code: 'Hindi', label: 'HI', flag: '🇮🇳' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        if (document.documentElement.classList.contains('dark')) {
            setIsDark(true);
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleDarkMode = () => {
        const newIsDark = !isDark;
        setIsDark(newIsDark);
        if (newIsDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    const navLinks = [
        { name: 'Strategy', path: '/strategy' },
        { name: 'Intensity', path: '/intensity' },
        { name: 'Validation', path: '/validation' },
        { name: 'Intelligence', path: '/intelligence' },
    ];

    const currentLang = languages.find(l => l.code === language);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`glass rounded-[2rem] px-6 py-3 flex items-center justify-between transition-all duration-500 ${isScrolled ? 'shadow-2xl border-white/20 dark:border-white/10' : 'shadow-xl border-transparent'}`}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group relative">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                            <HiSparkles className="w-6 h-6" />
                        </div>
                        <span className="text-xl font-black tracking-tighter text-surface-900 dark:text-white uppercase">
                            Prep<span className="text-primary-500">Coach</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${location.pathname === link.path
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                                    : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="w-px h-6 bg-surface-200 dark:bg-surface-800 mx-2"></div>

                        {/* Language Dropdown */}
                        <DropdownMenu
                            trigger={
                                <button className="p-2.5 rounded-2xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700 transition-all duration-200 flex items-center gap-2 outline-none">
                                    <HiTranslate className="w-5 h-5 text-primary-500" />
                                    <span className="text-[10px] font-black">{currentLang?.label}</span>
                                </button>
                            }
                            items={languages.map(lang => ({
                                label: lang.code,
                                icon: <span className="text-base">{lang.flag}</span>,
                                active: language === lang.code,
                                onClick: () => setLanguage(lang.code)
                            }))}
                        />

                        <button
                            onClick={toggleDarkMode}
                            className="p-2.5 rounded-2xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-700 transition-all duration-300 outline-none"
                        >
                            {isDark ? <HiSun className="w-5 h-5 text-amber-500" /> : <HiMoon className="w-5 h-5 text-primary-500" />}
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2.5 rounded-2xl bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 outline-none"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenuAlt3 className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="md:hidden absolute top-full left-0 right-0 mt-4 px-4"
                    >
                        <div className="glass rounded-[2rem] p-6 flex flex-col gap-3 shadow-2xl border-white/20 dark:border-white/10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`px-6 py-4 rounded-2xl text-sm font-black uppercase tracking-[0.2em] transition-all ${location.pathname === link.path
                                        ? 'bg-primary-500 text-white shadow-lg'
                                        : 'text-surface-600 dark:text-surface-400 bg-surface-50 dark:bg-white/5'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
