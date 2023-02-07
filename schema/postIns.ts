import * as yup from 'yup'

export const PostInsRegisterSchema = yup.object({
    categoryPostId: yup.number()
        .required('카테고리를 입력하세요'),
    postTitle: yup.string()
        .required('제목을 입력하세요'),
    postContent: yup.string()
        .required('내용을 입력하세요'),
    postPicture: yup.array(),
    postShort: yup.string()
        .required('요약을 입력하세요')
})
export type PostInsRegisterSchemaType = yup.InferType<typeof PostInsRegisterSchema>

