const checkboxList=document.querySelectorAll(".goal-checkbox");
const allinputFields=document.querySelectorAll('.goal-input');
const errorLabel=document.querySelector(".error-label");
const progressValue=document.querySelector(".progress-value");
const  progressLabel=document.querySelector(".progress-label");
const quoteFirst=document.querySelector('.quote1');
const allQuotes=[
    'raise the bar by completing your goals!',
    'Well begun is half done!!',
    'just a step away,keep going!',
    'Whoa,You just completed all,the time for chill.🥳🥳🥳',
    'Keep Going, You’re making great progress!'
]
const allGoalsPercentage=JSON.parse(localStorage.getItem("allGoalsPercentage"))||{
    first:{
          name:'',
          completed:false
    },
    second:{
          name:'',
          completed:false
    },

    third:{
           name:'',
           completed:false
    }

};
let allGoalsCompletedCount=Object.values(allGoalsPercentage).filter((goal)=>goal.completed).length;
progressValue.style.width=`${allGoalsCompletedCount / 3 * 100}%`;
progressValue.firstElementChild.innerText=`${ allGoalsCompletedCount}/3 completed`;
checkboxList.forEach((checkbox)=>{
    checkbox.addEventListener('click',(e)=>{
        const allGoalsAdded=[...allinputFields].every((input)=>{
                  return input.value;
           })
           if(allGoalsAdded)
           {
                 checkbox.parentElement.classList.toggle("completed");
                 const inputId=checkbox.nextElementSibling.id;
                 allGoalsPercentage[inputId].completed=!allGoalsPercentage[inputId].completed;
                 allGoalsCompletedCount=Object.values(allGoalsPercentage).filter((goal)=>goal.completed).length;
                progressValue.style.width=`${allGoalsCompletedCount/3*100}%`;
                progressValue.firstElementChild.innerText=`${ allGoalsCompletedCount}/3 completed`;
                 localStorage.setItem('allGoalsPercentage',JSON.stringify(allGoalsPercentage));
                 if(allGoalsCompletedCount===0)
                 {
                      progressLabel.innerText=allQuotes[0];
                 }
                 else if(allGoalsCompletedCount===1)
                 {
                     progressLabel.innerText=allQuotes[1];
                 }
                  else if(allGoalsCompletedCount===2)
                 {
                     progressLabel.innerText=allQuotes[2];
                     quoteFirst.innerText=allQuotes[4];

                 }
                 else{
                         progressLabel.innerText=allQuotes[3];
                 }

           }
           else
           {
                    errorLabel.classList.toggle("addedError");
           }
        
    })

});
allinputFields.forEach((input)=>{

    input.value=allGoalsPercentage[input.id].name;
    if(allGoalsPercentage[input.id])
    {
           input.classList.add("completed");
    }

    input.addEventListener('focus',()=>{
        errorLabel.classList.remove("addedError");
    })
    input.addEventListener('input',(e)=>{
        if(allGoalsPercentage[input.id].completed)
        {
            input.value=allGoalsPercentage[input.id].name;
            return;
        }
          allGoalsPercentage[input.id].name=input.value;
         
          localStorage.setItem('allGoalsPercentage',JSON.stringify(allGoalsPercentage));
    })
})