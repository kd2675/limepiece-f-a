import React, { useEffect } from 'react'
import { FormProvider, SubmitErrorHandler, SubmitHandler, useForm, UseFormRegisterReturn } from 'react-hook-form'
import { DetailRegisterSchema, DetailRegisterSchemaType } from '@schema/detail'
import { UseFormReturn } from 'react-hook-form/dist/types'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { useInsCommentQuery } from '@query/detail/mutate'
import { yupResolver } from '@hookform/resolvers/yup'
import { alertActions } from '@redux/reducers/alert'
import BasicInputBtn from '@component/modul/common/btn/BasicInputBtn'
import BasicInput from '@component/modul/common/input/BasicInput'

type PropsType = {
	feedId: number
}

const CommentInput = (props: PropsType) => {
	const router = useRouter()
	const dispatch = useDispatch()
	const queryClient = useQueryClient()
	const insComment = useInsCommentQuery()

	const methods = useForm<DetailRegisterSchemaType>({
		resolver: yupResolver(DetailRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
	})

	const feedIdRegister = methods.register('feedId')
	const feedCommentContentRegister = methods.register('feedCommentContent')
	const submitHandler: SubmitHandler<DetailRegisterSchemaType> = async (data) => {
		console.log(data)
		await insComment.mutate(data)
	}
	const submitErrorHandler: SubmitErrorHandler<DetailRegisterSchemaType> = (data) => {
		let value = Object.values(data)[0]
		console.log('submitData : ', data)

		dispatch(alertActions.addAlert({ msg: value.message, type: 'danger' }))
	}

	useEffect(() => {
		methods.setValue('feedId', props.feedId)
	}, [])

	const basicInputBtnCallback = async () => {
		await methods.resetField('feedCommentContent')
	}

	return (
		<>
			<div className="relative mb-6 pt-6">
				<FormProvider {...methods}>
					<BasicInput register={feedCommentContentRegister} type={'text'} autoComplete={'false'} id={'feedCommentContent'} />
					<BasicInputBtn methods={methods} submitHandler={submitHandler} submitErrorHandler={submitErrorHandler} callBack={basicInputBtnCallback} />
				</FormProvider>
			</div>
		</>
	)
}

export default CommentInput
