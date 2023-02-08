import {ReactDOM, ReactElement, ReactHTML, ReactNode} from "react";

export type Toast = {
	msg : ReactNode | string;
	type ?: null | 'info' | 'danger' | 'suc' | 'warn'
}
