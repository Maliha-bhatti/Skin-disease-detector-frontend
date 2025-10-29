// Fade-in animation for sections
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("fade-in");
                }
            });
        },
        { threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
});

// Diseases cards hover highlight
const diseaseCards = document.querySelectorAll(".disease-card");
diseaseCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-6px) scale(1.05)";
        card.style.boxShadow = "0 12px 20px rgba(255,183,77,0.6)";
        card.style.background = "linear-gradient(45deg, #d81b60, #ff8a65)";
        card.style.color = "#fff";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
        card.style.boxShadow = "";
        card.style.background = "";
        card.style.color = "";
    });
});

// Optional: Graph hover effect
const graphPlaceholder = document.querySelector(".graph-placeholder");
if(graphPlaceholder){
    graphPlaceholder.addEventListener("mouseenter", () => {
        graphPlaceholder.style.transform = "scale(1.02)";
        graphPlaceholder.style.boxShadow = "0 12px 25px rgba(255,183,77,0.7)";
    });
    graphPlaceholder.addEventListener("mouseleave", () => {
        graphPlaceholder.style.transform = "";
        graphPlaceholder.style.boxShadow = "0 6px 15px rgba(0,0,0,0.5)";
    });
}
// Theme toggle
const toggleButton = document.getElementById('theme-toggle');

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if(document.body.classList.contains('light-mode')){
        toggleButton.textContent = "🌞 Light Mode";
    } else {
        toggleButton.textContent = "🌙 Dark Mode";
    }
});
// File input display
const fileInput = document.getElementById('fileInput');
const fileName = document.getElementById('fileName');

fileInput.addEventListener('change', () => {
    if(fileInput.files.length > 0) {
        fileName.textContent = fileInput.files[0].name;
    } else {
        fileName.textContent = "No file chosen";
    }
});
// Suggestions Page Logic
document.addEventListener("DOMContentLoaded", () => {
    // Existing JS (theme toggle, fade-in, etc.) can stay here

    // Suggestions Page Logic
    const predictBtn = document.getElementById('predictBtn');
    const fileInput = document.getElementById('fileInput');
    const fileName = document.getElementById('fileName');
    const diseaseName = document.getElementById('disease-name');
    const probability = document.getElementById('probability');
    const suggestionsList = document.getElementById('suggestions-list');

    // File input display
    fileInput.addEventListener('change', () => {
        if(fileInput.files.length > 0) {
            fileName.textContent = fileInput.files[0].name;
        } else {
            fileName.textContent = "No file chosen";
        }
    });

    predictBtn.addEventListener('click', () => {
        if(fileInput.files.length === 0) {
            alert("Please upload an image first!");
            return;
        }

        // Placeholder logic
        const dummyDisease = "Eczema";
        const dummyProbability = "87%";
        const dummySuggestions = [
            "Keep skin moisturized regularly.",
            "Avoid harsh soaps and hot water.",
            "Wear loose, breathable clothing.",
            "Consult a dermatologist if condition persists."
        ];

        // Show predictions
        diseaseName.textContent = dummyDisease;
        probability.textContent = dummyProbability;

        // Clear previous suggestions
        suggestionsList.innerHTML = "";

        // Add new suggestions
        dummySuggestions.forEach(suggestion => {
            const li = document.createElement('li');
            li.textContent = suggestion;
            suggestionsList.appendChild(li);
        });

        // Fade-in
        diseaseName.classList.add('show');
        probability.classList.add('show');
        suggestionsList.classList.add('show');
    });
});
// Patient Info Logic
const patientUploadBtn = document.getElementById('patientUploadBtn');
const patientFileInput = document.getElementById('patientFileInput');
const patientFileName = document.getElementById('patientFileName');
const patientName = document.getElementById('patient-name');
const patientImage = document.getElementById('patient-image');
const lastDisease = document.getElementById('last-disease');
const patientSuggestions = document.getElementById('patient-suggestions');

patientFileInput.addEventListener('change', () => {
    if(patientFileInput.files.length > 0) {
        patientFileName.textContent = patientFileInput.files[0].name;
    } else {
        patientFileName.textContent = "No file chosen";
    }
});

patientUploadBtn.addEventListener('click', () => {
    if(patientFileInput.files.length === 0) {
        alert("Please upload an image first!");
        return;
    }

    // Placeholder data
    const dummyPatientName = "John Doe";
    const dummyLastDisease = "Eczema";
    const dummySuggestions = [
        "Keep skin moisturized regularly.",
        "Avoid harsh soaps and hot water.",
        "Wear loose, breathable clothing.",
        "Consult a dermatologist if condition persists."
    ];

    patientName.textContent = dummyPatientName;
    lastDisease.textContent = dummyLastDisease;

    // Display uploaded image
    const reader = new FileReader();
    reader.onload = () => {
        patientImage.src = reader.result;
    };
    reader.readAsDataURL(patientFileInput.files[0]);

    // Clear previous suggestions
    patientSuggestions.innerHTML = "";
    dummySuggestions.forEach(s => {
        const li = document.createElement('li');
        li.textContent = s;
        patientSuggestions.appendChild(li);
    });
});
// Doctor Page: optional save notes logic
// Doctor Notes save logic (placeholder)
document.querySelectorAll('.btn-update').forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const row = e.target.closest('tr');
        const notes = row.querySelector('input[type="text"]').value;
        const patientName = row.cells[0].innerText;

        // Placeholder: console log (replace with backend POST)
        console.log(`Saving notes for ${patientName}: ${notes}`);
        alert(`Notes saved for ${patientName}`);
    });
});
// About page fade-in animation
document.addEventListener("DOMContentLoaded", () => {
    const aboutSections = document.querySelectorAll(".about-hero, .about-overview, .about-team");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting){
                    entry.classList.add("fade-in");
                }
            });
        },
        { threshold: 0.1 }
    );

    aboutSections.forEach(section => observer.observe(section));
});
// Theme toggle already exists in java.js, so no duplication needed

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Placeholder login validation (replace with backend auth later)
    if(username === "patient" && password === "1234"){
        alert("Patient login successful!");
        window.location.href = "patient.html";
    }
    else if(username === "doctor" && password === "1234"){
        alert("Doctor login successful!");
        window.location.href = "doctor.html";
    }
    else{
        alert("Invalid username or password!");
    }
});
// ================= RESULT PAGE DISPLAY =================
document.addEventListener("DOMContentLoaded", () => {
    const disease = localStorage.getItem("predictedDisease");
    const probability = localStorage.getItem("probability");
    const suggestions = JSON.parse(localStorage.getItem("suggestions") || "[]");

    const diseaseEl = document.getElementById("disease-name");
    const probEl = document.getElementById("probability");
    const listEl = document.getElementById("suggestions-list");

    if (disease && probability) {
        diseaseEl.textContent = disease;
        probEl.textContent = probability;
        listEl.innerHTML = "";
        suggestions.forEach(text => {
            const li = document.createElement("li");
            li.textContent = text;
            listEl.appendChild(li);
        });
    } else {
        diseaseEl.textContent = "No result available.";
        probEl.textContent = "-";
        listEl.innerHTML = "<li>Please upload an image to get a result.</li>";
    }
});
