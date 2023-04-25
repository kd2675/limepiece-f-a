import React, { useEffect } from 'react'
import { SubmitErrorHandler, SubmitHandler, UseFormRegisterReturn } from 'react-hook-form'
import { DetailRegisterSchemaType } from '@schema/detail'
import { UseFormReturn } from 'react-hook-form/dist/types'

type PropsType = {
	postId: number
	methods: UseFormReturn<DetailRegisterSchemaType>
	register: UseFormRegisterReturn<keyof DetailRegisterSchemaType>
	submitHandler: SubmitHandler<DetailRegisterSchemaType>
	submitErrorHandler: SubmitErrorHandler<DetailRegisterSchemaType>
}

const BasicCommentInput = (props: PropsType) => {
	useEffect(() => {
		props.methods.setValue('postId', props.postId)
	}, [])
	return (
		<>
			<div className="relative mb-6 pt-6">
				<input className="h-11 w-full rounded-lg bg-slate-100 pt-2 pb-2 pl-3 pr-20 font-medium placeholder:text-slate-600" type="text" placeholder="Write a comment" {...props.register} />
				<button
					className="absolute right-3 top-2/4 flex items-center"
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
	)
}

export default BasicCommentInput
