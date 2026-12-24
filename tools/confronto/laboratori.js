/** Gira nella pagina (la carica laboratori.py): apre un laboratorio della frontiera, ne preme ogni comando e ne riporta il
 * contenuto dopo ogni gesto. Il tempo lo fa scorrere la prova, così animazioni e attese durano sempre uguale. */

const GESTI_AL_MASSIMO = 90;

let ora = 0,
    attese = [],
    ultimo = 1,
    seme = 1;

/** Sostituisce orologio, attese, animazioni e caso con versioni ferme, guidate da `scorri`. */
function fermaIlTempo() {
    const attendi = (f, dopo) => {
        attese.push({ id: ultimo, quando: ora + dopo, f });
        return ultimo++;
    };
    const annulla = id => (attese = attese.filter(a => a.id !== id));
    globalThis.setTimeout = (f, dopo = 0, ...a) => attendi(() => f(...a), dopo);
    globalThis.setInterval = (f, dopo = 0) => {
        const id = ultimo++;
        const ripeti = () => {
            f();
            attese.push({ id, quando: ora + dopo, f: ripeti });
        };
        attese.push({ id, quando: ora + dopo, f: ripeti });
        return id;
    };
    globalThis.requestAnimationFrame = f => attendi(() => f(ora), 16);
    globalThis.clearTimeout = globalThis.clearInterval = globalThis.cancelAnimationFrame = annulla;
    performance.now = Date.now = () => ora;
    Math.random = () => {
        seme = (seme * 48271) % 2147483647;
        return seme / 2147483647;
    };
}

/** Lascia lavorare le promesse già pronte, senza usare le attese che la prova tiene ferme. */
async function respira() {
    for (let k = 0; k < 6; k++)
        await new Promise(pronto => {
            const canale = new MessageChannel();
            canale.port1.onmessage = pronto;
            canale.port2.postMessage(0);
        });
}

async function scorri(ms) {
    const fine = ora + ms;
    for (let k = 0; k < 400; k++) {
        attese.sort((a, b) => a.quando - b.quando);
        if (!attese.length || attese[0].quando > fine) break;
        const prossima = attese.shift();
        ora = Math.max(ora, prossima.quando);
        prossima.f();
    }
    ora = fine;
    await respira();
}

/** Prova di un laboratorio con le sue opzioni: restituisce una fotografia per ogni gesto. */
async function prova(apri, nome, opzioni) {
    const radice = document.createElement('div'),
        chi = `${nome} ${JSON.stringify(opzioni)}`,
        fotografie = [];
    radice.style.width = '760px';
    document.body.append(radice);
    ora = 0;
    seme = 1;
    attese = [];
    const lab = await apri(radice, nome, structuredClone(opzioni));

    const fotografa = async (gesto, ms = 40) => {
        await scorri(ms);
        const campi = [...radice.querySelectorAll('input,select')].map(i => i.value + i.checked).join('|'),
            stato = JSON.stringify(lab?.stato?.() ?? null),
            attivo = document.activeElement?.className || '';
        fotografie.push([chi, gesto, [radice.innerHTML, campi, stato, attivo].join('\n')]);
    };
    const invia = (e, evento) => e.dispatchEvent(evento),
        bubbles = true;

    async function scegli(e, gesto, tutte) {
        const valori = [...e.options].map(o => o.value);
        for (const valore of tutte ? valori : valori.slice(1, 2)) {
            e.value = valore;
            invia(e, new Event('change', { bubbles }));
            await fotografa(`${gesto} = ${valore}`);
        }
    }

    async function scrivi(e, gesto, quote) {
        if (e.type === 'checkbox') {
            e.click();
            return;
        }
        const da = Number(e.min || 0),
            a = Number(e.max || 1);
        for (const quota of quote) {
            e.value = ['range', 'number'].includes(e.type) ? da + Math.round((a - da) * quota) : 'ab01';
            invia(e, new Event('input', { bubbles }));
            invia(e, new Event('change', { bubbles }));
            await fotografa(`${gesto} a ${quota}`);
        }
    }

    async function premi(e, gesto, attesa, tasti) {
        invia(e, new MouseEvent('click', { bubbles }));
        await fotografa(`${gesto} premuto`, attesa);
        if (e.tabIndex < 0) return;
        for (const key of tasti) {
            invia(e, new KeyboardEvent('keydown', { key, bubbles }));
            await fotografa(`${gesto} tasto ${key}`);
        }
    }

    async function trascina(svg, x, y) {
        const r = svg.getBoundingClientRect(),
            clientY = r.top + r.height * y;
        for (const [tipo, dx] of Object.entries({ pointerdown: 0, pointermove: 20, pointerup: 20 })) {
            const clientX = r.left + r.width * x + dx,
                sotto = document.elementFromPoint(clientX, clientY) || svg;
            invia(
                sotto,
                new PointerEvent(tipo, { bubbles, pointerId: 1, clientX, clientY, buttons: 1, isPrimary: true })
            );
        }
        await fotografa(`trascinato da ${x}, ${y}`);
    }

    await fotografa('apertura', 2000);
    const comandi = () => [...radice.querySelectorAll('button,select,input,summary,[tabindex],[role=button],td,th,g')];
    // Due giri: il primo in ordine e per intero, il secondo a salti, per mescolare gli stati.
    const giri = [
        { salto: 1, attesa: 40, quote: [0, 0.33, 1], tasti: ['ArrowLeft', 'ArrowUp', ' '], tutte: true },
        { salto: 7, attesa: 900, quote: [0.2], tasti: ['ArrowRight', 'Enter'], tutte: false }
    ];
    const quanti = Math.min(comandi().length + 10, GESTI_AL_MASSIMO);
    for (const { salto, attesa, quote, tasti, tutte } of giri)
        for (let i = 0; i < quanti; i++) {
            const tutti = comandi(),
                e = tutti[(i * salto) % tutti.length];
            if (!e) continue;
            const gesto = `${i} ${e.tagName} ${(e.getAttribute('aria-label') || e.textContent || '').slice(0, 30)}`;
            if (e.tagName === 'SELECT') await scegli(e, gesto, tutte);
            else if (e.tagName === 'INPUT') await scrivi(e, gesto, quote);
            else await premi(e, gesto, attesa, tasti);
        }
    for (const svg of [...radice.querySelectorAll('svg')].slice(0, 6)) {
        await trascina(svg, 0.3, 0.4);
        await trascina(svg, 0.7, 0.2);
        await trascina(svg, 0.55, 0.8);
    }
    lab?.ruota?.(33);
    await fotografa('ruotato');
    await fotografa('fine', 5000);
    lab?.chiudi?.();
    radice.remove();
    return fotografie;
}

/** Tutte le configurazioni: coppie [nome del laboratorio, opzioni]. */
export async function registra(configurazioni) {
    fermaIlTempo();
    const { loadMathJax } = await import('/src/book/reader.js'),
        { apriLaboratorio } = await import('/src/frontiera/laboratori/indice.js');
    await loadMathJax();
    const fotografie = [];
    for (const [nome, opzioni] of configurazioni) fotografie.push(...(await prova(apriLaboratorio, nome, opzioni)));
    return fotografie;
}
