import React from 'react';
import { courseData } from '../data/courseData';
import { LockIcon, PlayIcon, TextIcon, QuizIcon, ExerciseIcon, ExternalLinkIcon } from './icons/LessonIcons';
import { Lesson, LessonType } from '../types';

const getLessonIcon = (type: LessonType) => {
    switch (type) {
        case LessonType.VIDEO:
            return <PlayIcon className="w-5 h-5 text-blue-500" />;
        case LessonType.TEXT:
            return <TextIcon className="w-5 h-5 text-indigo-500" />;
        case LessonType.QUIZ:
            return <QuizIcon className="w-5 h-5 text-yellow-500" />;
        case LessonType.EXERCISE:
            return <ExerciseIcon className="w-5 h-5 text-red-500" />;
        default:
            return null;
    }
}

interface CourseDashboardProps {
    onSelectLesson: (lesson: Lesson) => void;
}

const CourseDashboard: React.FC<CourseDashboardProps> = ({ onSelectLesson }) => {

    const handleLessonClick = (lesson: Lesson) => {
        if (lesson.type === LessonType.VIDEO) {
            // Open video lessons in a new tab to avoid 'refused to connect' error
            window.open(lesson.content, '_blank', 'noopener,noreferrer');
        } else {
            // Open other lesson types in the modal
            onSelectLesson(lesson);
        }
    };

    return (
        <section id="dashboard" className="py-20 bg-primary-light dark:bg-secondary">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">المنهج الدراسي الكامل</h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        تصفح جميع الدروس والوحدات التعليمية في مسار Excel الاحترافي.
                    </p>
                </div>

                <div className="space-y-8">
                    {courseData.map((level, index) => (
                        <div key={level.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                            <h3 className="text-2xl font-bold p-6 bg-gray-100 dark:bg-gray-700 text-primary dark:text-green-400 border-b border-gray-200 dark:border-gray-600">
                                {`0${index + 1}. ${level.title}`}
                            </h3>
                            <ul>
                                {level.lessons.map((lesson: Lesson) => (
                                    <li key={lesson.id} className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                            {getLessonIcon(lesson.type)}
                                            <div>
                                                <p className="font-semibold text-gray-800 dark:text-white">{lesson.title}</p>
                                                <span className="text-sm text-gray-500 dark:text-gray-400">{lesson.type} - {lesson.duration}</span>
                                            </div>
                                        </div>
                                        <div>
                                            {lesson.isFree ? (
                                                <button onClick={() => handleLessonClick(lesson)} className="bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 font-bold py-2 px-4 rounded-lg flex items-center space-x-2 rtl:space-x-reverse hover:bg-green-200 dark:hover:bg-green-800 transition-colors">
                                                     {lesson.type === LessonType.VIDEO ? (
                                                        <>
                                                            <ExternalLinkIcon className="w-5 h-5" />
                                                            <span>مشاهدة الفيديو</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <PlayIcon className="w-5 h-5" />
                                                            <span>ابدأ الدرس</span>
                                                        </>
                                                    )}
                                                </button>
                                            ) : (
                                                <button 
                                                    disabled 
                                                    title="ميزة الاشتراك وتسجيل الدخول ستتوفر قريباً"
                                                    className="bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 font-bold py-2 px-4 rounded-lg flex items-center space-x-2 rtl:space-x-reverse cursor-not-allowed"
                                                >
                                                    <LockIcon className="w-5 h-5" />
                                                    <span>اشترك للوصول</span>
                                                </button>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CourseDashboard;