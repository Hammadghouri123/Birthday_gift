// --- CONFIGURATION ---
// Set an important date (e.g., your anniversary or today's date)
const startDateString = "2024-11-17 00:00:00"; 
// ---------------------

// Your 50 Personalized Reasons (Roman Urdu and English mix)
const reasonsList = [
    // 10 Reasons focused on her beautiful eyes (Roman Urdu)
    "Aap ki aankhon ki gehraai mein kho jaana.",
    "Aap ki aankhon ka rang jo har cheez ko roshan kar deta hai.",
    "Jab aap muskurati hain, toh aankhon ki chamak.",
    "Aap ki aankhon ki sachchai aur imandari.",
    "Aap ki aankhon ka husn aisa hai jaise koi nazm ho.",
    "Woh masoomiyat jo sirf aap ki aankhon mein nazar aati hai.",
    "Jab aap pyaar se dekhti hain, toh duniya tham jaati hai.",
    "Aap ki aankhein, jo mere dil ka raasta hain.",
    "Aap ki palkon ka saaya jo aap ki sharam ko chhupata hai.",
    "Aap ki khoobsurat aankhein meri sab se pasandeeda jagah hain.",

    // 10 Reasons focused on Personality and Character (Roman Urdu)
    "Aap ki hamesha muskurane ki aadat.",
    "Aap ki har baat mein woh masoomiyat.",
    "Aap ka har mushkil mein mera saath dena.",
    "Jab aap gussa hoti hain toh woh pyara sa roop.",
    "Aap ki woh choti choti fikar, jo aap sirf mere liye karti hain.",
    "Aap ka woh jazba, jis se aap sab kuch mukammal karti hain.",
    "Ishq ka asli taste to mujha aap sa mila",
    "Aap ki samajhdaari aur behtareen mashwara.",
    "Aap ki himmat, jis se aap har cheez ka saamna karti hain.",
    "Aap ka har waqt mera khayal rakhna.",

    // 10 Reasons focused on Shared Life and Humor (English)
    "The fact that my future makes sense only when you're in it.",
    "Our inside jokes that no one else understands.",
    "The peace and quiet we share when we're just reading together.",
    "How you always know exactly what song to play on a long drive.",
    "The way you make my simple house feel like a warm home.",
    "Your ability to forgive quickly and move forward.",
    "How excited you get over simple pleasures.",
    "The sheer confidence you inspire in me when I doubt myself.",
    "Your laugh that can turn my worst day instantly around.",
    "The fact that you are my favorite notification on my phone.",

    // 20 New Reasons focused on Comfort and Future (Roman Urdu)
    "Jab mein udas hota hoon, toh aap ki batien sab se achhi jagah hai.",
    "Aap ka har faisla, jo hamesha sachcha aur behtar hota hai.",
    "Fikar sirf itni hoti ha... app door na ho jaaien",
    "Aap ki woh choti choti cheezein jo aap sirf mere liye karti hain.",
    "Mujhe apnay mustaqbil (future) mein aap ka saath chahiye.",
    "Aap ka woh pyaar bhara gussa, jo mujhe aur bhi pasand hai.",
    "Aap ki woh awaaz jo subah sun kar mera din ban jata hai.",
    "Aap ka woh sabar, jab mein kaam mein busy hota hoon.",
    "Humari woh aik date, jo hamesha ka lia mara lia khas hain.",
    "Dil karta ha aap ko baahon ma bund karka hamesha paas rakhon",
    "Aap ka har cheez ko dil se mehsus (feel) karna.",
    "Woh sukoon jo aap ki maujoodgi (presence) mein milta hai.",
    "Aap ki har baat mein sachchai aur emaandari.",
    "Aaap ki adaon na mujha bilkul hi crazy bana dia ha g.",
    "Aap ka woh dil, jo sirf mara liye mohabbat rakhta hai.",
    "Aap ka har baar mujhe aik behtar insaan bana dena.",
    "Humari woh deir raat tak ki baatein, jo kabhi khatam nahi hotin.",
    "Aap ka woh jazba, jis se aap apnay khwabon ko mara sath poora karna chati ho.",
    "Aap ki har baat mannay ka dil karta hai.",
    "Sirf aap, is liye ke aap meri zindagi ho."
];

let revealedReasons = []; 
let currentReasonIndex = -1;

function updateReasonsCounter() {
    // This function sets the total count to 50 (the length of the array)
    const reasonsElement = document.getElementById('reasons-count');
    if (reasonsElement) {
        reasonsElement.textContent = reasonsList.length; 
    }
}

function displayNextReason() {
    const reasonDisplay = document.getElementById('current-reason');
    if (!reasonDisplay) return;

    // Initialize/Shuffle the array if it's the first time or if the list has looped
    if (revealedReasons.length === 0) {
        // Create a copy and shuffle it randomly
        revealedReasons = [...reasonsList].sort(() => Math.random() - 0.5); 
    }

    currentReasonIndex++;
    if (currentReasonIndex >= revealedReasons.length) {
        currentReasonIndex = 0; // Loop back to the start
        // Shuffle again for a new order on the next loop
        revealedReasons = [...reasonsList].sort(() => Math.random() - 0.5);
    }

    // Set the new reason text
    reasonDisplay.textContent = revealedReasons[currentReasonIndex];
    
    // Animation logic
    reasonDisplay.classList.remove('fade-in'); 
    // Trigger reflow/re-render to reset animation
    void reasonDisplay.offsetWidth; 
    reasonDisplay.classList.add('fade-in'); 
}

// Event Listener for the button
document.addEventListener('DOMContentLoaded', () => {
    updateReasonsCounter(); 
    const nextReasonBtn = document.getElementById('next-reason-btn');
    if (nextReasonBtn) {
        nextReasonBtn.addEventListener('click', displayNextReason);
    }
});