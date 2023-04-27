import React from 'react'
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { PostInsRegisterSchema, PostInsRegisterSchemaType } from '@schema/postIns'
import { yupResolver } from '@hookform/resolvers/yup'
import { insPost } from '@api/post'
import { alertActions } from '@redux/reducers/alert'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { DetailRegisterSchema, DetailRegisterSchemaType } from '@schema/detail'
import CommentInput from '@component/modul/common/input/CommentInput'
import { useQueryClient } from '@tanstack/react-query'
import { insPostComment } from '@api/detail'
import { useInsCommentQuery } from '@query/detail/mutate'

type PropsType = {
	postId: number
}

const DetailCommentInput = (props: PropsType) => {
	return (
		<>
			<CommentInput postId={props.postId}></CommentInput>
		</>
	)
}

export default DetailCommentInput
