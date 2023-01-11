import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import Main from '@component/modul/main'

const Index = () => {
	let router = useRouter()
	useEffect(() => {
		// router.push('/login')
	}, [])
	return (
		<>
			<Main></Main>
		</>
	)
}

export default Index
