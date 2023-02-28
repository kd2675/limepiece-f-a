import React from 'react'

type PropsType = {
	showMoreOnClick: () => void
}

const BasicShowMoreBtn = (props:PropsType) => {
	return (
		<>
			<div className="w-full cursor-pointer pt-4" onClick={props.showMoreOnClick}>
				<a className="py-3 px-4 w-full block bg-slate-100 text-center rounded-lg font-medium hover:bg-slate-200 transition ease-in-out delay-75">Show more</a>
			</div>
		</>
	)
}

export default BasicShowMoreBtn
