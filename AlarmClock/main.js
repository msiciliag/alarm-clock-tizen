(function () {
    "use strict";

    // === Ajustes (calibra a tu gusto) ===
    var SUNRISE_MS = 90000;       // duración del amanecer: 90 s de negro a luz plena
    var WAKE_DELAY_MIN = 1;       // minutos que SmartThings debe encender ANTES de la alarma (para el aviso)

    // === Estado ===
    var alarmH = 7, alarmM = 0;   // hora configurada de la alarma
    var target = null;            // Date objetivo (próxima vez que sonará), o null si desactivada
    var ringing = false;
    var volMul = 0.12;            // multiplicador de volumen (sube durante el amanecer)
    var sunriseAnim = null;       // setInterval de la animación del amanecer

    // === DOM ===
    var app = document.getElementById("app");
    var clock = document.getElementById("clock");
    var status = document.getElementById("status");
    var btnToggle = document.getElementById("btn-toggle");
    var fieldHour = document.getElementById("field-hour");
    var fieldMin = document.getElementById("field-min");
    var valHour = fieldHour.querySelector(".value");
    var valMin = fieldMin.querySelector(".value");
    var focusables = [fieldHour, fieldMin, btnToggle];
    var sunriseEl = document.getElementById("sunrise");
    var sunriseTime = document.getElementById("sunrise-time");

    // === Persistencia (sobrevive a cierres y relanzamientos por la alarma del sistema) ===
    function save() {
        try {
            localStorage.setItem("alarm", JSON.stringify(
                target ? { h: alarmH, m: alarmM, epoch: target.getTime() } : null));
        } catch (e) {}
    }
    function load() {
        try {
            var s = JSON.parse(localStorage.getItem("alarm"));
            if (s) { alarmH = s.h; alarmM = s.m; target = new Date(s.epoch); }
        } catch (e) {}
    }

    // === Audio: beep en bucle con WebAudio (sin archivo externo) ===
    // Onda cuadrada (más penetrante) + volumen progresivo según volMul (sube durante el amanecer).
    // OJO: el volumen real lo limita el máster de la TV (ponlo alto en la rutina de SmartThings).
    var audioCtx = null, beepTimer = null;
    function beep() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            var t = audioCtx.currentTime;
            var osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
            osc.type = "square";
            osc.frequency.value = 1000;
            osc.connect(gain); gain.connect(audioCtx.destination);
            var peak = Math.min(0.9, 0.9 * volMul);   // sigue el amanecer; tope 0.9 para no saturar feo
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.exponentialRampToValueAtTime(peak, t + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
            osc.start(t);
            osc.stop(t + 0.42);
        } catch (e) {}
    }
    function startSound() { beep(); beepTimer = setInterval(beep, 600); }
    function stopSound() { clearInterval(beepTimer); beepTimer = null; }

    // === Mantener pantalla encendida mientras la alarma está activa (privilege power) ===
    function screenAwake(on) {
        try {
            if (on) tizen.power.request("SCREEN", "SCREEN_NORMAL");
            else tizen.power.release("SCREEN");
        } catch (e) {}
    }

    // === Alarma del sistema Tizen: relanza la app a la hora fijada aunque esté cerrada ===
    function scheduleSystemAlarm(date) {
        try {
            var appId = tizen.application.getCurrentApplication().appInfo.id;
            tizen.alarm.removeAll();
            tizen.alarm.add(new tizen.AlarmAbsolute(date), appId);
        } catch (e) {}
    }
    function cancelSystemAlarm() { try { tizen.alarm.removeAll(); } catch (e) {} }

    // === Lógica de tiempo ===
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function nowHHMM() { var d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }

    // Próxima ocurrencia de HH:MM: hoy si aún no ha pasado, si no mañana.
    function nextOccurrence(h, m, from) {
        var t = new Date(from);
        t.setHours(h, m, 0, 0);
        if (t.getTime() <= from.getTime()) t.setDate(t.getDate() + 1);
        return t;
    }

    function arm() {
        target = nextOccurrence(alarmH, alarmM, new Date());
        scheduleSystemAlarm(target);
        screenAwake(true);
        save();
        render();
    }
    function disarm() {
        target = null;
        cancelSystemAlarm();
        screenAwake(false);
        save();
        render();
    }

    // Amanecer: progreso p (0→1). Fondo negro→luz solar cálida, texto blanco→casi negro, volumen sube.
    function lerp(a, b, t) { return Math.round(a + (b - a) * t); }
    function applySunrise(p) {
        sunriseEl.style.background = "rgb(" + lerp(0, 255, p) + "," + lerp(0, 244, p) + "," + lerp(0, 214, p) + ")";
        sunriseEl.style.color = "rgb(" + lerp(255, 20, p) + "," + lerp(255, 15, p) + "," + lerp(255, 10, p) + ")";
        volMul = 0.12 + 0.88 * p;   // 0.12 → 1.0
    }

    function triggerAlarm() {
        if (ringing) return;    // ya sonando: no re-disparar
        ringing = true;
        target = null;          // alarma de un solo uso: se desactiva al sonar
        cancelSystemAlarm();
        save();
        screenAwake(true);

        app.style.display = "none";          // oculta la UI normal
        sunriseEl.classList.remove("hidden");
        var start = Date.now();
        applySunrise(0);
        sunriseTime.textContent = nowHHMM();
        startSound();
        sunriseAnim = setInterval(function () {
            var p = Math.min(1, (Date.now() - start) / SUNRISE_MS);
            applySunrise(p);
            sunriseTime.textContent = nowHHMM();
            if (p >= 1) { clearInterval(sunriseAnim); sunriseAnim = null; }
        }, 200);
    }
    function stopRinging() {
        ringing = false;
        stopSound();
        clearInterval(sunriseAnim); sunriseAnim = null;
        volMul = 0.12;
        sunriseEl.classList.add("hidden");
        app.style.display = "";              // restaura la UI normal
        screenAwake(false);
        render();
    }

    // === Render ===
    function render() {
        valHour.textContent = pad(alarmH);
        valMin.textContent = pad(alarmM);

        btnToggle.classList.toggle("armed", !!target);
        if (ringing) {
            btnToggle.textContent = "Detener";
            status.textContent = "¡DESPIERTA!  OK o Volver para parar";
            status.classList.remove("off");
        } else if (target) {
            btnToggle.textContent = "Desactivar";
            var dia = (target.getDate() === new Date().getDate()) ? "hoy" : "mañana";
            // recuerda al usuario qué hora poner en SmartThings (encender WAKE_DELAY_MIN antes)
            var on = new Date(target.getTime() - WAKE_DELAY_MIN * 60000);
            status.textContent = "Sonará " + pad(alarmH) + ":" + pad(alarmM) + " (" + dia + ")  ·  "
                + "SmartThings: encender " + pad(on.getHours()) + ":" + pad(on.getMinutes());
            status.classList.remove("off");
        } else {
            btnToggle.textContent = "Activar alarma";
            status.textContent = "Alarma desactivada";
            status.classList.add("off");
        }
    }

    // Reloj + comprobación de disparo, cada segundo
    function tick() {
        clock.textContent = nowHHMM();
        if (target && !ringing && Date.now() >= target.getTime()) triggerAlarm();
    }

    // === Ajuste de campos con el mando ===
    function adjust(dir) {
        if (ringing) return;
        if (document.activeElement === fieldHour) alarmH = (alarmH + dir + 24) % 24;
        else if (document.activeElement === fieldMin) alarmM = (alarmM + dir + 60) % 60;
        else return;
        if (target) arm();   // si ya estaba activada, reprograma con la hora nueva
        else render();
    }
    function moveFocus(dir) {
        var i = focusables.indexOf(document.activeElement);
        if (i === -1) i = 0; else i = Math.max(0, Math.min(focusables.length - 1, i + dir));
        focusables[i].focus();
    }

    // === Teclas del mando Tizen ===
    document.addEventListener("keydown", function (e) {
        var code = e.keyCode;

        if (code === 10009) {                         // Return / Back
            if (ringing) { stopRinging(); }
            else { try { tizen.application.getCurrentApplication().exit(); } catch (err) { window.close(); } }
            return;
        }
        if (ringing && code === 13) { stopRinging(); return; }

        switch (code) {
            case 37: moveFocus(-1); break;            // izquierda
            case 39: moveFocus(1); break;             // derecha
            case 38: adjust(1); break;                // arriba
            case 40: adjust(-1); break;               // abajo
            case 13:                                  // Enter / OK
                if (document.activeElement === btnToggle) { target ? disarm() : arm(); }
                break;
            default:
                // Teclado numérico (por si hay USB): teclea las 2 cifras del campo
                if (code >= 48 && code <= 57 &&
                    (document.activeElement === fieldHour || document.activeElement === fieldMin)) {
                    var isH = document.activeElement === fieldHour;
                    var cur = isH ? alarmH : alarmM, max = isH ? 23 : 59;
                    var v = Math.min((cur % 10) * 10 + (code - 48), max);
                    if (isH) alarmH = v; else alarmM = v;
                    if (target) arm(); else render();
                }
        }
    });

    // === Init ===
    load();
    tick();
    setInterval(tick, 1000);
    fieldHour.focus();
    render();

    // Si la app se relanzó (alarma del sistema) y ya tocaba sonar, suena al instante.
    if (target && Date.now() >= target.getTime()) triggerAlarm();

    // ponytail: self-check de nextOccurrence, solo con ?selftest en la URL
    if (location.search.indexOf("selftest") !== -1) {
        var base = new Date(2026, 0, 1, 8, 0, 0); // 08:00
        console.assert(nextOccurrence(9, 0, base).getDate() === 1, "futuro hoy = mismo día");
        console.assert(nextOccurrence(7, 0, base).getDate() === 2, "pasado = mañana");
        console.assert(nextOccurrence(8, 0, base).getDate() === 2, "misma hora = mañana");
        console.log("selftest OK");
    }
})();
