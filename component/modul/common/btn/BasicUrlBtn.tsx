import React from 'react';
import {useRouter} from "next/router";

type PropsType = {
    url: string
    text: string
}

const BasicUrlBtn = (props: PropsType) => {
    let router = useRouter();

    const onClick = () => {
        router.push(props.url);
    }

    return (
        <>
            <button
                className="hidden sm:inline-flex text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-200 font-medium rounded-lg text-sm px-3 py-2.5 text-center items-center mr-3"
                onClick={()=>{onClick()}}
            >
                {props.text}
            </button>
        </>
    );
};

export default BasicUrlBtn;