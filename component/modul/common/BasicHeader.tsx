import React from 'react';
import {useDispatch} from "react-redux";
import {useRouter} from "next/router";
import {mainActions} from "@redux/reducers/main";

const BasicHeader = () => {
    let dispatch = useDispatch()
    let router = useRouter()

    const onClick = () => {
        dispatch(mainActions.isLeftSidebar())
    }
    return (
        <>
            <nav className="fixed z-50 bg-gray-50 dark:bg-black text-black dark:text-white border-b border-gray-200 dark:border-gray-600 rounded-b-lg w-full lg:ml-96 pr-96 h-16">
                <div className="px-3 py-3 lg:py-4 lg:px-5 lg:pl-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center justify-start">
                            <button
                                id="toggleSidebarMobile"
                                aria-expanded="true"
                                aria-controls="sidebar"
                                className="lg:hidden mr-2 cursor-pointer p-2 hover:ring-2 hover:ring-gray-100 focus:ring-2 focus:ring-gray-100 rounded"
                                onClick={() => {
                                    onClick()
                                }}
                            >
                                <svg id="toggleSidebarMobileHamburger" className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        fillRule="evenodd"
                                        d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                        clipRule="evenodd"
                                    ></path>
                                </svg>
                                <svg id="toggleSidebarMobileClose" className="w-6 h-6 hidden" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        fillRule="evenodd"
                                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    ></path>
                                </svg>
                            </button>
                            <a href="#" className="text-xl font-bold flex items-center lg:ml-2.5">
                                <img src="https://demo.themesberg.com/windster/images/logo.svg" className="h-6 mr-2" alt="Windster Logo" />
                                <span className="self-center whitespace-nowrap">WithCommu</span>
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default BasicHeader;