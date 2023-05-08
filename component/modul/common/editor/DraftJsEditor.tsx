import React, { useEffect, useState } from 'react'
// import { Editor } from 'react-draft-wysiwyg';
// import {ContentState, convertToRaw, EditorState} from 'draft-js';
// import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
// import axios from "@api/index";
// import htmlToDraft from "html-to-draftjs";
// import draftToHtml from "draftjs-to-html";
//
// interface IEditor {
//     htmlStr: string;
//     setHtmlStr: React.Dispatch<React.SetStateAction<string>>;
// }
//
// const DraftJsEditor = ({ htmlStr, setHtmlStr }:IEditor) => {
//
//     const [editorState, setEditorState] = useState<EditorState>(EditorState.createEmpty());
//
//     useEffect(() => {
//         const blocksFromHtml = htmlToDraft(htmlStr);
//         if (blocksFromHtml) {
//             const { contentBlocks, entityMap } = blocksFromHtml;
//             const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap);
//             const editorState = EditorState.createWithContent(contentState);
//             setEditorState(editorState);
//         }
//     }, [])
//
//     // editor 수정 이벤트
//     const onEditorStateChange = (editorState: EditorState) => {
//         setEditorState(editorState);
//         setHtmlStr(draftToHtml(convertToRaw(editorState.getCurrentContent())));
//     };
//
//     const uploadCallback = (file: Blob) => {
//         return new Promise((resolve, reject) => {
//             const reader = new FileReader();
//
//             reader.onloadend = async () => {
//                 const formData = new FormData();
//                 formData.append("file", file);
//                 const res = await axios.post('/api/auth/photo/upload', formData);
//
//                 resolve({ data: { link: res.data } });
//             };
//
//             reader.readAsDataURL(file);
//         });
//     };
//
//     const toolbarOption = {
//         // inDropdown: 해당 항목과 관련된 항목을 드롭다운으로 나타낼것인지
//         options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'link', 'embedded', 'emoji', 'image', 'remove', 'history'],
//         inline: {
//             inDropdown: false,
//             className: undefined,
//             component: undefined,
//             dropdownClassName: undefined,
//             options: ['bold', 'italic', 'underline', 'strikethrough', 'monospace', 'superscript', 'subscript'],
//         },
//         blockType: {
//             inDropdown: true,
//             options: ['Normal', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'Blockquote', 'Code'],
//             className: undefined,
//             component: undefined,
//             dropdownClassName: undefined,
//         },
//         fontSize: {
//             options: [8, 9, 10, 11, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72, 96],
//             className: undefined,
//             component: undefined,
//             dropdownClassName: undefined,
//         },
//         fontFamily: {
//             options: ['Arial', 'Georgia', 'Impact', 'Tahoma', 'Times New Roman', 'Verdana'],
//             className: undefined,
//             component: undefined,
//             dropdownClassName: undefined,
//         },
//         list: {
//             inDropdown: false,
//             className: undefined,
//             component: undefined,
//             dropdownClassName: undefined,
//             options: ['unordered', 'ordered', 'indent', 'outdent'],
//         },
//         textAlign: {
//             inDropdown: false,
//             className: undefined,
//             component: undefined,
//             dropdownClassName: undefined,
//             options: ['left', 'center', 'right', 'justify'],
//         },
//         colorPicker: {
//             className: undefined,
//             component: undefined,
//             popupClassName: undefined,
//             colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
//                 'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
//                 'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
//                 'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
//                 'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
//                 'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)'],
//         },
//         link: {
//             inDropdown: false,
//             className: undefined,
//             component: undefined,
//             popupClassName: undefined,
//             dropdownClassName: undefined,
//             showOpenOptionOnHover: true,
//             defaultTargetOption: '_self',
//             options: ['link', 'unlink'],
//             linkCallback: undefined
//         },
//         emoji: {
//             className: undefined,
//             component: undefined,
//             popupClassName: undefined,
//             emojis: [
//                 '😀', '😁', '😂', '😃', '😉', '😋', '😎', '😍', '😗', '🤗', '🤔', '😣', '😫', '😴', '😌', '🤓',
//                 '😛', '😜', '😠', '😇', '😷', '😈', '👻', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '🙈',
//                 '🙉', '🙊', '👼', '👮', '🕵', '💂', '👳', '🎅', '👸', '👰', '👲', '🙍', '🙇', '🚶', '🏃', '💃',
//                 '⛷', '🏂', '🏌', '🏄', '🚣', '🏊', '⛹', '🏋', '🚴', '👫', '💪', '👈', '👉', '👉', '👆', '🖕',
//                 '👇', '🖖', '🤘', '🖐', '👌', '👍', '👎', '✊', '👊', '👏', '🙌', '🙏', '🐵', '🐶', '🐇', '🐥',
//                 '🐸', '🐌', '🐛', '🐜', '🐝', '🍉', '🍄', '🍔', '🍤', '🍨', '🍪', '🎂', '🍰', '🍾', '🍷', '🍸',
//                 '🍺', '🌍', '🚑', '⏰', '🌙', '🌝', '🌞', '⭐', '🌟', '🌠', '🌨', '🌩', '⛄', '🔥', '🎄', '🎈',
//                 '🎉', '🎊', '🎁', '🎗', '🏀', '🏈', '🎲', '🔇', '🔈', '📣', '🔔', '🎵', '🎷', '💰', '🖊', '📅',
//                 '✅', '❎', '💯',
//             ],
//         },
//         embedded: {
//             className: undefined,
//             component: undefined,
//             popupClassName: undefined,
//             embedCallback: undefined,
//             defaultSize: {
//                 height: 'auto',
//                 width: 'auto',
//             },
//         },
//         image: {
//             className: undefined,
//             component: undefined,
//             popupClassName: undefined,
//             urlEnabled: true,
//             uploadEnabled: true,
//             alignmentEnabled: false,
//             uploadCallback: uploadCallback,
//             previewImage: true,
//             inputAccept: 'image/gif,image/jpeg,image/jpg,image/png,image/svg',
//             alt: {present: false, mandatory: false},
//             defaultSize: {
//                 height: 'auto',
//                 width: 'auto',
//             },
//         },
//         remove: {className: undefined, component: undefined},
//         history: {
//             inDropdown: false,
//             className: undefined,
//             component: undefined,
//             dropdownClassName: undefined,
//             options: ['undo', 'redo'],
//         }
//     }
//
//     const localization = {
//         locale: 'ko',
//     }
//
//     return (
//         <>
//             <Editor
//                 wrapperClassName="wrapper-class"
//                 editorClassName="editor" // Editor 적용 클래스
//                 toolbarClassName="toolbar" // Toolbar 적용 클래스
//                 toolbar={toolbarOption}
//                 placeholder="내용을 입력하세요."
//                 localization={localization}
//                 editorState={editorState}
//                 onEditorStateChange={onEditorStateChange}
//             />
//         </>
//     );
// };
//
// export default DraftJsEditor;
