

const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];
const compliments = [
"You have a great smile.",
"You are very creative.",
"You are intelligent.",
"You have a kind heart.",
"You are amazing.",
"You are inspiring.",
"You are very talented.",
"You have great ideas.",
"You are hardworking.",
"You are thoughtful.",
"You bring positivity.",
"You are strong.",
"You are unique.",
"You are confident.",
"You are brilliant.",
"You are very helpful.",
"You are friendly.",
"You are generous.",
"You are courageous.",
"You are wise.",
"You are full of potential.",
"You make people happy.",
"You are wonderful.",
"You are impressive.",
"You are determined.",
"You are fantastic.",
"You are special.",
"You are capable of great things.",
"You shine brightly.",
"You are remarkable.",
"You are awesome."
];
const victim_compliments = [
"You always try your best, even when no one notices.",
"You do so much good for others, even if they don’t appreciate it.",
"You have a kind heart, even when the world isn’t kind back.",
"You keep helping people even when they take it for granted.",
"You deserve more recognition for the good you do.",
"You stay strong even when things feel unfair.",
"You give more than you receive, and that says a lot about you.",
"You keep doing the right thing, even when it’s hard.",
"You care deeply about others, even when they don’t see it.",
"You work hard even when nobody thanks you.",
"You keep moving forward even when life feels unfair.",
"You always try to make things better for others.",
"You have patience that many people don’t have.",
"You stay kind even after being disappointed.",
"You give your best effort even when results don’t show it.",
"You keep believing in good even when people don’t.",
"You try to do the right thing even when it’s unnoticed.",
"You stay loyal and supportive even when others forget.",
"You keep your heart pure even when life tests you.",
"You deserve more appreciation than you get."
];
const recommendations = [
"Take some time today to relax and recharge.",
"Try something new and step out of your comfort zone.",
"Spend more time with people who support you.",
"Focus on your goals and keep moving forward.",
"Believe in yourself and trust your decisions.",
"Take a break from stress and enjoy the moment.",
"Stay positive even when things feel difficult.",
"Keep learning and improving your skills.",
"Be patient, good things take time.",
"Take care of your health and well-being.",
"Stay organized and plan your next steps.",
"Listen to your intuition today.",
"Spend some time in nature to refresh your mind.",
"Try helping someone today.",
"Focus on what truly matters in your life.",
"Practice gratitude for what you have.",
"Stay open to new opportunities.",
"Take small steps toward your big dreams.",
"Trust the process and keep going.",
"Do something that makes you happy today.",
"Keep your mind calm and clear.",
"Challenge yourself to grow.",
"Take time to reflect on your goals.",
"Let go of unnecessary worries.",
"Focus on building positive habits.",
"Be kind to yourself today.",
"Use your creativity to solve problems.",
"Stay curious and keep exploring.",
"Take action instead of overthinking.",
"Believe that better days are coming."
];
const predictions = [
"You will achieve great success in your career.",
"You will become a millionaire one day.",
"You will discover a powerful talent within yourself.",
"You will meet someone who changes your life positively.",
"You will accomplish something big soon.",
"You will build something people admire.",
"You will reach financial freedom in the future.",
"You will achieve your dreams step by step.",
"You will inspire many people around you.",
"You will create opportunities others only dream of.",
"You will become stronger and wiser with time.",
"You will achieve something extraordinary.",
"You will live a life full of success and happiness.",
"You will gain respect from many people.",
"You will build a successful future for yourself.",
"You will overcome every challenge in your path.",
"You will make your family proud.",
"You will attract great opportunities.",
"You will turn your ideas into reality.",
"You will achieve more than you expect."
];
const button=document.getElementById("button")
const reset=document.getElementById("resetbtn")
parentele=document.getElementsByClassName("card")[0]
const ele=document.getElementById("text")

button.addEventListener('click',(e)=>{
    e.preventDefault()
    const name=document.getElementById('name').value
    const surname=document.getElementById("surname").value
    const date=document.getElementById("date").value
    const month=document.getElementById("month").value
    const year=document.getElementById("year").value
    const first_msg=`Hi ${name} ${surname}`
    const second_msg=`Your zoidac sigin is ${zodiacSigns[(name.length*surname.length*date)%30]}`
    const fourth_msg=compliments[Math.floor(Math.random()*compliments.length)]
    const third_msg=victim_compliments[(name.length*surname.length*date)%20]
    const fifth_msg=recommendations[(name.length*surname.length*date)%30]
    const sixth_msg=predictions[(name.length*surname.length*date)%20]
    parentele.style.display="block"
    button.style.display="none"
    reset.style.display="block"
    final_msg=`${first_msg}. ${second_msg}. ${fourth_msg}. ${third_msg}. Our recommendatios:${fifth_msg}. Prediction for you:${sixth_msg}`
    if (name.trim() && surname.trim() && date && month && year) {
    text.innerHTML = final_msg;
}
    else {
   alert("Please fill all fields");
    parentele.style.display="none"
    button.style.display="block"
    reset.style.display="none"

   
}
  


    
})
form=document.getElementById("zodiacForm")
reset.addEventListener('click',()=>{
    parentele.style.display="none"
    button.style.display="block"
    reset.style.display="none"
    form.reset()


})
