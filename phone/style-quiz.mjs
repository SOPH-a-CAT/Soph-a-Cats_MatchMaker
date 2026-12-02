export const quizStyles=['Casual / Basics','Tailored / Formal','Athletic / Activewear','Boho / Eclectic'];
export const styleQuestions=[
 {question:'Which outfit sounds most like you?',options:['Jeans and a simple tee','A neat shirt and tailored pants','A sporty top and joggers','Layers with interesting patterns']},
 {question:'What matters most when you get dressed?',options:['Easy everyday comfort','Looking polished','Being ready to move','Showing my creativity']},
 {question:'Which finishing touch would you pick?',options:['Simple, familiar basics','A coordinated, tidy look','Practical sporty pieces','A playful mix of colors or textures']},
];
export function quizResult(answers){
 if(answers.length!==3||answers.some(a=>!Number.isInteger(a)||a<0||a>=quizStyles.length))return null;
 const scores=quizStyles.map((_,i)=>answers.filter(a=>a===i).length),best=Math.max(...scores);
 // If all answers differ, the first outfit choice breaks the tie.
 return quizStyles[scores[answers[0]]===best?answers[0]:scores.indexOf(best)];
}
