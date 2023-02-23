import {useRouter} from "next/router";
import {useDispatch} from "react-redux";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {delPost, DelPostType, insPost, insPostLike, InsPostType} from "@api/main";
import {alertActions} from "@redux/reducers/alert";

export const useInsPost = () => {
    let router = useRouter()
    let dispatch = useDispatch()
    const queryClient = useQueryClient()

    return useMutation(
        async (data: InsPostType) => {
            const res = await insPost(data)
            return res.data
        },
        {
            onSuccess: (data) => {
                switch (data) {
                    case 1:
                        dispatch(alertActions.addAlert({msg: '게시글이 저장되었습니다.', type: 'suc'}));
                        setTimeout(() => {
                            router.push('/')
                        }, 1000)
                        break
                    case 0:
                        dispatch(alertActions.addAlert({ msg: '실패' }))
                        break
                }
            },
            onError: (error) => {
                dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
            },
        }
    )
}

export const useDelPost = () => {
    let router = useRouter()
    let dispatch = useDispatch()
    const queryClient = useQueryClient()

    return useMutation(
        async (data: DelPostType) => {
            const res = await delPost(data)
            return res.data
        },
        {
            onSuccess: (data) => {
                switch (data) {
                    case 1:
                        dispatch(alertActions.addAlert({msg: '게시글이 삭제되었습니다.', type: 'suc'}));
                        queryClient.invalidateQueries({ queryKey: ['mainList'] })
                        setTimeout(() => {
                            router.push('/')
                        }, 1000)
                        break
                    case 0:
                        dispatch(alertActions.addAlert({ msg: '실패' }))
                        break
                }
            },
            onError: (error) => {
                dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
            },
        }
    )
}

export const useInsPostLike = (postId: number) => {
    let router = useRouter()
    let dispatch = useDispatch()
    const queryClient = useQueryClient()

    return useMutation(
        async (postId: number) => {
            const res = await insPostLike({ postId: postId })
            return res.data
        },
        {
            onSuccess: (data) => {
                switch (data) {
                    case 1:
                        queryClient.invalidateQueries({ queryKey: ['selIsInsPostLike', postId] })
                        queryClient.invalidateQueries({ queryKey: ['selMainLikeCnt', postId] })
                        break
                    case 0:
                        dispatch(alertActions.addAlert({ msg: '실패' }))
                        break
                }
            },
            onError: (error) => {
                dispatch(alertActions.addAlert({ msg: '서버 응답 실패' }))
            },
        }
    )
}

