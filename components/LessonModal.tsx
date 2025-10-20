import React, { useEffect, useRef, useState } from 'react';
import { Lesson, LessonType, InteractiveExercise, InteractiveFormulaCheck, InteractiveMultipleChoice, InteractiveFillBlank } from '../types';
import { CloseIcon } from './icons/AIIcons';
import { CheckIcon, CrossIcon } from './icons/FeedbackIcons';

interface LessonModalProps {
    lesson: Lesson;
    onClose: () => void;
}

const LessonModal: React.FC<LessonModalProps> = ({ lesson, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    
    // State for different exercise types
    const [formulaAnswers, setFormulaAnswers] = useState<{ [key: string]: string }>({});
    const [formulaFeedback, setFormulaFeedback] = useState<{ [key: string]: 'correct' | 'incorrect' | null }>({});
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [choiceFeedback, setChoiceFeedback] = useState<'correct' | 'incorrect' | null>(null);
    const [blankAnswer, setBlankAnswer] = useState<string>('');
    const [blankFeedback, setBlankFeedback] = useState<'correct' | 'incorrect' | null>(null);

    // Reset state when lesson changes
    useEffect(() => {
        setFormulaAnswers({});
        setFormulaFeedback({});
        setSelectedOption(null);
        setChoiceFeedback(null);
        setBlankAnswer('');
        setBlankFeedback(null);

        if (lesson.interactive?.type === 'formula-check') {
            const initialAnswers = lesson.interactive.tasks.reduce((acc, task) => ({ ...acc, [task.id]: '' }), {});
            const initialFeedback = lesson.interactive.tasks.reduce((acc, task) => ({ ...acc, [task.id]: null }), {});
            setFormulaAnswers(initialAnswers);
            setFormulaFeedback(initialFeedback);
        }
    }, [lesson]);

    useEffect(() => {
        const handleEscapeKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) onClose();
        };

        document.addEventListener('keydown', handleEscapeKey);
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('keydown', handleEscapeKey);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    const handleCheckAnswers = (interactive: InteractiveExercise) => {
        switch (interactive.type) {
            case 'formula-check':
                const newFeedback: { [key: string]: 'correct' | 'incorrect' | null } = {};
                interactive.tasks.forEach(task => {
                    const userAnswer = formulaAnswers[task.id]?.replace(/\s+/g, '').toLowerCase() || '';
                    const expectedAnswer = task.expected.replace(/\s+/g, '').toLowerCase();
                    newFeedback[task.id] = userAnswer === expectedAnswer ? 'correct' : 'incorrect';
                });
                setFormulaFeedback(newFeedback);
                break;
            case 'multiple-choice':
                setChoiceFeedback(selectedOption === interactive.correctOptionId ? 'correct' : 'incorrect');
                break;
            case 'fill-in-the-blanks':
                const isCorrect = interactive.expected.some(expected => expected.toLowerCase() === blankAnswer.trim().toLowerCase());
                setBlankFeedback(isCorrect ? 'correct' : 'incorrect');
                break;
        }
    };
    
    // --- Render Functions for each interactive type ---

    const renderFormulaCheck = (exercise: InteractiveFormulaCheck) => (
        <div className="space-y-4">
            {exercise.tasks.map(task => (
                <div key={task.id}>
                    <label htmlFor={task.id} className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">{task.label}</label>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <input
                            id={task.id}
                            type="text"
                            value={formulaAnswers[task.id] || ''}
                            onChange={(e) => {
                                setFormulaAnswers(prev => ({ ...prev, [task.id]: e.target.value }));
                                setFormulaFeedback(prev => ({ ...prev, [task.id]: null }));
                            }}
                            placeholder={`أدخل الصيغة هنا`}
                            className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:outline-none ltr text-left"
                            dir="ltr"
                        />
                        {formulaFeedback[task.id] === 'correct' && <CheckIcon className="w-6 h-6 text-green-500" />}
                        {formulaFeedback[task.id] === 'incorrect' && <CrossIcon className="w-6 h-6 text-red-500" />}
                    </div>
                </div>
            ))}
        </div>
    );

    const renderMultipleChoice = (exercise: InteractiveMultipleChoice) => (
        <div className="space-y-3">
            {exercise.options.map(option => (
                <button
                    key={option.id}
                    onClick={() => {
                        setSelectedOption(option.id);
                        setChoiceFeedback(null);
                    }}
                    className={`w-full text-right p-3 border rounded-lg transition-all flex justify-between items-center
                        ${selectedOption === option.id ? 'border-primary ring-2 ring-primary dark:border-green-400' : 'border-gray-300 dark:border-gray-600 hover:border-primary dark:hover:border-green-500'}
                        ${choiceFeedback && selectedOption === option.id && choiceFeedback === 'correct' ? 'bg-green-100 dark:bg-green-900/50' : ''}
                        ${choiceFeedback && selectedOption === option.id && choiceFeedback === 'incorrect' ? 'bg-red-100 dark:bg-red-900/50' : ''}
                    `}
                >
                    <span>{option.text}</span>
                    {choiceFeedback && selectedOption === option.id && choiceFeedback === 'correct' && <CheckIcon className="w-6 h-6 text-green-500" />}
                    {choiceFeedback && selectedOption === option.id && choiceFeedback === 'incorrect' && <CrossIcon className="w-6 h-6 text-red-500" />}
                </button>
            ))}
        </div>
    );

    const renderFillInTheBlanks = (exercise: InteractiveFillBlank) => (
        <div className="flex items-end gap-4 flex-wrap">
             <div className="flex-1 min-w-[200px]">
                <label htmlFor="fill-blank-input" className="block font-semibold mb-2 text-gray-700 dark:text-gray-300">أكمل الجملة:</label>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                     <input
                        id="fill-blank-input"
                        type="text"
                        value={blankAnswer}
                        onChange={(e) => {
                           setBlankAnswer(e.target.value);
                           setBlankFeedback(null);
                        }}
                        placeholder={exercise.placeholder}
                        className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary focus:outline-none w-full"
                    />
                    {blankFeedback === 'correct' && <CheckIcon className="w-6 h-6 text-green-500" />}
                    {blankFeedback === 'incorrect' && <CrossIcon className="w-6 h-6 text-red-500" />}
                </div>
             </div>
        </div>
    );

    const renderInteractiveExercise = () => {
        const { interactive } = lesson;
        if (!interactive) return null;

        let exerciseUI;
        switch (interactive.type) {
            case 'formula-check': exerciseUI = renderFormulaCheck(interactive); break;
            case 'multiple-choice': exerciseUI = renderMultipleChoice(interactive); break;
            case 'fill-in-the-blanks': exerciseUI = renderFillInTheBlanks(interactive); break;
            default: return null;
        }

        return (
            <div className="p-6 space-y-6">
                <div className="prose dark:prose-invert max-w-none rtl" dangerouslySetInnerHTML={{ __html: interactive.prompt.replace(/\n/g, '<br />') }} />
                {exerciseUI}
                <button 
                    onClick={() => handleCheckAnswers(interactive)}
                    className="mt-4 bg-primary hover:bg-primary-dark text-white font-bold py-2 px-6 rounded-lg transition-colors">
                    تحقق من الإجابة
                </button>
            </div>
        );
    };

    const renderContent = () => {
        if (lesson.interactive) {
            return renderInteractiveExercise();
        }

        switch (lesson.type) {
            case LessonType.TEXT:
            case LessonType.QUIZ:
            case LessonType.EXERCISE:
                 return (
                    <div className="prose dark:prose-invert max-w-none p-6 rtl" style={{direction: 'rtl'}}>
                         <div dangerouslySetInnerHTML={{ __html: lesson.content.replace(/## (.*)/g, '<h2 class="text-2xl font-bold mb-4">$1</h2>').replace(/\n/g, '<br />') }} />
                    </div>
                );
            default:
                return <p className="p-6">لا يوجد محتوى لعرضه.</p>;
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" role="dialog" aria-modal="true" aria-labelledby="lesson-title">
            <div ref={modalRef} className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 id="lesson-title" className="text-xl font-bold text-primary dark:text-green-400">{lesson.title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white" aria-label="إغلاق">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="flex-1 overflow-y-auto">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default LessonModal;