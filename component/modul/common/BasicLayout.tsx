import React from 'react';
import BasicHeader from "@component/modul/header/BasicHeader";
import {basicAnim} from "@motion/BasicAnim";
import {motion} from "framer-motion";
import LeftSidebar from "@component/modul/leftSidebar";
import RightSidebar from "@component/modul/rightSidebar";
import BasicFooter from "@component/modul/footer/BasicFooter";

type PropsType = {
    children: React.ReactNode
}
const BasicLayout = (props:PropsType) => {
    return (
        <>
            <motion.div className={'overflow-hidden'}>
                <BasicHeader></BasicHeader>
                <LeftSidebar></LeftSidebar>
                <RightSidebar></RightSidebar>
                <motion.div className="flex text-black dark:text-white" initial={basicAnim.initial} animate={basicAnim.animate}>
                    {props.children}
                </motion.div>
                {/*<BasicFooter></BasicFooter>*/}
            </motion.div>
        </>
    );
};

export default BasicLayout;