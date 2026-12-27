const DB_URL = "https://green-hydrogen-97d8e-default-rtdb.europe-west1.firebasedatabase.app/readings/latest.json";

const flowEl = document.getElementById("flow");
const hydrogenEl = document.getElementById("hydrogen");
const currentEl = document.getElementById("current");
const dot = document.getElementById("dot");
const statusText = document.getElementById("statusText");

function setStatus(state, text) {
  dot.className = "dot " + state;
  statusText.textContent = text;
}

async function refresh() {
  try {
    const res = await fetch(DB_URL + "?t=" + Date.now());
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    if (!data) {
      setStatus("ok", "Connected - waiting for the ESP32 to send");
      return;
    }

    flowEl.textContent = data.flow !== undefined ? Number(data.flow).toFixed(2) : "--";
    hydrogenEl.textContent = data.hydrogen !== undefined ? Number(data.hydrogen).toFixed(1) : "--";
    currentEl.textContent = data.current !== undefined ? Number(data.current).toFixed(2) : "--";

    setStatus("ok", "Live - updated " + new Date().toLocaleTimeString());
  } catch (e) {
    setStatus("err", "No connection (" + e.message + ")");
  }
}

refresh();
setInterval(refresh, 3000);
