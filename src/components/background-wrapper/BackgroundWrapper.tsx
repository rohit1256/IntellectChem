import React from 'react';
import './BackgroundWrapper.css';

interface BackgroundWrapperProps {
    children: React.ReactNode;
    className?: string;
}

const BackgroundWrapper: React.FC<BackgroundWrapperProps> = ({ children, className = '' }) => {
    return (
        <div className={`background-wrapper ${className}`}>
            {children}
        </div>
    );
};

export default BackgroundWrapper;
