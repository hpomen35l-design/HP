import React from 'react';

const Footer: React.FC = () => {
    const handleComingSoon = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        alert('هذه الصفحة ستكون متاحة قريباً!');
    };

    return (
        <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-6 py-8">
                <div className="flex flex-col items-center sm:flex-row sm:justify-between">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        &copy; {new Date().getFullYear()} Excel Master Pro. جميع الحقوق محفوظة.
                    </p>
                    <div className="flex mt-4 sm:mt-0 space-x-6 rtl:space-x-reverse">
                        <a href="#" onClick={handleComingSoon} className="text-gray-500 hover:text-primary dark:hover:text-green-400">
                           سياسة الخصوصية
                        </a>
                        <a href="#" onClick={handleComingSoon} className="text-gray-500 hover:text-primary dark:hover:text-green-400">
                           شروط الاستخدام
                        </a>
                        <a href="#" onClick={handleComingSoon} className="text-gray-500 hover:text-primary dark:hover:text-green-400">
                           تواصل معنا
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;