/** Che cosa ha fatto l'ultima istruzione, in una frase. */
import { scritto } from './disegno.js';

const SEGNI = { add: '+', sub: '−', imul: '×', and: '&', or: '|', xor: '^', shl: '«', sal: '«', shr: '»', sar: '»' },
    PERCHE = {
        e: 'i due valori erano uguali',
        ne: 'i due valori erano diversi',
        l: 'il primo era minore',
        ge: 'il primo era maggiore o uguale',
        le: 'il primo era minore o uguale',
        g: 'il primo era maggiore',
        b: 'il primo era minore, letto senza segno',
        ae: 'il primo era maggiore o uguale, letto senza segno',
        be: 'il primo era minore o uguale, letto senza segno',
        a: 'il primo era maggiore, letto senza segno',
        s: 'il risultato era negativo',
        ns: 'il risultato era positivo o nullo'
    };
/** Il valore di un operando in uno stato già passato. */
function valore(o, p) {
    if (!o) return '';
    if (o.tipo === 'numero') return scritto(BigInt.asUintN(64, o.valore));
    if (o.tipo === 'registro') return scritto(corto(p.r[o.r], o.byte));
    if (o.tipo === 'memoria') {
        const dove = (o.base ? p.r[o.base] : 0n) + (o.indice ? p.r[o.indice] * BigInt(o.scala) : 0n) + o.scarto;
        let v = 0n;
        for (let k = (o.byte || 8) - 1; k >= 0; k--)
            v = v * 256n + BigInt(p.memoria.get(BigInt.asUintN(64, dove) + BigInt(k)) ?? 0);
        return scritto(corto(v, o.byte || 8));
    }
    return o.nome;
}
const corto = (v, byte) => BigInt.asUintN(64, BigInt.asIntN(8 * byte, v));

export function racconta(p, prima) {
    const { ist } = p;
    if (!ist) return 'La riga in evidenza è la prossima da eseguire. Vai avanti, e guarda quale registro cambia.';
    const { nome, cc, operandi } = ist,
        [a, b] = operandi,
        [scrittoA] = ist.resto.split(',').map(x => x.trim()),
        [x, y, z] = [valore(a, prima), valore(b, prima), valore(a, p)],
        accesi = Object.keys(p.f).filter(n => p.f[n]);
    if (cc && nome[0] === 'j')
        return p.preso
            ? `Il salto parte: ${PERCHE[cc]}.`
            : 'La condizione manca: il salto non parte e si prosegue in fila.';
    if (cc) return p.preso === false ? `La condizione manca: ${scrittoA} resta com’era.` : `${scrittoA} riceve ${z}.`;
    if (SEGNI[nome]) return b ? `${scrittoA} valeva ${x}: ${x} ${SEGNI[nome]} ${y} fa ${z}.` : `${scrittoA} vale ${z}.`;
    switch (nome) {
        case 'mov':
        case 'movzx':
        case 'movsx':
            return `${scrittoA} riceve ${z}.`;
        case 'lea':
            return `${scrittoA} riceve ${z}: l’indirizzo è calcolato, la memoria resta chiusa.`;
        case 'inc':
        case 'dec':
        case 'neg':
        case 'not':
            return `${scrittoA} passa da ${x} a ${z}.`;
        case 'cmp':
            return `Confronto fra ${x} e ${y}: i registri restano com’erano, segnalatori accesi: ${accesi.join(', ') || 'nessuno'}.`;
        case 'test':
            return `Prova sui bit di ${x} e ${y}: segnalatori accesi: ${accesi.join(', ') || 'nessuno'}.`;
        case 'jmp':
            return 'Salto senza condizioni.';
        case 'push':
            return `${x} va in cima alla pila, e rsp scende di 8.`;
        case 'pop':
            return `La cima della pila, ${z}, torna in ${scrittoA}, e rsp risale di 8.`;
        case 'call':
            return 'Chiamata: l’indirizzo dell’istruzione seguente va sulla pila, poi si salta alla funzione.';
        case 'ret':
            return p.prossima === null
                ? 'Ritorno a chi ha avviato il programma: fine.'
                : 'Ritorno: l’indirizzo in cima alla pila dice da dove riprendere.';
        case 'cqo':
            return 'Il segno di rax riempie rdx: il dividendo è pronto su 128 bit.';
        case 'mul':
        case 'div':
        case 'idiv':
            return `Quoziente o prodotto in rax, ${scritto(p.r.rax)}; in rdx il resto o la parte alta, ${scritto(p.r.rdx)}.`;
        case 'syscall':
            return p.servizio === 'scrivi'
                ? 'Il programma si ferma e chiede al sistema di scrivere: rax torna con il numero di byte scritti.'
                : 'Il programma chiede al sistema di finire.';
        default:
            return 'Fatto.';
    }
}
