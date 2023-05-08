import * as yup from 'yup'

export const DetailRegisterSchema = yup.object({
	feedId: yup.number().required('요류입니다.'),
	feedCommentContent: yup.string().required('내용을 입력하세요'),
})
export type DetailRegisterSchemaType = yup.InferType<typeof DetailRegisterSchema>
