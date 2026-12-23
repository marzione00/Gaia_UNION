---
id: m07
titolo: Il conto dietro il masso
sottotitolo: Dimostrazione scritta su una lavagna al riparo di un grande masso isolato, mentre l'osservatorio aspetta un'eclissi, dove un'astronoma ricava dal modello di Bohr il raggio dell'atomo d'idrogeno, le sue energie, la velocità dell'elettrone e la formula delle righe spettrali, la verifica con lo spostamento delle righe del deuterio e con il principio di corrispondenza e segnala che cosa il modello lascia senza spiegazione
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:masso
concetti: modello di Bohr; spettri atomici e livelli d'energia; onde di materia di de Broglie; atomo di idrogeno e numeri quantici
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «Dall'atomo di Bohr alle onde di materia», con le sezioni «Spettri atomici e quantizzazione empirica» e «Relazioni di de Broglie», e paragrafo «Tre dimensioni, momento angolare e atomi», sezione «Atomo di idrogeno»
---
## L'attesa {#attesa}

Il masso di Gios è un blocco di roccia scura grande come una casa, lasciato da un ghiacciaio antico in mezzo alla piana. Gli astronomi dell'osservatorio lo usano come riparo dal vento quando aspettano un'eclissi su {{pianeta}}. Mireille Fontaine ha con sé una piccola lavagna, e Ottavia Carrara le chiede da dove venga la formula $-13{,}6\ \text{eV}/n^2$ che compare in ogni discussione sugli spettri. Mireille risponde che bastano due ipotesi e una pagina di conti, e comincia a scrivere.

## Le due ipotesi {#ipotesi}

La prima ipotesi è classica. L'elettrone, di massa $m$ e carica $-e$, percorre un'orbita circolare di raggio $r$ intorno al protone, e la forza elettrica fa da forza centripeta:

$$\frac{mv^2}{r} = \frac{ke^2}{r^2}.$$

La seconda ipotesi è quantistica. Nella forma che le diede de Broglie, l'onda dell'elettrone deve chiudersi su se stessa lungo l'orbita, come una corda chiusa ad anello, e quindi la circonferenza deve contenere un numero intero di lunghezze d'onda:

$$2\pi r = n\lambda = n\,\frac{h}{mv}, \qquad n = 1, 2, 3, \dots$$

che equivale a dire che il momento angolare è un multiplo intero di $\hbar = h/2\pi$:

$$mvr = n\hbar.$$

Bohr, nel 1913, aveva introdotto questa condizione direttamente, senza l'immagine dell'onda, che arrivò undici anni dopo.

## Il raggio {#raggio}

Dalla seconda ipotesi $v = n\hbar/(mr)$. Sostituendo nella prima:

$$\frac{m}{r}\left(\frac{n\hbar}{mr}\right)^2 = \frac{ke^2}{r^2} \quad\Longrightarrow\quad r_n = n^2\,\frac{\hbar^2}{mke^2} = n^2 a_0.$$

Il raggio di Bohr $a_0$ vale

$$a_0 = \frac{(1{,}055 \times 10^{-34})^2}{9{,}109 \times 10^{-31} \times 8{,}988 \times 10^{9} \times (1{,}602 \times 10^{-19})^2} \approx 5{,}29 \times 10^{-11}\ \text{m}.$$

Le orbite permesse crescono come $n^2$: la seconda ha un raggio quattro volte maggiore della prima, la terza nove volte.

## L'energia {#energia}

L'energia totale è la somma dell'energia cinetica e dell'energia potenziale elettrica. Dalla prima ipotesi $mv^2 = ke^2/r$, quindi l'energia cinetica vale $ke^2/(2r)$, metà del valore assoluto dell'energia potenziale $-ke^2/r$. La somma è

$$E_n = -\frac{ke^2}{2r_n} = -\frac{ke^2}{2a_0}\,\frac{1}{n^2} = -\frac{mk^2e^4}{2\hbar^2}\,\frac{1}{n^2}.$$

Con i valori numerici, $ke^2/(2a_0) \approx 2{,}18 \times 10^{-18}$ J, cioè 13,6 eV. Ecco la formula che Ottavia cercava:

$$E_n = -\frac{13{,}6\ \text{eV}}{n^2}.$$

L'energia è negativa perché l'elettrone è legato: per liberarlo dallo stato fondamentale servono 13,6 eV, l'energia di ionizzazione dell'idrogeno, che coincide con quella misurata.

## La velocità {#velocita}

Dalla condizione sul momento angolare e dal raggio si ottiene

$$v_n = \frac{ke^2}{n\hbar} = \frac{\alpha c}{n}, \qquad \alpha = \frac{ke^2}{\hbar c} \approx \frac{1}{137}.$$

Nello stato fondamentale l'elettrone si muove a circa $2{,}19 \times 10^{6}$ metri al secondo, meno di un centesimo della velocità della luce. Il numero puro $\alpha$, la costante di struttura fine, misura quanto è intensa l'interazione elettromagnetica, e il suo valore piccolo giustifica l'uso della meccanica non relativistica nell'atomo d'idrogeno. Un giro dell'orbita più interna dura circa $1{,}5 \times 10^{-16}$ secondi.

## Le righe {#righe}

Quando l'elettrone passa da un livello $n_i$ a un livello più basso $n_f$, emette un fotone con energia uguale alla differenza:

$$\frac{hc}{\lambda} = E_{n_i} - E_{n_f} \quad\Longrightarrow\quad \frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = \frac{mk^2e^4}{4\pi\hbar^3 c}.$$

La costante che compare davanti alla parentesi vale circa $1{,}097 \times 10^{7}$ per metro, il valore che Rydberg aveva ricavato dalle misure spettroscopiche senza conoscerne l'origine. Per la riga rossa di Balmer, da $n = 3$ a $n = 2$, si ottiene $1/\lambda = 1{,}097 \times 10^{7} \times (1/4 - 1/9)$, cioè $\lambda \approx 656$ nm, la riga che Mireille vede ogni notte nello spettro della stella.

## Le serie {#serie}

La formula delle righe raccoglie le transizioni in famiglie, una per ogni livello d'arrivo. Le righe che terminano nello stato fondamentale, $n_f = 1$, formano la serie di Lyman, tutta nell'ultravioletto, fra 122 nanometri e il limite di 91 nanometri. Quelle che terminano in $n_f = 2$ formano la serie di Balmer, l'unica che cade in buona parte nel visibile, dalla riga rossa a 656 nanometri fino al limite di 365. Quelle che terminano in $n_f = 3$ formano la serie di Paschen, nell'infrarosso, fra 1875 e 820 nanometri. Balmer trovò la sua formula nel 1885 per le righe visibili; le serie di Lyman e di Paschen furono osservate all'inizio del Novecento, nelle posizioni previste dalla formula generale di Rydberg.

Mireille spiega che nello spettro della stella del pianeta, di tipo F, le righe di Balmer sono intense. Per assorbirle l'idrogeno dell'atmosfera stellare deve avere molti atomi nel livello $n = 2$, dieci elettronvolt sopra lo stato fondamentale, e questo accade soltanto nelle atmosfere abbastanza calde: l'intensità delle righe di Balmer è uno dei termometri con cui gli astronomi classificano le stelle.

## La prova del deuterio {#deuterio}

Nei conti il protone è rimasto fermo, come se avesse massa infinita. In realtà elettrone e protone ruotano intorno al loro centro di massa, e nelle formule la massa dell'elettrone va sostituita con la massa ridotta $\mu = mM/(m + M)$, più piccola di circa una parte su 1836. Nell'idrogeno pesante, il deuterio, il nucleo ha massa quasi doppia, la massa ridotta è leggermente più grande e le righe si spostano un poco verso il blu: la riga rossa passa da circa 656,28 a circa 656,10 nanometri. Proprio la ricerca di questo spostamento permise a Harold Urey e ai suoi collaboratori di scoprire il deuterio, all'inizio degli anni Trenta.

## Il principio di corrispondenza {#corrispondenza}

Un elettrone classico che gira su un'orbita irradia alla frequenza del suo moto. Per $n$ grande, il salto fra il livello $n$ e il livello $n - 1$ produce un fotone di frequenza

$$\nu \approx \frac{1}{h}\,\frac{dE_n}{dn} = \frac{2 \times 13{,}6\ \text{eV}}{h\,n^3},$$

e la frequenza orbitale classica $v_n/(2\pi r_n)$ dà, con le espressioni trovate sopra, esattamente lo stesso valore. Per orbite grandi il modello quantistico riproduce la fisica classica, come Bohr aveva richiesto.

## Gli ioni con un solo elettrone {#ioni}

Se il nucleo ha carica $Ze$, basta sostituire $e^2$ con $Ze^2$ nella forza: i raggi diventano $n^2 a_0/Z$ e le energie $-13{,}6\ Z^2/n^2$ elettronvolt. Lo ione elio con un solo elettrone ha uno stato fondamentale a $-54{,}4$ eV, e le sue righe furono osservate nelle stelle prima di essere riconosciute come elio ionizzato.

## Che cosa resta da spiegare {#resta}

Ottavia osserva che la pagina di conti ha riprodotto lo spettro dell'idrogeno quasi perfettamente. Mireille aggiunge l'elenco di ciò che manca: il modello funziona soltanto con un elettrone, prevede per lo stato fondamentale un momento angolare $\hbar$ dove la meccanica quantistica completa dà zero, ignora lo spin e la struttura fine delle righe, e lascia senza spiegazione le intensità delle righe e le ragioni per cui un elettrone su un'orbita circolare dovrebbe smettere di irradiare. L'equazione di Schrödinger risolve tutti questi problemi e conserva le energie di Bohr.

## Riassunto {#riassunto}

Con la forza elettrica come forza centripeta e con la condizione che l'onda dell'elettrone si chiuda sull'orbita, i raggi permessi sono $n^2 a_0$, con $a_0 \approx 0{,}0529$ nm, e le energie sono $-13{,}6\ \text{eV}/n^2$. La velocità nello stato fondamentale è $\alpha c$, con $\alpha \approx 1/137$. Le differenze fra i livelli danno la formula di Rydberg con la costante misurata, e la riga rossa a 656 nm. La massa ridotta spiega lo spostamento delle righe del deuterio, il principio di corrispondenza collega il modello alla fisica classica per $n$ grande, e gli ioni con un solo elettrone seguono le stesse formule con la carica $Z$. Il modello fallisce con più elettroni, con lo spin e con il momento angolare dello stato fondamentale.

## Domande di controllo {#controllo}

::: esercizio La prima riga di Lyman [base]
Calcola la lunghezza d'onda del fotone emesso nel salto da $n = 2$ a $n = 1$.
>>> soluzione
$\Delta E = 13{,}6 \times (1 - 1/4) = 10{,}2$ eV, e $\lambda = 1240/10{,}2 \approx 122$ nm, nell'ultravioletto.
:::

::: esercizio Un atomo gigante [medio]
Quanto è grande un atomo d'idrogeno con l'elettrone nello stato $n = 100$, e quanta energia serve per ionizzarlo?
>>> soluzione
$r = 10^4 a_0 \approx 0{,}53\ \mu$m: l'atomo è largo circa un micrometro, quanto un batterio. L'energia di ionizzazione è $13{,}6/10^4 = 1{,}36$ meV.
:::

::: esercizio Il limite di Balmer [medio]
Qual è la lunghezza d'onda più lunga che può ionizzare un atomo d'idrogeno che si trova nello stato $n = 2$?
>>> soluzione
Serve almeno $13{,}6/4 = 3{,}4$ eV, quindi $\lambda \le 1240/3{,}4 \approx 365$ nm.
:::

::: esercizio Lo ione litio [avanzato]
Calcola il raggio dell'orbita fondamentale e l'energia di ionizzazione dello ione litio con un solo elettrone, $Z = 3$.
>>> soluzione
$r_1 = a_0/3 \approx 0{,}018$ nm ed $E_1 = -13{,}6 \times 9 \approx -122$ eV: servono circa 122 eV per strappare l'ultimo elettrone.
:::

::: esercizio La massa ridotta [avanzato]
Di quanto cambia in percentuale la costante di Rydberg passando dalla massa dell'elettrone alla massa ridotta dell'idrogeno?
>>> soluzione
$\mu/m = 1/(1 + m/M) \approx 1 - 1/1836$, quindi la costante diminuisce di circa lo 0,054%, da $1{,}0974 \times 10^{7}$ a $1{,}0968 \times 10^{7}$ per metro.
:::
