const date = new Date();

const Calender=()=>{
const month = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const months = document.querySelector(".date h1");
months.innerHTML =
  month[date.getMonth()]; /*It'll display current month on the top*/

const dates = document.querySelector(".date p");
dates.innerHTML = date.toDateString(); /*It'll display current date and day"*/

const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

const prevLastDay = new Date(date.getFullYear(), date.getMonth(), 0).getDate();

const firstDayIndex = new Date(date.getFullYear(), date.getMonth(), 1).getDay();

const lastDayIndex = new Date(
  date.getFullYear(),
  date.getMonth() + 1,
  0
).getDay();

const nextDays = 7 - lastDayIndex - 1;

const monthday = document.querySelector(".days");

let days = "";

for (
  x = firstDayIndex;
  x > 0;
  x-- // Add previous month's trailing dates (if the month doesn't start on Sunday)
) {
  days += `<div class="prev-days">${prevLastDay - x + 1}</div>`;
}

for (
  let i = 1;
  i <= lastDay;
  i++ //Displays the date
) {
  if (i === new Date().getDate() && date.getMonth() === new Date().getMonth()) {
    days += `<div class="today">${i}</div>`;
  } else {
    days += `<div>${i}</div>`;
    /*days=days+1*/
  }
}

for (let j = 1; j <= nextDays; j++) {
  days += `<div class="next-days">${j}</div>`;
}
monthday.innerHTML = days;
}



let prev = document.querySelector(".prev");

prev.addEventListener("click",()=>{
    date.setMonth(date.getMonth()-1);Calender()
})

let next = document.querySelector(".next");

next.addEventListener("click",()=>{
    date.setMonth(date.getMonth()+1);Calender()
})


Calender()
