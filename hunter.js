let tracer = 0;
const tracerSpan = document.getElementById('tracerCount');
const alarm = document.getElementById('alarmSound');

// fake dark web tracer counter
setInterval(() => {
    tracer = Math.floor(Math.random() * 999) + 1;
    tracerSpan.innerText = tracer;
    
    if (tracer > 700 && alarm) {
        alarm.play().catch(e=>console.log);
    }
}, 1800);

document.getElementById('topSecretBtn').addEventListener('click', () => {
    // fade current screen
    const container = document.querySelector('.danger-container');
    container.style.transition = 'opacity 0.5s';
    container.style.opacity = '0';
    
    setTimeout(() => {
        window.location.href = 'dark-dashboard.html';
    }, 500);
});