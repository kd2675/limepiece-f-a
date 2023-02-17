import React from 'react';

const BasicProgressbar = () => {
    return (
        <>
            <div className="flex min-h-screen w-full items-center justify-center bg-[#131730] px-4">
                <div className="flex w-[500px] max-w-3xl flex-col rounded bg-[#1b2042] py-12 px-6 text-slate-200">
                    <h2 className="mb-2 font-serif text-2xl">Build your page</h2>
                    <p className="mb-12">
                        Complete actions to unlock new features along the way.<br/>
                        On average, completed pages get 30% more traffic.
                    </p>
                    <div className="mb-2 flex gap-2">
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-blue-600"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-blue-500"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-blue-400"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-blue-300"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-blue-200"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-green-200"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-gray-900"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-gray-900"></span>
                        <span className="mb-2 h-[15px] flex-1 rounded-xl bg-gray-900"></span>
                    </div>
                    <small>3 remaining to complete</small>
                </div>
            </div>
        </>
    );
};

export default BasicProgressbar;