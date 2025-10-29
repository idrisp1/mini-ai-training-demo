let aiMemory = JSON.parse(localStorage.getItem('aiMemory') || '{}');

function saveMemory() {
  localStorage.setItem('aiMemory', JSON.stringify(aiMemory));
  showMemory();
}

function askAI() {
  const task = document.getElementById('taskInput').value.trim();
  if (!task) return alert("Enter a task/question!");
  const answer = aiMemory[task] || "I haven't learned this yet";
  document.getElementById('output').textContent = `[AI RESPONSE] ${answer}`;
}

function trainAI() {
  const task = document.getElementById('trainTask').value.trim();
  const answer = document.getElementById('trainAnswer').value.trim();
  if (!task || !answer) return alert("Enter both task and correct answer!");
  document.getElementById('output').textContent = `[AI TRIAL] I don't know yet`;
  aiMemory[task] = answer;
  saveMemory();
  setTimeout(() => {
    document.getElementById('output').textContent = `[AI LEARNED] Task "${task}" stored with answer "${answer}"`;
  }, 1000);
}

function showMemory() {
  const memDiv = document.getElementById('memory');
  if (Object.keys(aiMemory).length === 0) {
    memDiv.innerHTML = "Memory is empty.";
  } else {
    let html = "<ul>";
    for (let task in aiMemory) {
      html += `<li>Task: "${task}" → Answer: "${aiMemory[task]}"</li>`;
    }
    html += "</ul>";
    memDiv.innerHTML = html;
  }
}

function submitFeedback() {
  const feedbackText = document.getElementById('feedback').value.trim();
  if (!feedbackText) return alert("Please write feedback before submitting!");
  const googleFormURL = "https://docs.google.com/forms/d/e/1FAIpQLSc6S3t9A6tXKTBRF2iKF8RRS0yrqaMrqNPTR74acwoFgJi7Bg/formResponse";
  const entryID = "entry.223265393";
  const formData = new FormData();
  formData.append(entryID, feedbackText);
  fetch(googleFormURL, { method: "POST", body: formData, mode: "no-cors" })
    .then(() => alert("Thank you for your feedback!"))
    .catch(() => alert("Feedback could not be sent."));
  document.getElementById('feedback').value = "";
}

showMemory();