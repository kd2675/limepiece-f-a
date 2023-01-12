import React from 'react'
import MainPplCard from '@component/modul/main/MainPplCard'
import MainCard from '@component/modul/main/MainCard'
import MainPplLargeCard from '@component/modul/main/MainPplLargeCard'

const Main = () => {
	return (
		<>
			<div id="main-content" className="h-full w-full bg-gray-50 relative overflow-y-auto lg:mx-96 mt-16">
				<main>
					<div className="pt-6 px-4">
						<MainPplCard></MainPplCard>
						<div className="w-full box-border max-w-7xl mt-4 sm:columns-1">
							<MainCard></MainCard>
						</div>
						<MainPplLargeCard></MainPplLargeCard>
					</div>
				</main>
			</div>
		</>
	)
}

export default Main
