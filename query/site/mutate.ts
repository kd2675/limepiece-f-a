import { useRouter } from 'next/router'
import { useDispatch } from 'react-redux'
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {insSiteVisit} from "@api/site";

export const useInsSiteVisit = () => {
    let router = useRouter()
    let dispatch = useDispatch()
    const queryClient = useQueryClient()

    return useMutation(
        async () => {
            await insSiteVisit()
        },
        {
            onSuccess: () => {
            },
            onError: (e: any) => {
            },
        }
    )
}
