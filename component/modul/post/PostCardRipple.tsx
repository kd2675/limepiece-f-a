import React from 'react';

const PostCardRipple = () => {
    return (
        <>
            <div className={'ml-6'}>
                <div className="inline-flex items-center cursor-pointer py-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <a className="ml-1 text-lg font-bold">ripple</a>
                </div>
            </div>
        </>
    );
};

export default PostCardRipple;