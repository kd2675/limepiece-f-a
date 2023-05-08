import React, { useEffect } from 'react'
import { useInsSiteVisit } from '@query/site/mutate'
import Home from '@component/modul/common/home'

const Index = () => {
	const insSiteVisit = useInsSiteVisit()

	useEffect(() => {
		insSiteVisit.mutate()
	}, [])

	return (
		<>
			<Home></Home>
		</>
	)
}

export default Index
