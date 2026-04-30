
const content=document.querySelector("#content")
const voice=document.querySelector("#img")
const btn=document.querySelector(".btn")
const para=document.querySelector(".listen")
const logo2=document.querySelector('#logo2');
// function speak(text){
//   recognition.stop();
//     let text_speak=new SpeechSynthesisUtterance(text)
//         recognition.continuous = true; 
//     text_speak.rate=1;
//     text_speak.pitch=1;
//     text_speak.volume=1;
    
//     text_speak.lang="hi-IN";
//      speech.onend = () => {
//         recognition.start(); // 🔁 wapas start
//     };

    
    
// window.speechSynthesis.speak(text_speak);

// }
function speak(text){
    recognition.stop(); // 🔥 important

    let speech = new SpeechSynthesisUtterance(text);
    recognition.continuous = true; 
   speech.rate=1;
    speech.pitch=1;
    speech.volume=1;
    speech.lang = "hi-IN";

    speech.onend = () => {
        recognition.start(); // 🔁 wapas start
    };

    window.speechSynthesis.speak(speech);
}




function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    
    if(hours>=0 && hours<12){
        speak("Good morning Aakash sir");

    }
    else if(hours>=12 && hours<16){
        speak("Good Afternoon Aakash sir");
    }
    else
        {
        speak("Good evening Aakash sir..");

    }

}
window.addEventListener('load',()=>{
    // wishMe();
 
});


let SpeechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition=new SpeechRecognition();
recognition.continuous = true; 


recognition.onresult=(event)=>{
   let currentIndex= event.resultIndex
   let transcript=event.results[currentIndex][0].transcript
   content.innerText=transcript;
    console.log(transcript);
    takeCommand(transcript.toLowerCase());
};
// recognition.onend = () => {
//   recognition.start(); 
// };



btn.addEventListener("click",()=>{


    recognition.start(); 
    btn.style.display="none";
    voice.style.display='block';
    para.style.display="inline";
     
    

});
// recognition.onend = () => {
//   recognition.start(); 
// };



function takeCommand(message){
        btn.style.display="flex";
    voice.style.display="none";
      para.style.display="none";
  
    
     if(message.includes("hii")|| message.includes("hey")|| message.includes("hello") || message.includes("good")||message.includes("hi layra")){
        
        speak("Hey Aakash sir ! How can I help you sir?");
        console.log("Hey Aakash sir ! How can I help you sir?")
    }
    
    
     else if(message.includes("who are you")||message.includes("what is your name")){
        speak("I am layra a virtual assistant created by Aakash sir");
    }
       else if(message.includes("how are you")||message.includes("whats`up")){
        speak("I am fine,How can I help you sir");
    }

    else if(message.includes("open youtube")){
        speak("opening youtube...")
        window.open("https://www.youtube.com/","_blank");
        speak("your task is completed sir")

    }
       else if(message.includes("open facebook")){
        speak("opening facebook...")
        window.open("https://www.facebook.com/","_blank");
         speak("your task is completed sir")

    }
    else if(message.includes("open my github")){
    speak('your githuib account is opening...')
window.open("https://github.com/Aakash-gupta76","_blank");
 speak("your task is completed sir")
    }
       else if(message.includes("open my instagram")){
        speak("opening instagram...")
        window.open("https://www.instagram.com/","_blank");
         speak("your task is completed sir")

    }
     else if(message.includes("open my portfolio")){
    speak('your portfolio is opening...')
 window.open("https://aakash-gupta76.github.io/Modern-portfolio-website/","_blank");
 speak("your task is completed sir")


}
       else if(message.includes("open spotify")){
        speak("opening sportify...")
        window.open("https://open.spotify.com/","_blank");
         speak("your task is completed sir")

    }
    else if(message.includes("play")){
  let query = message.replace("play", "");
  window.open(`https://www.youtube.com/results?search_query=${query}`);
}
       else if(message.includes("open whatsapp")){
        speak("opening whatsapp...")
        window.open("whatsapp://","_blank");
         speak("your task is completed sir")

    }
      else if(message.includes("open chatgpt")){
        speak("opening chatgpt...")
        openchatgpt();
         speak("your task is completed sir")

    }

    

    
   
    
        else if(message.includes("time")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(time);

    }
      else if (message.includes("search")) {
        let query = message.replace("search", "");
        speak("Searching " + query);
        window.open(`https://www.google.com/search?q=${query}`);
      }

    else if(message.includes("open calculator")){
  window.open("https://www.google.com/search?q=calculator");
}
       else if(message.includes("date")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
        speak(date);

    }
    else if(message.includes("open my linkedin")){
    speak('your linkedin account is opening')
window.open("https://www.linkedin.com/in/aakash-gupta760771","_blank");
 speak("your task is completed sir")

}



      else {
        
//         let finalText="this is what i found on internet regarding"+message.replace("lyra","")||message.replace("layra","")

//      speak(finalText)

// window.open(`https://www.google.com/search?q=${message.replace("layra","")}`,"_blank")
 let cleanMsg = message
    .replace("lyra","")
    .replace("layra","");

  askGemini(cleanMsg).then(reply => {

    speak(reply);
    // content.innerText = reply;

  });
    }
}









async function askGemini(userMessage){

  const API_KEY = "AIzaSyDPXdSYjHRwZkoBUxMSApPhQrcirxT_Mp0";

  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=" + API_KEY,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text:userMessage+"Imagine you are a itachi uchia anime  character so speak like itachi uchia anime character hindi voice" }
            ]
          }
        ]
      })
    }
  );

  const data = await res.json();
 
  



  const reply =
    data.candidates?.[0]?.content?.parts?.[0]?.text;
    // logo2.style.display='block';
    

  return reply || "Sorry, I could not understand.";
}


//new code
// const content = document.querySelector("#content");
// const voice = document.querySelector("#img");
// const btn = document.querySelector(".btn");
// const para = document.querySelector(".listen");

// // 🎤 Speech Recognition Setup
// let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
// let recognition = new SpeechRecognition();

// recognition.continuous = true; // ✅ continuous listening
// recognition.interimResults = false;
// recognition.lang = "en-IN";

// // 🔊 Speak Function (Self-voice fix)
// function speak(text) {
//     recognition.stop(); // 🛑 stop listening while speaking

//     let speech = new SpeechSynthesisUtterance(text);
//     speech.rate = 1;
//     speech.pitch = 1;
//     speech.volume = 1;
//     speech.lang = "hi-IN";

//     speech.onend = () => {
//         recognition.start(); // 🔁 restart after speaking
//     };

//     window.speechSynthesis.speak(speech);
// }

// // 🎯 Greeting
// function wishMe() {
//     let hours = new Date().getHours();

//     if (hours >= 0 && hours < 12) {
//         speak("Good morning Aakash sir");
//     } else if (hours >= 12 && hours < 16) {
//         speak("Good Afternoon Aakash sir");
//     } else {
//         speak("Good evening Aakash sir");
//     }
// }

// // window.addEventListener('load', wishMe);

// // 🎤 Voice Result
// recognition.onresult = (event) => {
//     let currentIndex = event.resultIndex;
//     let transcript = event.results[currentIndex][0].transcript;

//     content.innerText = transcript;
//     takeCommand(transcript.toLowerCase());
// };

// // 🔁 Continuous restart
// recognition.onend = () => {
//     recognition.start();
// };

// // ▶️ Start Button
// btn.addEventListener("click", () => {
//     recognition.start();
//     btn.style.display = "none";
//     voice.style.display = "block";
//     para.style.display = "inline";
// });

// // 🧠 Command Handler
// function takeCommand(message) {

//     btn.style.display = "flex";
//     voice.style.display = "none";
//     para.style.display = "none";

//     if (message.includes("hello") || message.includes("hey") || message.includes("hi")) {
//         speak("Hey Aakash sir! How can I help you?");
//     }

//     else if (message.includes("who are you")) {
//         speak("I am Layra, your virtual assistant created by Aakash sir");
//     }

//     else if (message.includes("how are you")) {
//         speak("I am fine, how can I help you?");
//     }

//     // 🌐 Open Websites
//     else if (message.includes("open youtube")) {
//         speak("Opening YouTube");
//         window.open("https://www.youtube.com/", "_blank");
//     }

//     else if (message.includes("open instagram")) {
//         speak("Opening Instagram");
//         window.open("https://www.instagram.com/", "_blank");
//     }

//     else if (message.includes("open facebook")) {
//         speak("Opening Facebook");
//         window.open("https://www.facebook.com/", "_blank");
//     }

//     else if (message.includes("open github")) {
//         speak("Opening your GitHub");
//         window.open("https://github.com/Aakash-gupta76", "_blank");
//     }

//     else if (message.includes("open linkedin")) {
//         speak("Opening your LinkedIn");
//         window.open("https://www.linkedin.com/in/aakash-gupta760771", "_blank");
//     }

//     else if (message.includes("open portfolio")) {
//         speak("Opening your portfolio");
//         window.open("https://aakash-gupta76.github.io/Modern-portfolio-website/", "_blank");
//     }

//     else if (message.includes("open spotify")) {
//         speak("Opening Spotify");
//         window.open("https://open.spotify.com/", "_blank");
//     }

//     else if (message.includes("open calculator")) {
//         window.open("https://www.google.com/search?q=calculator");
//     }

//     // ⏰ Time & Date
//     else if (message.includes("time")) {
//         let time = new Date().toLocaleTimeString();
//         speak(time);
//     }

//     else if (message.includes("date")) {
//         let date = new Date().toLocaleDateString();
//         speak(date);
//     }

//     // 🔍 Google Search
//     else if (message.includes("search")) {
//         let query = message.replace("search", "");
//         speak("Searching " + query);
//         window.open(`https://www.google.com/search?q=${query}`);
//     }

//     // 🤖 Gemini AI Fallback
//     else {
//         let cleanMsg = message.replace("layra", "").replace("lyra", "");

//         askGemini(cleanMsg).then(reply => {
//             speak(reply);
//         });
//     }
// }

// // 🤖 Gemini API
// async function askGemini(userMessage) {

//     const API_KEY = "AIzaSyDPXdSYjHRwZkoBUxMSApPhQrcirxT_Mp0"; 


//     try {
//         const res = await fetch(
//             "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + API_KEY,
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({
//                     contents: [
//                         {
//                             parts: [
//                                 { text: userMessage + " reply short and simple" }
//                             ]
//                         }
//                     ]
//                 })
//             }
//         );

//         const data = await res.json();

//         return data.candidates?.[0]?.content?.parts?.[0]?.text 
//             || "Sorry, I could not understand.";

//     } catch (error) {
//         return "API error occurred.";
//     }
// }
    
       
    
    





