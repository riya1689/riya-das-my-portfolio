import React from 'react';

const ToolIcon = ({ name, imageUrl }) => {
    // A placeholder style for when the image is not available
    const placeholderStyle = {
        width: '64px',
        height: '64px',
        backgroundColor: '#e2e8f0', // slate-200
        borderRadius: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.75rem',
        color: '#475569', // slate-600
        textAlign: 'center',
        padding: '0.25rem'
    };

    return (
        <div className="flex flex-col items-center justify-center gap-3 text-center">
            <div className="p-4 bg-slate-100 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:scale-110 hover:-translate-y-2 hover:shadow-sky-300/50">
                {imageUrl ? (
                     <img src={imageUrl} alt={`${name} logo`} className="w-16 h-16 object-contain" />
                ) : (
                    <div style={placeholderStyle}>
                        <span>{name}</span>
                    </div>
                )}
            </div>
            <p className="font-semibold text-slate-700">{name}</p>
        </div>
    );
};

export default ToolIcon;