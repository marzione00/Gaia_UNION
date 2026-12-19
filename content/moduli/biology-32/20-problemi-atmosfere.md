---
id: m20
titolo: Problemi sugli spettri atmosferici
sottotitolo: Altezze di scala, segnali, eclissi e numero di transiti
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: altezza di scala; spettro di trasmissione; eclissi secondaria; legge di Planck; rapporto segnale-rumore
fonti: registro delle occultazioni di {{colonia}}, raccolta di problemi; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Esercizi
c-gr: g/9.81
c-albp: 100*albedo
---

Il relitto del primo trattore d'alta quota, lasciato sul passo come deposito, ospita le sessioni di esercizio del programma.

## I dati {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| costante dei gas | $R$ | 8,314 joule per mole e per kelvin |
| raggio solare | $R_\odot$ | 695 700 chilometri |
| raggio terrestre | $R_\oplus$ | 6 371 chilometri |
| costante nella legge di Planck | | $x=14\,388/(\lambda T)$ con $\lambda$ in micrometri |
| raggio di {{stella}} | $R_s$ | 136 357 chilometri |
| raggio di {{pianeta}} | $R_p$ | {{R|0}} chilometri |
| gravità di {{pianeta}} | $g$ | {{g|2}} metri al secondo quadrato |
| temperatura di {{pianeta}} | $T$ | {{T|1}} kelvin |
| massa molare media locale | $\mathcal M$ | 40,2 grammi per mole |
| temperatura di {{stella}} | $T_s$ | {{teff|0}} kelvin |

Le ultime sei righe servono nei problemi sul sistema locale, le prime quattro in tutti.

## Avvertenze {#avvertenze}

Le soluzioni riportate qui si arrestano a due o tre cifre significative. Nei problemi sulla trasmissione si assume un'atmosfera isoterma e si trascurano nubi e rifrazione. Nei problemi sull'emissione si approssimano pianeta e stella come corpi neri, approssimazione che per una nana rossa nell'infrarosso medio introduce un errore di qualche decina per cento.

## Come impostare i problemi {#impostazione}

Le domande raccolte qui si dividono in tre famiglie. La prima riguarda le altezze di scala e i segnali di trasmissione, e si risolve con due relazioni soltanto: l'altezza di scala dal rapporto fra l'energia termica e il peso molecolare, e il segnale dal rapporto fra l'area dell'anello e quella del disco stellare. L'errore più frequente riguarda le unità della massa molare, da esprimere in chilogrammi per mole, e il controllo consiste nel verificare che l'altezza di scala risulti di chilometri per un'atmosfera pesante e di centinaia di chilometri per una di idrogeno caldo.

La seconda famiglia riguarda le eclissi secondarie, e richiede il rapporto fra le radianze di due corpi neri. Conviene calcolare separatamente i due esponenti, verificare che quello del pianeta sia il maggiore, e ricordare che il rapporto cresce al crescere della lunghezza d'onda: a lunghezze d'onda brevi il contrasto crolla, perché l'emissione del pianeta cade nella parte esponenziale della curva di Planck. Il controllo consiste nel verificare che la profondità dell'eclissi risulti assai minore di quella del transito.

La terza famiglia riguarda il dimensionamento di un programma osservativo, e si risolve con il quadrato del rapporto fra la significatività voluta e quella ottenuta su un evento. Il controllo consiste nel confrontare il numero di eventi con quelli disponibili nel tempo di un programma: un pianeta con periodo di ventitré giorni fornisce circa quindici transiti all'anno, quindi quarantasette transiti richiedono oltre tre anni di calendario.

| Famiglia | Relazione principale | Controllo |
|---|---|---|
| trasmissione | altezza di scala e rapporto fra le aree | ordine di grandezza dell'altezza di scala |
| emissione | rapporto fra le radianze di Planck | profondità minore di quella del transito |
| dimensionamento | quadrato del rapporto fra significatività | confronto con gli eventi disponibili |

Una raccomandazione vale per tutte e tre: i segnali atmosferici si esprimono in parti per milione, e conviene mantenere quell'unità fino alla fine invece di passare alle frazioni, perché le grandezze in gioco vanno da frazioni di unità a qualche centinaio e le potenze di dieci si perdono con facilità.

## Problemi {#esercizi}

::: esercizio Altezza di scala locale [base]
Calcola l'altezza di scala dell'atmosfera di {{pianeta}}.
>>> soluzione
$H=R T/(\mathcal M g)=8{,}314\cdot 304{,}5/(0{,}0402\cdot 12{,}327)=5\,106$ metri, cioè 5,11 chilometri.
:::

::: esercizio Altezza di scala terrestre [base]
Calcola l'altezza di scala dell'aria terrestre a 290 kelvin.
>>> soluzione
$H=8{,}314\cdot 290/(0{,}029\cdot 9{,}81)=8\,470$ metri, circa 8,5 chilometri.
:::

::: esercizio Profondità del transito [base]
Calcola la profondità del transito di {{pianeta}} davanti a {{stella}}.
>>> soluzione
$\delta=(8008{,}347/136\,357)^2=3{,}45\times10^{-3}$, cioè 3 449 parti per milione.
:::

::: esercizio Segnale di un'altezza di scala [base]
Calcola il segnale atmosferico di un'altezza di scala per {{pianeta}}.
>>> soluzione
$\Delta\delta=2HR_p/R_s^2=2\cdot 5106\cdot 8{,}008\times10^{6}/(1{,}3636\times10^{8})^2=4{,}4\times10^{-6}$, cioè 4,4 parti per milione.
:::

::: esercizio Il caso terrestre [medio]
Calcola il segnale di un'altezza di scala per la Terra davanti al Sole e confrontalo con il precedente.
>>> soluzione
$2\cdot 8470\cdot 6{,}371\times10^{6}/(6{,}957\times10^{8})^2=2{,}23\times10^{-7}$, cioè 0,22 parti per milione: venti volte meno del caso locale.
:::

::: esercizio Il guadagno della stella piccola [medio]
Quanto cresce il segnale terrestre davanti a una nana rossa di 0,12 raggi solari?
>>> soluzione
Il raggio stellare compare al quadrato, quindi il guadagno vale $(1/0{,}12)^2=69{,}4$: il segnale passa da 0,22 a circa 15 parti per milione.
:::

::: esercizio Il rapporto delle radianze [medio]
Calcola il rapporto fra le radianze di {{pianeta}} e {{stella}} a quindici micrometri.
>>> soluzione
$x_p=14\,388/(15\cdot 304{,}5)=3{,}15$ e $x_s=14\,388/(15\cdot 3060)=0{,}313$, da cui $(\mathrm e^{0{,}313}-1)/(\mathrm e^{3{,}15}-1)=0{,}368/22{,}3=0{,}0165$.
:::

::: esercizio Profondità dell'eclissi [medio]
Calcola la profondità dell'eclissi secondaria di {{pianeta}} a quindici micrometri.
>>> soluzione
$\delta_{\text{ecl}}=3{,}45\times10^{-3}\cdot 0{,}0165=5{,}7\times10^{-5}$, cioè 57 parti per milione.
:::

::: esercizio Il caso della roccia nuda [medio]
Ripeti il calcolo per un emisfero diurno a 243 kelvin, come per una roccia nuda e scura.
>>> soluzione
$x_p=14\,388/(15\cdot 243)=3{,}95$, da cui un rapporto di radianze di $0{,}368/50{,}7=0{,}00727$ e una profondità di 25 parti per milione, meno della metà del caso precedente.
:::

::: esercizio Il numero di transiti [avanzato]
Con un segnale di cinque altezze di scala e un rumore di 30 parti per milione per transito, quanti transiti servono per cinque deviazioni standard?
>>> soluzione
Il segnale vale $5\cdot 4{,}4=22$ parti per milione, quindi il rapporto su un transito vale $22/30=0{,}73$. Per raggiungere cinque servono $(5/0{,}73)^2=47$ transiti, cioè circa ottantotto ore di osservazione distribuite su oltre tre anni, dato il periodo di {{year|4}} giorni.
:::

::: esercizio Il confronto fra i due metodi [avanzato]
Confronta il numero di eventi necessari in trasmissione e in emissione per distinguere un'atmosfera da una roccia nuda.
>>> soluzione
In trasmissione il segnale vale 22 parti per milione con un rumore di 30, quindi servono 47 transiti. In emissione la differenza fra le due ipotesi vale $57-25=32$ parti per milione, e con un rumore di 25 per evento il rapporto su un evento vale 1,28, da cui $(5/1{,}28)^2=16$ eclissi. Il secondo metodo richiede un terzo degli eventi, e per questo i programmi dedicati ai pianeti rocciosi misurano le eclissi.
:::

::: esercizio La pendenza di Rayleigh [avanzato]
Di quanto cresce il raggio apparente di {{pianeta}} passando da 1 a 0,5 micrometri, per sola diffusione di Rayleigh?
>>> soluzione
La sezione d'urto cresce di un fattore $2^4=16$, e il raggio apparente cresce di un'altezza di scala per ogni fattore e di sezione d'urto, cioè di $\ln 16=2{,}77$ altezze di scala, pari a 14,2 chilometri. La variazione della profondità vale $2\cdot 14\,200\cdot 8{,}008\times10^{6}/(1{,}3636\times10^{8})^2=12{,}2$ parti per milione.
:::

::: esercizio L'effetto della massa molare [avanzato]
Se l'atmosfera locale fosse di idrogeno ed elio, con massa molare media 2,3 grammi per mole, quanto varrebbe il segnale?
>>> soluzione
L'altezza di scala crescerebbe di un fattore $40{,}2/2{,}3=17{,}5$, portandosi a 89,4 chilometri, e il segnale di un'altezza di scala passerebbe da 4,4 a 77 parti per milione. Un'atmosfera simile sarebbe quindi rilevabile con pochi transiti, e la sua assenza si stabilisce con facilità: è questa l'asimmetria per cui le misure di trasmissione escludono le atmosfere leggere e faticano con quelle pesanti.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, raccolta di problemi. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Esercizi.
