import React,{useEffect,useMemo,useRef} from 'react';
import {cropEditorHtml} from './crop-editor.mjs';
export default function PhotoCrop({source,onChange,onColor,initialStrength=30}){
 const frame=useRef(null),html=useMemo(()=>cropEditorHtml(source,initialStrength),[source,initialStrength]);
 useEffect(()=>{const receive=e=>{if(e.source!==frame.current?.contentWindow)return;try{const data=JSON.parse(e.data);if(data.type==='color'&&/^#[0-9A-F]{6}$/.test(data.uri))onColor?.(data.uri);if(data.type==='cutout'&&data.uri.startsWith('data:image/png;base64,'))onChange(data.uri,data.strength);}catch{}};window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive);},[onChange,onColor]);
 return <iframe ref={frame} title="Clothing photo editor" sandbox="allow-scripts" srcDoc={html} style={{width:'100%',height:465,border:0}}/>;
}
