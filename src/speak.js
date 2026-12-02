const micBtn = document.getElementById('mic-btn');
const aiInput = document.getElementById('input');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;

micBtn.addEventListener('click', () => {
    recognition.start();
    micBtn.textContent = '🔴';
});

recognition.onresult = (event) => {
    const transcript = Array.from(event.results)
        .map(result => result[0].transcript)
        .join('');
    aiInput.value = transcript;
};

recognition.onend = () => {
    micBtn.textContent = '🎤';
};
} else {
    micBtn.style.display = 'none';
}