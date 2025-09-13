function showTab(tabId) {
  document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(content => content.classList.add("hidden"));

  document.querySelector(`[onclick="showTab('${tabId}')"]`).classList.add("active");
  document.getElementById(tabId).classList.remove("hidden");
}

// function playAudio() {
//   const lang = document.getElementById("language").value;
//   let url = "";

//   if (lang === "en") {
//     url = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
//   } else if (lang === "ar") {
//     url = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
//   }

//   const audio = new Audio(url);
//   audio.play();
// }

function downloadAudio() {
  const lang = document.getElementById("language").value;
  let url = "";

  if (lang === "en") {
    url = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
  } else if (lang === "ar") {
    url = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
  }

  const a = document.createElement("a");
  a.href = url;
  a.download = lang + "-audio.mp3";
  a.click();
}
function playAudio() {
  const text = document.querySelector("textarea").value;
  const lang = document.getElementById("language").value;

  if (!text.trim()) {
    alert("Please type something in the box first!");
    return;
  }

  // Use Web Speech API
  const utterance = new SpeechSynthesisUtterance(text);

  if (lang === "en") {
    utterance.lang = "en-US";
  } else if (lang === "ar") {
    utterance.lang = "ar-SA";
  }

  speechSynthesis.speak(utterance);
}
