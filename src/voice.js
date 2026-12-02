function speakText(text, { rate = 1, pitch = 1, volume = 1, lang = 'en-US' } = {}) {
    // Check for browser support
    if (!('speechSynthesis' in window)) {
        console.warn('Text-to-speech is not supported in this browser.');
        return;
    }

    // Cancel any currently playing speech to avoid overlapping queues
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;     // Speed: 0.1 to 10 (default: 1)
    utterance.pitch = pitch;   // Pitch: 0 to 2 (default: 1)
    utterance.volume = volume; // Volume: 0 to 1 (default: 1)
    utterance.lang = lang;

    window.speechSynthesis.speak(utterance);
}