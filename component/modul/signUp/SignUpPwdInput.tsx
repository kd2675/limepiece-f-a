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
				<label htmlFor="password" className="block text-sm font-medium text-gray-700">
					password
				</label>
				<BasicInput id={'password'} autoComplete={"off"} register={props.register}></BasicInput>
			</div>
		</>
	)
}

export default SignUpPwdInput
