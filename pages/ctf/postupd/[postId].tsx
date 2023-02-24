import React from 'react'
import PostUpd from "@component/modul/postUpd";

const Index = () => {
	return <PostUpd></PostUpd>
}

export async function getServerSideProps({ query: { postId } }:{query:{postId:number}}) {
	return {
		props: {
			postId,
		},
	};
}

export default Index
