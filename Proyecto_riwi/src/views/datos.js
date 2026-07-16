const API = "http://localhost:3000/api";

export function renderDatos() {
    return `
<div class="min-h-screen text-slate-100 antialiased">
    <div class="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <header class="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div class="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.3em] text-slate-100/90">
                <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300 shadow-sm shadow-sky-400/10">I</span>
                Import Simulator
            </div>
            <nav class="flex flex-wrap items-center gap-3 rounded-full border border-white/10 bg-slate-950/50 p-3 backdrop-blur-sm">
                <a href="/simulador" class="rounded-full bg-sky-500/20 px-4 py-2 text-slate-100 transition hover:bg-sky-500/30">New Simulation</a>
                <a href="/historial" class="rounded-full px-4 py-2 text-slate-300 transition hover:bg-white/5">My Simulations</a>
                <a href="/" class="rounded-full px-4 py-2 text-slate-300 transition hover:bg-white/5">Home</a>
            </nav>
        </header>

        <main class="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <section class="rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-10">
                <div class="mb-8">
                    <h1 class="text-2xl font-semibold tracking-tight text-slate-100">Step 2: Select Manufacturer</h1>
                    <p class="mt-2 text-sm text-slate-400">Choose a manufacturer and confirm your import simulation</p>
                </div>

                <div>
                    <div class="mb-4">
                        <label for="fabricante" class="text-base font-semibold text-slate-100 block mb-3">Manufacturer</label>
                        <select id="fabricante" class="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-slate-100 shadow-inner shadow-slate-950/30 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
                            <option value="1">ASUS</option>
                            <option value="2">MSI</option>
                            <option value="3">Dell</option>
                            <option value="4">Lenovo</option>
                        </select>
                    </div>
                    <div class="mb-6">
                        <label for="monto" class="text-sm font-medium text-slate-300">Budget Amount (USD)</label>
                        <input id="monto" type="number" min="0" step="0.01" placeholder="0.00"
                            class="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-slate-100 shadow-inner shadow-slate-950/30 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20" />
                    </div>
                </div>

                <p id="datos-error" class="mt-4 hidden text-sm text-red-400"></p>

                <button id="btn-calcular" class="mt-8 w-full rounded-3xl bg-emerald-500 px-6 py-4 text-base font-semibold text-slate-950 transition hover:bg-emerald-400">
                    CALCULATE IMPORT COST →
                </button>
            </section>

            <!-- Panel de resultado -->
            <section class="rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-10">
                <h2 class="mb-6 text-xl font-semibold text-slate-100">Cost Breakdown</h2>

                <div id="resultado-panel" class="flex flex-col items-center justify-center h-48 text-slate-500 text-sm">
                    <span class="text-4xl mb-4">📊</span>
                    Complete the form and click "Calculate" to see the cost breakdown.
                </div>

                <div id="resultado-detalle" class="hidden space-y-4">
                    <div class="mb-6 flex flex-col items-center justify-center gap-4">
                        <div class="relative flex items-center justify-center">
                            <canvas id="donut-canvas" width="224" height="224"></canvas>
                            <div class="absolute flex flex-col items-center justify-center text-center pointer-events-none">
                                <span class="text-xs uppercase tracking-[0.25em] text-slate-400">Total landed</span>
                                <span id="chart-total" class="mt-2 text-2xl font-semibold text-slate-100">$0.00</span>
                                <span class="text-xs text-slate-400">USD</span>
                            </div>
                        </div>
                        <div class="grid w-full grid-cols-2 gap-3 text-sm text-slate-300">
                            <div class="flex items-center gap-2">
                                <span class="h-2.5 w-2.5 rounded-full bg-sky-400"></span>
                                <span>Subtotal</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="h-2.5 w-2.5 rounded-full bg-violet-500"></span>
                                <span>Tax</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                                <span>Freight</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="h-2.5 w-2.5 rounded-full bg-orange-500"></span>
                                <span>TLC Discount</span>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-3 text-sm text-slate-300">
                        <div class="flex justify-between">
                            <span>Subtotal (FOB)</span>
                            <span id="r-subtotal" class="font-semibold text-slate-100"></span>
                        </div>
                        <div class="flex justify-between">
                            <span>Import Tax</span>
                            <span id="r-impuesto" class="font-semibold text-slate-100"></span>
                        </div>
                        <div class="flex justify-between">
                            <span>Freight</span>
                            <span id="r-flete" class="font-semibold text-slate-100"></span>
                        </div>
                        <div class="flex justify-between text-amber-300">
                            <span>TLC Discount</span>
                            <span id="r-descuento" class="font-semibold"></span>
                        </div>
                    </div>
                    <div class="rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-4 mt-4">
                        <div class="flex items-center justify-between text-sm font-semibold text-slate-100">
                            <span>Total Estimated Cost</span>
                            <span id="r-total" class="text-emerald-300 text-lg"></span>
                        </div>
                    </div>
                    <a href="/historial" class="mt-4 block w-full rounded-3xl bg-sky-500 px-5 py-4 text-center text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
                        View History →
                    </a>
                </div>
            </section>
        </main>
    </div>
</div>
    `;
}

export function setupDatos() {
    const fabricanteSelect = document.getElementById("fabricante");
    const montoInput = document.getElementById("monto");

    document.getElementById("btn-calcular").addEventListener("click", async () => {
        const errorEl = document.getElementById("datos-error");
        const panelVacio = document.getElementById("resultado-panel");
        const panelDetalle = document.getElementById("resultado-detalle");

        const pais_origen = sessionStorage.getItem("sim_pais_origen") || "2";
        const producto_id = sessionStorage.getItem("sim_producto_id") || "1";
        const valor_producto = parseFloat(montoInput.value);
        const fabricante_id = fabricanteSelect.value;

        if (!valor_producto || valor_producto <= 0) {
            errorEl.textContent = "Ingresa un monto válido antes de calcular.";
            errorEl.classList.remove("hidden");
            return;
        }

        errorEl.classList.add("hidden");
        sessionStorage.setItem("sim_fabricante_id", fabricante_id);

        try {
            const res = await fetch(`${API}/cotizaciones`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    cliente_id: 1,
                    producto_id: parseInt(producto_id),
                    pais_origen: parseInt(pais_origen),
                    pais_destino: 1,
                    valor_producto
                })
            });

            const json = await res.json();

            if (!json.success) {
                errorEl.textContent = json.mensaje || "Error al calcular la cotización.";
                errorEl.classList.remove("hidden");
                return;
            }

            const d = json.data;

            document.getElementById("r-subtotal").textContent = `$${d.subtotal.toFixed(2)}`;
            document.getElementById("r-impuesto").textContent = `$${d.impuesto.toFixed(2)}`;
            document.getElementById("r-flete").textContent = `$${d.valor_flete.toFixed(2)}`;
            document.getElementById("r-descuento").textContent = `-$${d.descuento_tlc.toFixed(2)}`;
            document.getElementById("r-total").textContent = `$${d.total.toFixed(2)}`;
            document.getElementById("chart-total").textContent = `$${d.total.toFixed(2)}`;

            const subtotal = Number(d.subtotal) || 0;
            const impuesto = Number(d.impuesto) || 0;
            const flete = Number(d.valor_flete) || 0;
            const descuento = Math.abs(Number(d.descuento_tlc) || 0);

            dibujarDonut(subtotal, impuesto, flete, descuento);

            panelVacio.classList.add("hidden");
            panelDetalle.classList.remove("hidden");

        } catch (err) {
            errorEl.textContent = "No se pudo conectar con el servidor. ¿Está corriendo el backend?";
            errorEl.classList.remove("hidden");
        }
    });
}

function dibujarDonut(subtotal, impuesto, flete, descuento) {
    const canvas = document.getElementById("donut-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const segmentos = [
        { valor: subtotal,  color: "#38bdf8" }, // sky  - subtotal
        { valor: impuesto,  color: "#a855f7" }, // violet - tax
        { valor: flete,     color: "#22c55e" }, // emerald - freight
        { valor: descuento, color: "#f97316" }, // orange - tlc discount
    ].filter(s => s.valor > 0);

    const total = segmentos.reduce((s, seg) => s + seg.valor, 0);
    if (total === 0) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radioExt = 95;
    const radioInt = 62;
    const gap = 0.025;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let anguloActual = -Math.PI / 2;

    segmentos.forEach(seg => {
        const proporcion = seg.valor / total;
        const anguloFin = anguloActual + proporcion * 2 * Math.PI - gap;

        ctx.beginPath();
        ctx.moveTo(cx + radioExt * Math.cos(anguloActual + gap / 2), cy + radioExt * Math.sin(anguloActual + gap / 2));
        ctx.arc(cx, cy, radioExt, anguloActual + gap / 2, anguloFin);
        ctx.arc(cx, cy, radioInt, anguloFin, anguloActual + gap / 2, true);
        ctx.closePath();
        ctx.fillStyle = seg.color;
        ctx.fill();

        anguloActual += proporcion * 2 * Math.PI;
    });

    // Círculo central oscuro
    ctx.beginPath();
    ctx.arc(cx, cy, radioInt - 2, 0, 2 * Math.PI);
    ctx.fillStyle = "#020617";
    ctx.fill();
}