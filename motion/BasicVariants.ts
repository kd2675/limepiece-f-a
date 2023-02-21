export const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            y: {
                type: 'spring',
                damping: 10,
                stiffness: 50,
                duration: 0.1,
            },
            duration: 0.6,
            // first child는 parent가 나타나고 0.5s 후에 나타난다.
            delayChildren: 0.5,
            // first child의 sibling child는 0.5s의 간격을 두고 나타난다
            staggerChildren: 0.5,
            // staggerChildren이 없다면
            //모든 child가 parent가 나타나고0.5s 후 동시에 나타난다.
        },
    },
}