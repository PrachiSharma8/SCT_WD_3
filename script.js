const questions = [
{
question:"Which language is used for web page structure?",
answers:["HTML","CSS","Python","Java"],
correct:0
},
{
question:"Which language is used for styling?",
answers:["C","CSS","Java","Python"],
correct:1
},
{
question:"Which language adds interactivity?",
answers:["JavaScript","HTML","SQL","C++"],
correct:0
},
{
question:"Which tag creates a hyperlink?",
answers:["<img>","<a>","<h1>","<div>"],
correct:1
},
{
question:"Which company developed Java?",
answers:["Microsoft","Sun Microsystems","Google","Apple"],
correct:1
},
{
question:"Which symbol is used for IDs in CSS?",
answers:[".","#","@","$"],
correct:1
},
{
question:"Which method prints in console?",
answers:["print()","console.log()","echo()","printf()"],
correct:1
},
{
question:"HTML stands for?",
answers:[
"Hyper Text Markup Language",
"High Transfer Machine Language",
"Hyper Transfer Markup Link",
"None"
],
correct:0
},
{
question:"CSS stands for?",
answers:[
"Cascading Style Sheets",
"Creative Style Sheets",
"Computer Style Sheets",
"Color Style Sheets"
],
correct:0
},
{
question:"JavaScript file extension?",
answers:[".java",".js",".css",".html"],
correct:1
}
];

let currentQuestion=0;
let score=0;

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const next=document.getElementById("next");
const result=document.getElementById("result");
const scoreText=document.getElementById("score");
const quiz=document.getElementById("quiz");

function loadQuestion(){

next.style.display="none";

question.innerText=questions[currentQuestion].question;

answers.innerHTML="";

questions[currentQuestion].answers.forEach((answer,index)=>{

const button=document.createElement("button");

button.innerText=answer;

button.classList.add("answer-btn");

button.onclick=()=>checkAnswer(index,button);

answers.appendChild(button);

});

}

function checkAnswer(index,button){

const buttons=document.querySelectorAll(".answer-btn");

buttons.forEach(btn=>btn.disabled=true);

if(index===questions[currentQuestion].correct){

button.classList.add("correct");

score++;

}else{

button.classList.add("wrong");

buttons[questions[currentQuestion].correct].classList.add("correct");

}

next.style.display="inline-block";

}

next.onclick=()=>{

currentQuestion++;

if(currentQuestion<questions.length){

loadQuestion();

}else{

quiz.classList.add("hide");

result.classList.remove("hide");

scoreText.innerHTML=`🎉 Your Score: ${score} / ${questions.length}`;

}

}

loadQuestion(); 