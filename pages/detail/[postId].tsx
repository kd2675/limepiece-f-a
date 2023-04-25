import React from 'react'
import Detail from '@component/modul/detail'

const Index = () => {
	return <Detail></Detail>
}

export async function getServerSideProps({ query: { postId } }: { query: { postId: number } }) {
	return {
		props: {
			postId,
		},
	}
}

export default Index
