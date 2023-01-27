import React, { ReactNode } from 'react'

type PropsType = {
	msg: ReactNode | string
	closeCallback: () => void
}
const ToastPop = (props: PropsType) => {
	return (
		<>
			<div className="fixed z-50" style={{ margin: '0 auto', left: '0', right: '0', top: '40%' }}>
				<div className="max-w-xs bg-red-400 border border-gray-400 text-sm text-white rounded-md shadow-lg mb-3 ml-3 mx-auto" role="alert">
					<div className="flex p-4">
						{props.msg}
						<div className="ml-auto">
							<button
								type="button"
								className="inline-flex flex-shrink-0 justify-center items-center h-4 w-4 rounded-md text-white/[.5] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-red-800 focus:ring-red-500 transition-all text-sm dark:focus:ring-offset-red-500 dark:focus:ring-red-700"
							></button>
							<button
								type="button"
								className=" btn-close box-content w-4 h-4 ml-2 text-black border-none rounded-none opacity-50 focus:shadow-none focus:outline-none focus:opacity-100 hover:text-black hover:opacity-75 hover:no-underline"
								data-mdb-dismiss="toast"
								aria-label="Close"
								onClick={props.closeCallback}
							></button>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default ToastPop
