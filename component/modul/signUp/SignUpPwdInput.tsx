import React, { useEffect, useState } from 'react'
import { useFormContext, UseFormRegisterReturn } from 'react-hook-form'
import BasicInput from "@component/modul/common/BasicInput";
import {SignUpRegisterSchemaType} from "@schema/signUp";

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpPwdInput = (props: PropsType) => {

	return (
		<>
			<div className="col-span-6 sm:col-span-6">
				<BasicInput id={'userPwd'} type={'password'} labelName={'패스워드'} placeholder={'*********'} autoComplete={"off"} register={props.register}></BasicInput>
			</div>
		</>
	)
}

export default SignUpPwdInput
