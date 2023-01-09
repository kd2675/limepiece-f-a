import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import BasicCheckBtn from '@component/modul/common/BasicCheckBtn'
import BasicInput from '@component/modul/common/BasicInput'
import {SignUpRegisterSchemaType} from "@schema/signUp";

type PropsType = {
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
}

const SignUpNickInput = (props: PropsType) => {
	return (
		<>
			<div className="col-span-4 sm:col-span-4">
				<label htmlFor="nickName" className="block text-sm font-medium text-gray-700">
					닉네임
				</label>
				<BasicInput id={'nickName'} autoComplete={'nickName'} register={props.register}></BasicInput>
			</div>
			<BasicCheckBtn checkPromise={() => {}}></BasicCheckBtn>
		</>
	)
}

export default SignUpNickInput
