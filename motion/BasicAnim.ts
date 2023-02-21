export const basicAnimate = {
    initial: {
        opacity: 0.6,
        transition: {
            type: 'spring',
            stiffness: 260,
            damping: 20,
        },
    },
    animate: {
        opacity: 1,
        transition: {
            type: 'spring',
            stiffness: 260,
            damping: 20,
        },
    },
    exit: {
        opacity: 0.6,
        transition: {
            type: 'spring',
            stiffness: 260,
            damping: 20,
        },
    },
}