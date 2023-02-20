import React, {useEffect, useState} from 'react'
import { PostCommentType } from '@api/main'
import BasicComment from '@component/modul/common/BasicComment'
import {useRouter} from "next/router";
import {useDispatch, useSelector} from "react-redux";
import {useQueryClient} from "@tanstack/react-query";
import {RootState} from "@redux/store/store";
import {mainActions} from "@redux/reducers/main";

type PropsType = PostCommentType

const MainCardComment = (props: PropsType) => {

	return (
		<>
			<BasicComment {...props}></BasicComment>
		</>
	)
}

export default MainCardComment
