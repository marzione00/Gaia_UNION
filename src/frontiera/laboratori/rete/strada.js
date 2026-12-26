/** La tabella di un instradatore: fra le righe che contengono l'indirizzo vince quella che fissa più bit. */
import { bitIp, instrada, numeroIp, reteDi, testoIp } from '../../sistemi.js';
import { el, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'La riga più precisa vince';
export const predefiniti = {
    ip: '10.1.37.5',
    tabella: [
        ['0.0.0.0/0', 'verso Internet'],
        ['10.0.0.0/8', 'sede'],
        ['10.1.0.0/16', 'laboratori'],
        ['10.1.32.0/20', 'aule'],
        ['192.168.0.0/16', 'ospiti']
    ]
};

export function apri(q) {
    const { conf } = q;
    let { ip } = conf;
    const avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        campo = el('input', {
            type: 'text',
            value: ip,
            inputmode: 'decimal',
            'aria-label': 'Indirizzo di destinazione',
            onchange: () => {
                const parti = campo.value.trim().split('.'),
                    buono = parti.length === 4 && parti.every(x => /^\d{1,3}$/.test(x) && Number(x) < 256);
                avviso.textContent = buono ? '' : 'Servono quattro numeri da 0 a 255, divisi da punti.';
                if (!buono) return;
                ip = testoIp(numeroIp(campo.value.trim()));
                q.mostra();
            }
        });
    q.comandi.append(el('label', { class: 'lab-campo' }, el('span', {}, 'Destinazione'), campo));
    q.aggiungi(avviso);

    function disegna() {
        const T = conf.tabella.map(([rete, via]) => ({ rete, via })),
            { adatte, scelta } = instrada(ip, T),
            bit = bitIp(numeroIp(ip)),
            w = 9.4,
            x0 = LARGO - 14 - 32 * w - 3 * 4;
        const X = k => x0 + k * w + Math.floor(k / 8) * 4;
        const riga = (b, y, L) =>
            [...b].map((v, k) =>
                sv(
                    'text',
                    {
                        x: X(k) + w / 2,
                        y,
                        class: `cifra-ip ${L === null ? '' : k < L ? (v === bit[k] ? 'uguale' : 'diversa') : 'libera'}`
                    },
                    v
                )
            );
        q.conti([
            ['righe che lo contengono', String(adatte.length)],
            ['vince', scelta === null ? 'nessuna' : `${T[scelta].rete}, ${reteDi(T[scelta].rete).L} bit fissati`],
            ['si esce', scelta === null ? 'il pacchetto si butta' : T[scelta].via]
        ]);
        return {
            figura: [
                sv('text', { x: 14, y: 30, class: 'nome-dati forte' }, ip),
                riga(bit, 30, null),
                T.map((r, k) => {
                    const y = 66 + k * 42,
                        { L, base } = reteDi(r.rete);
                    return sv(
                        'g',
                        { class: `rotta ${k === scelta ? 'vincente' : adatte.includes(k) ? 'adatta' : 'scarta'}` },
                        sv('rect', { x: 6, y: y - 18, width: LARGO - 12, height: 36, rx: 7 }),
                        sv('text', { x: 14, y: y - 2, class: 'nome-dati' }, r.rete),
                        sv('text', { x: 14, y: y + 13, class: 'nome-dati tenue' }, r.via),
                        riga(bitIp(base), y + 5, L)
                    );
                })
            ],
            alto: 60 + T.length * 42,
            bene: false,
            frase:
                scelta === null
                    ? 'Nessuna riga contiene questo indirizzo: senza una via predefinita il pacchetto si ferma qui.'
                    : adatte.length === 1
                      ? `Una sola riga contiene ${ip}: decide lei.`
                      : `Le righe che contengono ${ip} sono ${adatte.length}. Vince quella con più bit fissati, ${reteDi(T[scelta].rete).L}.`
        };
    }
    return {
        disegna,
        riparti() {
            ({ ip } = conf);
            campo.value = ip;
            avviso.textContent = '';
        },
        stato: () => ({
            ip,
            ...instrada(
                ip,
                conf.tabella.map(([rete]) => ({ rete }))
            )
        })
    };
}
