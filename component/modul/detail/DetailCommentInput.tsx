import React from 'react'
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { PostInsRegisterSchema, PostInsRegisterSchemaType } from '@schema/postIns'
import { yupResolver } from '@hookform/resolvers/yup'
import { insPost } from '@api/post'
import { alertActions } from '@redux/reducers/alert'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { DetailRegisterSchema, DetailRegisterSchemaType } from '@schema/detail'
import BasicCommentInput from '@component/modul/common/BasicCommentInput'
import { useQueryClient } from '@tanstack/react-query'
import { insPostComment } from '@api/detail'
import { useInsCommentQuery } from '@query/detail/mutate'

type PropsType = {
	postId: number
}

const DetailCommentInput = (props: PropsType) => {
	const router = useRouter()
	const dispatch = useDispatch()
	const queryClient = useQueryClient()

	const insComment = useInsCommentQuery()

	const methods = useForm<DetailRegisterSchemaType>({
		resolver: yupResolver(DetailRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
	})

	const postIdRegister = methods.register('postId')
	const postCommentContentRegister = methods.register('postCommentContent')
	const submitHandler: SubmitHandler<DetailRegisterSchemaType> = async (data) => {
		insComment.mutate(data)
		methods.resetField('postCommentContent')
	}
	const submitErrorHandler: SubmitErrorHandler<DetailRegisterSchemaType> = (data) => {
		let value = Object.values(data)[0]
		console.log('submitData : ', data)

		dispatch(alertActions.addAlert({ msg: value.message, type: 'danger' }))
	}

	return (
		<>
			<BasicCommentInput postId={props.postId} methods={methods} register={postCommentContentRegister} submitHandler={submitHandler} submitErrorHandler={submitErrorHandler}></BasicCommentInput>
		</>
	)
}

export default DetailCommentInput
