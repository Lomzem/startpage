import "./style.css";

const $ = (id: string) => document.getElementById(id)!;

const hoursEl = $("hours");
const minutesEl = $("minutes");
const greetingEl = $("greeting");
const dateEl = $("date");

const pad = (n: number): string => n.toString().padStart(2, "0");

function getGreeting(hour: number): string {
  if (hour < 6) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function formatDate(date: Date): string {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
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
  return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
}

function tick() {
  const now = new Date();
  hoursEl.textContent = pad(now.getHours());
  minutesEl.textContent = pad(now.getMinutes());
  greetingEl.textContent = getGreeting(now.getHours());
  dateEl.textContent = formatDate(now);
}

tick();
setInterval(tick, 1000);
