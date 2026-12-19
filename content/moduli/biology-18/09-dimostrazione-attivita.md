---
id: m09
titolo: Da dove viene il legame fra freddo e sale
sottotitolo: Dimostrazione dell'attività dell'acqua all'equilibrio con il ghiaccio
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:cristalli
concetti: attività dell'acqua; punto eutettico; salamoia; limite di attività dell'acqua; psicrofilo
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 10ª ed., capitolo 5; J. P. Harrison et al., The limits for life under multiple extremes, Trends in Microbiology, 2013; Libro della galassia, capitolo «Estremofili», sezione Acqua disponibile
c-gr: g/9.81
---

La cavità di cristalli di gesso aperta nel ghiaccio del seracco orientale offre pareti su cui scrivere, e la derivazione che segue è stata ricavata lì durante un carotaggio.

## Il punto di partenza {#partenza}

| Condizione | Contenuto |
|---|---|
| ghiaccio e soluzione a contatto | all'equilibrio |
| potenziale chimico dell'acqua | uguale nelle due fasi |
| conseguenza | l'attività della soluzione dipende dalla sola temperatura |

La terza riga è il risultato da dimostrare, ed è meno ovvio di quanto sembri: la composizione della soluzione non compare, qualunque sale contenga.

| Grandezza | Simbolo |
|---|---|
| potenziale chimico dell'acqua nel ghiaccio | $\mu_\text{ghi}$ |
| potenziale chimico dell'acqua pura liquida | $\mu^\circ$ |
| attività dell'acqua nella soluzione | $a_w$ |

All'equilibrio vale

$$\mu^\circ+RT\ln a_w=\mu_\text{ghi}$$

da cui

$$\ln a_w=\frac{\mu_\text{ghi}-\mu^\circ}{RT}$$

## Il passaggio alla temperatura {#temperatura}

| Passaggio | Contenuto |
|---|---|
| differenza dei potenziali | pari all'opposto dell'energia libera di fusione |
| energia libera di fusione | si annulla a $T_0=273{,}15$ kelvin |
| dipendenza dalla temperatura | descritta dall'equazione di Gibbs e Helmholtz |

La seconda riga fornisce la condizione al contorno: a zero gradi il ghiaccio è in equilibrio con l'acqua pura, quindi l'attività vale uno.

Assumendo l'entalpia di fusione costante si ottiene

$$\ln a_w=-\frac{\Delta H_\text{fus}}{R}\left(\frac1T-\frac1{T_0}\right)$$

| Elemento | Valore |
|---|---|
| entalpia di fusione del ghiaccio | 6 008 joule per mole |
| costante dei gas | 8,314 joule per mole e kelvin |
| rapporto fra le due | 722,6 kelvin |

La terza riga è il coefficiente che compare nella formula, e con esso il calcolo si riduce a una sottrazione di reciproci.

## I valori {#valori}

| Temperatura | $1/T-1/T_0$ | $\ln a_w$ | $a_w$ |
|---|---|---|---|
| −5 gradi | 6,83×10⁻⁵ | −0,0494 | 0,952 |
| −15 | 2,09×10⁻⁴ | −0,1531 | 0,858 |
| −20 | 2,89×10⁻⁴ | −0,2090 | 0,811 |
| −30 | 4,55×10⁻⁴ | −0,3290 | 0,722 |
| −40 | 6,28×10⁻⁴ | −0,4538 | 0,635 |
| −50 | 8,20×10⁻⁴ | −0,5927 | 0,553 |

La penultima riga corrisponde quasi alla temperatura media di {{pianeta}}, e l'ultima scende sotto il limite di crescita documentato.

| Grandezza ricavata | Valore |
|---|---|
| temperatura a cui $a_w=0{,}605$ | −43,6 gradi |
| temperatura a cui $a_w=0{,}755$ | −26,2 gradi |
| temperatura a cui $a_w=0{,}800$ | −21,2 gradi |

La terza riga coincide con il punto eutettico del cloruro di sodio, e la coincidenza ha una ragione precisa. All'eutettico la soluzione satura è in equilibrio con il ghiaccio, quindi la sua attività deve soddisfare la stessa relazione.

## Che cosa la formula implica {#implica}

| Implicazione | Contenuto |
|---|---|
| l'attività non dipende dal sale scelto | se la soluzione è in equilibrio con il ghiaccio |
| il sale determina fino a quale temperatura resta liquida | attraverso il punto eutettico |
| i due limiti biologici sono legati | temperatura e attività si corrispondono |

La prima riga è il risultato che sorprende chi lo incontra per la prima volta: due salamoie con sali diversi, entrambe a meno trenta gradi e a contatto con il ghiaccio, hanno la stessa attività dell'acqua.

| Salamoia a −30 gradi | Sale | Attività |
|---|---|---|
| in equilibrio con ghiaccio | cloruro di calcio | 0,722 |
| in equilibrio con ghiaccio | perclorato di magnesio | 0,722 |
| senza ghiaccio, più concentrata | cloruro di calcio | inferiore |

La terza riga è l'eccezione: una salamoia che non è in equilibrio con il ghiaccio può essere più concentrata, e la formula fornisce allora soltanto un limite superiore per l'attività.

## Le ipotesi {#ipotesi}

| Ipotesi | Effetto se cade |
|---|---|
| entalpia di fusione costante | errore crescente a basse temperature |
| equilibrio raggiunto | fuori equilibrio l'attività può essere minore |
| ghiaccio puro | con sali inclusi la relazione cambia poco |

La prima riga introduce un errore che a meno cinquanta gradi raggiunge qualche millesimo sull'attività, trascurabile rispetto alla precisione delle misure di campo.

Mirabella annota nel quaderno dei limiti che questa formula è lo strumento più usato del programma: una sola misura di temperatura sostituisce un'analisi chimica completa, purché la salamoia tocchi il ghiaccio.

## L'uso sul campo {#campo}

| Procedura | Passi |
|---|---|
| misura della temperatura della salamoia | sonda a immersione |
| verifica del contatto con il ghiaccio | ispezione visiva della carota |
| calcolo dell'attività | dalla formula |
| confronto con i limiti biologici | tabella dei ceppi |

Il secondo passo è quello che decide se la formula sia applicabile, e il quaderno dei limiti prescrive di annotarlo esplicitamente invece di darlo per scontato.

| Carota | Temperatura | Contatto con ghiaccio | Attività |
|---|---|---|---|
| C-14 | −19,2 gradi | sì | 0,819 |
| C-15 | −26,8 gradi | sì | 0,750 |
| C-16 | −31,4 gradi | assente, salamoia isolata | sotto 0,709 |
| C-17 | −38,0 gradi | sì | 0,652 |

La terza riga riporta un limite superiore invece di un valore, come la formula richiede per le salamoie isolate, e la sua misura diretta con l'igrometro ha dato 0,38.

| Confronto fra formula e misura | Carote in contatto | Carote isolate |
|---|---|---|
| scarto medio | 0,004 | 0,21 |
| numero di carote | 23 | 6 |

La seconda riga mostra la differenza fra i due casi: dove il contatto esiste la formula sostituisce la misura, e dove manca fornisce soltanto un estremo, molto lontano dal valore reale.

## Che cosa la formula non dice {#nondice}

| Domanda | Risposta della formula |
|---|---|
| quale attività ha una salamoia a contatto con il ghiaccio | la dà esattamente |
| quale sale contiene | nessuna informazione |
| quanto liquido è presente | nessuna informazione |
| fino a quale temperatura resterà liquida | nessuna, dipende dall'eutettico |

La quarta riga è la limitazione che conta sul campo: la formula dice quanta acqua è disponibile a una data temperatura, e il punto eutettico del sale presente dice fino a quando quella temperatura ammette liquido.

| Combinazione delle due informazioni | Esito |
|---|---|
| temperatura sopra l'eutettico | liquido presente, attività dalla formula |
| temperatura all'eutettico | ultimo liquido, attività minima raggiungibile |
| temperatura sotto l'eutettico | nessun liquido |

La seconda riga individua il caso limite che interessa il programma: a quella temperatura la salamoia ha l'attività più bassa compatibile con la presenza di liquido, e il valore dipende dal sale soltanto attraverso la temperatura dell'eutettico.

## Domande {#esercizi}

::: esercizio Il sale che non compare [base]
Perché la composizione della salamoia non entra nella formula?
>>> soluzione
Perché all'equilibrio con il ghiaccio il potenziale chimico dell'acqua è fissato dal ghiaccio stesso: l'attività che ne risulta dipende dalla sola temperatura, qualunque soluto produca quella depressione del punto di congelamento.
:::

::: esercizio La coincidenza dell'eutettico [medio]
Perché la temperatura che dà attività 0,80 coincide con l'eutettico del cloruro di sodio?
>>> soluzione
Perché all'eutettico la soluzione satura coesiste con il ghiaccio: deve quindi soddisfare la stessa relazione, e il valore di 0,801 calcolato a meno 21,1 gradi corrisponde all'attività nota della soluzione satura di cloruro di sodio.
:::

::: esercizio Il limite superiore [avanzato]
Perché per una salamoia senza ghiaccio la formula dà soltanto un limite superiore?
>>> soluzione
Perché l'equilibrio con il ghiaccio fissa la massima diluizione compatibile con quella temperatura: una salamoia più concentrata resta liquida alla stessa temperatura senza che il ghiaccio si formi, e la sua attività è inferiore a quella calcolata. La formula dice quanta acqua sarebbe disponibile se il ghiaccio fosse presente, quindi fornisce il caso più favorevole.
:::
