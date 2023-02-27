import React from 'react';
import BasicHeader from "@component/modul/header/BasicHeader";
import BasicLeftSidebar from "@component/modul/leftSidebar/BasicLeftSidebar";
import BasicRightSidebar from "@component/modul/rightSidebar/BasicRightSidebar";
import {basicAnim} from "@motion/BasicAnim";
import {motion} from "framer-motion";

type PropsType = {
    children: React.ReactNode
}
const BasicLayout = (props:PropsType) => {
    return (
        <>
            <motion.div className={'overflow-hidden'}>
                <BasicHeader></BasicHeader>
                <BasicLeftSidebar></BasicLeftSidebar>
                <BasicRightSidebar></BasicRightSidebar>
                <motion.div className="flex text-black dark:text-white" initial={basicAnim.initial} animate={basicAnim.animate}>
                    {props.children}
                </motion.div>
            </motion.div>
        </>
    );
};

export default BasicLayout;