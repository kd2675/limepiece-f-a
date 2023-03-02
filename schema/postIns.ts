import * as yup from 'yup'

export const PostInsRegisterSchema = yup.object({
    categoryPost: yup.array(),
    postTitle: yup.string()
        .required('제목을 입력하세요'),
    postContent: yup.string()
        .required('내용을 입력하세요'),
    postPicture: yup.array(),
    postShort: yup.string()
        .required('요약을 입력하세요')
})
export type PostInsRegisterSchemaType = yup.InferType<typeof PostInsRegisterSchema>

