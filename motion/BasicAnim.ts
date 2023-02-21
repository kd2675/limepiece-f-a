export const basicAnim = {
    initial: {
        opacity: 0.8,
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
        opacity: 0.8,
        transition: {
            type: 'spring',
            stiffness: 260,
            damping: 20,
        },
    },
}

export const basicLeftSidebarAnim = {
	initial: {
		x: '-100%',
        opacity: 0.5,
		transition: {
			type: 'spring',
			damping: 20,
		},
	},
	animate: {
		x: '0%',
        opacity: 1,
		transition: {
			type: 'spring',
			damping: 20,
		},
	},
	exit: {
        x: '-100%',
        opacity: 0.5,
		transition: {
			type: 'spring',
			damping: 20,
		},
	},
}