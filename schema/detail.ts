import * as yup from 'yup'

export const DetailRegisterSchema = yup.object({
    postId: yup.number()
        .required('요류입니다.'),
    postCommentContent: yup.string()
        .required('댓글을 입력하세요'),

})
export type DetailRegisterSchemaType = yup.InferType<typeof DetailRegisterSchema>

