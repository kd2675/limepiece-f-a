import axios from "@api/index";

export const selSiteVisitCnt = async () => {
    return await axios.get<BaseResponseType<number>>(`/site/visit/cnt`);
}

export const insSiteVisit = async () => {
    return await axios.post<void>(`/site/visit/ins`);
}

type BaseResponseType<t> = {
    code: number
    data: t
    message: string
    success: boolean
}