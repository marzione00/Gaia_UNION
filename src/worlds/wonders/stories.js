/** The card of a rare place, worked out on the numbers of its planet. */
import { METRE } from '../explorer.js';
import { boiling, C, frost, it, LAVA_POWER, m, windName } from './kinds.js';

/** Sizes of the model of a place, chosen once so that the story and the model agree. */
export function sizes(o, r, axes) {
    switch (o.kind) {
        case 'arco':
            o.span = +(18 + r() * 16).toFixed(1);
            o.height = +(o.span * (0.55 + r() * 0.25)).toFixed(1);
            o.thick = +(3.4 + r() * 2.4).toFixed(2);
            break;
        case 'camini':
            o.count = 8 + Math.floor(r() * 7);
            o.tallest = +(9 + r() * 7).toFixed(1);
            break;
        case 'sorgente':
            o.size = +(7 + r() * 5).toFixed(1);
            break;
        case 'travertino':
            o.count = 6 + Math.floor(r() * 4);
            break;
        case 'cratere':
            o.size = +(16 + r() * 13).toFixed(1);
            o.depth = +(o.size * 0.2).toFixed(2);
            o.r = Math.ceil(o.size * 2.3);
            break;
        case 'cristalli':
            o.longest = +(5 + r() * 4.5).toFixed(1);
            break;
        case 'penitenti':
            o.tallest = +(2 + r() * 1.5).toFixed(2);
            break;
        case 'ragni':
            o.count = 3 + Math.floor(r() * 4);
            o.widest = +(12 + r() * 8).toFixed(1);
            break;
        case 'stromatoliti':
            o.count = 24 + Math.floor(r() * 18);
            o.tallest = +(0.9 + r() * 0.5).toFixed(2);
            break;
        case 'poligoni':
            o.size = 24;
            o.cell = +(1.1 + r() * 0.5).toFixed(2);
            break;
        case 'inselberg':
            o.long = +(42 + r() * 26).toFixed(1);
            o.wide = +(o.long * (0.5 + r() * 0.18)).toFixed(1);
            o.height = +(22 + r() * 16).toFixed(1);
            o.r = Math.ceil(o.long * 1.45 + 6);
            break;
        case 'masso':
            o.boulder = [+(2 + r() * 0.9).toFixed(2), +(1.5 + r() * 0.8).toFixed(2), +(1.8 + r() * 0.9).toFixed(2)];
            o.stand = +(1.3 + r() * 0.9).toFixed(2);
            break;
        case 'fossili':
            o.count = 6 + Math.floor(r() * 5);
            o.longest = +(9 + r() * 5).toFixed(1);
            break;
        case 'lava':
            o.size = +(13 + r() * 5).toFixed(1);
            o.depth = +(7 + r() * 3).toFixed(1);
            break;
        case 'seracchi':
            o.count = 6 + Math.floor(r() * 6);
            o.tallest = +(6 + r() * 4.5).toFixed(1);
            break;
        case 'barcane': {
            o.count = 4 + Math.floor(r() * 3);
            o.highest = +(4 + r() * 1.8).toFixed(2);
            o.lowest = +(1.6 + r() * 0.6).toFixed(2);
            o.from = Math.floor(r() * 360);
            const a = (o.from * Math.PI) / 180,
                f = [
                    axes.north[0] * Math.cos(a) + axes.east[0] * Math.sin(a),
                    axes.north[1] * Math.cos(a) + axes.east[1] * Math.sin(a)
                ];
            o.wind = [+(-f[0]).toFixed(4), +(-f[1]).toFixed(4)];
            break;
        }
    }
}

/** Story of a place: three or four sentences with the numbers of the planet. */
export function storyOf(o, p, g, s, axes, plants) {
    const gr = g.gravity,
        P = it(p.pressure, p.pressure < 0.1 ? 3 : 2),
        T = it(C(p.ts), 0),
        arctic = g.family === 'arctic';
    switch (o.kind) {
        case 'arco': {
            const by =
                p.pressure >= 0.3
                    ? 'dall’acqua e dal vento'
                    : p.pressure >= 0.01
                      ? 'dal vento carico di sabbia'
                      : 'dalle escursioni di temperatura fra il giorno e la notte, che spaccano la roccia';
            return [
                `Arco di roccia largo ${m(o.span)} m e alto ${m(o.height)} m, scavato ${by} in uno strato tenero sotto uno più resistente.`,
                'Sotto il proprio peso la roccia dell’arco è compressa lungo la curva, come i conci di un arco di pietra, e resiste finché la forma segue la linea delle spinte.',
                Math.abs(gr - 1) < 0.05
                    ? `Lo sforzo dovuto al peso cresce con la densità della roccia, con la gravità e con le dimensioni: con ${it(gr, 2)} g un arco della stessa roccia e della stessa forma può avere quasi le dimensioni di uno terrestre.`
                    : gr < 1
                      ? `Lo sforzo dovuto al peso cresce con la densità della roccia, con la gravità e con le dimensioni: con ${it(gr, 2)} g un arco della stessa roccia e della stessa forma può essere ${it(1 / gr, 2)} volte più grande di uno terrestre prima di cedere.`
                      : `Lo sforzo dovuto al peso cresce con la densità della roccia, con la gravità e con le dimensioni: con ${it(gr, 2)} g un arco della stessa roccia e della stessa forma deve essere ${it(gr, 2)} volte più piccolo di uno terrestre per reggersi.`
            ];
        }
        case 'camini':
            return [
                `${o.count} pinnacoli di roccia tenera, alti fino a ${m(o.tallest)} m, ciascuno protetto da un cappello di roccia più dura.`,
                'Dove il cappello resiste, la colonna sotto resta in piedi; dove cade, la colonna si consuma in fretta e diventa un cono di detriti.',
                p.ts > 245 && p.ts < 300 && p.pressure >= 0.1
                    ? `Con una temperatura media di ${T} °C il gelo e il disgelo dell’acqua nelle fessure allargano le fratture: l’acqua che gela aumenta di volume di circa il 9 %.`
                    : 'Il vento carico di sabbia consuma soprattutto la parte bassa delle colonne, dove i granelli rimbalzano più spesso, e molti pinnacoli si assottigliano alla base.'
            ];
        case 'sorgente':
            return [
                `Sorgente d’acqua calda larga ${m(o.size * 2)} m, al centro di una conca di depositi minerali.`,
                `Con ${P} bar l’acqua bolle a ${it(boiling(p.pressure), 0)} °C: la temperatura di ebollizione cresce con la pressione, secondo la relazione di Clausius e Clapeyron. Al centro l’acqua arriva vicina all’ebollizione e si raffredda verso il bordo, dove l’aria ha in media ${T} °C.`,
                'Gli anelli di colore sono tappeti di microrganismi diversi, ciascuno adatto a un intervallo di temperatura; sulla Terra nessun organismo fotosintetico vive sopra i 73 °C circa, e il centro resta azzurro.'
            ];
        case 'travertino':
            return [
                `${o.count} vasche di travertino a gradini, scese una dall’altra lungo il pendio.`,
                'L’acqua sotterranea, ricca di anidride carbonica, scioglie il calcare; quando sgorga perde CO₂ e il carbonato di calcio precipita: Ca²⁺ + 2 HCO₃⁻ → CaCO₃ + CO₂ + H₂O.',
                'Il deposito cresce più in fretta sui bordi, dove l’acqua scorre veloce e perde più gas: le vasche si alzano e restano piene.'
            ];
        case 'cratere': {
            const E = 0.5 * p.escape ** 2;
            return [
                `Cratere largo ${m(o.size * 2)} m e profondo ${m(o.depth)} m, con il bordo ancora netto, segno che è recente.`,
                `Un corpo che arriva da lontano colpisce il pianeta almeno alla velocità di fuga, ${it(p.escape, 1)} km/s: ogni chilogrammo porta un’energia cinetica di ${it(E, 0)} MJ, ${it(E / 4.184, 0)} volte quella liberata da un chilogrammo di tritolo.`,
                `L’impatto scava una cavità circa venti volte più larga del corpo, che misurava quindi intorno a ${m((o.size * 2) / 20, 1)} m; frammenti di ferro e nichel sono sparsi sul bordo.`,
                p.pressure >= 0.1
                    ? `L’atmosfera, con ${P} bar, frena e consuma i corpi più piccoli, e arrivano al suolo soltanto i più grandi.`
                    : 'Senza un’atmosfera densa che li freni, anche i corpi piccoli arrivano al suolo.'
            ];
        }
        case 'cristalli':
            return [
                `Cristalli di gesso lunghi fino a ${m(o.longest)} m, affiorati quando l’erosione ha aperto la cavità dove sono cresciuti.`,
                'Sono cresciuti per centinaia di migliaia di anni in acqua satura di solfato di calcio, a temperatura quasi costante: sotto i 58 °C circa il gesso, CaSO₄·2H₂O, è più stabile dell’anidrite, che si scioglie lentamente e cede il solfato ai cristalli.',
                'Le facce piane seguono i piani del reticolo degli atomi, e ogni cristallo cresce più in fretta lungo una direzione.',
                p.pressure >= 0.3 && p.ts > 273
                    ? 'All’aperto la pioggia li consuma: il gesso si scioglie in acqua, circa 2,4 g per litro.'
                    : `All’aperto, con ${P} bar e ${T} °C, si consumano molto lentamente.`
            ];
        case 'penitenti': {
            const e = 90 - (Math.abs(axes.lat) * 180) / Math.PI,
                toward = axes.noon[0] * axes.north[0] + axes.noon[1] * axes.north[1] > 0 ? 'nord' : 'sud';
            return [
                `Lame di neve e ghiaccio alte fino a ${m(o.tallest, 1)} m, in file da est a ovest e inclinate verso la stella di mezzogiorno, alta ${it(e, 0)}° sull’orizzonte verso ${toward}.`,
                `Si formano dove l’aria è fredda e secca, qui in media ${T} °C: il ghiaccio passa direttamente a vapore, e nelle cavità fra le lame la luce riflessa si concentra e scava più in fretta che sulle creste.`,
                'Sulla Terra i penitenti crescono sulle Ande sopra i 4000 m; le immagini della sonda New Horizons fanno pensare a lame simili, alte centinaia di metri, su Plutone.'
            ];
        }
        case 'ragni':
            return [
                `${o.count} ragnatele di canali scuri, larghe fino a ${m(o.widest)} m, che si diramano a raggiera da un punto centrale.`,
                'In primavera la luce della stella attraversa una lastra trasparente di ghiaccio di anidride carbonica e scalda il suolo sotto: il ghiaccio sublima dalla base, il gas in pressione rompe la lastra ed esce in getti che portano in superficie polvere scura.',
                `Se l’aria è fatta soprattutto di anidride carbonica, come su Marte, con ${P} bar questa gela a ${it(frost(p.pressure), 0)} °C; la temperatura media qui è di ${T} °C.`,
                'Su Marte canali di questo tipo si osservano vicino al polo sud, dove ogni inverno si deposita ghiaccio di anidride carbonica.'
            ];
        case 'stromatoliti':
            return [
                `${o.count} cupole stratificate alte fino a ${m(o.tallest, 1)} m lungo la riva, in parte sommerse.`,
                'Le costruiscono tappeti di microrganismi fotosintetici: crescono verso la luce, intrappolano granuli di sedimento e fanno precipitare carbonato, uno strato sottile sopra l’altro.',
                'Sulla Terra le stromatoliti più antiche hanno circa 3,4 miliardi di anni e sono fra le prime tracce della vita; i cianobatteri che le costruiscono liberano ossigeno, e organismi simili hanno riempito di ossigeno l’atmosfera terrestre circa 2,4 miliardi di anni fa.'
            ];
        case 'poligoni':
            return [
                `Crosta di sale divisa in poligoni larghi circa ${m(o.cell, 1)} m, con i bordi rialzati a cresta.`,
                'Sotto la crosta c’è acqua salata: in superficie evapora e diventa più densa, scende in lame sottili e risale altrove, in celle di convezione che depositano più sale lungo i bordi.',
                `I poligoni si formano dove l’acqua di falda resta vicina alla superficie e l’evaporazione è forte; qui il flusso della stella è ${it(p.flux, 2)} volte quello che la Terra riceve dal Sole.`
            ];
        case 'inselberg': {
            const MPa = (2700 * 9.80665 * gr * o.height) / METRE / 1e6;
            return [
                `Monolite di granito alto ${m(o.height)} m e lungo ${m(o.long * 2)} m, rimasto in piedi mentre l’erosione asportava le rocce intorno, più fratturate.`,
                `Alla base la roccia sostiene il peso della colonna sovrastante: con una densità di 2700 kg/m³ e una gravità di ${it(gr, 2)} g la pressione è ρgh = ${it(MPa, 1)} MPa.`,
                'Liberato dal peso delle rocce erose, il granito si espande appena e si stacca in lastre curve parallele alla superficie, come gli strati di una cipolla.'
            ];
        }
        case 'masso': {
            const [a, b, c] = o.boulder,
                t = (((4 / 3) * Math.PI * a * b * c) / METRE ** 3) * 2.7,
                kN = t * 9.80665 * gr;
            const glacial = arctic || ['morene', 'ghiacciaio', 'nevaio', 'tundra'].includes(o.biome);
            return [
                glacial
                    ? `Masso erratico di circa ${it(t, t >= 100 ? 0 : 1)} t, portato qui da un ghiacciaio e rimasto in bilico su una roccia più piccola quando il ghiaccio si è ritirato.`
                    : p.pressure >= 0.01
                      ? `Masso di circa ${it(t, t >= 100 ? 0 : 1)} t in bilico su un piedistallo che il vento carico di sabbia ha consumato più in basso, dove i granelli rimbalzano più spesso.`
                      : `Masso di circa ${it(t, t >= 100 ? 0 : 1)} t rimasto in bilico su una roccia più stretta, dopo che l’erosione ha asportato il terreno intorno.`,
                `Resta in equilibrio finché la verticale del suo baricentro cade dentro l’appoggio. La gravità, ${it(gr, 2)} g, fissa il suo peso, ${it(kN, 0)} kN, e lascia invariata la condizione di equilibrio.`,
                'Un terremoto con accelerazioni pari a una frazione apprezzabile di g lo farebbe cadere: per questo i geologi usano le rocce in bilico per stimare quanto forte ha tremato il terreno nelle ultime migliaia di anni.'
            ];
        }
        case 'fossili': {
            const plant = plants[o.seed % plants.length];
            return [
                `${o.count} tronchi pietrificati, il più lungo di ${m(o.longest)} m, spezzati in sezioni dalle fratture della pietra.`,
                `Il legno, sepolto in fretta da ${g.family === 'volcanic' || o.biome === 'cenere' || o.biome === 'foresta-cenere' ? 'cenere vulcanica' : 'fango'}, è stato attraversato da acqua ricca di silice, che ha sostituito la materia organica cellula per cellula: la forma degli anelli resta, il materiale è quarzo.`,
                'Il rosso e il giallo vengono dagli ossidi di ferro, il viola e il nero dagli ossidi di manganese.',
                `Erano forse antenati di ${plant.name}, che cresce ancora sul pianeta.`
            ];
        }
        case 'lava': {
            const star = p.flux * 1361;
            return [
                `Lago di lava largo ${m(o.size * 2)} m sul fondo di un cratere a pozzo profondo ${m(o.depth)} m.`,
                'La superficie si raffredda in placche di crosta scura; la convezione della lava sottostante le spinge, le spezza e le fa sprofondare, e nelle fratture la lava resta incandescente.',
                `A circa 1130 °C un metro quadrato di lava scoperta irradia σT⁴ ≈ ${it(LAVA_POWER / 1000, 0)} kW, ${it(LAVA_POWER / star, 0)} volte la luce che la stella porta su un metro quadrato del pianeta.`,
                'Un lago di lava resta liquido per anni soltanto se il magma continua a salire e a ridiscendere nel condotto.'
            ];
        }
        case 'seracchi':
            return [
                `${o.count} seracchi alti fino a ${m(o.tallest)} m: torri e blocchi di ghiaccio staccati dove il ghiacciaio scende su un gradino della roccia e si frattura.`,
                'Il ghiaccio compatto e senza bolle d’aria è azzurro: l’acqua assorbe un poco la luce rossa, e attraverso qualche metro di ghiaccio resta soprattutto la luce blu.',
                `Con una temperatura media di ${T} °C il ghiaccio scorre lentamente sotto il proprio peso, come un fluido molto viscoso, e i seracchi crollano e si riformano.`
            ];
        case 'barcane': {
            const to = windName(o.from + 180);
            return [
                `${o.count} dune a mezzaluna, alte da ${m(o.lowest, 1)} a ${m(o.highest, 1)} m, con le corna rivolte verso ${to}: il vento dominante soffia da ${windName(o.from)}.`,
                'Le barcane si formano dove il vento soffia quasi sempre dalla stessa direzione e la sabbia è poca; il fianco esposto al vento è dolce, quello opposto ripido, vicino all’angolo di riposo della sabbia, circa 33°.',
                `Le dune piccole avanzano più in fretta: la portata di sabbia sulla cresta è simile per tutte, e per avanzare di un metro una duna alta deve spostare più sabbia. La velocità è inversamente proporzionale all’altezza, e la duna più bassa corre ${it(o.highest / o.lowest, 1)} volte più della più alta.`
            ];
        }
    }
    return [];
}
