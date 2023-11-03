import axios, { BaseResponseType } from '@api/index'

export const selSiteVisitCnt = async () => {
	return await axios.get<BaseResponseType<number>>(`/api/limepiece/site/visit/cnt`)
}

export const insSiteVisit = async () => {
	return await axios.post<void>(`/api/limepiece/site/visit/ins`)
}
