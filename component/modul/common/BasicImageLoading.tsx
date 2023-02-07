import React from 'react'

type PropsType = {

}

const BasicImageLoading = () => {
	return (
		<>
			<div className="pt-4 py-4 h-full ">
				<div className={'flex items-center justify-center  h-48 lg:h-64 xl:h-96'}>
					<div className="w-8 h-8 border-4 border-blue-200 rounded-full animate-spin"></div>
					<p className="ml-2">loading...</p>
				</div>

			</div>
		</>
	)
}

export default BasicImageLoading
