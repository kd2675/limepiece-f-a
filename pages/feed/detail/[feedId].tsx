import React from 'react'
import Detail from 'component/modul/feed/detail'

const Index = () => {
	return <Detail></Detail>
}

export async function getServerSideProps({ query: { feedId } }: { query: { feedId: number } }) {
	return {
		props: {
			feedId,
		},
	}
}

export default Index
