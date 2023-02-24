import React from 'react'
import {UseFormRegisterReturn} from "react-hook-form";
import {PostInsRegisterSchemaType} from "@schema/postIns";

type PropsType = {
    register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const POstUpdPictureInput = (props:PropsType) => {
	return <>
        <input {...props.register}></input>
    </>
}

export default POstUpdPictureInput
