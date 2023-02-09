import React from 'react';
import {SubmitErrorHandler, SubmitHandler, UseFormRegisterReturn} from "react-hook-form";
import {PostInsRegisterSchemaType} from "@schema/postIns";
import {PostCommentType} from "@api/main";
import {DetailRegisterSchemaType} from "@schema/detail";
import {UseFormReturn} from "react-hook-form/dist/types";

type PropsType = {
    postId: number
    methods: UseFormReturn<DetailRegisterSchemaType>
    register1: UseFormRegisterReturn<keyof DetailRegisterSchemaType>
    register2: UseFormRegisterReturn<keyof DetailRegisterSchemaType>
    submitHandler: SubmitHandler<DetailRegisterSchemaType>
    submitErrorHandler: SubmitErrorHandler<DetailRegisterSchemaType>
}

const BasicCommentInput = (props:PropsType) => {
    return (
        <>
            <div className="relative pt-6 mb-6">
                <input hidden={true} value={props.postId} readOnly={true} {...props.register1}></input>
                <input className="pt-2 pb-2 pl-3 w-full h-11 bg-slate-100 rounded-lg placeholder:text-slate-600 font-medium pr-20" type="text" placeholder="Write a comment" {...props.register2} />
                <button
                    className="flex absolute right-3 top-2/4 items-center"
                    onClick={() => {
                        props.methods.handleSubmit(props.submitHandler, props.submitErrorHandler)()
                    }}
                    disabled={props.methods.formState.isSubmitting}
                >
                    <svg className="fill-blue-500" style={{ width: '24px', height: '24px' }} viewBox="0 0 24 24">
                        <path d="M2,21L23,12L2,3V10L17,12L2,14V21Z"></path>
                    </svg>
                </button>
            </div>
        </>
    );
};

export default BasicCommentInput;