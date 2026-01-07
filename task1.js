// स्क्रोलिंग इफेक्टसाठी इव्हेंट लिसनर
window.addEventListener("scroll", function() {
    let nav = document.querySelector("nav");
    
    // जर पेज ५० पिक्सेलपेक्षा जास्त स्क्रोल झाले, तर 'sticky' क्लास लावा
    if (window.scrollY > 50) {
        nav.classList.add("sticky");
    } else {
        nav.classList.remove("sticky");
    }
});