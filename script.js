// ==========================================
// 1. BMI CALCULATOR LOGIC (Bogga bmi.html)
// ==========================================
const bmiBtn = document.getElementById('btn');

if (bmiBtn) {
    bmiBtn.addEventListener('click', function() {
        // DOM Selection (Shuruudda 3-aad)
        const hField = document.getElementById('h');
        const wField = document.getElementById('w');
        const resArea = document.getElementById('res');

        // Validation & Feedback (Shuruudda 4-aad)
        if (!hField.value || hField.value <= 0 || !wField.value || wField.value <= 0) {
            resArea.innerHTML = "<p style='color:red'>Fadlan geli nambarro sax ah!</p>";
            return;
        }

        // Calculation Logic (Shuruudda 2-aad)
        const bmi = (wField.value / ((hField.value / 100) ** 2)).toFixed(1);

        // Arrays & Objects (Shuruudda 2-aad)
        const healthData = {
            val: bmi,
            tips: ["Cun khudaar badan", "Miisaankaagu waa mid caadi ah", "Jimicsi samee maalin kasta"]
        };

        let statusMsg = "";
        if (bmi < 18.5) statusMsg = healthData.tips[0];
        else if (bmi <= 24.9) statusMsg = healthData.tips[1];
        else statusMsg = healthData.tips[2];

        // DOM Manipulation (Natiijada oo bogga ka soo baxaysa)
        resArea.innerHTML = `
            <div style="background:#e9ecef; padding:15px; border-radius:10px; margin-top:15px;">
                <h3>Natiijada: ${healthData.val}</h3>
                <p>Talo: ${statusMsg}</p>
            </div>
        `;

        // Reset: Inaan tirtirno xogta kadib xisaabinta
        hField.value = "";
        wField.value = "";
    });
}

// ==========================================
// 2. CONTACT FORM LOGIC (Bogga contact.html)
// ==========================================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        // Shuruudda 3-aad (Preventing Default Refresh)
        e.preventDefault();

        // Soo qaad magaca qofka ee foomka ku qoran
        const magaca = document.getElementById("magaca").value;

        // User Feedback (Shuruudda 4-aad)
        alert("Mahadsanid " + magaca + ", fariintaada waa la diray!");

        // Kani waa qaybtii aad rabtay: Tirtir foomka oo dhan (Reset)
        contactForm.reset();
    });
}