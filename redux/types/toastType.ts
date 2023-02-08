import {ReactDOM, ReactElement, ReactHTML, ReactNode} from "react";

export type Toast = {
	msg : ReactNode | string;
	uuid ?: string;
	type ?: null | 'info' | 'danger' | 'suc' | 'warn'
}
