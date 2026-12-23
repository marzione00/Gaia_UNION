---
id: m04
titolo: Costruire una pila e misurarla
sottotitolo: La serie di reattività, la pila di Daniell e la verifica dell'equazione di Nernst
tipo: esperimento
livello: base
minuti: 50
luogo: sito:stazione
concetti: cella galvanica; anodo; catodo; ponte salino; forza elettromotrice; serie dei potenziali; equazione di Nernst
fonti: A. I. Vogel, Vogel’s Textbook of Quantitative Chemical Analysis, 6ª edizione, Prentice Hall, 2000, capitolo 15; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 20-2; A. J. Bard, R. Parsons, J. Jordan, Standard Potentials in Aqueous Solution, Marcel Dekker, 1985; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «Le celle galvaniche»
---

## Che cosa si vuole mostrare {#scopo}

L'esperienza ha tre parti. La prima stabilisce la serie di reattività dei metalli per via chimica, senza strumenti. La seconda costruisce una pila e ne misura la tensione, confrontandola con i potenziali tabulati. La terza verifica l'equazione di Nernst cambiando le concentrazioni.

Tove Lindqvist la assegna come esperienza centrale del capitolo, perché le tre parti insieme coprono l'intero apparato concettuale.

## Materiale {#materiale}

Lamine di zinco, rame, nichel, piombo e argento, di due centimetri per cinque, pulite con carta abrasiva fine e sgrassate con etanolo. Soluzioni 1,00 molari di solfato di zinco, solfato di rame, solfato di nichel, nitrato di piombo e nitrato d'argento. Soluzioni diluite 0,100, 0,0100 e 0,00100 molari di solfato di rame. Cloruro di potassio per i ponti salini, agar, becher da cinquanta millilitri, tubi a U, un multimetro con impedenza d'ingresso superiore a dieci megaohm, coccodrilli e cavi.

Il nitrato d'argento macchia la pelle in modo persistente e il nitrato di piombo è tossico. Si lavora con i guanti, e le soluzioni esauste vanno nei contenitori di recupero, perché il piombo e l'argento della scuola di {{colonia}} tornano all'impianto.

## Prima parte: la serie per via chimica {#serie}

Si preparano venti provette, con ogni combinazione di metallo e soluzione, escluse quelle in cui metallo e ione coincidono.

In ciascuna provetta si immerge la lamina nella soluzione e si attendono dieci minuti, osservando se la lamina si ricopre di un deposito e se la soluzione cambia colore.

| Lamina | in Zn²⁺ | in Ni²⁺ | in Pb²⁺ | in Cu²⁺ | in Ag⁺ |
|---|---|---|---|---|---|
| zinco | idem | deposito | deposito | deposito | deposito |
| nichel | nessuna | idem | deposito | deposito | deposito |
| piombo | nessuna | nessuna | idem | deposito | deposito |
| rame | nessuna | nessuna | nessuna | idem | deposito |
| argento | nessuna | nessuna | nessuna | nessuna | idem |

La tabella è triangolare, e la triangolarità è il risultato. Ogni metallo riduce gli ioni dei metalli che stanno alla sua destra e lascia inalterati quelli alla sua sinistra, e l'ordine che ne risulta è zinco, nichel, piombo, rame, argento.

L'ordine coincide con quello dei potenziali standard, e questo è il punto dell'esperienza: la serie si può stabilire senza misurare alcuna tensione, osservando quali reazioni avvengono.

## Seconda parte: la pila {#pila}

Si prepara un ponte salino riempiendo un tubo a U con una soluzione calda di cloruro di potassio al venti per cento in agar al tre per cento, e lasciandolo raffreddare. Per le celle con argento o piombo si usa al suo posto nitrato di potassio, perché il cloruro farebbe precipitare entrambi gli ioni.

Si montano due becher, uno con la lamina di zinco in solfato di zinco 1,00 molari, l'altro con la lamina di rame in solfato di rame 1,00 molari, collegati dal ponte.

Si collega il multimetro, con il puntale nero allo zinco e il rosso al rame, e si legge la tensione a vuoto.

Il valore atteso è 1,10 volt. La classe di quest'anno ha letto 1,08, con uno scostamento di due centesimi attribuibile soprattutto alla pulizia delle lamine.

Si ripete con le altre combinazioni di metalli, e si confrontano le tensioni misurate con le differenze dei potenziali tabulati.

| Cella | $E^\circ$ atteso (V) | Misurato (V) |
|---|---|---|
| Zn / Cu | 1,10 | 1,08 |
| Zn / Ag | 1,56 | 1,53 |
| Zn / Ni | 0,50 | 0,47 |
| Ni / Cu | 0,60 | 0,58 |
| Cu / Ag | 0,46 | 0,45 |
| Pb / Cu | 0,47 | 0,45 |

Gli scostamenti sono tutti negativi e compresi fra uno e tre centesimi, il che indica una causa sistematica invece di errori casuali.

## Terza parte: Nernst {#nernstparte}

Si sostituisce il solfato di rame 1,00 molari con le soluzioni diluite, mantenendo lo zinco a 1,00, e si rilegge la tensione.

| $[\mathrm{Cu^{2+}}]$ (M) | $E$ atteso (V) | Misurato (V) |
|---|---|---|
| 1,00 | 1,100 | 1,080 |
| 0,100 | 1,070 | 1,052 |
| 0,0100 | 1,041 | 1,021 |
| 0,00100 | 1,011 | 0,989 |

Il valore atteso si calcola con l'equazione di Nernst: $E = 1{,}100 - (0{,}0592/2)\log(1/[\mathrm{Cu^{2+}}])$, cioè 0,0296 volt in meno per ogni fattore dieci di diluizione.

La misura dà una pendenza di 0,0303 volt per decade, contro i 0,0296 teorici: l'accordo è entro il due e mezzo per cento, e la differenza è dentro l'errore della lettura.

## Elaborazione {#elaborazione}

La prima parte dà l'ordine dei metalli, che si confronta con la tabella dei potenziali.

La seconda parte dà le forze elettromotrici, e lo scostamento sistematico, di uno fino a tre centesimi, si attribuisce a tre cause: la pulizia delle lamine, che portano uno strato di ossido, ed è la più importante; il potenziale di giunzione liquida, cioè la differenza che si forma all'interfaccia fra due soluzioni diverse; e la caduta sul ponte salino, che con un multimetro da dieci megaohm resta sotto il millivolt e diventa sensibile solo se il ponte è asciutto o mal immerso.

La terza parte dà la pendenza di Nernst, che è il risultato più informativo perché resta indipendente sia dai potenziali standard sia dagli scostamenti sistematici. Una pendenza corretta conferma che il numero di elettroni scambiati è due e che l'equazione descrive il sistema.

## Errori da evitare {#errori}

Usare un multimetro a bassa impedenza, che carica la cella e abbassa la lettura di decine di millivolt.

Lasciare il ponte salino fuori dalle soluzioni fra una misura e l'altra, perché si disidrata e la sua resistenza cresce.

Toccare le lamine con le dita dopo la pulizia.

Riutilizzare il ponte salino fra celle con ioni diversi senza risciacquarlo, perché trascina ioni da una cella all'altra.

Invertire i puntali e riportare una tensione negativa come se fosse un risultato: il segno dice soltanto quale elettrodo è il catodo.

## Domande {#esercizi}

::: esercizio La tabella triangolare [base]
Perché la tabella della prima parte risulta triangolare?
>>> soluzione
Perché ogni metallo riduce gli ioni dei metalli meno reattivi e lascia inalterati quelli dei più reattivi. L'ordinamento produce reazioni su un solo lato della diagonale.
:::

::: esercizio Lo scostamento sistematico [medio]
Perché gli scostamenti della seconda parte sono tutti negativi?
>>> soluzione
Perché la causa principale, lo strato di ossido sulle lamine, abbassa sempre la tensione misurata, e le altre due contribuiscono poco. Un errore casuale darebbe scostamenti di entrambi i segni.
:::

::: esercizio La pendenza di Nernst [avanzato]
Perché la pendenza misurata nella terza parte è il risultato più affidabile dell'esperienza?
>>> soluzione
Perché è una differenza fra misure consecutive sullo stesso apparato, quindi gli errori sistematici comuni si elidono. Il suo valore dipende soltanto dal numero di elettroni scambiati e dalla temperatura.
:::
