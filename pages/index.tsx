import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import Post from '@component/modul/post'
import {useInsSiteVisit} from "@query/site/mutate";

const Index = () => {
	let router = useRouter()

	const insSiteVisit = useInsSiteVisit();

	useEffect(()=>{
		insSiteVisit.mutate()
	}, [])

	return (
		<>
			<Post></Post>
		</>
	)
}

export default Index
