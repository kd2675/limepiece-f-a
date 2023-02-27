import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import Main from '@component/modul/main'
import {useInsSiteVisit} from "@query/site/mutate";

const Index = () => {
	let router = useRouter()

	const insSiteVisit = useInsSiteVisit();

	useEffect(()=>{
		insSiteVisit.mutate()
	}, [])

	return (
		<>
			<Main></Main>
		</>
	)
}

export default Index
