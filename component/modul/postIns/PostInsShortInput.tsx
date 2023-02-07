import React from 'react';
import BasicDynamicEditor from "@component/modul/common/BasicDynamicEditor";
import {UseFormRegisterReturn} from "react-hook-form";
import {PostInsRegisterSchemaType} from "@schema/postIns";
import BasicTextarea from "@component/modul/common/BasicTextarea";

type PropsType = {
    register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostInsShortInput = (props: PropsType) => {
    return (
        <>
            <div className="max-w-2xl mx-auto">
                <div className="bg-white mb-4 w-full bg-gray-50 rounded-lg border border-gray-200 dark:bg-gray-700 dark:border-gray-600">
                    <BasicTextarea id={'postShort'} type={'textArea'} placeholder={"한줄요약을 입력해주세요"} rows={4} autoComplete={'false'} register={props.register}></BasicTextarea>
                </div>
            </div>
        </>
    );
};

export default PostInsShortInput;