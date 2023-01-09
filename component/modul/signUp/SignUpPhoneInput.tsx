import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import BasicInput from '@component/modul/common/BasicInput'
import {SignUpRegisterSchemaType} from "@schema/signUp";

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpPhoneInput = (props: PropsType) => {
	return (
		<>
			<div className="col-span-4">
				<label htmlFor="userPhone" className="block text-sm font-medium text-gray-700">
					phone
				</label>
				<BasicInput id={'userPhone'} autoComplete={'off'} register={props.register}></BasicInput>
			</div>
		</>
	)
}

export default SignUpPhoneInput
