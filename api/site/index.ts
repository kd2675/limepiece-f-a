import axios from "@api/index";

export const selSiteVisitCnt = async () => {
    return await axios.get<number>(`/api/site/visit/cnt`);
}

export const insSiteVisit = async () => {
    return await axios.post<void>(`/api/site/visit/ins`);
}