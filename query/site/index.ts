import {useQuery} from "@tanstack/react-query";
import {selPostDetail} from "@api/detail";
import {selSiteVisitCnt} from "@api/site";

export const useSelSiteVisitCntQuery = () => {
    return useQuery(
        ['siteVisitCnt'],
        async () => {
            const res = await selSiteVisitCnt();
            return res.data
        },
    )
}