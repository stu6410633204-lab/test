
import React from 'react';

const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="w-6 h-6">{children}</div>
);

// Cartoon teacher at the front of class
export const HomeIcon = () => (
    <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="text-green-500">
            <path d="M12 2L1 9v12h22V9L12 2zm-2 15V13h4v4h-4z" />
            <path fillRule="evenodd" d="M12 4.414l8 8V20H4V12.414l8-8zM10 13h4v4h-4v-4z" clipRule="evenodd" />
            <path d="M12 5.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" />
            <path d="M9 10h6v1H9z" />
        </svg>
    </IconWrapper>
);

// Cartoon student with a book
export const ContentIcon = () => (
    <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="text-blue-500">
            <path d="M4 2h16v20H4V2zm2 2v16h12V4H6zm3 4h6v2H9V8zm0 4h6v2H9v-2z" />
            <path fillRule="evenodd" d="M2 4a2 2 0 012-2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4zm4 0h12v16H6V4zm3 5a1 1 0 100 2h6a1 1 0 100-2H9zm0 4a1 1 0 100 2h6a1 1 0 100-2H9z" clipRule="evenodd" />
        </svg>
    </IconWrapper>
);

// Cartoon student solving math
export const QuizIcon = () => (
    <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-500">
            <path d="M18 2H6v20h12V2zM8 4h8v10H8V4zm2 12h4v2h-4v-2z" />
            <path fillRule="evenodd" d="M5 2a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V3a1 1 0 00-1-1H5zm1 2h12v11H6V4zm2 12h4v2H8v-2z" clipRule="evenodd" />
            <path d="M10 7h4v1h-4zm0 3h4v1h-4z" />
        </svg>
    </IconWrapper>
);

// Cartoon student playing with math symbols
export const GamesIcon = () => (
    <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="text-red-500">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V8h2v4zm4 4h-2v-2h2v2zm0-4h-2V8h2v4z" />
        </svg>
    </IconWrapper>
);

// Resource icon
export const ResourcesIcon = () => (
    <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="text-purple-500">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
            <path d="M12 18l-4-4h3V9h2v5h3l-4 4z" />
        </svg>
    </IconWrapper>
);

// Contact icon
export const ContactIcon = () => (
    <IconWrapper>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="text-pink-500">
            <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
    </IconWrapper>
);
