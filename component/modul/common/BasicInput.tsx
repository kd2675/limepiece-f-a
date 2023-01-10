import React, { useEffect, useState } from 'react'
import { useFormContext, UseFormRegisterReturn } from 'react-hook-form'
import {SignUpRegisterSchemaType} from "@schema/signUp";

type PropsType = {
	id: string
	autoComplete: string
	register: UseFormRegisterReturn<keyof SignUpRegisterSchemaType>
	onChange?: ()=>void
}

const BasicInput = (props: PropsType) => {
	const { formState, clearErrors } = useFormContext<SignUpRegisterSchemaType>()
	let [formStateData, setFormStateData] = useState<'default' | 'focus' | 'error'>('default')

	useEffect(() => {
		if (formState?.errors[props.register.name]) {
			setFormStateData((prevState) => {
				if (prevState === 'focus') {
					return prevState
				} else {
					return 'error'
				}
			})
		}
	}, [formState])

	return (
		<>
			<input
				type="text"
				id={props.id}
				autoComplete={props.autoComplete}
				className={(formStateData == 'error' ? 'border-red-300 ' : 'border-gray-300 ') + 'mt-1 block w-full rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'}
				{...props.register}
				onChange={async () => {
					if (formStateData == 'error') {
						await setFormStateData('default')
						clearErrors(props.register.name)
					}
					if (props.onChange) {
						props.onChange();
					}
				}}
				onFocus={async (e) => {
					await setFormStateData('focus')
					clearErrors(props.register.name)
				}}
				onBlur={async (e) => {
					await setFormStateData('default')
					await props.register.onBlur(e)
				}}
			/>
		</>
	)
}

export default BasicInput
