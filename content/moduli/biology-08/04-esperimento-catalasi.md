---
id: m04
titolo: La catalasi delle patate
sottotitolo: Misurare un enzima con un cilindro graduato e un cronometro
tipo: esperimento
livello: base
minuti: 50
luogo: sito:serre
concetti: enzima; sito attivo; denaturazione; numero di turnover; catalizzatore
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §6.5; D. C. Harris, Quantitative Chemical Analysis, 10ª ed., cap. 19; Libro della galassia, capitolo «Energia, enzimi e catalisi», sezione Un'esperienza: la catalasi della patata
c-gr: g/9.81
---

Le serre di {{colonia}} producono tre tonnellate di patate per raccolto, e gli scarti della cernita servono all'esercitazione di enzimologia che Ilse Brandt tiene due volte per stagione.

La catalasi è l'enzima più comodo che una colonia possa avere: abbondante, robusto, e il suo prodotto è un gas che si misura con un cilindro.

## La reazione {#reazione}

La catalasi decompone il perossido di idrogeno in acqua e ossigeno.

$$2\,\mathrm{H_2O_2} \longrightarrow 2\,\mathrm{H_2O} + \mathrm{O_2}$$

La reazione è fortemente esoergonica, con energia di Gibbs standard di circa meno 206 chilojoule per mole di perossido, e senza catalizzatore procede lentamente.

L'enzima la accelera di un fattore enorme: il suo numero di turnover arriva a dieci milioni di molecole al secondo per molecola di enzima, fra i valori più alti conosciuti.

| Condizione | Tempo di dimezzamento del perossido allo 0,9 % |
|---|---|
| soluzione pura, al buio, 20 °C | mesi |
| con tracce di ferro | giorni |
| con un granello di biossido di manganese | minuti |
| con catalasi della patata | secondi |

L'ultima riga è il motivo dell'esercitazione: l'effetto si vede a occhio nudo e si misura con strumenti elementari.

## L'apparecchio {#apparecchio}

Il montaggio sta su un banco e usa quello che le serre hanno.

| Componente | Funzione |
|---|---|
| beuta da 100 mL con tappo forato | recipiente di reazione |
| tubo di gomma | porta il gas al cilindro |
| cilindro graduato da 100 mL capovolto in acqua | raccoglie e misura l'ossigeno |
| cronometro | misura i tempi |
| bilancia a 0,01 g | pesa i dischi di patata |
| termostato ad acqua | fissa la temperatura |

Si pesano dischi di patata di spessore costante, si mettono nella beuta con venti millilitri di perossido all'uno per cento, si tappa e si legge il volume di gas a intervalli di dieci secondi.

## I dati di una sessione {#dati}

La tabella riporta la sessione della classe di quest'anno, con due grammi di patata a venti gradi.

| Tempo (s) | Volume di ossigeno (mL) |
|---|---|
| 0 | 0 |
| 10 | 11 |
| 20 | 21 |
| 30 | 29 |
| 40 | 36 |
| 60 | 46 |
| 90 | 55 |
| 120 | 60 |
| 180 | 64 |
| 240 | 65 |

La velocità iniziale si legge dalla pendenza nei primi venti secondi, circa 1,1 millilitri al secondo.

Il volume finale, sessantacinque millilitri, corrisponde al perossido consumato per intero: venti millilitri all'uno per cento contengono 0,2 grammi di perossido, cioè

$$n = \frac{0{,}200}{34{,}01} = 5{,}88\times10^{-3} \ \text{mol} ,$$

che danno metà di quella quantità in ossigeno, cioè $2{,}94\times10^{-3}$ moli.

A venti gradi e alla pressione della serra, 101 kilopascal, il volume atteso vale

$$V = \frac{nRT}{p} = \frac{2{,}94\times10^{-3} \times 8{,}314 \times 293}{1{,}01\times10^{5}} = 7{,}09\times10^{-5} \ \text{m}^3 ,$$

cioè 70,9 millilitri.

Il valore misurato, sessantacinque, è il novantadue per cento dell'atteso, e lo scarto si spiega con l'ossigeno disciolto nell'acqua del cilindro e con il volume morto del tubo.

## Le varianti {#varianti}

L'esercitazione prosegue con quattro varianti, una per gruppo.

| Variante | Che cosa cambia | Risultato atteso |
|---|---|---|
| doppia quantità di patata | più enzima | velocità iniziale doppia, volume finale uguale |
| patata bollita cinque minuti | enzima denaturato | nessuna reazione visibile |
| perossido doppio | più substrato | volume finale doppio, velocità iniziale poco diversa |
| a 40 °C | temperatura maggiore | velocità iniziale maggiore, poi caduta |

La terza riga è quella che insegna di più, perché distingue la saturazione: se l'enzima è già saturato all'uno per cento, raddoppiare il substrato non cambia la velocità iniziale.

I dati della classe danno, per la terza variante, una velocità iniziale di 1,2 millilitri al secondo contro 1,1, cioè un aumento del nove per cento a fronte di un raddoppio della concentrazione.

L'enzima è quindi quasi saturato, e la costante di Michaelis risulta molto minore della concentrazione usata.

## Il conto sulla costante {#km}

Dai due punti si ricava una stima.

Con $v_1 = 1{,}1$ a concentrazione $c$ e $v_2 = 1{,}2$ a concentrazione $2c$, il rapporto delle velocità vale

$$\frac{v_2}{v_1} = \frac{2c(K_m + c)}{c(K_m + 2c)} = 1{,}09 ,$$

da cui, risolvendo,

$$2K_m + 2c = 1{,}09 K_m + 2{,}18 c \quad \Longrightarrow \quad K_m = 0{,}20 \, c .$$

Con una concentrazione iniziale di perossido all'uno per cento, cioè 0,294 moli per litro, la costante risulta di circa 59 millimoli per litro.

Il valore di letteratura per la catalasi è dell'ordine di decine di millimoli per litro, quindi la stima della classe, ottenuta con un cilindro e un cronometro, cade nell'intervallo giusto.

Brandt usa questo risultato come chiusura, perché mostra che una grandezza cinetica si può misurare con strumenti elementari purché il disegno dell'esperimento sia corretto.

## Domande {#esercizi}

::: esercizio La patata bollita [base]
Perché la patata bollita non produce ossigeno?
>>> soluzione
Perché il calore rompe i legami deboli che tengono ripiegata la proteina, l'enzima si denatura e il sito attivo perde la geometria necessaria. La reazione resta possibile dal punto di vista energetico e procede senza catalizzatore troppo lentamente per essere visibile.
:::

::: esercizio Il volume atteso [medio]
Con 30 mL di perossido all'1 per cento, quale volume di ossigeno ci si aspetta a 20 gradi e 101 kPa?
>>> soluzione
La massa di perossido vale 0,30 grammi, cioè $8{,}82\times10^{-3}$ moli, che danno $4{,}41\times10^{-3}$ moli di ossigeno. Il volume è $4{,}41\times10^{-3} \times 8{,}314 \times 293/1{,}01\times10^{5} = 1{,}06\times10^{-4}$ metri cubi, cioè 106 millilitri.
:::

::: esercizio Il disegno che manca [avanzato]
L'esercitazione misura la velocità iniziale a due concentrazioni. Quali controlli servirebbero per una stima affidabile della costante di Michaelis?
>>> soluzione
Servono almeno sei concentrazioni distribuite su due ordini di grandezza attorno al valore atteso, perché due punti vicini al regime saturato danno una stima dominata dall'errore. Serve inoltre verificare che la velocità letta sia davvero iniziale, cioè misurata prima che il substrato si consumi apprezzabilmente, e per la catalasi questo significa leggere nei primi cinque secondi invece che nei primi venti.
:::
