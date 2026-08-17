const questions=[
    {
        question:"which is the largest animal in the world",
        answers:[
            {
                text:"shark",correct:false },
            {
                text:"blue-whale",correct:true
            },
            {
                text:"Elephant",correct:false
            },
            {
                text:"giraffe",correct:false
            },
        ]
    },
    {
        question:"which is the smallest desert in the world",
        answers:[
            {
                text:"kalahari",correct:false },
            {
                text:"gobi",correct:false
            },
            {
                text:"sahara",correct:false
            },
            {
                text:"Antartica",correct:true
            },
        ]
    },
    {
        question:"which is the smallest country in the world",
        answers:[
            {
                text:"vatican city",correct:true },
            {
                text:"bhutan",correct:false
            },
            {
                text:"shri lanka",correct:false
            },
            {
                text:"nepal",correct:false
            },
        ]
    },
    {
        question:"which is the smallext continent in the world",
        answers:[
            {
                text:"asia",correct:false },
            {
                text:"australia",correct:true
            },
            {
                text:"arctic",correct:false
            },
            {
                text:"africa",correct:false
            },
        ]
    },
    
];

const question =document.querySelector(".qes");
const ansbtn=document.querySelector(".ans");
const nextbtn=document.querySelector(".next-btn");

let currentquestionidx=0;
let score=0;

function startquiz(){
    currentquestionidx=0;
    score=0;
    nextbtn.innerHTML="Next";
    showquestion();
}

function showquestion(){

    resetstate();

    let currentquestion=questions[currentquestionidx];
    let questionno=currentquestionidx+1;
    question.innerHTML=questionno+". "+currentquestion.question;

    currentquestion.answers.forEach(answer => {
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        ansbtn.appendChild(button);

        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectans);
    });
}

function resetstate(){
    nextbtn.style.display="none";
    while(ansbtn.firstChild){
        ansbtn.removeChild(ansbtn.firstChild);
    }
}
 

function selectans(e){
    const selectbtn=e.target;
    const iscorrect=selectbtn.dataset.correct==="true";
    if(iscorrect){
        selectbtn.classList.add("correct");
        score++;
    }else{
        selectbtn.classList.add("incorrect");
    }
    Array.from(ansbtn.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled=true;

    });
    nextbtn.style.display="block";
}

function showscore(){
    resetstate();
    question.innerHTML=`you scored ${score} out of ${questions.length}!`
    nextbtn.innerHTML="play Again";
    nextbtn.style.display="block "
}
function handlenextbutton(){
    currentquestionidx++;
    if(currentquestionidx<questions.length){
        showquestion();
    }else{
        showscore();
    }
}

nextbtn.addEventListener("click",()=>{
    if(currentquestionidx<questions.length){
        handlenextbutton();
    }else{
        startquiz();
    }
})
startquiz();