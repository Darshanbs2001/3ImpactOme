// Initialize i18next with empty resources
// Set default language only if not already stored
document.addEventListener('DOMContentLoaded', () => {
    // --- COUNTDOWN TIMER LOGIC ---
    // Set the target date for the countdown
    const countDownDate = new Date("Aug 21, 2025 09:00:00").getTime();

    // Update the countdown every 1 second
    const countdownFunction = setInterval(function() {

        // Get today's date and time
        const now = new Date().getTime();
        
        // Calculate the distance between now and the target date
        const distance = countDownDate - now;
        
        // Perform time calculations for days, hours, minutes, and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Display the results in the corresponding HTML elements
        document.getElementById("days").innerHTML = days;
        document.getElementById("hours").innerHTML = hours;
        document.getElementById("minutes").innnerHTML = minutes;
        document.getElementById("seconds").innerText = seconds;
        
        // If the countdown is over, display a message
        if (distance < 0) {
            clearInterval(countdownFunction);
            document.getElementById("learn-more").href = "#";
            document.getElementById("learn-more").innerHTML = "Event ended";
            document.getElementById("learn-more").style = "background-color: #6c757d; color: white;";
            
            document.getElementById("countdown").innerHTML = "<div class='w-100 text-center fw-bold'>The event has started!</div>";
        }
    }, 1000);
});
if (!sessionStorage.getItem('prefered-lang')) {
  sessionStorage.setItem('prefered-lang', 'en');
}
i18next.init({
  lng: sessionStorage.getItem('prefered-lang'),
  debug: true,
  resources: {}
}, () => loadLanguage(sessionStorage.getItem('prefered-lang')));

// Function to load selected language file
function loadLanguage(lang) {
  fetch(`./js/locales/${lang}.json`)
    .then(res => res.json())
    .then(data => {
      i18next.addResourceBundle(lang, 'translation', data, true, true);
      i18next.changeLanguage(lang, updateContent);
    });
}
// Update HTML content
function updateContent() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = i18next.t(key);
  });
}

// Language switch listener

document.getElementById("lang").value=sessionStorage.getItem('prefered-lang');
document.getElementById("lang").addEventListener("change", (e) => {
    sessionStorage.setItem('prefered-lang',e.target.value);
    loadLanguage(e.target.value);
});


