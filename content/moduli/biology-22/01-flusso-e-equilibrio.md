---
id: m01
titolo: Il flusso di una stella e la temperatura di equilibrio
sottotitolo: Dalla luminosità al bilancio radiativo di un pianeta
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: luminosità; flusso stellare; legge dell'inverso del quadrato; albedo; temperatura di equilibrio; legge di Stefan e Boltzmann; bilancio radiativo
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; quaderno della zona di {{colonia}}; Libro della galassia, capitolo «La zona abitabile», sezione Il flusso di una stella
c-gr: g/9.81
c-fluxp: 100*flux
c-albp: 100*albedo
---

{{colonia}} misura ogni giorno il flusso che arriva dal cielo e la radiazione che il suolo rinvia, perché da quelle due grandezze dipende tutto il resto del quaderno della zona.

## Dalla luminosità al flusso {#flusso}

| Grandezza | Definizione | Unità |
|---|---|---|
| luminosità | potenza totale emessa dalla stella | watt |
| flusso | potenza per unità di superficie perpendicolare ai raggi | watt al metro quadrato |
| relazione | $S=L/(4\pi d^2)$ | non applicabile |
| forma in unità terrestri | $S/S_\oplus=L/d^2$, con $L$ in luminosità solari e $d$ in unità astronomiche | non applicabile |

La quarta riga è la forma che il programma usa nei conti, perché elimina le costanti e lascia due numeri già noti dalla carta del pianeta.

| Grandezza di {{pianeta}} | Valore |
|---|---|
| luminosità di {{stella}} | {{Lstar|2}} luminosità solari |
| distanza orbitale | {{a|3}} unità astronomiche |
| flusso calcolato | {{S|0}} watt al metro quadrato |
| rapporto con il flusso terrestre | {{fluxp|0}} per cento |

La terza riga discende dalle due precedenti attraverso la legge in unità terrestri, e coincide con il valore misurato dalla stazione radiometrica entro il due per cento.

## La legge dell'inverso del quadrato {#inverso}

| Distanza | Flusso in unità terrestri |
|---|---|
| 1,0 unità astronomiche | 12,30 |
| 2,0 | 3,076 |
| {{a|3}} | {{flux|3}} |
| 4,0 | 0,769 |
| 6,0 | 0,342 |

Le cinque righe mostrano la caduta con il quadrato della distanza, e il quaderno della zona annota che raddoppiare la distanza riduce il flusso a un quarto invece che a metà.

| Osservazione | Conseguenza |
|---|---|
| il flusso dipende dal quadrato della distanza | una fascia di orbite larga in distanza è stretta in flusso |
| il flusso dipende linearmente dalla luminosità | una stella dodici volte più luminosa sposta la fascia di un fattore 3,5 in distanza |
| la fascia si sposta come la radice della luminosità | $d\propto\sqrt L$ |

La terza riga è la relazione che il programma usa per collocare la zona abitabile di una stella qualunque, perché richiede la sola luminosità.

## Il bilancio radiativo {#bilancio}

| Termine | Espressione | Significato |
|---|---|---|
| energia intercettata | $\pi R^2 S$ | il pianeta intercetta un disco invece di una sfera |
| energia assorbita | $\pi R^2(1-A)S$ | la frazione riflessa non scalda |
| energia emessa | $4\pi R^2\sigma T^4$ | l'emissione avviene da tutta la superficie |
| condizione di equilibrio | le due si eguagliano | non applicabile |

La prima riga e la terza contengono il fattore quattro che compare nella formula finale, perché il pianeta raccoglie su un disco e irraggia da una sfera.

| Passaggio | Risultato |
|---|---|
| uguaglianza dei due termini | $\pi R^2(1-A)S=4\pi R^2\sigma T^4$ |
| semplificazione del raggio | il risultato non dipende dalle dimensioni del pianeta |
| soluzione | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |

La seconda riga è la proprietà che rende la formula utile: un pianeta grande e uno piccolo alla stessa distanza, con lo stesso albedo, hanno la stessa temperatura di equilibrio.

::: figura libro-bilancio
{"w":760,"h":290,"items":[{"t":"arrow","p":[60,90,377.9,90],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,120,350.8,120],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,150,344.0,150],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,180,350.8,180],"c":"force","w":2,"head":8},{"t":"arrow","p":[60,210,377.9,210],"c":"force","w":2,"head":8},{"t":"text","p":[60,72],"s":"luce della stella, flusso S","c":"force","size":12,"a":"start"},{"t":"circle","p":[420,150,70],"c":"body"},{"t":"line","p":[420,80,420,220],"c":"ax","w":1.4,"dash":true},{"t":"text","p":[420,242],"s":"sezione πR²","c":"ax","size":11},{"t":"arrow","p":[358,110,290,55],"c":"muted","w":1.8,"head":7},{"t":"text","p":[286,50],"s":"riflessa: frazione A","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[406.8,75.2,399.9,35.8],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[458.0,84.2,478.0,49.5],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[491.4,124.0,529.0,110.3],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[491.4,176.0,529.0,189.7],"c":"force4","w":1.8,"head":7},{"t":"arrow","p":[458.0,215.8,478.0,250.5],"c":"force4","w":1.8,"head":7},{"t":"text","p":[550,70],"s":"infrarosso emesso","c":"force4","size":12,"a":"start"},{"t":"text","p":[550,86],"s":"da tutta la superficie, 4πR²","c":"force4","size":11,"a":"start"}]}
---
Bilancio energetico di un pianeta. La luce della stella è intercettata da un disco di area $\pi R^2$, e una frazione $A$ viene riflessa; la radiazione infrarossa è emessa da tutta la sfera, di area $4\pi R^2$. Il fattore quattro fra le due aree compare nella formula della temperatura di equilibrio.
:::

## Il conto per {{pianeta}} {#conto}

| Grandezza | Valore |
|---|---|
| flusso | {{S|0}} watt al metro quadrato |
| albedo | {{albp|1}} per cento |
| frazione assorbita | {{albedo|4}} sottratta a uno, cioè 0,7604 |
| costante di Stefan e Boltzmann | 5,670×10⁻⁸ watt al metro quadrato per kelvin alla quarta |
| temperatura di equilibrio | {{Teq|2}} kelvin |
| in gradi | 45,04 |

L'ultima riga va confrontata con la temperatura media superficiale di {{Tc|1}} gradi, e la differenza di 2,84 gradi misura l'intero effetto serra dell'atmosfera locale.

| Confronto con la Terra | {{pianeta}} | Terra |
|---|---|---|
| flusso | {{S|0}} watt al metro quadrato | 1 361 |
| albedo | {{albp|1}} per cento | 29 |
| temperatura di equilibrio | 45,04 gradi | meno 17,7 |
| temperatura superficiale | {{Tc|1}} | 15 |
| effetto serra | 2,84 gradi | 32,7 |

L'ultima riga mostra una differenza di un fattore dodici, e il quaderno della zona la attribuisce interamente alla pressione atmosferica, che su {{pianeta}} vale {{pBar|3}} bar contro poco più di uno sulla Terra.

## Perché la misura conta {#misura}

| Grandezza misurata | Strumento | Incertezza |
|---|---|---|
| flusso in arrivo | radiometro a cavità | 2 per cento |
| radiazione riflessa | albedometro | 4 per cento |
| temperatura superficiale | rete di sonde | 0,3 gradi |
| temperatura di equilibrio calcolata | dalle prime due | 1,1 gradi |

L'ultima riga discende dalle due precedenti attraverso la formula, e l'incertezza si attenua perché la temperatura dipende dalla radice quarta del flusso.

| Grandezza | Incertezza relativa sul flusso | Sulla temperatura |
|---|---|---|
| 2 per cento | 2 | 0,5 |
| 4 | 4 | 1,0 |
| 10 | 10 | 2,4 |

La terza riga mostra l'attenuazione: un errore del dieci per cento sul flusso produce meno del due e mezzo per cento sulla temperatura, perché la radice quarta divide l'errore relativo per quattro.

Thalberg annota nel quaderno della zona che questa attenuazione è il motivo per cui la temperatura di equilibrio è una grandezza robusta, e che l'albedo resta l'ingresso meno sicuro del conto.

## L'albedo come ingresso del conto {#albedo}

| Superficie | Albedo |
|---|---|
| basalto scuro dell'altopiano | 0,09 |
| polvere chiara delle barcane | 0,31 |
| croste di solfato | 0,44 |
| ghiaccio stagionale dei poli | 0,58 |
| media del pianeta | {{albedo|4}} |

L'ultima riga è la media pesata sulle estensioni, e il quaderno della zona annota che la sua incertezza del quattro per cento proviene dalla copertura parziale delle misure invece che dallo strumento.

| Grandezza | Albedo 0,24 | Albedo 0,29, come la Terra | Albedo 0,40 |
|---|---|---|---|
| frazione assorbita | 0,760 | 0,710 | 0,600 |
| temperatura di equilibrio | 318,2 kelvin | 312,8 | 299,9 |
| in gradi | 45,0 | 39,6 | 26,7 |

Le tre colonne mostrano quanto l'albedo conti: portarlo da 0,24 a 0,40 abbasserebbe la temperatura di equilibrio di diciotto gradi, e questa è la grandezza che il programma considera il principale margine di intervento su un pianeta.

## Il giorno e la notte {#giorno}

| Grandezza | Valore |
|---|---|
| durata del giorno | {{dayH|1}} ore |
| escursione termica misurata all'equatore | 71 gradi |
| temperatura massima diurna | 84 gradi |
| temperatura minima notturna | 13 |

La seconda riga eccede di molto quella terrestre, perché l'atmosfera di {{pBar|3}} bar trasporta e trattiene pochissimo calore, e la temperatura media di {{Tc|1}} gradi è una media fra estremi lontani.

| Conseguenza | Contenuto |
|---|---|
| la temperatura di equilibrio descrive la media | sì |
| descrive le condizioni istantanee | no |
| l'acqua liquida richiede anche la pressione | sì, assente qui |

L'ultima riga chiude il modulo: anche dove la media rientra nell'intervallo dell'acqua liquida, la pressione locale la esclude.

## Dalla temperatura di equilibrio all'acqua liquida {#acqua}

| Condizione per l'acqua liquida | Su {{pianeta}} |
|---|---|
| temperatura fra il punto di fusione e quello di ebollizione | soddisfatta in media |
| pressione sopra il punto triplo, cioè 6,1 millibar | soddisfatta di poco, a {{pPa|0}} pascal |
| pressione sufficiente a contenere l'evaporazione | non soddisfatta |
| acqua presente | soltanto nei contenitori della colonia |

La terza riga è la condizione che il pianeta manca: a quarantotto gradi la tensione di vapore dell'acqua vale 112 millibar, dodici volte la pressione atmosferica locale, quindi ogni specchio d'acqua esposto bolle.

| Temperatura | Tensione di vapore dell'acqua | Confronto con {{pBar|3}} bar |
|---|---|---|
| 0 gradi | 6,1 millibar | inferiore |
| 20 | 23,3 | superiore |
| 48 | 111 | superiore di dodici volte |
| 84 | 564 | superiore di sessantatré volte |

La prima riga è l'unica in cui la pressione locale basterebbe, e corrisponde a una temperatura che su {{pianeta}} si raggiunge solo ai poli nella stagione fredda.

## Che cosa la colonia misura e perché {#perche}

| Misura | Uso immediato | Uso per il catalogo |
|---|---|---|
| flusso | dimensionamento delle schermature | verifica della luminosità stellare |
| albedo | bilancio termico degli edifici | voce dell'archivio del settore |
| temperatura del suolo | programmazione delle uscite | confronto con il calcolo |
| radiazione infrarossa | emissività dell'atmosfera | confronto con altri pianeti sottili |

L'ultima riga è il contributo che il programma considera più originale, perché i pianeti con atmosfera di pochi millibar sono rari nell'archivio e i loro bilanci radiativi si leggono senza correzioni.

## Le tre grandezze e le loro fonti {#fonti-dati}

| Grandezza | Da dove viene | Incertezza |
|---|---|---|
| luminosità di {{stella}} | catalogo del settore, da parallasse e fotometria | 3 per cento |
| distanza orbitale | elementi orbitali del pianeta | 0,1 per cento |
| albedo | misure locali e orbitali | 4 per cento |
| flusso calcolato | dalle prime due | 3 per cento |
| temperatura di equilibrio | da flusso e albedo | 1,1 gradi |

La prima riga porta l'incertezza dominante sul flusso, e il programma la considera irriducibile con gli strumenti locali, perché dipende dalla distanza della stella invece che da una misura eseguibile dal pianeta.

| Verifica indipendente del flusso | Valore | Scarto dal calcolo |
|---|---|---|
| radiometro a cavità della stazione | 3 010 watt al metro quadrato a mezzogiorno | non confrontabile direttamente |
| corretto per l'angolo zenitale e per l'atmosfera | 3 062 | 0,2 per cento |
| valore calcolato dalla luminosità | {{S|0}} | riferimento |

La seconda riga chiude il confronto, e lo scarto dello 0,2 per cento è molto inferiore all'incertezza del tre per cento sulla luminosità: la misura locale è quindi più precisa del catalogo e il programma la propone come correzione della voce stellare.

## Le superfici del pianeta {#superfici}

| Classe di superficie | Estensione | Albedo | Contributo alla media |
|---|---|---|---|
| basalto scuro | 0,41 | 0,09 | 0,037 |
| polvere chiara e barcane | 0,29 | 0,31 | 0,090 |
| croste di solfato | 0,21 | 0,44 | 0,092 |
| ghiaccio stagionale | 0,09 | 0,58 | 0,052 |

La somma dell'ultima colonna vale 0,271, superiore all'albedo medio misurato di {{albedo|4}}, e la differenza deriva dalla geometria: le superfici chiare si concentrano alle alte latitudini, dove l'incidenza obliqua riduce il peso nel bilancio globale.

| Correzione | Entità |
|---|---|
| media aritmetica pesata sulle estensioni | 0,271 |
| media pesata sull'insolazione | 0,240 |
| differenza | 0,031 |

L'ultima riga vale il tredici per cento, e il quaderno della zona prescrive per questo motivo di pesare le superfici sull'insolazione invece che sull'area.

## Domande {#esercizi}

::: esercizio Il flusso locale [base]
Calcola il flusso su {{pianeta}} dalla luminosità di {{stella}} e dalla distanza orbitale.
>>> soluzione
$S/S_\oplus=L/d^2=12{,}30/2{,}3402^2=12{,}30/5{,}477=2{,}246$, quindi $S=2{,}246\cdot1361=3\,057$ watt al metro quadrato.
:::

::: esercizio Il fattore quattro [medio]
Perché nella formula della temperatura di equilibrio compare un quattro al denominatore?
>>> soluzione
Perché il pianeta intercetta la radiazione su un disco di area $\pi R^2$ e la riemette da tutta la sua superficie, di area $4\pi R^2$: il rapporto fra le due aree vale quattro.
:::

::: esercizio L'attenuazione dell'errore [avanzato]
Perché un errore del dieci per cento sul flusso produce meno del due e mezzo per cento sulla temperatura?
>>> soluzione
Perché la temperatura dipende dalla radice quarta del flusso. Differenziando $T\propto S^{1/4}$ si ottiene $\mathrm dT/T=(1/4)\,\mathrm dS/S$, quindi l'errore relativo sulla temperatura vale un quarto di quello sul flusso. Con il dieci per cento sul flusso restano due e mezzo sulla temperatura, cioè circa otto gradi su 318 kelvin. La stessa attenuazione vale per l'albedo, che entra nella formula attraverso il fattore $(1-A)$.
:::
