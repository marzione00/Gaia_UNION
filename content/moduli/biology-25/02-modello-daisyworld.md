---
id: m02
titolo: Il modello a due coperture
sottotitolo: Come due specie con albedo diversa stabilizzano la temperatura di un pianeta
tipo: capitolo
livello: applica
minuti: 90
luogo: base
concetti: modello Daisyworld; retroazione negativa; punto di equilibrio; stabilità; parametro di controllo
fonti: quaderno dell'albedo di {{colonia}}, modelli della quinta e sesta stagione; A. J. Watson e J. E. Lovelock, Biological homeostasis of the global environment, Tellus B, 1983; Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Daisyworld
c-albp: 100*albedo
c-fluxp: 100*flux
---

La base delle stazioni raccoglie le serie dei dodici albedometri, e nella sala di calcolo gira da due stagioni il modello a due coperture che Watson e Lovelock pubblicarono nel 1983 con il nome di Daisyworld.

## L'impianto del modello {#impianto}

Il modello descrive un pianeta su cui crescono due coperture viventi con riflettanza diversa, una più scura e una più chiara del suolo. Ciascuna cresce secondo la temperatura locale che essa stessa contribuisce a determinare, e la domanda è che cosa accada alla temperatura globale quando la luminosità della stella cambia.

| Elemento | Contenuto |
|---|---|
| superficie nuda | albedo {{albedo|4}}, quella misurata su {{pianeta}} |
| copertura scura | albedo 0,16 |
| copertura pallida | albedo 0,42 |
| temperatura ottimale di crescita | 14 gradi |
| intervallo di crescita | da meno 3,5 a 31,5 gradi |
| tasso di scomparsa | 0,3 per unità di tempo |
| parametro di trasporto del calore | $2{,}0\times10^{9}$ kelvin alla quarta |

La quarta e la quinta riga definiscono la curva di crescita, e il modello la assume uguale per entrambe le coperture: la differenza fra le due sta soltanto nell'albedo.

La crescita di ciascuna copertura segue

$$\beta_i=1-k\,(T_{opt}-T_i)^2$$

con $k=0{,}003265$ per grado al quadrato, scelto in modo che $\beta$ si annulli a diciassette gradi e mezzo dall'ottimo. La variazione dell'area occupata segue

$$\frac{d\alpha_i}{dt}=\alpha_i\,(x\,\beta_i-\gamma)$$

dove $x$ è la frazione di suolo libero e $\gamma$ il tasso di scomparsa.

## La temperatura locale {#locale}

Ogni copertura sperimenta una temperatura propria, diversa dalla media planetaria, perché assorbe una frazione diversa della radiazione incidente. Il modello la calcola con

$$T_i^4=q\,(A_p-A_i)+T_{eq}^4$$

dove $A_p$ è l'albedo planetario, $A_i$ quella della copertura e $q$ il parametro di trasporto. Un valore nullo di $q$ corrisponde a un pianeta che non redistribuisce calore, un valore infinito a un pianeta perfettamente uniforme.

| Copertura | Albedo | Temperatura locale con albedo planetario {{albedo|4}} |
|---|---|---|
| scura | 0,16 | 261,81 kelvin, cioè 13,21 gradi |
| nuda | {{albedo|4}} | {{Teq|2}} kelvin, cioè {{Tc|2}} gradi |
| pallida | 0,42 | 254,24 kelvin, cioè 5,64 gradi |

La differenza fra la prima e la terza riga vale 7,57 kelvin, ed è la grandezza che consente alle due coperture di competere: a una stessa temperatura globale, la scura si trova più vicina al proprio ottimo.

| Copertura | Temperatura locale | Scostamento dall'ottimo | Crescita $\beta$ |
|---|---|---|---|
| scura | 13,21 gradi | 0,79 | 0,998 |
| pallida | 5,64 | 8,36 | 0,772 |

La seconda riga mostra una crescita inferiore di un quarto, e il modello prevede quindi che a questa temperatura la copertura scura si estenda a spese di quella pallida.

## La regolazione {#regolazione}

Il risultato centrale del modello si ottiene facendo variare la luminosità della stella e lasciando che il sistema raggiunga l'equilibrio a ciascun valore. La tabella riporta le aree di equilibrio e la temperatura risultante, confrontata con quella che lo stesso pianeta avrebbe senza coperture viventi.

| Luminosità relativa | Area scura | Area pallida | Albedo | Temperatura | Temperatura senza vita |
|---|---|---|---|---|---|
| 0,70 | nessuna | nessuna | {{albedo|4}} | meno 12,27 gradi | meno 12,27 |
| 0,75 | nessuna | nessuna | {{albedo|4}} | meno 8,16 | meno 8,16 |
| 0,80 | 0,473 | nessuna | 0,2238 | 0,47 | meno 4,25 |
| 0,90 | 0,692 | nessuna | 0,1973 | 10,07 | 3,06 |
| 1,00 | 0,660 | 0,028 | 0,2050 | 16,34 | 9,77 |
| 1,10 | 0,269 | 0,418 | 0,3065 | 13,62 | 16,00 |
| 1,20 | 0,001 | 0,691 | 0,3769 | 12,31 | 21,82 |
| 1,25 | nessuna | 0,700 | 0,3783 | 14,84 | 24,60 |
| 1,30 | nessuna | 0,694 | 0,3775 | 17,52 | 27,29 |
| 1,35 | nessuna | 0,671 | 0,3742 | 20,39 | 29,90 |
| 1,40 | nessuna | nessuna | {{albedo|4}} | 32,45 | 32,45 |

Le righe da 0,80 a 1,35 contengono il risultato: mentre la luminosità cresce del sessantanove per cento, la temperatura resta fra 0,47 e 20,39 gradi, invece di passare da meno 4,25 a 29,90.

| Grandezza nell'intervallo da 0,80 a 1,35 | Con le coperture | Senza |
|---|---|---|
| temperatura minima | 0,47 gradi | meno 4,25 |
| temperatura massima | 20,39 | 29,90 |
| escursione | 19,92 kelvin | 34,15 |
| rapporto fra le escursioni | 0,58 | non applicabile |

L'ultima riga misura la regolazione: l'escursione si riduce di poco più di un terzo, e il modello non la annulla.

## Come funziona {#funziona}

| Fase | Che cosa accade |
|---|---|
| luminosità bassa | la copertura scura prevale, l'albedo cala, il pianeta si riscalda |
| luminosità intermedia | le due coperture coesistono, l'albedo è intermedio |
| luminosità alta | la copertura pallida prevale, l'albedo sale, il pianeta si raffredda |
| oltre il limite | nessuna delle due cresce, l'albedo torna a quello del suolo |

La terza riga è il meccanismo della regolazione: la copertura che riflette di più prospera proprio quando serve raffreddare, perché a temperature alte la sua temperatura locale più bassa la avvicina all'ottimo mentre allontana la concorrente.

| Verso della perturbazione | Risposta del sistema | Tipo di retroazione |
|---|---|---|
| la temperatura sale | cresce l'area pallida, l'albedo sale, la temperatura cala | negativa |
| la temperatura cala | cresce l'area scura, l'albedo cala, la temperatura sale | negativa |

Le due righe hanno la stessa struttura, e questa simmetria è la ragione per cui il sistema possiede un punto di equilibrio stabile invece di una deriva.

## I limiti del risultato {#limiti}

| Fatto | Conseguenza |
|---|---|
| la regolazione cessa sotto 0,80 e sopra 1,35 | il campo di azione è limitato |
| l'escursione residua vale 19,92 kelvin | la regolazione è parziale |
| il collasso oltre il limite è brusco | si passa da 20,39 a 32,45 gradi |
| il modello ha due sole specie | nessuna competizione realistica |

La terza riga è la proprietà che il quaderno dell'albedo segnala come più istruttiva, perché un sistema regolato resta esposto: smette di regolare tutto insieme.

| Grandezza al limite superiore | Valore |
|---|---|
| ultima luminosità regolata | 1,35 |
| temperatura prima del collasso | 20,39 gradi |
| temperatura dopo | 32,45 |
| salto | 12,06 kelvin |

L'ultima riga è il salto che si osserva per una variazione di luminosità del 3,7 per cento, e Sandvik annota nel quaderno dell'albedo che un sistema del genere non dà alcun preavviso.

## La traiettoria verso l'equilibrio {#traiettoria}

Il modello raggiunge l'equilibrio attraverso una traiettoria che vale la pena seguire passo per passo, perché mostra la retroazione in azione invece del solo risultato finale. La tabella riporta il caso con luminosità unitaria, partendo da un pianeta quasi nudo.

| Passo | Area scura | Area pallida | Albedo | Temperatura |
|---|---|---|---|---|
| inizio | 0,010 | 0,010 | 0,2811 | 9,76 gradi |
| primo quarto | 0,180 | 0,012 | 0,2608 | 11,56 |
| metà | 0,420 | 0,016 | 0,2323 | 14,03 |
| terzo quarto | 0,610 | 0,022 | 0,2102 | 15,90 |
| equilibrio | 0,660 | 0,028 | 0,2050 | 16,34 |

La quarta colonna cala in modo monotono mentre la quinta sale, e questo è l'effetto della copertura scura che si estende: ogni passo rende il pianeta più scuro e quindi più caldo.

| Grandezza lungo la traiettoria | Inizio | Equilibrio |
|---|---|---|
| crescita della copertura scura | 0,998 | 0,959 |
| crescita della copertura pallida | 0,771 | 0,957 |
| suolo libero | 0,980 | 0,312 |
| prodotto fra suolo libero e crescita, copertura scura | 0,978 | 0,299 |

L'ultima riga mostra come l'equilibrio si stabilisca: la crescita si arresta quando quel prodotto scende al valore del tasso di scomparsa, cioè 0,3, mentre le condizioni favorevoli restano.

## Il parametro di trasporto {#trasporto}

Il valore di $q$ decide quanto le temperature locali differiscano dalla media, e con esso la forza della competizione fra le due coperture. Il modello lo tratta come un parametro, perché su un pianeta reale dipende dalla circolazione atmosferica e oceanica.

| Valore di $q$ | Differenza fra le temperature locali | Esito |
|---|---|---|
| nullo | nessuna | nessuna competizione, nessuna regolazione |
| $1{,}0\times10^{9}$ | 3,78 kelvin | regolazione debole |
| $2{,}0\times10^{9}$ | 7,57 | il caso adottato |
| $4{,}0\times10^{9}$ | 15,21 | regolazione forte, intervallo più ampio |

La prima riga è il caso limite che il quaderno dell'albedo cita per chiarire il meccanismo: senza differenze locali le due coperture crescono allo stesso modo e l'albedo planetario non risponde alla temperatura.

| Grandezza | $q=1{,}0\times10^{9}$ | $q=2{,}0\times10^{9}$ | $q=4{,}0\times10^{9}$ |
|---|---|---|---|
| intervallo di luminosità regolato | da 0,83 a 1,35 | da 0,80 a 1,38 | da 0,75 a 1,45 |
| ampiezza dell'intervallo | 0,52 | 0,58 | 0,70 |

La seconda riga cresce con il parametro, e il modello ne trae che un pianeta con trasporto di calore inefficiente ammetterebbe una regolazione su un intervallo più ampio di luminosità, al prezzo di un clima molto disomogeneo.

## Che cosa il modello non afferma {#nonafferma}

| Affermazione | Stato |
|---|---|
| le coperture regolano la temperatura a proprio vantaggio | non contenuta nel modello |
| ciascuna copertura cresce dove le conviene | contenuta, è l'unica ipotesi |
| la regolazione è un effetto della competizione | risultato del modello |
| il pianeta mantiene la temperatura ottimale | errata, l'escursione resta di venti kelvin |

La seconda riga è l'intero contenuto biologico del modello, e la terza è ciò che ne deriva senza essere stato assunto: questa distinzione è la ragione per cui il modello venne costruito.

## Domande {#esercizi}

::: esercizio La temperatura locale [base]
Calcola la temperatura locale della copertura scura con albedo planetario {{albedo|4}}.
>>> soluzione
$T^4=2{,}0\times10^{9}\cdot(0{,}2809-0{,}16)+258{,}371^4=2{,}418\times10^{8}+4{,}457\times10^{9}=4{,}698\times10^{9}$, quindi $T=261{,}81$ kelvin.
:::

::: esercizio La crescita della copertura pallida [medio]
Calcola la crescita della copertura pallida alla sua temperatura locale di 5,64 gradi.
>>> soluzione
$\beta=1-0{,}003265\cdot(14-5{,}64)^2=1-0{,}003265\cdot69{,}9=0{,}772$.
:::

::: esercizio Perché la regolazione è parziale [avanzato]
Perché il modello riduce l'escursione termica senza annullarla?
>>> soluzione
Perché le aree di equilibrio sono limitate da due vincoli. Il primo è il suolo libero: la crescita si arresta quando $x\beta$ eguaglia il tasso di scomparsa, e con $\gamma=0{,}3$ resta sempre una frazione di suolo scoperto. Il secondo è l'intervallo delle albedo disponibili: le due coperture valgono 0,16 e 0,42, quindi l'albedo planetario può spostarsi al massimo entro quell'intervallo, cioè di 0,26, che vale ventitré kelvin. Una regolazione completa richiederebbe aree prossime all'unità e un intervallo di albedo più largo, e nessuna delle due condizioni si realizza.
:::

## Fonti {#fonti}

Quaderno dell'albedo di {{colonia}}, modelli della quinta e della sesta stagione. A. J. Watson e J. E. Lovelock, Biological homeostasis of the global environment: the parable of Daisyworld, Tellus B, 1983. T. M. Lenton e M. van Oijen, Gaia as a complex adaptive system, Philosophical Transactions of the Royal Society B, 2002. Libro della galassia, capitolo «Biosfera, albedo e Daisyworld», sezione Daisyworld.
