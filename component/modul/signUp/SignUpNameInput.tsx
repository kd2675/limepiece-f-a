import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import BasicInput from "@component/modul/common/BasicInput";
import {SignUpRegisterSchemaType} from "@schema/signUp";

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpNameInput = (props: PropsType) => {
	return (
		<>
			<div className="col-span-2 sm:col-span-2">
				<label htmlFor="name" className="block text-sm font-medium text-gray-700">
					name
				</label>
				<BasicInput id={'name'} autoComplete={"off"} register={props.register}></BasicInput>

			</div>
		</>
	)
}

export default SignUpNameInput
