import React from 'react'

type PropsType = {
	checkPromise: () => void
}

const BasicCheckBtn = (props: PropsType) => {
	const onClick = async () => {
		await props.checkPromise()
	}

	return (
		<>
			<div className="mt-4 flex items-center">
				<button
					type="button"
					className="inline-block px-4 py-2.5 bg-blue-500 text-white font-medium text-xs leading-tight uppercase rounded shadow-md hover:bg-blue-700 hover:shadow-lg focus:bg-blue-700 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-blue-800 active:shadow-lg transition duration-150 ease-in-out"
					onClick={onClick}
				>
					check
				</button>
			</div>
		</>
	)
}

export default BasicCheckBtn
