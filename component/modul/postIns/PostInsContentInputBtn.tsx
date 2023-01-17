import React from 'react';

type PropsType = {
    d: string
}

const PostInsContentInputBtn = (props: PropsType) => {
    return (
        <>
            <button
                type="button"
                className="p-2 text-gray-500 rounded cursor-pointer hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-600"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path
                        fillRule="evenodd"
                        d={props.d}
                        clipRule="evenodd"
                    ></path>
                </svg>
            </button>
        </>
    );
};

export default PostInsContentInputBtn;