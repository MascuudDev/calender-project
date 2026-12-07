const date =document.querySelector("#date");
const day =document.querySelector("#day");
const month =document.querySelector("#month");
const year =document.querySelector("#year");


const today =new Date()

const weekDay =["sunday" , "monday" , "Tuesday " , "wednesday", "Thursday" ,"friday" , "saturday" ];
const months =["january","february","march","April","may","june","july","August","September" , "october" ,"november" , "december"];


date.innerHTML = (today.getDate() <10?"0":"") +today.getDate()
day.innerHTML  = weekDay[today.getDay()]
month.innerHTML = months[today.getMonth()];
year.innerHTML =today.getFullYear()