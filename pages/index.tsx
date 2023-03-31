import React, {useEffect} from 'react'
import Post from '@component/modul/post'
import {useInsSiteVisit} from "@query/site/mutate";

const Index = () => {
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
