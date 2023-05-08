import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import { FeedInsRegisterSchemaType } from '@schema/feedIns'

type PropsType = {
	register: UseFormRegisterReturn<keyof FeedInsRegisterSchemaType>
}

const FeedUpdPictureInput = (props: PropsType) => {
	return (
		<>
			<input {...props.register}></input>
		</>
	)
}

export default FeedUpdPictureInput
