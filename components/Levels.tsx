
import React from 'react';
import { courseData } from '../data/courseData';
import LevelCard from './LevelCard';

const Levels: React.FC = () => {
  return (
    <section id="levels" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">مسار تعليمي متكامل</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            تم تصميم منهجنا ليناسب جميع المستويات، من المبتدئ وحتى الخبير.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseData.map(level => (
            <LevelCard key={level.id} level={level} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Levels;
