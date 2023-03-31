import React from 'react';
import BasicHeader from "@component/modul/common/header/BasicHeader";
import {basicAnim} from "@motion/BasicAnim";
import {motion} from "framer-motion";
import LeftSidebar from "@component/modul/common/leftSidebar";
import RightSidebar from "@component/modul/common/rightSidebar";
import BasicFooter from "@component/modul/common/footer/BasicFooter";

type PropsType = {
    children: React.ReactNode
}
const BasicLayout = (props:PropsType) => {
    return (
        <>
            <div className={'overflow-hidden'}>
                <BasicHeader></BasicHeader>
                <LeftSidebar></LeftSidebar>
                <RightSidebar></RightSidebar>
                <motion.div className="flex text-black dark:text-white" initial={basicAnim.initial} animate={basicAnim.animate}>
                    {props.children}
                </motion.div>
                {/*<BasicFooter></BasicFooter>*/}
            </div>
        </>
    );
};

export default BasicLayout;