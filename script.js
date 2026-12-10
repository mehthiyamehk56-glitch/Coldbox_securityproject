
// =================================
// COLDBOX SECURITY MAIN JAVASCRIPT
// =================================

// LOGIN FUNCTION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        if (email && password.length >= 4) {
            localStorage.setItem("coldboxLogin", "true");
            message.textContent = "Login successful! Opening dashboard...";
            message.style.color = "#4ade80";

            setTimeout(function() {
                window.location.href = "dashboard.html";
            }, 800);
        } else {
            message.textContent = "Please enter valid details.";
            message.style.color = "#f87171";
        }
    });
}


// =================================
// TARGET INFORMATION
// =================================

const targetForm = document.getElementById("targetForm");

if (targetForm) {
    const savedName = localStorage.getItem("targetName");
    const savedUrl = localStorage.getItem("targetUrl");

    if (savedName) {
        document.getElementById("targetName").value = savedName;
    }

    if (savedUrl) {
        document.getElementById("targetUrl").value = savedUrl;
    }

    targetForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("targetName").value.trim();
        const url = document.getElementById("targetUrl").value.trim();

        localStorage.setItem("targetName", name);
        localStorage.setItem("targetUrl", url);

        document.getElementById("targetMessage").textContent =
            "Target information saved successfully!";

        document.getElementById("targetMessage").style.color =
            "#4ade80";
    });
}


// =================================
// DASHBOARD INFORMATION
// =================================

const statusCount = document.getElementById("statusCount");

if (statusCount) {
    statusCount.textContent =
        localStorage.getItem("assessmentStatus") || "Ready";

    document.getElementById("targetCount").textContent =
        localStorage.getItem("targetName") || "Not Set";

    document.getElementById("findingCount").textContent =
        localStorage.getItem("assessmentStatus") === "Completed" ? "3" : "0";
}


// =================================
// SAMPLE ASSESSMENT
// =================================

const runButton = document.getElementById("runAssessment");

if (runButton) {
    runButton.addEventListener("click", function() {

        if (!localStorage.getItem("targetName")) {
            document.getElementById("assessmentStatus").textContent =
                "Please save a practice lab name in Target Information first.";
            return;
        }

        runButton.disabled = true;
        runButton.textContent = "Running Demo...";

        let progress = 0;

        const bar = document.getElementById("progressBar");
        const status = document.getElementById("assessmentStatus");

        const messages = [
            "Checking authentication awareness...",
            "Reviewing HTTPS concepts...",
            "Reviewing input validation...",
            "Reviewing security header concepts..."
        ];

        let messageIndex = 0;

        status.textContent = messages[0];

        const interval = setInterval(function() {
            progress += 25;

            bar.style.width = progress + "%";

            if (progress < 100) {
                messageIndex++;
                status.textContent = messages[messageIndex];
            } else {
                clearInterval(interval);

                localStorage.setItem("assessmentStatus", "Completed");

                status.textContent =
                    "Demo assessment completed successfully!";

                runButton.textContent = "Assessment Completed";

                setTimeout(function() {
                    window.location.href = "findings.html";
                }, 1200);
            }
        }, 700);
    });
}


// =================================
// REPORT DETAILS
// =================================

const reportTarget = document.getElementById("reportTarget");

if (reportTarget) {
    reportTarget.textContent =
        localStorage.getItem("targetName") || "Not Set";

    document.getElementById("reportStatus").textContent =
        localStorage.getItem("assessmentStatus") || "Not Started";
}


// =================================
// DOWNLOAD REPORT
// =================================

const downloadButton = document.getElementById("downloadReport");

if (downloadButton) {
    downloadButton.addEventListener("click", function() {

        const target = localStorage.getItem("targetName") || "Not Set";
        const status = localStorage.getItem("assessmentStatus") || "Not Started";

        const report = `
COLDBOX SECURITY PROJECT
EDUCATIONAL ASSESSMENT REPORT

Target Name: ${target}

Assessment Status: ${status}

Assessment Modules:
1. Authentication Security Awareness
2. HTTPS Configuration Awareness
3. Input Validation Awareness
4. Security Header Awareness

Report Type: Frontend Educational Simulation

Note:
This report contains sample observations.
No actual remote security scan was performed.

Project Technologies:
HTML, CSS and JavaScript.
        `;

        const blob = new Blob([report], {
            type: "text/plain"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "ColdBox_Security_Report.txt";

        link.click();

        URL.revokeObjectURL(url);
    });
}
