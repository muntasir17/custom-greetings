let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});
let arr = [
  "Hey there! Hope you're having an awesome day! 😊",
  "Hello, sunshine! Ready to conquer the day? ☀️",
  "Hi friend! What exciting thing are we tackling today? 🚀",
  "Yo! What’s up?",
  "Rise and shine! Today’s your day to shine brighter! ✨",
  "Keep pushing forward — great things are coming your way! 💪",
  "Believe in yourself — you’re unstoppable! 🚀",
  "Good morning! Wishing you a day full of smiles and success! ☀️",
  "Hello! Sending positive vibes your way! ✨",
  "Hey! Don’t forget to smile today! 😄",
  "Greetings! Hope your day is as amazing as you are! 🌟",
  "Hi there! Ready to make today unforgettable? 🔥",
  "Stay strong and keep moving forward! 💥",
  "What’s cooking? Let’s make today productive! 🍳",
  "Hey! Remember, every day is a fresh start! 🌅",
  "Keep shining, star! 🌠",
  "Hello, champion! Let’s win today! 🏆",
  "Good vibes only! ✌️",
  "Wishing you an epic day ahead! 🚀",
  "Smile big, laugh often! 😁"
];
let container = document.querySelector(".container");
let get = document.querySelector(".get");
get.addEventListener("click",()=>{
let rando = Math.floor(Math.random() * arr.length);
let text = arr[rando];
container.innerHTML = text;
container.classList.remove("hidden");
});


