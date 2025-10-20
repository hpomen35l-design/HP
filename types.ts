import React from 'react';

export enum LessonType {
  VIDEO = 'فيديو',
  TEXT = 'مقروء',
  QUIZ = 'اختبار',
  EXERCISE = 'تمرين عملي'
}

export interface InteractiveFormulaCheck {
  type: 'formula-check';
  prompt: string;
  tasks: {
    id: string;
    label: string;
    expected: string;
  }[];
}

export interface InteractiveMultipleChoice {
  type: 'multiple-choice';
  prompt: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
}

export interface InteractiveFillBlank {
  type: 'fill-in-the-blanks';
  prompt: string; // e.g., "To make a cell reference absolute, you use the ___ symbol."
  placeholder: string; // e.g., "أدخل الرمز هنا"
  expected: string[]; // Array of correct answers (e.g., ["$", "علامة الدولار"])
}

export type InteractiveExercise = InteractiveFormulaCheck | InteractiveMultipleChoice | InteractiveFillBlank;


export interface Lesson {
  id: number;
  title: string;
  type: LessonType;
  duration: string; // e.g., "15 دقيقة"
  isFree: boolean;
  content: string; // Can be a video URL, markdown text, etc.
  interactive?: InteractiveExercise;
}

export interface Level {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}