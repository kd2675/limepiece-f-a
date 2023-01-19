import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicDynamicEditor from '@component/modul/common/BasicDynamicEditor'

type PropsType = {
    register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const PostContentInput = (props: PropsType) => {
    return (
        <>
            <div className="max-w-2xl mx-auto">
                <div className="bg-white mb-4 w-full bg-gray-50 rounded-lg border border-gray-200 dark:bg-gray-700 dark:border-gray-600">
                    <BasicDynamicEditor register={props.register}></BasicDynamicEditor>
                </div>
            </div>
        </>
    )
}

export default PostContentInput