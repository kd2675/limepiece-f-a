import React from 'react'
import FeedUpd from '@component/modul/feed/upd'

const Index = () => {
	return <FeedUpd></FeedUpd>
}

export async function getServerSideProps({ query: { feedId } }: { query: { feedId: number } }) {
	return {
		props: {
			feedId,
		},
	}
}

export default Index
