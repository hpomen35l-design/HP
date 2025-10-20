
import React from 'react';
import { Link } from 'react-router-dom';
import { Level } from '../types';

interface LevelCardProps {
  level: Level;
}

const LevelCard: React.FC<LevelCardProps> = ({ level }) => {
  const Icon = level.icon;
  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="bg-primary-light dark:bg-secondary p-4 rounded-full mb-6">
        <Icon className="h-12 w-12 text-primary dark:text-green-400" />
      </div>
      <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">{level.title}</h3>
      <p className="text-gray-600 dark:text-gray-400 flex-grow">{level.description}</p>
      <Link to="/#dashboard" className="mt-6 bg-transparent border-2 border-primary text-primary dark:border-green-400 dark:text-green-400 font-semibold py-2 px-6 rounded-lg hover:bg-primary hover:text-white dark:hover:bg-green-400 dark:hover:text-gray-900 transition-colors">
        عرض الدروس
      </Link>
    </div>
  );
};

export default LevelCard;