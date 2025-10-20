import React, { useState, useMemo, createContext } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Levels from './components/Levels';
import CourseDashboard from './components/CourseDashboard';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import LessonModal from './components/LessonModal';
import { Lesson } from './types';
import ScrollToAnchor from './components/ScrollToAnchor';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

const App: React.FC = () => {
    const [theme, setTheme] = useState<Theme>('light');
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    React.useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(theme === 'light' ? 'dark' : 'light');
        root.classList.add(theme);
    }, [theme]);

    const themeContextValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

    const handleCloseModal = () => {
        setSelectedLesson(null);
    };

    return (
        <ThemeContext.Provider value={themeContextValue}>
            <ScrollToAnchor />
            <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen transition-colors duration-300">
                <Header />
                <main>
                    <Hero />
                    <Levels />
                    <CourseDashboard onSelectLesson={setSelectedLesson} />
                </main>
                <AIAssistant />
                <Footer />
                {selectedLesson && <LessonModal lesson={selectedLesson} onClose={handleCloseModal} />}
            </div>
        </ThemeContext.Provider>
    );
};

export default App;