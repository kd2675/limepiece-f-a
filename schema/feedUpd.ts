import * as yup from 'yup'

export const FeedUpdRegisterSchema = yup.object({
	feedId: yup.number(),
	categoryFeed: yup.array(),
	feedTitle: yup.string().required('제목을 입력하세요'),
	feedContent: yup.string().required('내용을 입력하세요'),
	feedPicture: yup.array(),
	feedShort: yup.string().required('요약을 입력하세요'),
})
export type FeedUpdRegisterSchemaType = yup.InferType<typeof FeedUpdRegisterSchema>
