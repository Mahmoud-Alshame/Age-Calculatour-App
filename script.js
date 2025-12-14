// input 
const dayInp = document.getElementById('day');
const MonInp = document.getElementById('Month');
const YearInp = document.getElementById('Year');

// output
const dayOut = document.getElementById('DD');
const MonthOut = document.getElementById('MM');
const YearOut = document.getElementById('YY');

// form element
const form = document.getElementById('form');

form.addEventListener('submit', handleSubmit);

const date = new Date();
let day = date.getDate();
let month = date.getMonth() + 1 ;
let year = date.getFullYear();

const months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];


function validate(){
    const inputs = document.querySelectorAll('input');
    let validator = true;

    inputs.forEach((i) => {
        const parent = i.parentElement;
        if(!i.value){
            i.style.borderColor = "red";
            parent.querySelector('small').innerText = "this is required";
            validator = false;
        }
        else if (MonInp.value > 12 || MonInp.value < 1){
            MonInp.style.borderColor = "red";
            MonInp.parentElement.querySelector('small').innerText = "must be a valid month";
            validator = false;
        }
        else if (dayInp.value >31 || dayInp.value < 1){
               dayInp.style.borderColor = "red";
            dayInp.parentElement.querySelector('small').innerText = "must be a valid day";
            validator = false;
        }
         else if (YearInp.value  > year){
               YearInp.style.borderColor = "red";
            YearInp.parentElement.querySelector('small').innerText = "must be a valid year";
            validator = false;
        }
        else  {
            i.style.borderColor = "hsl(0, 0%, 86%)";
            parent.querySelector('small').innerText = "";
            validator = true;
        }
    });
    return validator;
}

    function handleSubmit(e){ 
    e.preventDefault();
    if(validate()){
        if (dayInp.value > day){
        let day = day + months[month -1];
        month = month -1 ; 
    }
    if (MonInp.value > month){
        month = month + 12;
        year  = year -1 ;
}

    const d = day - dayInp.value;
    const m = month - MonInp.value;
    const y = year - YearInp.value;

    dayOut.innerHTML = d;
    MonthOut.innerHTML = m;
    YearOut.innerHTML = y;

} 
}