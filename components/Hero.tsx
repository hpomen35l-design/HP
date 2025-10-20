
import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
    return (
        <div className="bg-primary-light dark:bg-secondary">
            <div className="container mx-auto px-6 py-20 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white leading-tight">
                    أتقن <span className="text-primary dark:text-green-400">Microsoft Excel</span> من الصفر إلى الاحتراف
                </h1>
                <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                    انضم إلى الدورة التدريبية الشاملة التي تأخذ بيدك خطوة بخطوة لتصبح خبيرًا في تحليل البيانات، الأتمتة، وبناء النماذج المتقدمة.
                </p>
                <div className="mt-8 flex justify-center space-x-4 rtl:space-x-reverse">
                    <Link to="/#dashboard" className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105">
                        ابدأ رحلتك التعليمية
                    </Link>
                    <Link to="/#levels" className="bg-white dark:bg-gray-700 text-primary dark:text-white border-2 border-primary dark:border-green-500 font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105">
                        استكشف المستويات
                    </Link>
                </div>
                 <div className="mt-16">
                    <img src="https://picsum.photos/1200/500?random=1" alt="Excel Dashboard Showcase" className="rounded-lg shadow-2xl mx-auto"/>
                </div>
            </div>
        </div>
    );
};

export default Hero;