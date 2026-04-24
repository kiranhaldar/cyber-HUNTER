const canvas = document.getElementById('darkRadar');
const ctx = canvas.getContext('2d');

let angle = 0;
let threats = [];
let totalIntrusions = 0;
let neutralized = 0;
let attackLogs = [];

const CENTER = 200;
const RADIUS = 180;

function generateDarkThreat() {
    const darkTypes = ['🔴 DARKWEB LEAK', '💀 RANSOMWARE', '🕸️ TOR EXIT NODE', '⚡ BOTNET C2', '🔪 ZERODAY', '💣 DATA BREACH', '🎭 IDENTITY THEFT'];
    const severity = ['CRITICAL', 'HIGH', 'MEDIUM'];
    const rad = Math.random() * Math.PI * 2;
    const dist = 30 + Math.random() * RADIUS;
    return {
        x: CENTER + Math.cos(rad) * dist,
        y: CENTER + Math.sin(rad) * dist,
        type: darkTypes[Math.floor(Math.random() * darkTypes.length)],
        severity: severity[Math.floor(Math.random() * severity.length)],
        id: Date.now() + Math.random()
    };
}

function addThreat() {
    if (threats.length < 12) {
        const t = generateDarkThreat();
        threats.push(t);
        totalIntrusions++;
        attackLogs.unshift({
            time: new Date().toLocaleTimeString(),
            type: t.type,
            severity: t.severity,
            status: '⚠️ DETECTED'
        });
        updateStats();
    }
}

function neutralizeThreat(index) {
    const removed = threats.splice(index, 1)[0];
    neutralized++;
    attackLogs.unshift({
        time: new Date().toLocaleTimeString(),
        type: removed.type,
        severity: removed.severity,
        status: '💀 NEUTRALIZED'
    });
    updateStats();
}

function updateStats() {
    document.getElementById('totalIntrusions').innerText = totalIntrusions;
    document.getElementById('neutralized').innerText = neutralized;
    document.getElementById('activeThreats').innerText = threats.length;
    document.getElementById('darkTracers').innerText = Math.floor(Math.random() * 999);
    
    const threatListDiv = document.getElementById('threatList');
    threatListDiv.innerHTML = threats.slice(0,8).map(t => 
        `<div class="threat-item">${t.type} (${t.severity})</div>`
    ).join('');
    
    const logDiv = document.getElementById('attackLogs');
    logDiv.innerHTML = attackLogs.slice(0,10).map(log => 
        `<div>[${log.time}] ${log.status} → ${log.type}</div>`
    ).join('');
}

function drawDarkRadar() {
    ctx.clearRect(0, 0, 400, 400);
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 1.5;
    
    // grid circles
    for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(CENTER, CENTER, RADIUS * (i/3), 0, Math.PI*2);
        ctx.stroke();
    }
    
    // crosshairs
    ctx.beginPath();
    ctx.moveTo(CENTER - RADIUS, CENTER);
    ctx.lineTo(CENTER + RADIUS, CENTER);
    ctx.moveTo(CENTER, CENTER - RADIUS);
    ctx.lineTo(CENTER, CENTER + RADIUS);
    ctx.stroke();
    
    // draw threats
    for (let t of threats) {
        ctx.beginPath();
        ctx.arc(t.x, t.y, 6, 0, Math.PI*2);
        ctx.fillStyle = t.severity === 'CRITICAL' ? '#ff0000' : '#ff6666';
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.font = '10px monospace';
        ctx.fillText(t.type.substring(0,3), t.x-8, t.y-6);
    }
    
    // scan line
    const rad = angle * Math.PI/180;
    const x2 = CENTER + Math.cos(rad) * RADIUS;
    const y2 = CENTER + Math.sin(rad) * RADIUS;
    ctx.beginPath();
    ctx.moveTo(CENTER, CENTER);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = '#ff8888';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    angle = (angle + 3.2) % 360;
    
    // collision detection
    const hitAngle = angle * Math.PI/180;
    for (let i=0; i<threats.length; i++) {
        const t = threats[i];
        const threatAngle = Math.atan2(t.y - CENTER, t.x - CENTER);
        if (Math.abs(threatAngle - hitAngle) < 0.12 && Math.hypot(t.x-CENTER, t.y-CENTER) < RADIUS) {
            neutralizeThreat(i);
            break;
        }
    }
    
    requestAnimationFrame(drawDarkRadar);
}

setInterval(() => {
    if (threats.length < 10 && Math.random() < 0.4) addThreat();
}, 1800);

drawDarkRadar();
updateStats();