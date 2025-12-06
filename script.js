function startDetection() {
    const result = document.getElementById("result");
    const scanner = document.querySelector(".scanner-line");

    result.innerHTML = "Scanning...";
    
    // Start scanning animation
    scanner.style.animation = "scan 2s linear infinite";

    setTimeout(() => {
        scanner.style.animation = "none";  // stop scan
        result.innerHTML = "✔ Object Detected Successfully!";
    }, 4000);
}
