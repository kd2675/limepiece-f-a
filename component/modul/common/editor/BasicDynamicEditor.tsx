import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { UseFormRegisterReturn } from 'react-hook-form'
import { PostInsRegisterSchemaType } from '@schema/postIns'
import BasicLoading from '@component/modul/common/loading/BasicLoading'
const BasicEditor = dynamic(() => import('@component/modul/common/editor/ToastUiReactEditor'), { ssr: false, loading: () => <BasicLoading /> })
// const BasicEditor = dynamic(() => import('@component/modul/common/editor/ReactQuillEditor'), { ssr: false, loading: () => <BasicLoading /> })

type PropsType = {
	register: UseFormRegisterReturn<keyof PostInsRegisterSchemaType>
}

const BasicDynamicEditor = (props: PropsType) => {
	// let [htmlStr, setHtmlStr] = useState<string>('');
	// const viewContainerRef = React.useRef<HTMLDivElement>(null);
	//
	// useEffect(() => {
	// 	if(viewContainerRef.current) {
	// 		viewContainerRef.current.innerHTML = '<h2>html 코드를 이용하여 만들어지는 View입니다.</h2>'
	// 		viewContainerRef.current.innerHTML += htmlStr;
	// 	}
	// }, [htmlStr])
	// testtesttest
	return (
		<>
			<BasicEditor></BasicEditor>
			{/*<BasicEditor htmlStr={htmlStr} setHtmlStr={setHtmlStr}></BasicEditor>*/}
			{/*<div>*/}
			{/*	<h2>Editor를 통해 만들어진 html 코드입니다.</h2>*/}
			{/*	<textarea className={'w-100'} rows={26} id={'textArea'} {...props.register} defaultValue={htmlStr}></textarea>*/}
			{/*</div>*/}
		</>
	)
}

export default BasicDynamicEditor
