---
id: m20
titolo: Quattordici problemi su DNA ed espressione
sottotitolo: Dalle regole di Chargaff al tempo di risposta
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: DNA; regole di Chargaff; codice genetico; RNA messaggero; tempo di risposta; contaminazione; replicazione semiconservativa
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §3.1-4.2, 12.1; Libro della galassia, capitolo «DNA, codice genetico ed espressione», sezione Esercizi
c-gr: g/9.81
c-co2p: 100*co2
c-albp: 100*albedo
---

Il relitto del primo modulo di atterraggio, ancora sul ghiaccio a due chilometri da {{colonia}}, serve da deposito di attrezzatura e la sua paratia interna porta scritti i problemi usati per l'addestramento.

## Dati di riferimento {#dati}

| Grandezza | Valore su {{pianeta}} |
|---|---|
| gravità superficiale | {{g|2}} m/s², pari a {{gr|3}} volte quella terrestre |
| pressione atmosferica | {{pBar|3}} bar |
| anidride carbonica | {{co2p|1}} % |
| temperatura media | {{Tc|1}} °C |
| frazione di luce riflessa | {{albp|0}} % |
| durata dell'anno | {{year|1}} giorni terrestri |

| Costante o parametro | Valore |
|---|---|
| massa molare media di una coppia di basi | 650 g/mol |
| distanza fra coppie adiacenti | 0,34 nm |
| costante di Avogadro | 6,022×10²³ mol⁻¹ |
| accumulo di ghiaccio | 0,80 cm all'anno locale |
| tempo di dimezzamento del DNA nel ghiaccio | 1 200 anni locali |
| velocità della forcella nei batteri | 1 000 coppie al secondo |

## Come affrontarli {#metodo}

I problemi si risolvono con sei relazioni, e riconoscere quale serve è metà del lavoro.

| Relazione | Quando si usa |
|---|---|
| regole di Chargaff | si chiedono percentuali di basi |
| lunghezza uguale a coppie per 0,34 nm | si confronta il DNA con il suo contenitore |
| massa uguale a coppie per 650 diviso Avogadro | si chiede una massa |
| livello stazionario uguale ad α diviso δ | si chiede quante copie di messaggero |
| tempo di risposta uguale a ln2 diviso δ | si chiede quanto tempo serve |
| età uguale a profondità diviso accumulo | si parla di carote di ghiaccio |

**Primo passaggio.** Controllare se la grandezza richiesta riguarda il DNA, l'RNA oppure il ghiaccio, perché le tre famiglie di formule non si mescolano.

**Secondo passaggio.** Verificare le unità, in particolare la distinzione fra anni locali e terrestri, che su questo pianeta stanno in rapporto {{year|1}} a 365.

**Terzo passaggio.** Controllare gli ordini di grandezza: una massa di DNA è sempre minuscola, una lunghezza distesa è sempre molto maggiore del contenitore, e un tempo di risposta è dell'ordine dei minuti.

## Errori ricorrenti {#ricorrenti}

Il registro delle lettere elenca gli errori che compaiono più spesso nelle correzioni, con il controllo che li intercetta.

| Errore | Come accorgersene |
|---|---|
| confondere anni locali e terrestri | il risultato differisce di un fattore 1,53 |
| usare la massa di una base invece di una coppia | la massa risulta circa dimezzata |
| sommare le precisioni invece di moltiplicarle | l'errore finale risulta maggiore di ciascun passaggio |
| applicare il tempo di risposta alla produzione | il risultato dipende da α, che non vi compare |
| trattare il livello stazionario come un massimo | si ottiene un valore raggiunto e poi superato |

La terza riga riguarda il calcolo della precisione a più livelli: tre controlli indipendenti con errori di $10^{-5}$, $10^{-2}$ e $10^{-2}$ danno un errore finale di $10^{-9}$, perché le probabilità si moltiplicano.

La quinta riga descrive un fraintendimento del modello: il livello stazionario è un valore di equilibrio, quindi la curva vi tende senza superarlo, e una soluzione che lo oltrepassa contiene un errore di segno.

| Controllo finale | Che cosa verifica |
|---|---|
| ordine di grandezza | il risultato è plausibile |
| unità | la grandezza è quella richiesta |
| caso limite | la formula si comporta bene a zero e all'infinito |

La terza riga è il controllo che il laboratorio richiede per i problemi di livello avanzato: ponendo il tempo a zero il livello deve annullarsi, e per tempi lunghi deve tendere al valore stazionario.

## Problemi {#esercizi}

::: esercizio Le quattro percentuali [base]
In un campione la guanina vale il 22 per cento. Quali sono le altre tre percentuali?
>>> soluzione
La citosina vale anch'essa 22, quindi adenina e timina si dividono il restante 56, cioè 28 ciascuna.
:::

::: esercizio La lunghezza distesa [base]
Quanto è lungo, disteso, un cromosoma di 2,5×10⁸ coppie?
>>> soluzione
$2{,}5\times10^{8} \times 0{,}34\ \text{nm} = 8{,}5\times10^{7}\ \text{nm} = 8{,}5$ cm.
:::

::: esercizio La massa di un genoma [base]
Quale massa ha un genoma di 3,0×10⁹ coppie?
>>> soluzione
$3{,}0\times10^{9} \times 650/(6{,}022\times10^{23}) = 3{,}2\times10^{-12}$ g.
:::

::: esercizio L'età di una carota [base]
A quale età corrisponde una profondità di 12 m?
>>> soluzione
$1\,200\ \text{cm}/0{,}80 = 1\,500$ anni locali.
:::

::: esercizio Il livello stazionario [base]
Con produzione di 8 trascritti al minuto e tempo di dimezzamento di 6 minuti, quale livello stazionario?
>>> soluzione
$\delta = \ln 2/6 = 0{,}1155$ al minuto, quindi $m_\infty = 8/0{,}1155 = 69$ copie.
:::

::: esercizio La durata della replicazione [medio]
Un cromosoma batterico di 3,8×10⁶ coppie viene copiato da due forcelle. Quanto dura?
>>> soluzione
Ogni forcella copia $1{,}9\times10^{6}$ coppie a 1 000 al secondo, cioè 1 900 secondi, pari a 32 minuti.
:::

::: esercizio Il DNA residuo [medio]
Quale frazione del DNA iniziale resta in un campione di 3 600 anni locali?
>>> soluzione
Tre tempi di dimezzamento, quindi $0{,}5^{3} = 0{,}125$, cioè il dodici e mezzo per cento.
:::

::: esercizio Il tempo di risposta [medio]
Due geni hanno messaggeri con tempi di dimezzamento di 3 e 30 minuti. Quale risponde prima, e di quanto?
>>> soluzione
Il primo, perché il tempo di risposta vale $\ln 2/\delta$ ed è pari al tempo di dimezzamento stesso: 3 minuti contro 30, cioè dieci volte più rapido.
:::

::: esercizio La compattazione [medio]
Un DNA umano disteso misura 2,1 m e sta in un nucleo di 6 µm. Quale fattore di compattazione lineare?
>>> soluzione
$2{,}1\ \text{m}/6\times10^{-6}\ \text{m} = 3{,}5\times10^{5}$.
:::

::: esercizio Le cellule nel ghiaccio [medio]
Da 0,45 ng di DNA per grammo di ghiaccio, quanti genomi batterici da 4,6×10⁶ coppie?
>>> soluzione
La massa di un genoma vale $5{,}0\times10^{-15}$ g, quindi $4{,}5\times10^{-10}/5{,}0\times10^{-15} = 9{,}0\times10^{4}$ genomi per grammo.
:::

::: esercizio La frazione moderna [avanzato]
Un campione ha frammenti lunghi in media 420 basi. Sapendo che il materiale antico ne ha 120 e quello recente 3 800, quale frazione moderna?
>>> soluzione
Trattando la lunghezza media come media pesata, $420 = 120(1-x) + 3\,800x$, da cui $x = 300/3\,680 = 0{,}082$, cioè l'otto e due per cento. La stima assume che le due popolazioni abbiano lunghezze fisse, mentre in realtà entrambe hanno una distribuzione, quindi il risultato è indicativo.
:::

::: esercizio Il costo del flusso [avanzato]
Un gene mantiene 150 copie di messaggero con un tempo di dimezzamento di 4 minuti. Quanti trascritti produce in un'ora, e quanti ne produrrebbe con vita di 40 minuti?
>>> soluzione
In regime stazionario la produzione vale il livello per la costante di degradazione: $\alpha = 150 \times \ln 2/4 = 26$ al minuto, cioè 1 560 in un'ora. Con vita di 40 minuti servirebbero $150 \times \ln 2/40 = 2{,}6$ al minuto, cioè 156 in un'ora, dieci volte meno per lo stesso livello.
:::

::: esercizio La precisione cumulata [avanzato]
Con precisione 10⁻⁹ per coppia, quanti errori attendersi copiando un genoma di 3,0×10⁹ coppie, e che cosa implica per una popolazione di 10¹² cellule?
>>> soluzione
Gli errori attesi per copiatura valgono $3{,}0\times10^{9} \times 10^{-9} = 3$, quindi ogni cellula figlia porta in media tre nuove sostituzioni. In una popolazione di $10^{12}$ cellule, ogni divisione introduce $3\times10^{12}$ sostituzioni nuove distribuite sull'intera popolazione.
:::

::: esercizio Dal ghiaccio alla massa [avanzato]
Un bacino glaciale di 8,0×10³ km² e 150 m di spessore contiene 0,21 ng di DNA per grammo. Quale massa di DNA, e quante volte la massa di DNA dispersa dalla colonia in cinque anni, stimata in 0,42 kg?
>>> soluzione
Il volume vale $8{,}0\times10^{3}\ \text{km}^2 \times 0{,}150\ \text{km} = 1{,}2\times10^{3}\ \text{km}^3 = 1{,}2\times10^{12}\ \text{m}^3$. Con una densità del ghiaccio di 917 kg/m³ la massa è $1{,}1\times10^{15}$ kg, cioè $1{,}1\times10^{18}$ g. Il DNA contenuto vale $1{,}1\times10^{18} \times 2{,}1\times10^{-10}\ \text{g} = 2{,}3\times10^{8}$ g, cioè $2{,}3\times10^{5}$ kg, circa mezzo milione di volte il DNA disperso dalla colonia.
:::
