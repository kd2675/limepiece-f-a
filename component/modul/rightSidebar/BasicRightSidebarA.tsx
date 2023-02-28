import React from 'react'
import {UserInfoType} from "@api/auth";
import BasicShowMoreBtn from "@component/modul/common/BasicShowMoreBtn";
import {goDetailRoute, goMyPageRoute} from "@link/index";

type PropsType = UserInfoType
const BasicRightSidebarA = (props:PropsType) => {
	let goMyPage = goMyPageRoute()
	const showMoreOnClick = () => {
		goMyPage({ type: 'push' })
	}

	return (
		<>
			<div className="my-4 flex flex-col space-y-4">
				<div className="w-full flex flex-col">
					<div className="flex-1 bg-white rounded-lg shadow-xl p-8">
						<h4 className="text-xl text-gray-900 font-bold">Personal Info</h4>
						<ul className="mt-2 text-gray-700">
							<li className="flex border-y py-2">
								<span className="font-bold w-24">NickName:</span>
								<span className="text-gray-700">{props.userNick}</span>
							</li>
							<li className="flex border-b py-2">
								<span className="font-bold w-24">Email:</span>
								<span className="text-gray-700">{props.userEmail}</span>
							</li>
							<li className="flex border-b py-2">
								<span className="font-bold w-24">Point:</span>
								<span className="text-gray-700">{props.userWalletEntity.userWalletPoint}</span>
							</li>
						</ul>
						<BasicShowMoreBtn showMoreOnClick={showMoreOnClick}></BasicShowMoreBtn>
					</div>
				</div>
			</div>
		</>
	)
}

export default BasicRightSidebarA
