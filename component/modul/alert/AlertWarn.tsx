import React, {ReactNode} from 'react';

type PropsType = {
    msg: ReactNode | string
    closeCallback: () => void
}

const AlertWarn = (props: PropsType) => {
    return (
        <>
            <div className="fixed z-50 max-w-lg px-2 " style={{ margin: '0 auto', left: '0', right: '0', top: '40%' }} role="alert">
                <div className="flex bg-yellow-100 p-4 shadow-lg border-2 rounded-lg text-lg font-bold text-yellow-700" role="alert">
                    <svg className="w-6 h-6 inline mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20"
                         xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                              clip-rule="evenodd"></path>
                    </svg>
                    <div>
                        <span className="font-medium">Warn :</span> {props.msg}
                    </div>
                </div>
            </div>
        </>
    );
};

export default AlertWarn;