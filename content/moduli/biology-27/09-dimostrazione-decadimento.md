---
id: m09
titolo: Il decadimento del metano
sottotitolo: Dal tempo di vita alla previsione di una concentrazione uniforme
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: metano; tempo di vita di un gas; falso positivo
fonti: registro delle tracce di {{colonia}}, appunti di modellistica; Libro della galassia, capitolo «Cercare la vita su Marte», sezione Il metano
c-albp: 100*albedo
---

L'arco di roccia sul bordo del cratere ripara dal vento solare la piazzola delle sessioni di calcolo, e vi si deriva il comportamento di un gas senza sorgenti.

## Che cosa si dimostra {#enunciato}

| Elemento | Contenuto |
|---|---|
| ipotesi | la velocità di distruzione è proporzionale alla concentrazione |
| tesi | la concentrazione decresce in modo esponenziale |
| conseguenza | con un tempo di vita di 300 anni il metano è quasi uniforme e quasi costante |
| uso | confrontare la previsione con le misure |

La terza riga è la previsione che le misure contraddicono, e la contraddizione è ciò che rende la dimostrazione utile.

## I passi {#passi}

Se la velocità di distruzione è proporzionale alla concentrazione,

$$\frac{\mathrm dc}{\mathrm dt}=-\frac{c}{\tau}$$

dove $\tau$ è il tempo di vita. Separando le variabili e integrando si ottiene

$$c(t)=c_0\,\mathrm e^{-t/\tau}$$

cioè una decrescita esponenziale.

| Passo | Contenuto |
|---|---|
| 1 | la distruzione avviene per fotolisi e ossidazione, proporzionali alla concentrazione |
| 2 | separazione delle variabili, $\mathrm dc/c=-\mathrm dt/\tau$ |
| 3 | integrazione, $\ln(c/c_0)=-t/\tau$ |
| 4 | esponenziazione, $c=c_0\mathrm e^{-t/\tau}$ |

Il primo passo è l'ipotesi fisica, e gli altri tre sono passaggi matematici che non aggiungono assunzioni.

| Grandezza derivata | Espressione | Valore con $\tau=300$ anni |
|---|---|---|
| frazione residua dopo $\tau$ | $1/\mathrm e$ | 0,368 |
| tempo di dimezzamento | $\tau\ln2$ | 208 anni |
| frazione persa in un anno | $1-\mathrm e^{-1/\tau}$ | 0,0033 |

L'ultima riga è il numero decisivo, perché una perdita dello 0,33 per cento all'anno rende il metano un gas quasi stabile sui tempi di un'osservazione.

## La previsione {#previsione}

| Grandezza | Valore | Conseguenza |
|---|---|---|
| tempo di vita | 300 anni | il gas persiste per secoli |
| tempo di mescolamento globale | mesi | il gas si distribuisce su tutto il pianeta |
| rapporto fra i due | circa 1 000 | la concentrazione è quasi uniforme |

L'ultima riga è la previsione: un gas che vive mille volte più a lungo del tempo di mescolamento dovrebbe avere la stessa concentrazione ovunque.

| Concentrazione iniziale | Dopo 300 anni | Dopo 1 000 anni |
|---|---|---|
| 10 parti per miliardo | 3,68 | 0,36 |
| 21 | 7,73 | 0,75 |
| 0,41 | 0,151 | 0,015 |

La seconda riga parte dal picco misurato nel giugno 2019, e mostra che dopo tre secoli ne resterebbe ancora più del fondo attuale.

## Il confronto con le misure {#confronto}

| Osservazione | Compatibile con la previsione |
|---|---|
| fondo di 0,41 parti per miliardo a Gale | sì, se esiste una sorgente che lo mantiene |
| limite di 0,02 dall'orbita | no, contraddice il fondo misurato |
| variazione stagionale ripetuta | no, richiede sorgente o pozzo variabili |
| picchi che spariscono in settimane | no, richiede un pozzo molto più rapido |

Le ultime tre righe sono incompatibili con il modello, e il registro delle tracce annota che la dimostrazione serve proprio a rendere misurabile l'entità della contraddizione.

| Grandezza richiesta per spiegare la scomparsa di un picco | Valore |
|---|---|
| tempo di vita apparente | poche settimane |
| rapporto con il tempo di vita atmosferico | circa 1 a 3 000 |
| conseguenza | un pozzo ignoto, almeno mille volte più rapido |

L'ultima riga è la richiesta che nessun meccanismo noto soddisfa, e la dimostrazione la quantifica a partire dalla sola ipotesi di proporzionalità.

## Dove la dimostrazione si ferma {#limiti}

| Fatto | Conseguenza |
|---|---|
| assume una distruzione proporzionale alla concentrazione | una reazione di ordine diverso darebbe un'altra legge |
| assume mescolamento rapido | non vale nello strato limite notturno |
| non descrive le sorgenti | il fondo richiede una sorgente continua |
| non spiega la stratificazione | serve un modello di strato limite |

La seconda riga è la limitazione che la spiegazione proposta nel 2021 sfrutta, perché di notte l'aria vicino al suolo non si mescola con il resto dell'atmosfera.

| Regime | Mescolamento | Validità del modello |
|---|---|---|
| atmosfera libera | rapido, mesi | buona |
| strato limite notturno | assente | nulla |
| transizione all'alba | rapida, ore | parziale |

L'ultima riga descrive il momento in cui il Trace Gas Orbiter misura, e il registro delle tracce annota che proprio quella coincidenza rende i due insiemi di misure difficili da confrontare.

## Il bilancio con una sorgente {#sorgente}

Se oltre alla distruzione esiste una sorgente costante $S$, l'equazione diventa

$$\frac{\mathrm dc}{\mathrm dt}=S-\frac{c}{\tau}$$

e la concentrazione tende a un valore stazionario $c_\infty=S\tau$ invece di annullarsi.

| Grandezza | Espressione | Significato |
|---|---|---|
| valore stazionario | $S\tau$ | concentrazione di equilibrio |
| tempo per avvicinarsi a esso | alcuni $\tau$ | secoli, su Marte |
| effetto di raddoppiare la sorgente | raddoppia $c_\infty$ | proporzionalità diretta |
| effetto di dimezzare il tempo di vita | dimezza $c_\infty$ | la stessa |

La seconda riga è il motivo per cui una sorgente accesa di recente non produrrebbe ancora il valore stazionario, e il registro delle tracce la usa per discutere l'ipotesi dei picchi.

| Sorgente | Valore stazionario con $\tau=300$ anni |
|---|---|
| 12 tonnellate all'anno | 0,41 parti per miliardo |
| 24 | 0,82 |
| 6 | 0,21 |
| 120 | 4,1 |

La prima riga è il caso misurato a Gale, e l'ultima mostra che un fondo dieci volte maggiore richiederebbe una sorgente dieci volte più grande, ancora modesta in termini assoluti.

## Il caso di una sorgente intermittente {#intermittente}

| Situazione | Comportamento previsto |
|---|---|
| sorgente accesa per un anno, poi spenta | picco che decade con $\tau$, cioè secoli |
| sorgente periodica annuale | oscillazione di ampiezza ridotta dal rapporto fra periodo e $\tau$ |
| sorgente periodica con periodo pari a $\tau$ | oscillazione ampia |

La seconda riga è la previsione che contraddice le misure, perché con un periodo di un anno marziano e un tempo di vita di trecento anni l'oscillazione attesa vale meno dell'uno per cento del valore medio.

| Grandezza | Valore previsto | Valore osservato |
|---|---|---|
| ampiezza relativa dell'oscillazione annuale | sotto l'uno per cento | circa il centosettanta per cento |
| rapporto fra i due | non applicabile | oltre cento |

L'ultima riga quantifica la contraddizione, e il registro delle tracce annota che essa vale qualunque sia la natura della sorgente: dipende soltanto dal tempo di vita e dal periodo.

| Via d'uscita | Contenuto |
|---|---|
| tempo di vita molto minore di 300 anni | richiede un pozzo ignoto |
| concentrazione non rappresentativa dell'atmosfera | richiede una stratificazione di un fattore venti |
| misure affette da un effetto strumentale | richiede un errore sistematico stagionale |

Le tre righe sono le sole alternative logiche, e nessuna delle tre è stata dimostrata.

## Un controllo numerico {#controllo}

| Tempo | Concentrazione calcolata | Frazione residua |
|---|---|---|
| 0 | 10,00 parti per miliardo | 1,000 |
| 100 anni | 7,17 | 0,717 |
| 208 | 5,00 | 0,500 |
| 300 | 3,68 | 0,368 |
| 600 | 1,35 | 0,135 |
| 1 000 | 0,36 | 0,036 |

La terza riga è il tempo di dimezzamento, e la quarta il tempo di vita: le due grandezze differiscono di un fattore 1,44 e confonderle è l'errore più comune negli esercizi.

| Grandezza | Espressione | Valore |
|---|---|---|
| rapporto fra tempo di vita e tempo di dimezzamento | $1/\ln2$ | 1,443 |
| frazione residua dopo due tempi di vita | $\mathrm e^{-2}$ | 0,135 |
| frazione residua dopo tre | $\mathrm e^{-3}$ | 0,050 |

L'ultima riga mostra che dopo tre tempi di vita resta il cinque per cento, e il registro delle tracce usa questa regola per stimare rapidamente quando una sorgente spenta diventi non rilevabile.

## Domande {#esercizi}

::: esercizio La frazione residua [base]
Calcola la frazione di metano residua dopo un tempo pari al tempo di vita.
>>> soluzione
$c/c_0=\mathrm e^{-1}=0{,}368$, cioè circa il 37 per cento.
:::

::: esercizio Il picco del 2019 [medio]
Calcola quanto resterebbe del picco di 21 parti per miliardo dopo trecento anni.
>>> soluzione
$21\cdot\mathrm e^{-1}=7{,}73$ parti per miliardo, cioè ancora diciannove volte il fondo misurato.
:::

::: esercizio Il pozzo ignoto [avanzato]
Quanto dovrebbe essere rapido un pozzo che faccia sparire un picco in poche settimane?
>>> soluzione
Se un picco cala di un fattore e in circa tre settimane, il tempo di vita apparente vale circa 0,06 anni, contro i 300 anni della chimica atmosferica nota: il rapporto è di circa 1 a 5 000. Il pozzo dovrebbe quindi essere migliaia di volte più rapido della fotolisi e dell'ossidazione, agire soltanto vicino al suolo, altrimenti il fondo stesso non potrebbe mantenersi, e lasciare intatte le altre specie misurate, altrimenti se ne vedrebbero gli effetti sul bilancio dei gas. Nessun meccanismo con queste tre proprietà è stato riprodotto in laboratorio, e questa è la ragione per cui parte della comunità considera i picchi un problema di misura invece che un fenomeno atmosferico.
:::

## Fonti {#fonti}

Registro delle tracce di {{colonia}}, appunti di modellistica della quinta stagione. C. R. Webster et al., Day-night differences in Mars methane suggest nighttime containment at Gale crater, Astronomy and Astrophysics, 2021. Libro della galassia, capitolo «Cercare la vita su Marte», sezione Il metano.
