import React from 'react'

type PropsType = {

}

const BasicLoading = () => {
	return (
		<>
			<div className="flex items-center justify-center h-full">
				<div className="w-8 h-8 border-4 border-blue-200 rounded-full animate-spin"></div>
				<p className="ml-2">loading...</p>
			</div>
		</>
	)
}

export default BasicLoading
