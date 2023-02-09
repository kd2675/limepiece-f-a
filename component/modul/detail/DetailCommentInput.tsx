import React from 'react'
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { PostInsRegisterSchema, PostInsRegisterSchemaType } from '@schema/postIns'
import { yupResolver } from '@hookform/resolvers/yup'
import { insPost } from '@api/main'
import { toastActions } from '@redux/reducers/toast'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { DetailRegisterSchema, DetailRegisterSchemaType } from '@schema/detail'
import BasicCommentInput from '@component/modul/common/BasicCommentInput'
import {detailActions} from "@redux/reducers/detail";
import {QueryClient} from "@tanstack/query-core";
import {useQueryClient} from "@tanstack/react-query";
import {insPostComment} from "@api/detail";

type PropsType = {
	postId: number
}

const DetailCommentInput = (props: PropsType) => {
	const router = useRouter()
	const dispatch = useDispatch()
	const queryClient = useQueryClient();

	const methods = useForm<DetailRegisterSchemaType>({
		resolver: yupResolver(DetailRegisterSchema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
	})

	const postIdRegister = methods.register('postId')
	const postCommentContentRegister = methods.register('postCommentContent')
	const submitHandler: SubmitHandler<DetailRegisterSchemaType> = async (data) => {
		await insPostComment(data);
		await queryClient.invalidateQueries({queryKey: ['postDetail']})
		console.log('res : ', data)
	}
	const submitErrorHandler: SubmitErrorHandler<DetailRegisterSchemaType> = (data) => {
		let value = Object.values(data)[0]
		console.log('submitData : ', data)

		dispatch(toastActions.addToast({ msg: value.message, type: 'danger' }))
	}

	return (
		<>
			<BasicCommentInput
				postId={props.postId}
				methods={methods}
				register1={postIdRegister}
				register2={postCommentContentRegister}
				submitHandler={submitHandler}
				submitErrorHandler={submitErrorHandler}
			></BasicCommentInput>
		</>
	)
}

export default DetailCommentInput
