let quiz=[
{
question:"Capital of India?",
options:[
"Delhi",
"Chennai",
"Mumbai",
"Kolkata"
],
answer:"Delhi"
},
{
question:"2+2=?",
options:[
"3",
"4",
"5",
"6"
],
answer:"4"
},
{
question:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text",
"Home Tool",
"Hyper Tool"
],
answer:"Hyper Text Markup Language"
}
];
let index=0;
let score=0;
showQuestion();
function showQuestion(){
let q=quiz[index];
document.getElementById("question").innerHTML=q.question;
let options="";
q.options.forEach(function(op){
options+=`
<p>
<input type="radio"
name="ans"
value="${op}">
${op}
</p>
`;
});
document.getElementById("options").innerHTML=options;
}
function nextQuestion(){
let selected=document.querySelector('input[name="ans"]:checked');
if(selected==null)
{
alert("Select Answer");
return;
}
if(selected.value==quiz[index].answer)
{
score++;
}
index++;
if(index<quiz.length)
{
showQuestion();
}
else{
showResult();
}
}
function showResult(){
document.getElementById("quiz").style.display="none";
document.getElementById("result").style.display="block";
document.getElementById("score").innerHTML=
"Your Score : "+score+" / "+quiz.length;
}