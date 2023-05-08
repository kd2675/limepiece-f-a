import React from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'
import { FeedInsRegisterSchemaType } from '@schema/feedIns'
import BasicSelect from '@component/modul/common/input/BasicSelect'
import BasicCheckBox from '@component/modul/common/input/BasicCheckBox'
import { useSelFeedLikeCntQuery } from 'query/feed'
import { useSelCategoryList } from '@query/category'

type PropsType = {
	register: UseFormRegisterReturn<keyof FeedInsRegisterSchemaType>
}

const FeedInsCateInput = (props: PropsType) => {
	const categoryList = useSelCategoryList()

	return (
		<>
			<div className={'flex'}>
				{categoryList.data &&
					categoryList.data.map((v, i, a) => {
						return <BasicCheckBox key={v.categoryId} id={v.categoryId} labelName={v.categoryContent} register={props.register}></BasicCheckBox>
					})}
			</div>
		</>
	)
}

export default FeedInsCateInput
