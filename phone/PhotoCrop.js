import * as FileSystem from 'expo-file-system/legacy';
import React,{useEffect,useState} from 'react';
import {View,Text} from 'react-native';
import {WebView} from 'react-native-webview';
import {cropEditorHtml} from './crop-editor.mjs';
async function localData(uri){
 if(uri.startsWith('data:image/'))return uri;
 if(!uri.startsWith('file:'))throw Error('Local photos only');
 return 'data:image/png;base64,'+await FileSystem.readAsStringAsync(uri,{encoding:FileSystem.EncodingType.Base64});
}
export default function PhotoCrop({source,onChange,onColor,initialStrength=30,candidates,onDuplicates}){
 const [html,setHtml]=useState('');
 useEffect(()=>{let active=true;
 (async()=>{let failed=false;const local=await localData(source),photos=[];
 for(const c of candidates){try{photos.push({id:c.id,uri:await localData(c.uri)});}catch{failed=true;}}
 if(active)setHtml(cropEditorHtml(local,initialStrength,photos));
 if(failed&&active)onDuplicates({ids:[],failed:true});
 })().catch(()=>{if(active){setHtml('<p>Photo could not open. Choose another photo.</p>');onDuplicates({ids:[],failed:true});}});
 return()=>{active=false};},[source,initialStrength,candidates,onDuplicates]);
 if(!html)return <Text>Preparing local photo…</Text>;
 return <View style={{height:465}}><WebView source={{html}} originWhitelist={['*']} onShouldStartLoadWithRequest={r=>r.url==='about:blank'||r.url.startsWith('data:text/html')} javaScriptEnabled scrollEnabled nestedScrollEnabled onMessage={e=>{try{const data=JSON.parse(e.nativeEvent.data);if(data.type==='duplicates'){const result=JSON.parse(data.uri);if(Array.isArray(result.ids))onDuplicates(result);return;}if(data.type==='color'&&/^#[0-9A-F]{6}$/.test(data.uri))onColor?.(data.uri);if(data.type==='cutout'&&data.uri.startsWith('data:image/png;base64,'))onChange(data.uri,data.strength,data.alignment);}catch{}}}/></View>;
}
