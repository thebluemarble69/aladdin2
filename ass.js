const starsContainer = document.getElementById('stars');
const copyBtn = document.getElementById('copybtn');
for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.width = Math.random() * 3 + 'px';
    star.style.height = star.style.width;
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
}
ScrollReveal().reveal(".content", {
    duration: 1000,
    delay: 800,
    distance: '40px',
    origin: 'bottom',
    easing: 'ease-out'
});
ScrollReveal().reveal("main h4", {
    duration: 1000,
    delay: 800,
    distance: '40px',
    origin: 'bottom',
    easing: 'ease-out'
});
ScrollReveal().reveal(".ppsosmol", {
    duration: 1000,
    delay: 800,
    distance: '40px',
    origin: 'bottom',
    easing: 'ease-out'
});

function copyIpToClipboard() {
    navigator.clipboard.writeText('tanaysmp.online').then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = SERVER_IP;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("Copy");
        textArea.remove();
        showToast();
    });
}
window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".copibtn").style.opacity = "1";
  }, 1700);
});

function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}