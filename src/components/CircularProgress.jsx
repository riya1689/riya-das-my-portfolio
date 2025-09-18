import React, { useState, useEffect, useRef } from 'react';

const CircularProgress = ({ percentage, label, size = 150, strokeWidth = 12 }) => {
    const [progress, setProgress] = useState(0);
    const circleRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 } // Trigger when 50% of the element is visible
        );

        if (circleRef.current) {
            observer.observe(circleRef.current);
        }

        return () => {
            if (circleRef.current) {
                observer.unobserve(circleRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (isVisible) {
            const duration = 1500; // Animation duration in ms
            const frameRate = 1000 / 60; // 60fps
            const totalFrames = duration / frameRate;
            let currentFrame = 0;

            const counter = setInterval(() => {
                currentFrame++;
                const currentProgress = Math.floor((currentFrame / totalFrames) * percentage);

                if (currentProgress >= percentage) {
                    setProgress(percentage);
                    clearInterval(counter);
                } else {
                    setProgress(currentProgress);
                }
            }, frameRate);

            return () => clearInterval(counter);
        }
    }, [isVisible, percentage]);

    return (
        <div ref={circleRef} className="flex flex-col items-center justify-center gap-2">
            <div className="relative" style={{ width: size, height: size }}>
                <svg className="w-full h-full" viewBox={`0 0 ${size} ${size}`}>
                    {/* Background Circle */}
                    <circle
                        className="text-slate-200"
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        r={radius}
                        cx={size / 2}
                        cy={size / 2}
                    />
                    {/* Progress Circle */}
                    <circle
                        className="text-sky-500"
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        fill="transparent"
                        r={radius}
                        cx={size / 2}
                        cy={size / 2}
                        style={{
                            strokeDasharray: circumference,
                            strokeDashoffset: offset,
                            transform: 'rotate(-90deg)',
                            transformOrigin: '50% 50%',
                            transition: 'stroke-dashoffset 0.1s linear',
                        }}
                    />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-slate-800">
                    {progress}%
                </span>
            </div>
            <p className="text-center font-semibold text-slate-700 mt-2">{label}</p>
        </div>
    );
};

export default CircularProgress;