import * as yup from 'yup'

export const FeedInsRegisterSchema = yup.object({
	categoryFeed: yup.array(),
	feedTitle: yup.string().required('제목을 입력하세요'),
	feedContent: yup.string().required('내용을 입력하세요'),
	feedPicture: yup.array(),
	feedShort: yup.string().required('요약을 입력하세요'),
})
export type FeedInsRegisterSchemaType = yup.InferType<typeof FeedInsRegisterSchema>
