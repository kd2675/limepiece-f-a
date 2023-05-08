import React from 'react'
import { SubmitErrorHandler, SubmitHandler, useForm } from 'react-hook-form'
import { FeedInsRegisterSchema, FeedInsRegisterSchemaType } from '@schema/feedIns'
import { yupResolver } from '@hookform/resolvers/yup'
import { insFeed } from '@api/feed'
import { alertActions } from '@redux/reducers/alert'
import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import { DetailRegisterSchema, DetailRegisterSchemaType } from '@schema/detail'
import CommentInput from '@component/modul/common/input/CommentInput'
import { useQueryClient } from '@tanstack/react-query'
import { insFeedComment } from '@api/detail'
import { useInsCommentQuery } from '@query/detail/mutate'

type PropsType = {
	feedId: number
}

const FeedDetailCommentInput = (props: PropsType) => {
	return (
		<>
			<CommentInput feedId={props.feedId}></CommentInput>
		</>
	)
}

export default FeedDetailCommentInput
