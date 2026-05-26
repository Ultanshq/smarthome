// ==========================================================================
// 1. STATE (Pusat Data Status Rumah)
// ==========================================================================
const homeState = {
    livingRoom: { light: false, ac: 24 },
    bedroom: { light: false, isLocked: true },
    terrace: { light: false, motionDetected: false },
    systemTime: "18:00"
};

// ==========================================================================
// 2. AMBIL ELEMEN HTML (DOM SELECTION)
// ==========================================================================
// Tombol-tombol Kontrol
const btnLightLiving = document.getElementById('btn-light-living');
const sliderAcLiving = document.getElementById('slider-ac-living');
const valAcLiving = document.getElementById('val-ac-living');

const btnLightBedroom = document.getElementById('btn-light-bedroom');
const btnLockBedroom = document.getElementById('btn-lock-bedroom');

const btnLightTerrace = document.getElementById('btn-light-terrace');
const btnTriggerMotion = document.getElementById('btn-trigger-motion');

// Indikator di Denah Rumah (Kanan)
const roomLiving = document.getElementById('room-living');
const indLightLiving = document.getElementById('ind-light-living');
const indAcLiving = document.getElementById('ind-ac-living');

const roomBedroom = document.getElementById('room-bedroom');
const indLightBedroom = document.getElementById('ind-light-bedroom');
const indLockBedroom = document.getElementById('ind-lock-bedroom');

const roomTerrace = document.getElementById('room-terrace');
const indLightTerrace = document.getElementById('ind-light-terrace');
const indMotionTerrace = document.getElementById('ind-motion-terrace');

// Elemen Sistem Umum & Log
const alarmStatus = document.getElementById('alarm-status');
const logList = document.getElementById('log-list');

// ==========================================================================
// 3. FUNGSI LOG AKTIVITAS (Sistem Riwayat)
// ==========================================================================
function addLog(message) {
    const time = homeState.systemTime;
    const logItem = document.createElement('p');
    logItem.classList.add('log-item');
    logItem.textContent = `[${time}] ${message}`;
    
    // Masukkan log baru di paling atas kotak log
    logList.insertBefore(logItem, logList.firstChild);
}

// ==========================================================================
// 4. FUNGSI UPDATE TAMPILAN (RENDER FUNCTION)
// ==========================================================================
function renderSmartHome() {
    // --- RUANG TAMU ---
    if (homeState.livingRoom.light) {
        btnLightLiving.textContent = "MATIKAN";
        btnLightLiving.classList.add('active');
        roomLiving.classList.add('light-on');
        indLightLiving.textContent = "💡 Lampu Menyala";
        indLightLiving.className = "ind-on";
    } else {
        btnLightLiving.textContent = "NYALAKAN";
        btnLightLiving.classList.remove('active');
        roomLiving.classList.remove('light-on');
        indLightLiving.textContent = "💡 Lampu Mati";
        indLightLiving.className = "ind-off";
    }
    valAcLiving.textContent = homeState.livingRoom.ac;
    indAcLiving.textContent = `❄️ AC: ${homeState.livingRoom.ac}°C`;

    // --- KAMAR TIDUR ---
    if (homeState.bedroom.light) {
        btnLightBedroom.textContent = "MATIKAN";
        btnLightBedroom.classList.add('active');
        roomBedroom.classList.add('light-on');
        indLightBedroom.textContent = "💡 Lampu Menyala";
        indLightBedroom.className = "ind-on";
    } else {
        btnLightBedroom.textContent = "NYALAKAN";
        btnLightBedroom.classList.remove('active');
        roomBedroom.classList.remove('light-on');
        indLightBedroom.textContent = "💡 Lampu Mati";
        indLightBedroom.className = "ind-off";
    }

    if (homeState.bedroom.isLocked) {
        btnLockBedroom.textContent = "BUKA PINTU";
        btnLockBedroom.className = "btn-lock";
        indLockBedroom.textContent = "🔒 Terkunci";
        indLockBedroom.className = "ind-safe";
    } else {
        btnLockBedroom.textContent = "KUNCI PINTU";
        btnLockBedroom.className = "btn-lock unlocked";
        indLockBedroom.textContent = "🔓 Terbuka";
        indLockBedroom.className = "ind-danger";
    }

    // --- TERAS ---
    if (homeState.terrace.light) {
        btnLightTerrace.textContent = "MATIKAN";
        btnLightTerrace.classList.add('active');
        roomTerrace.classList.add('light-on');
        indLightTerrace.textContent = "💡 Lampu Menyala";
        indLightTerrace.className = "ind-on";
    } else {
        btnLightTerrace.textContent = "NYALAKAN";
        btnLightTerrace.classList.remove('active');
        roomTerrace.classList.remove('light-on');
        indLightTerrace.textContent = "💡 Lampu Mati";
        indLightTerrace.className = "ind-off";
    }

    // Pergerakan di Teras & Alarm System
    if (homeState.terrace.motionDetected) {
        indMotionTerrace.textContent = "🚨 Terdeteksi Gerakan!";
        indMotionTerrace.className = "ind-danger";
        
        // Logika Keamanan: Jika teras ada gerakan, bunyikan alarm bahaya di status utama
        alarmStatus.textContent = "PERINGATAN!";
        alarmStatus.className = "status-danger";
    } else {
        indMotionTerrace.textContent = "🟢 Kondisi Aman";
        indMotionTerrace.className = "ind-safe";
        alarmStatus.textContent = "AMAN";
        alarmStatus.className = "status-safe";
    }
}

// ==========================================================================
// 5. EVENT LISTENERS (Menangkap Interaksi Pengguna)
// ==========================================================================

// Kontrol Lampu Ruang Tamu
btnLightLiving.addEventListener('click', () => {
    homeState.livingRoom.light = !homeState.livingRoom.light; // Toggle true/false
    const statusText = homeState.livingRoom.light ? "MENYALAKAN" : "MEMATIKAN";
    addLog(`Sultan ${statusText} Lampu Ruang Tamu.`);
    renderSmartHome();
});

// Kontrol AC Ruang Tamu (Slider)
sliderAcLiving.addEventListener('input', (e) => {
    homeState.livingRoom.ac = e.target.value;
    renderSmartHome();
});
sliderAcLiving.addEventListener('change', (e) => {
    addLog(`Sultan mengubah suhu AC Ruang Tamu ke ${e.target.value}°C.`);
});

// Kontrol Lampu Kamar
btnLightBedroom.addEventListener('click', () => {
    homeState.bedroom.light = !homeState.bedroom.light;
    const statusText = homeState.bedroom.light ? "MENYALAKAN" : "MEMATIKAN";
    addLog(`Sultan ${statusText} Lampu Kamar Tidur.`);
    renderSmartHome();
});

// Kontrol Kunci Pintu Kamar
btnLockBedroom.addEventListener('click', () => {
    homeState.bedroom.isLocked = !homeState.bedroom.isLocked;
    const statusText = homeState.bedroom.isLocked ? "MENGUNCI" : "MEMBUKA";
    addLog(`Sultan ${statusText} Pintu Kamar Tidur.`);
    renderSmartHome();
});

// Kontrol Lampu Teras
btnLightTerrace.addEventListener('click', () => {
    homeState.terrace.light = !homeState.terrace.light;
    const statusText = homeState.terrace.light ? "MENYALAKAN" : "MEMATIKAN";
    addLog(`Sultan ${statusText} Lampu Teras.`);
    renderSmartHome();
});

// Simulasi Sensor Gerak di Teras
btnTriggerMotion.addEventListener('mousedown', () => {
    homeState.terrace.motionDetected = true;
    addLog("⚠️ SENSOR: Terdeteksi pergerakan asing di Teras depan!");
    renderSmartHome();
});

btnTriggerMotion.addEventListener('mouseup', () => {
    homeState.terrace.motionDetected = false;
    addLog("SENSOR: Kondisi teras kembali kondusif.");
    renderSmartHome();
});

// Jalankan render pertama kali saat halaman dibuka
renderSmartHome();