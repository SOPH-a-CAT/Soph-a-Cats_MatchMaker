export const occasionChoices=['School','Work','Casual','Party','Formal','Sports','Outdoors','Home'];
const aliases={school:'School',work:'Work',office:'Work',casual:'Casual',everyday:'Casual',party:'Party',birthday:'Party','birthday party':'Party',celebration:'Party',formal:'Formal',wedding:'Formal',interview:'Formal',graduation:'Formal',prom:'Formal',funeral:'Formal',dinner:'Dinner',date:'Dinner',concert:'Concert',sports:'Sports',sport:'Sports',gym:'Sports',exercise:'Sports',workout:'Sports',practice:'Sports',outdoors:'Outdoors',outdoor:'Outdoors',hiking:'Outdoors',picnic:'Outdoors',beach:'Beach',travel:'Travel',shopping:'Casual',home:'Home'};
export function checkContext(weather='',event=''){
 let weatherError='',eventError='',normalizedWeather='',normalizedEvent='';
 if(typeof weather!=='string')weatherError='Weather not found. Type a number followed by F or C, like 30F or 20C.';
 else if(weather.trim()){
  const match=weather.trim().match(/^([+-]?\d{1,3}(?:\.\d{1,2})?)\s*°?\s*([fc])$/i);
  const degrees=match?Number(match[1]):NaN,celsius=match?.[2].toUpperCase()==='F'?(degrees-32)*5/9:degrees;
  if(!match||celsius< -90||celsius>60)weatherError='Weather not found. Type a temperature like 30F or 20C (−90°C to 60°C).';
  else normalizedWeather=degrees+match[2].toUpperCase();
 }
 if(typeof event!=='string')eventError='Occasion not found. Try School, Work, Party, Formal, Sports, Outdoors or Home.';
 else if(event.trim()){
  const key=event.trim().toLowerCase().replace(/^(going to |a |an |the )/,'').replace(/\s+/g,' ');
  normalizedEvent=Object.hasOwn(aliases,key)?aliases[key]:'';
  if(!normalizedEvent)eventError='Occasion not found. Try School, Work, Party, Formal, Sports, Outdoors or Home.';
 }
 return {weather:normalizedWeather,event:normalizedEvent,weatherError,eventError};
}
export class ContextError extends Error {}
