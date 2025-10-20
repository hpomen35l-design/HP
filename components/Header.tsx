import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../App';
import { SunIcon, MoonIcon, LogoIcon } from './icons/ThemeIcons';

const Header: React.FC = () => {
    const themeContext = useContext(ThemeContext);

    if (!themeContext) {
        return null;
    }

    const { theme, toggleTheme } = themeContext;

    const handleComingSoon = (e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        alert('هذه الميزة ستكون متاحة قريباً!');
    };

    return (
        <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 transition-colors duration-300">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                     <LogoIcon className="h-10 w-10 text-primary" />
                    <Link to="/" className="text-2xl font-bold text-primary dark:text-white">Excel Master Pro</Link>
                </div>
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <nav className="hidden md:flex space-x-6 rtl:space-x-reverse text-gray-600 dark:text-gray-300">
                        <Link to="/" className="hover:text-primary dark:hover:text-green-400">الرئيسية</Link>
                        <Link to="/#levels" className="hover:text-primary dark:hover:text-green-400">المستويات</Link>
                        <Link to="/#dashboard" className="hover:text-primary dark:hover:text-green-400">المنهج الدراسي</Link>
                        <a href="#" onClick={handleComingSoon} className="hover:text-primary dark:hover:text-green-400">الأسعار</a>
                    </nav>
                    <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                        {theme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
                    </button>
                    <button onClick={handleComingSoon} className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors hidden sm:block">
                        تسجيل الدخول
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;