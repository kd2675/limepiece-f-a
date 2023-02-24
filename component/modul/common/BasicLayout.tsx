import React from 'react';
import BasicHeader from "@component/modul/common/BasicHeader";
import BasicLeftSidebar from "@component/modul/common/BasicLeftSidebar";
import BasicRightSidebar from "@component/modul/common/BasicRightSidebar";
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