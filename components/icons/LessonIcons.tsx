import React from 'react';

export const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M2 10a8 8 0 1116 0 8 8 0 01-16 0zm6.39-2.908a.75.75 0 01.98-.01l4.25 2.5a.75.75 0 010 1.316l-4.25 2.5a.75.75 0 01-.98-.01v-5.034z" clipRule="evenodd" />
  </svg>
);

export const TextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h11.5a.75.75 0 00.75-.75v-8.5a.75.75 0 00-.75-.75H4.25zM3.5 6.25a2.25 2.25 0 012.25-2.25h9.5a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25h-9.5A2.25 2.25 0 013.5 13.75v-7.5z" clipRule="evenodd" />
    <path d="M5.5 8a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5zM5.5 10a.5.5 0 01.5-.5h8a.5.5 0 010 1h-8a.5.5 0 01-.5-.5zM5.5 12a.5.5 0 01.5-.5h4a.5.5 0 010 1h-4a.5.5 0 01-.5-.5z" />
  </svg>
);

export const QuizIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M15.59 4.842a.75.75 0 01.21.528V16.5a.75.75 0 01-1.5 0v-1.383a3.75 3.75 0 00-6.19-2.433 3.75 3.75 0 00-6.19 2.433V16.5a.75.75 0 01-1.5 0V5.37a.75.75 0 01.21-.528l4.25-3.5a.75.75 0 01.98 0l4.25 3.5zM12.5 10.635a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" clipRule="evenodd" />
    <path d="M9.497 3.023a.75.75 0 01.702-.01l4.25 3.504a.75.75 0 01-.98 1.182L10 4.18v-.002L6.521 7.699a.75.75 0 11-.98-1.182l4.25-3.504a.75.75 0 01.706.01z" />
  </svg>
);

export const ExerciseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path d="M10 1a9 9 0 100 18 9 9 0 000-18zM6.38 8.942a.75.75 0 01.623-.878l1.75-.35a.75.75 0 01.878.623l.35 1.75a.75.75 0 01-1.498.3l-.12-.6a.75.75 0 00-1.298-.75l-.6.12a.75.75 0 01-.3-.149zM10 12.5a.75.75 0 01-.75-.75v-1.5a.75.75 0 011.5 0v1.5a.75.75 0 01-.75.75zM10 11.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
    <path fillRule="evenodd" d="M12.99 8.24a.75.75 0 01.75.75v1.5a2.25 2.25 0 01-2.25 2.25h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 00.75-.75v-1.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
  </svg>
);

export const LockIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
  </svg>
);

export const ExternalLinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5 0V6.375c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125-1.125h-4.5A1.125 1.125 0 019 10.5z" />
  </svg>
);