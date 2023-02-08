import React from 'react'
import {useRouter} from "next/router";
import {useDispatch} from "react-redux";
import DetailToolbar from "@component/modul/detail/DetailToolbar";

const DetailMain = () => {

    const router = useRouter();
    const dispatch = useDispatch();

	return (
		<>
			<div className="bg-gray-50 dark:bg-gray-500 h-full w-full relative overflow-y-auto xl:mx-96 lg:ml-96 lg:mr-0 mt-16">
				<DetailToolbar></DetailToolbar>

			</div>
		</>
	)
}

export default DetailMain
