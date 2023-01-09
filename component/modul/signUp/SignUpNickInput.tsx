import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import BasicCheckBtn from "@component/modul/common/BasicCheckBtn";

type PropsType = {
	register: UseFormRegisterReturn
}

const SignUpNickInput = (props: PropsType) => {
	return (
		<>
			<div className="col-span-4 sm:col-span-4">
				<label htmlFor="nickName" className="block text-sm font-medium text-gray-700">
					닉네임
				</label>
				<input
					type="text"
					id="nickName"
					autoComplete="nickName"
					className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
					{...props.register}
				/>
			</div>
			<BasicCheckBtn checkPromise={()=>{}}></BasicCheckBtn>
		</>
	)
}

export default SignUpNickInput
