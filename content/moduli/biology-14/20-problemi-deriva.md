---
id: m20
titolo: Quattordici problemi sulla deriva genetica
sottotitolo: Dalla varianza di una generazione all'orologio molecolare
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: deriva genetica; varianza della frequenza; eterozigosi; fissazione; popolazione efficace; media armonica; coalescenza; tasso di sostituzione; divergenza
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §21.5; M. Kimura, Nature 217, 624 (1968); Libro della galassia, capitolo «Deriva genetica», sezione Esercizi
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

Il relitto del modulo di discesa, rimasto a quattrocento metri dal portello esterno, serve da deposito ai contenitori di terreno, e la paratia interna porta scritti i problemi usati per l'addestramento.

## Dati di riferimento {#dati}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| gravità superficiale | {{g|2}} m/s², pari a {{gr|3}} volte quella terrestre |
| pressione atmosferica | {{pBar|4}} bar |
| anidride carbonica | {{co2p|1}} % |
| luce ricevuta | {{fluxp|0}} % di quella terrestre |
| temperatura media | {{Tc|1}} °C |
| durata dell'anno | {{year|1}} giorni terrestri |

| Parametro del programma | Valore |
|---|---|
| linee parallele | 100 |
| dimensione efficace per linea | 50 |
| tasso di mutazione | 1,4×10⁻⁹ per sito per generazione |
| generazioni al giorno | 1,9 |
| eterozigosi iniziale delle linee | 0,50 |

## Come affrontarli {#metodo}

| Relazione | Quando si usa |
|---|---|
| varianza pari a p(1−p)/2N | si chiede lo spostamento di una generazione |
| dispersione cumulata, radice di t·p(1−p)/2N | si chiede lo spostamento dopo molte generazioni |
| eterozigosi, H₀(1−1/2N) elevato a t | si chiede la variabilità residua |
| equilibrio, 4Nμ/(1+4Nμ) | si chiede la variabilità a regime |
| probabilità di fissazione, pari a p | si chiede l'esito di una linea |
| media armonica | le dimensioni variano nel tempo |
| tempo di coalescenza, 2N | si guarda all'indietro |
| divergenza, 2μt | si confrontano due linee separate |

**Primo passaggio.** Stabilire se la domanda riguarda una generazione, molte generazioni oppure l'equilibrio, perché le tre famiglie di formule non si mescolano.

**Secondo passaggio.** Distinguere la dimensione censita da quella efficace, usando sempre la seconda nelle formule.

**Terzo passaggio.** Verificare gli ordini di grandezza: una frequenza resta fra zero e uno, un'eterozigosi anche, e una dispersione non supera 0,5.

## Errori ricorrenti {#ricorrenti}

Il registro delle linee elenca gli errori che compaiono più spesso nelle correzioni, con il controllo che li intercetta.

| Errore | Come accorgersene |
|---|---|
| usare la dimensione censita invece dell'efficace | il risultato differisce di ordini di grandezza |
| confondere varianza per generazione e dispersione cumulata | manca la radice del numero di generazioni |
| usare la media aritmetica invece dell'armonica | la dimensione efficace risulta troppo grande |
| applicare la dispersione cumulata oltre la saturazione | si ottiene un valore superiore a 0,5 |
| scambiare 2N e 4N nelle formule | il risultato differisce di un fattore due |

La quinta riga riguarda una distinzione che il registro considera meritevole di una regola: il fattore due volte la dimensione compare dove si contano le copie, il fattore quattro volte dove compaiono insieme la coalescenza e la mutazione oppure la selezione.

| Formula | Fattore | Ragione |
|---|---|---|
| perdita di eterozigosi | 2N | numero di copie |
| tempo di coalescenza | 2N | numero di copie |
| eterozigosi all'equilibrio | 4N | coalescenza più mutazione sui due rami |
| soglia di neutralità | 4N | coalescenza più selezione |
| tempo medio di fissazione | 4N | percorso completo delle frequenze |

La tavola risolve l'errore più frequente, e il registro annota che impararla a memoria costa meno che ricavarla ogni volta.

| Controllo finale | Che cosa verifica |
|---|---|
| ordine di grandezza | una frequenza resta fra zero e uno |
| dimensione usata | è quella efficace |
| caso limite | con N illimitata la deriva si annulla |
| segno | la variabilità diminuisce nel tempo |

La terza riga è richiesta nei problemi di livello avanzato: facendo tendere la dimensione all'infinito, ogni formula della deriva deve restituire il risultato deterministico, e verificarlo intercetta gli errori di inversione.

## Problemi {#esercizi}

::: esercizio Lo spostamento in una generazione [base]
In una popolazione di 200 individui efficaci con p = 0,4, quale dispersione dopo una generazione?
>>> soluzione
$\sigma = \sqrt{0{,}4 \times 0{,}6/400} = \sqrt{6\times10^{-4}} = 0{,}0245$.
:::

::: esercizio L'eterozigosi residua [base]
Con N = 50 e H₀ = 0,5, quale eterozigosi dopo 100 generazioni?
>>> soluzione
$H = 0{,}5 \times (1-1/100)^{100} = 0{,}5 \times 0{,}366 = 0{,}183$.
:::

::: esercizio La probabilità di fissazione [base]
Una mutazione nuova compare in una popolazione di 500 individui efficaci. Quale probabilità di fissazione?
>>> soluzione
$1/2N = 1/1\,000 = 0{,}001$, cioè una su mille.
:::

::: esercizio Il tempo di coalescenza [base]
In una popolazione di 400 individui efficaci, dopo quante generazioni due copie coalescono in media?
>>> soluzione
$2N = 800$ generazioni.
:::

::: esercizio La soglia di neutralità [base]
Sotto quale coefficiente un allele si comporta da neutro in una popolazione di 250 individui efficaci?
>>> soluzione
Sotto $1/4N = 0{,}001$, cioè un millesimo.
:::

::: esercizio La media armonica [medio]
Quattro generazioni con dimensioni 2 000, 2 000, 20 e 2 000. Quale dimensione efficace?
>>> soluzione
$N_e = 4/(3/2\,000 + 1/20) = 4/0{,}0515 = 78$, cioè vicina al valore minimo invece che alla media di 1 505.
:::

::: esercizio Il tempo di dimezzamento [medio]
Quante generazioni per dimezzare l'eterozigosi in una popolazione di 120 individui efficaci?
>>> soluzione
$1{,}39 \times 120 = 167$ generazioni, oppure direttamente $\ln 2/\ln(1-1/240) = 166$.
:::

::: esercizio L'equilibrio con la mutazione [medio]
Con N = 2×10⁵ e μ = 1,4×10⁻⁹, quale eterozigosi all'equilibrio?
>>> soluzione
$4N\mu = 1{,}1\times10^{-3}$, quindi $H = 1{,}1\times10^{-3}/(1+1{,}1\times10^{-3}) = 1{,}1\times10^{-3}$.
:::

::: esercizio La divergenza [medio]
Due linee si separano e procedono per 5 000 generazioni. Quale divergenza attesa per sito?
>>> soluzione
$d = 2\mu t = 2 \times 1{,}4\times10^{-9} \times 5\,000 = 1{,}4\times10^{-5}$ differenze per sito.
:::

::: esercizio Le linee fissate [medio]
Cento linee partono da p = 0,3. Quante ci si attende fissate alla fine, e con quale scarto tipo?
>>> soluzione
Trenta linee, con scarto tipo $\sqrt{100 \times 0{,}3 \times 0{,}7} = 4{,}6$.
:::

::: esercizio Dalla varianza alla dimensione [avanzato]
Cinquanta linee partite da p = 0,5 mostrano dopo 30 generazioni una varianza delle frequenze di 0,0625. Quale dimensione efficace, e con quale incertezza?
>>> soluzione
Dalla formula inversa, $N_e = t\,p_0(1-p_0)/2\operatorname{Var} = 30 \times 0{,}25/(2 \times 0{,}0625) = 60$. L'incertezza relativa con cinquanta linee vale circa il venti per cento, quindi la stima è $60 \pm 12$. Il risultato va confrontato con una stima indipendente, perché il metodo sovrastima in presenza di contaminazione fra linee.
:::

::: esercizio Il confronto fra due popolazioni [avanzato]
Due colture hanno dimensioni efficaci di 50 e 5×10⁵. Quale coefficiente di selezione è neutro nella prima e selezionato nella seconda, e di quanto differiscono le due soglie?
>>> soluzione
Le soglie valgono $1/4N$, cioè $5\times10^{-3}$ e $5\times10^{-7}$. Un coefficiente compreso fra i due valori, per esempio $10^{-5}$, si comporta da neutro nella prima e da selezionato nella seconda. Le due soglie differiscono di quattro ordini di grandezza, quindi la fascia di coefficienti il cui destino dipende dalla popolazione è larghissima, e comprende la maggior parte degli effetti reali.
:::

::: esercizio Il collo di bottiglia periodico [avanzato]
Una coltura cresce da 100 a 10⁸ cellule in 20 generazioni e viene poi ridiluita a 100. Quale dimensione efficace per ciclo?
>>> soluzione
Le dimensioni della serie raddoppiano a ogni generazione partendo da cento, quindi la somma degli inversi è dominata dai primi termini e vale circa $2/100 = 0{,}02$. La media armonica su venti generazioni risulta $20/0{,}02 = 1\,000$, cioè dieci volte la dimensione minima e centomila volte minore della massima.
:::

::: esercizio Dalla divergenza al tempo [avanzato]
Due linee del programma mostrano una divergenza di 1,1×10⁻⁵ per sito. Da quante generazioni sono separate, e a quanti giorni locali corrispondono?
>>> soluzione
Da $d = 2\mu t$ segue $t = 1{,}1\times10^{-5}/(2 \times 1{,}4\times10^{-9}) = 3\,930$ generazioni. Con 1,9 generazioni al giorno locale corrispondono a 2 070 giorni locali, cioè poco più di trentun anni locali. Il valore eccede l'età del programma, pari a sei anni locali, quindi le due linee differivano già al momento della fondazione: la divergenza misurata comprende quella ereditata dai ceppi di partenza, e il calcolo mostra come un orologio molecolare applicato senza conoscere la condizione iniziale sovrastimi il tempo di separazione.
:::
