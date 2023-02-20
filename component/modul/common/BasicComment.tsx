import React from 'react'
import { PostCommentType } from '@api/main'
import moment from 'moment/moment'

type PropsType = PostCommentType

const BasicComment = (props: PropsType) => {
	const m = moment().diff(moment(props.postCommentDate, 'YYYY MM DD HH:mm:ss'), 'minutes')

	return (
		<>
			<div className="flex pb-4">
				<a className="mr-4" href="#">
					<div className="relative w-10 h-10  bg-gray-100 rounded-full dark:bg-gray-600 mb-4">
						<div className="relative w-10 h-10 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
							<svg className="absolute w-12 h-12 text-gray-400 -left-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
								<path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
							</svg>
						</div>
					</div>
				</a>
				<div className="media-body">
					<div>
						<a className="inline-block text-base font-bold mr-2" href="#">
							{props.userEntity.userNick}
						</a>
						{/*{moment(props.postCommentDate, 'YYYY-MM-DD HH:mm:ss').format("ddd YYYY MM DD HH:MM:ss")}*/}
						{m < 60 ? m + ' minute' : 'long'} ago
						{/*<span className="text-slate-500">25 minutes ago</span>*/}
					</div>
					<p>{props.postCommentContent}</p>
				</div>
			</div>
		</>
	)
}

export default BasicComment
