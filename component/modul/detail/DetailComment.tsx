import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useQueryClient } from '@tanstack/react-query'
import { RootState } from '@redux/store/store'
import { useDispatch, useSelector } from 'react-redux'
import { mainActions } from '@redux/reducers/main'
import { PostCommentType } from '@api/main'
import BasicComment from '@component/modul/common/BasicComment'

type PropsType = PostCommentType

const DetailComment = (props: PropsType) => {
	return (
		<>
			<BasicComment {...props}></BasicComment>
		</>
	)
}

export default DetailComment
