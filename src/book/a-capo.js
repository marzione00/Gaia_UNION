/** Formule più larghe della riga (3.7.0). Sul telefono una catena di uguaglianze si spezza dove la spezzerebbe chi scrive a
 * mano: prima di una relazione e, se serve ancora, fra le voci di un elenco e prima di un più o di un meno. Dove la riga è
 * abbastanza larga la formula resta com'è. Un pezzo ancora un poco largo si rimpicciolisce, e ciò che lo è molto scorre di
 * lato nel suo spazio. */

/** Dove si può andare a capo, dal taglio più naturale al meno naturale. `tieni` dice se il segno apre il pezzo seguente. */
const TAGLI = [
    { segni: new Set(['\\qquad', '\\quad']), tieni: false },
    {
        segni: new Set(
            '= < > \\approx \\simeq \\sim \\equiv \\ne \\neq \\le \\leq \\ge \\geq \\to \\gets \\leftarrow \\rightarrow \\mapsto \\Rightarrow \\Longrightarrow \\implies \\iff'.split(
                ' '
            )
        ),
        tieni: true
    },
    { segni: new Set(['\\ ']), tieni: false },
    { segni: new Set(['+', '-', '\\pm']), tieni: true, prima: '{}' }
];
const APRE = new Set(['{', '(', '[', '\\{', '\\begin', '\\left']),
    CHIUDE = new Set(['}', ')', ']', '\\}', '\\end', '\\right']);
/** Un comando, un carattere preceduto dalla barra o un carattere solo; dopo \left e \right il delimitatore viaggia insieme. */
const SEGNO = /\\(?:left|right)(?![a-zA-Z])\s*(?:\\[a-zA-Z]+|\\.|[^\\])|\\[a-zA-Z]+|\\.|[^\\]/gs;
const nome = segno => segno.match(/^\\(?:left|right)(?![a-zA-Z])/)?.[0] || segno;

/** Un pezzo senza spazi ai bordi. Lo spazio scritto con la barra se ne va intero: la barra da sola nasconderebbe il dollaro
 * che chiude la formula. */
const netto = pezzo => pezzo.replace(/^(?:\s|\\ )+|(?:\s|(?<!\\)\\ )+$/g, '');

/** Divide una formula nei punti di un taglio, lasciando intere parentesi, graffe e ambienti. */
export function pezzi(tex, taglio) {
    const { segni, tieni, prima = '' } = TAGLI[taglio],
        trovati = [''];
    let dentro = 0;
    for (const [segno] of tex.matchAll(SEGNO)) {
        const chi = nome(segno);
        if (APRE.has(chi)) dentro++;
        if (CHIUDE.has(chi)) dentro = Math.max(0, dentro - 1);
        // un segno in testa è già l'inizio di un pezzo: −1 e = B restano interi
        if (!dentro && segni.has(chi) && trovati.at(-1).replace(/\{\}/g, '').trim())
            trovati.push(tieni ? prima + segno : '');
        else trovati[trovati.length - 1] += segno;
    }
    return trovati.map(netto).filter(Boolean);
}

const larghezza = nodo => nodo.querySelector('mjx-container > svg')?.getBoundingClientRect().width || 0;

/** Un pezzo di formula che resta su una riga sola; `parte` dice a quale delle formule affiancate appartiene. */
function pezzo(tex, display, parte = 0) {
    const nodo = document.createElement('span');
    nodo.className = 'libro-pezzo';
    nodo.textContent = `$${display ? '\\displaystyle ' : ''}${tex}$`;
    return Object.assign(nodo, { tex, parte });
}

/** I pezzi raccolti per parte, con uno spazio fra l'uno e l'altro in cui la riga può finire. */
function affianca(tutti) {
    const parti = [];
    for (const p of tutti) {
        if (!parti[p.parte]) {
            parti[p.parte] = document.createElement('span');
            parti[p.parte].className = 'libro-parte';
            parti[p.parte].append(p);
        } else parti[p.parte].append(' ', p);
    }
    return parti;
}

/** Sostituisce una formula troppo larga con i suoi pezzi. `voce` è la formula come la conosce MathJax, `largo` lo spazio.
 * Restituisce i pezzi rimasti più larghi della riga. */
async function dividi(MJ, voce, largo) {
    const contenitore = voce.typesetRoot,
        unita = contenitore.closest('.libro-unita'),
        nuovo = document.createElement('span');
    nuovo.className = 'libro-a-capo' + (voce.display ? ' in-evidenza' : '');
    let tutti = [pezzo(voce.math, voce.display)];
    // il segno di interpunzione che seguiva la formula resta attaccato all'ultimo pezzo
    const segno = unita ? unita.lastChild.data || '' : '';
    (unita || contenitore).replaceWith(nuovo);
    for (let taglio = -1; taglio < TAGLI.length; taglio++) {
        const prossimi = tutti.flatMap(p => {
            if (taglio < 0 || larghezza(p) <= largo + 1) return [p];
            const divisi = pezzi(p.tex, taglio);
            return divisi.length > 1 ? divisi.map((t, k) => pezzo(t, voce.display, taglio ? p.parte : k)) : [p];
        });
        const daComporre = prossimi.filter(p => !p.querySelector('mjx-container'));
        if (!daComporre.length) continue;
        tutti = prossimi;
        nuovo.replaceChildren(...affianca(tutti));
        await MJ.typesetPromise(daComporre);
    }
    tutti.at(-1).append(segno);
    return tutti.filter(p => larghezza(p) > largo + 1);
}

/** Quanto si può rimpicciolire un pezzo restando leggibile. */
const MINIMA = 0.76;

/** Spezza le formule di `contenitori` (elementi di MathJax troppo larghi, con lo spazio che hanno). */
export async function aCapo(MJ, contenitori) {
    const voci = new Map(Array.from(MJ.startup.document.math, v => [v.typesetRoot, v]));
    for (const [contenitore, largo] of contenitori) {
        const voce = voci.get(contenitore);
        if (!voce || !contenitore.isConnected) continue;
        for (const p of await dividi(MJ, voce, largo)) {
            const scala = Math.floor((100 * largo) / larghezza(p)) / 100;
            if (scala >= MINIMA) p.style.fontSize = scala + 'em';
            else p.classList.add('libro-formula-lunga');
        }
    }
}
