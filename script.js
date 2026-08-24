/* ==========================================================================
   GONLLETAFEST INTERACTIVE ENGINE & REAL-TIME CLOUD GUEST DATABASE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. CONFIGURATION ---
    const appConfig = {
        title: 'GONLLETAFEST',
        datetime: '2026-08-29T20:00',
        location: 'Boat Club Campana',
        alias: 'gonlletaa',
        phone: '', 
        dresscode: 'Lo que pinte',
        adminPassword: '1974',
        // Endpoint REST en la Nube en tiempo real para todos los invitados
        cloudApiUrl: 'https://crudcrud.com/api/3553db16df5448c9b53372adc259d3cb/guests'
    };

    // Render configuration to UI
    function renderConfig() {
        const titleEl = document.getElementById('display-title');
        const dateTextEl = document.getElementById('display-date-text');
        const locEl = document.getElementById('display-location');
        const dressEl = document.getElementById('display-dresscode');
        const mapsLinkEl = document.getElementById('maps-link');

        if (titleEl) titleEl.textContent = appConfig.title;
        if (locEl) locEl.textContent = appConfig.location;
        if (dressEl) dressEl.textContent = appConfig.dresscode;
        if (mapsLinkEl) {
            mapsLinkEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(appConfig.location)}`;
        }

        const targetDate = new Date(appConfig.datetime);
        if (!isNaN(targetDate)) {
            const options = { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' };
            const formatted = targetDate.toLocaleDateString('es-ES', options).toUpperCase();
            if (dateTextEl) dateTextEl.textContent = formatted;
        }
    }

    renderConfig();

    // --- 2. COUNTDOWN TIMER ENGINE ---
    function updateCountdown() {
        const target = new Date(appConfig.datetime).getTime();
        const now = new Date().getTime();
        const diff = target - now;

        const daysEl = document.getElementById('cd-days');
        const hoursEl = document.getElementById('cd-hours');
        const minsEl = document.getElementById('cd-minutes');
        const secsEl = document.getElementById('cd-seconds');

        if (diff <= 0) {
            if (daysEl) daysEl.textContent = '00';
            if (hoursEl) hoursEl.textContent = '00';
            if (minsEl) minsEl.textContent = '00';
            if (secsEl) secsEl.textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
        if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- 3. BACKGROUND CANVAS PARTICLES ---
    const bgCanvas = document.getElementById('bg-canvas');
    const ctx = bgCanvas.getContext('2d');
    let particles = [];

    function resizeBgCanvas() {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeBgCanvas);
    resizeBgCanvas();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * bgCanvas.width;
            this.y = Math.random() * bgCanvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedY = Math.random() * 0.8 + 0.2;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.6 + 0.2;
            const colors = ['#ff007f', '#00f3ff', '#9d4edd', '#ffbe0b'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            if (this.y < 0) {
                this.y = bgCanvas.height;
                this.x = Math.random() * bgCanvas.width;
            }
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // --- 4. CONFETTI CANNON SYSTEM ---
    const confettiCanvas = document.getElementById('confetti-canvas');
    const cCtx = confettiCanvas.getContext('2d');
    let confettiPieces = [];

    function resizeConfettiCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeConfettiCanvas);
    resizeConfettiCanvas();

    function triggerConfetti() {
        const count = 120;
        const colors = ['#ff007f', '#00f3ff', '#9d4edd', '#ffbe0b', '#ffffff'];
        for (let i = 0; i < count; i++) {
            confettiPieces.push({
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                vx: (Math.random() - 0.5) * 18,
                vy: (Math.random() - 0.8) * 18,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rSpeed: (Math.random() - 0.5) * 10,
                opacity: 1
            });
        }
    }

    function renderConfetti() {
        cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        for (let i = confettiPieces.length - 1; i >= 0; i--) {
            const p = confettiPieces[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.3;
            p.opacity -= 0.01;
            p.rotation += p.rSpeed;

            if (p.opacity <= 0) {
                confettiPieces.splice(i, 1);
                continue;
            }

            cCtx.save();
            cCtx.globalAlpha = p.opacity;
            cCtx.translate(p.x, p.y);
            cCtx.rotate((p.rotation * Math.PI) / 180);
            cCtx.fillStyle = p.color;
            cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            cCtx.restore();
        }
        requestAnimationFrame(renderConfetti);
    }
    renderConfetti();

    document.getElementById('confetti-btn')?.addEventListener('click', () => {
        triggerConfetti();
    });

    // --- 5. INSTANT AUTOMATIC AUDIO PLAYBACK ENGINE ---
    const bgAudio = document.getElementById('bg-music');
    const soundBtn = document.getElementById('sound-btn');
    let hasPlayedAudio = false;

    function playAudio() {
        if (!bgAudio) return;
        bgAudio.volume = 0.85;
        bgAudio.play().then(() => {
            hasPlayedAudio = true;
            if (soundBtn) {
                soundBtn.classList.add('playing');
                soundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i> <span>MÚSICA 🎵</span>';
            }
        }).catch(err => {
            console.log('Autoplay blocked until user gesture:', err);
        });
    }

    playAudio();

    const enableAudioEvents = ['click', 'touchstart', 'scroll', 'keydown'];
    function handleUserGesture() {
        if (!hasPlayedAudio || (bgAudio && bgAudio.paused)) {
            playAudio();
        }
        enableAudioEvents.forEach(evt => window.removeEventListener(evt, handleUserGesture));
    }
    enableAudioEvents.forEach(evt => window.addEventListener(evt, handleUserGesture, { once: true }));

    soundBtn?.addEventListener('click', () => {
        if (!bgAudio) return;
        if (bgAudio.paused) {
            playAudio();
        } else {
            bgAudio.pause();
            hasPlayedAudio = true;
            soundBtn.classList.remove('playing');
            soundBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> <span>MUTEAR 🎵</span>';
        }
    });

    // --- 6. COPY ALIAS BUTTON ---
    const copyAliasBtn = document.getElementById('copy-alias-btn');
    copyAliasBtn?.addEventListener('click', () => {
        navigator.clipboard.writeText(appConfig.alias).then(() => {
            copyAliasBtn.innerHTML = '<i class="fa-solid fa-check"></i> ¡COPIADO!';
            triggerConfetti();
            setTimeout(() => {
                copyAliasBtn.innerHTML = '<i class="fa-regular fa-copy"></i> COPIAR ALIAS';
            }, 2500);
        }).catch(() => {
            alert(`Alias: ${appConfig.alias}`);
        });
    });

    // --- 7. RSVP GUEST DATABASE (LOCAL + REALTIME CLOUD SYNC) ---
    function getGuestList() {
        return JSON.parse(localStorage.getItem('gonlletafest_rsvps')) || [];
    }

    function saveGuestLocal(guest) {
        const list = getGuestList();
        const exists = list.some(g => g.name.toLowerCase() === guest.name.toLowerCase() && g.date === guest.date);
        if (!exists) {
            list.unshift(guest);
            localStorage.setItem('gonlletafest_rsvps', JSON.stringify(list));
        }
    }

    const rsvpForm = document.getElementById('rsvp-form');
    rsvpForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('guest-name').value.trim();
        const attendanceEl = document.querySelector('input[name="attendance"]:checked');
        const isMemberEl = document.querySelector('input[name="is_member"]:checked');
        const song = document.getElementById('song-request').value.trim();
        const notes = document.getElementById('dietary-notes').value.trim();

        const attendance = attendanceEl ? attendanceEl.value : 'YES';
        const isMember = isMemberEl ? isMemberEl.value : 'NO';

        if (!name) return;

        const guestData = {
            id: Date.now(),
            date: new Date().toLocaleDateString('es-AR') + ' ' + new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
            name: name,
            attendance: attendance === 'YES' ? 'SÍ' : 'NO',
            isMember: isMember === 'SI' ? 'SÍ' : 'NO',
            song: song || '-',
            notes: notes || '-'
        };

        // 1. Guardar localmente
        saveGuestLocal(guestData);

        triggerConfetti();

        // 2. ENVIAR A LA BASE DE DATOS EN LA NUBE EN TIEMPO REAL
        fetch(appConfig.cloudApiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(guestData)
        }).then(res => res.json()).then(data => {
            console.log('Invitado guardado exitosamente en la nube en tiempo real:', data);
        }).catch(err => {
            console.error('Error guardando en la nube:', err);
        });

        // 3. Preparar mensaje de WhatsApp
        let message = `¡Hola Gonza! ⚡ Confirmo mi asistencia para *${appConfig.title}*:\n\n`;
        message += `👤 *Nombre:* ${name}\n`;
        message += `🎉 *Asistencia:* ${attendance === 'YES' ? '¡SÍ, VOY DE UNA! 🔥' : 'Lamentablemente no puedo ir 😢'}\n`;
        message += `⚓ *Socio del Boat Club:* ${isMember === 'SI' ? 'SÍ, SOY SOCIO/A' : 'NO SOY SOCIO/A'}\n`;
        if (song) message += `🎶 *Tema para el DJ:* ${song}\n`;
        if (notes) message += `🍽️ *Restricciones/Notas:* ${notes}\n`;
        message += `\n¡Nos vemos en Boat Club Campana! 🚀`;

        const encodedMsg = encodeURIComponent(message);
        let phoneNum = appConfig.phone.replace(/[^0-9]/g, '');
        
        const whatsappUrl = phoneNum 
            ? `https://wa.me/${phoneNum}?text=${encodedMsg}`
            : `https://api.whatsapp.com/send?text=${encodedMsg}`;

        alert(`¡Gracias ${name}! Tu confirmación se ha registrado en la lista en tiempo real 🎉`);
        rsvpForm.reset();
        
        window.open(whatsappUrl, '_blank');
    });

    // --- 8. HTML PASSWORD MODAL & REALTIME ADMIN GUEST LIST MODAL ---
    const passModal = document.getElementById('password-modal');
    const closePassModal = document.getElementById('close-password-modal');
    const passForm = document.getElementById('password-form');
    const passInput = document.getElementById('admin-pass-input');
    const passErrorMsg = document.getElementById('pass-error-msg');

    const adminModal = document.getElementById('rsvp-admin-modal');
    const viewRsvpsBtn = document.getElementById('view-rsvps-btn');
    const closeAdminBtn = document.getElementById('close-rsvp-admin');
    const exportExcelBtn = document.getElementById('export-excel-btn');
    const clearRsvpsBtn = document.getElementById('clear-rsvps-btn');
    const tableBody = document.getElementById('rsvp-table-body');

    viewRsvpsBtn?.addEventListener('click', () => {
        passInput.value = '';
        passErrorMsg.style.display = 'none';
        passModal.classList.add('active');
        setTimeout(() => passInput.focus(), 100);
    });

    closePassModal?.addEventListener('click', () => passModal.classList.remove('active'));

    passModal?.addEventListener('click', (e) => {
        if (e.target === passModal) passModal.classList.remove('active');
    });

    passForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = passInput.value.trim();
        if (val.toLowerCase() === appConfig.adminPassword.toLowerCase()) {
            passModal.classList.remove('active');
            fetchAndRenderAdminTable();
            adminModal.classList.add('active');
        } else {
            passErrorMsg.style.display = 'block';
            passInput.value = '';
            passInput.focus();
        }
    });

    async function fetchAndRenderAdminTable() {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--cyan-neon); padding: 20px;"><i class="fa-solid fa-spinner fa-spin"></i> Cargando lista de confirmados en tiempo real...</td></tr>`;

        let list = getGuestList();

        try {
            const res = await fetch(appConfig.cloudApiUrl);
            if (res.ok) {
                const cloudList = await res.json();
                if (Array.isArray(cloudList)) {
                    cloudList.forEach(cloudGuest => {
                        saveGuestLocal({
                            id: cloudGuest.id || Date.now(),
                            date: cloudGuest.date || 'Reciente',
                            name: cloudGuest.name,
                            attendance: cloudGuest.attendance,
                            isMember: cloudGuest.isMember,
                            song: cloudGuest.song,
                            notes: cloudGuest.notes
                        });
                    });
                    list = getGuestList();
                }
            }
        } catch (err) {
            console.log('Usando copia local de lista de invitados:', err);
        }

        renderTableWithData(list);
    }

    function renderTableWithData(list) {
        const total = list.length;
        const yesCount = list.filter(g => g.attendance === 'SÍ' || g.attendance === 'YES').length;
        const noCount = list.filter(g => g.attendance === 'NO').length;
        const sociosCount = list.filter(g => g.isMember === 'SÍ' || g.isMember === 'SI').length;

        document.getElementById('stat-total').textContent = total;
        document.getElementById('stat-yes').textContent = yesCount;
        document.getElementById('stat-no').textContent = noCount;
        document.getElementById('stat-socios').textContent = sociosCount;

        if (list.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary); padding: 20px;">No hay confirmaciones guardadas aún.</td></tr>`;
            return;
        }

        tableBody.innerHTML = list.map(g => `
            <tr>
                <td>${g.date}</td>
                <td><strong>${g.name}</strong></td>
                <td>${(g.attendance === 'SÍ' || g.attendance === 'YES') ? '<span style="color:#25D366;font-weight:bold;">¡SÍ! 🔥</span>' : '<span style="color:#ff3b30;">NO 😢</span>'}</td>
                <td>${(g.isMember === 'SÍ' || g.isMember === 'SI') ? '<span style="color:var(--cyan-neon);font-weight:bold;">⚓ SÍ</span>' : 'NO'}</td>
                <td>${g.song}</td>
                <td>${g.notes}</td>
            </tr>
        `).join('');
    }

    closeAdminBtn?.addEventListener('click', () => adminModal.classList.remove('active'));

    adminModal?.addEventListener('click', (e) => {
        if (e.target === adminModal) adminModal.classList.remove('active');
    });

    // EXCEL / CSV EXPORTER
    exportExcelBtn?.addEventListener('click', () => {
        const list = getGuestList();
        if (list.length === 0) {
            alert('No hay datos guardados para exportar.');
            return;
        }

        let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
        csvContent += "Fecha,Nombre,Asistencia,Socio Boat Club,Tema DJ,Notas\n";

        list.forEach(g => {
            const row = [
                `"${g.date}"`,
                `"${g.name}"`,
                `"${g.attendance}"`,
                `"${g.isMember}"`,
                `"${g.song.replace(/"/g, '""')}"`,
                `"${g.notes.replace(/"/g, '""')}"`
            ].join(",");
            csvContent += row + "\n";
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Confirmados_GONLLETAFEST_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // CLEAR ALL RSVPS
    clearRsvpsBtn?.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que deseas vaciar la lista de confirmados?')) {
            localStorage.removeItem('gonlletafest_rsvps');
            fetchAndRenderAdminTable();
        }
    });

    // --- 9. GOOGLE CALENDAR LINK ---
    document.getElementById('add-calendar-btn')?.addEventListener('click', () => {
        const start = new Date(appConfig.datetime);
        if (isNaN(start)) return;
        const end = new Date(start.getTime() + 7 * 60 * 60 * 1000);

        const formatDate = (date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");

        const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(appConfig.title)}&dates=${formatDate(start)}/${formatDate(end)}&details=${encodeURIComponent('Cumpleaños GONLLETAFEST en Boat Club Campana 🎉')}&location=${encodeURIComponent(appConfig.location)}`;
        
        window.open(calUrl, '_blank');
    });
});
