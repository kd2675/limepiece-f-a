import React from 'react'
import dynamic from 'next/dynamic'
const BasicEditor = dynamic(() => import('./ToastUiReactEditor'), { ssr: false })

const BasicDynamicEditor = () => {
	return (
		<>
			<BasicEditor></BasicEditor>
		</>
	)
}

export default BasicDynamicEditor
