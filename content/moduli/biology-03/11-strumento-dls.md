---
id: m11
titolo: Misurare vescicole che non si vedono
sottotitolo: La diffusione dinamica della luce e i suoi inganni
tipo: strumento
livello: applica
minuti: 40
luogo: sito:stazione
concetti: vescicola; liposoma; micella; concentrazione micellare critica; doppio strato
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7ª edizione, Cengage, 2018, capitolo 34; I. A. Chen, P. Walde, From Self-Assembled Vesicles to Protocells, Cold Spring Harbor Perspectives in Biology 2 (2010) a002170; A. D. Bangham, M. M. Standish, J. C. Watkins, Diffusion of Univalent Ions across the Lamellae of Swollen Phospholipids, Journal of Molecular Biology 13 (1965) 238-252; Libro della galassia, capitolo «Membrane e protocellule», sezione «Micelle, doppi strati e vescicole»
---

## Il problema {#problema}

Le vescicole hanno diametri fra cinquanta nanometri e venti micrometri, quindi la maggior parte sta sotto il limite del microscopio ottico.

Serve un metodo che misuri dimensioni senza vederle, e quello che la stazione usa sfrutta il moto browniano.

## Il principio {#principio}

Una particella sospesa in un liquido si muove per agitazione termica, con un coefficiente di diffusione dato dalla relazione di Stokes ed Einstein:

$$D = \frac{k_B T}{6\pi\eta r} .$$

Le particelle piccole si muovono in fretta, quelle grandi lentamente.

Illuminando la sospensione con un raggio laser, la luce diffusa dalle particelle interferisce, e l'intensità in un punto fluttua man mano che le particelle si spostano.

La velocità delle fluttuazioni misura il coefficiente di diffusione, e da questo si ricava il raggio.

Lo strumento registra l'intensità ogni microsecondo e ne calcola la funzione di autocorrelazione, che decade con un tempo caratteristico

$$\tau = \frac{1}{Dq^2} , \qquad q = \frac{4\pi n}{\lambda}\sin\frac{\theta}{2} ,$$

con $n$ l'indice di rifrazione del mezzo, $\lambda$ la lunghezza d'onda del laser e $\theta$ l'angolo di osservazione.

## Un esempio numerico {#esempio}

Lo strumento della stazione usa un laser a 633 nanometri e osserva a novanta gradi, in acqua a venticinque gradi.

Il vettore di diffusione vale

$$q = \frac{4\pi \times 1{,}33}{633\times10^{-9}} \sin 45° = 1{,}87\times10^{7} \ \text{m}^{-1} .$$

Per una vescicola di 100 nanometri di diametro, il coefficiente di diffusione vale

$$D = \frac{1{,}38\times10^{-23} \times 298}{6\pi \times 8{,}9\times10^{-4} \times 5{,}0\times10^{-8}} = 4{,}9\times10^{-12} \ \text{m}^2/\text{s} ,$$

e il tempo di decorrelazione

$$\tau = \frac{1}{4{,}9\times10^{-12} \times (1{,}87\times10^{7})^2} = 5{,}8\times10^{-4} \ \text{s} ,$$

cioè poco meno di un millisecondo.

Per una vescicola di un micrometro il tempo sale a 5,8 millisecondi, cioè dieci volte tanto, perché il coefficiente di diffusione è dieci volte minore.

## I tre inganni {#inganni}

Il quaderno dei confini elenca tre modi in cui lo strumento fuorvia, e la stazione li incontra tutti.

**L'intensità pesa sulla sesta potenza.** La luce diffusa da una particella piccola rispetto alla lunghezza d'onda è proporzionale al raggio elevato alla sesta. Una sola vescicola di un micrometro diffonde quanto un milione di vescicole da cento nanometri, quindi una traccia di aggregati grandi domina la misura.

**La distribuzione è dedotta.** Lo strumento misura una curva di decadimento e ne ricava la distribuzione di dimensioni con una inversione matematica mal condizionata. Due distribuzioni diverse possono dare curve quasi uguali.

**Il risultato è un raggio idrodinamico.** Lo strumento misura il raggio di una sfera che diffonderebbe allo stesso modo, quindi per una vescicola non sferica il valore è una media di significato incerto.

## Come la stazione se ne difende {#difende}

Tre accorgimenti, che Jun-ho Pak ha introdotto dopo il terzo risultato incoerente.

**Filtrare prima.** La sospensione passa attraverso un filtro da 5 micrometri, che elimina gli aggregati grandi senza toccare la maggior parte delle vescicole.

**Confrontare con il conteggio.** Un campione su cinque viene osservato anche al microscopio con la colorazione, e la dimensione media al microscopio viene confrontata con quella dello strumento.

**Riportare la polidispersità.** Lo strumento fornisce un indice di polidispersità, e un valore sopra 0,3 indica una distribuzione troppo larga perché il raggio medio abbia significato.

La tabella riporta una serie di misure con i tre controlli applicati.

| Campione | Raggio dallo strumento (nm) | Indice di polidispersità | Raggio al microscopio (nm) |
|---|---|---|---|
| vescicole di laboratorio, estruse | 102 | 0,08 | n.d., sotto il limite |
| pozza del secondo terrazzo | 1 540 | 0,42 | 1 400 |
| pozza laterale | 2 800 | 0,51 | 2 650 |
| sospensione filtrata | 680 | 0,19 | 710 |

Le righe con polidispersità alta sono quelle in cui il microscopio serve, perché le vescicole sono grandi abbastanza da vedersi; nella prima riga il microscopio è inutile e lo strumento è affidabile.

I due metodi si completano, e il quaderno prescrive di usarli insieme.

## Il secondo strumento della stazione {#secondo}

Accanto alla diffusione dinamica della luce, la stazione usa un contatore a impedenza, che conta e misura le particelle una per una.

Il principio è semplice. La sospensione viene fatta passare attraverso un foro di cinquanta micrometri, ai lati del quale si applica una differenza di potenziale.

Ogni particella che attraversa il foro ne aumenta la resistenza elettrica, perché occupa volume che l'elettrolita non occupa più, e produce un impulso di tensione.

L'ampiezza dell'impulso è proporzionale al volume della particella, quindi al cubo del raggio, e il numero di impulsi dà la concentrazione.

| Caratteristica | Diffusione dinamica della luce | Contatore a impedenza |
|---|---|---|
| intervallo di dimensioni | 1 nm - 5 μm | 1 - 30 μm |
| grandezza misurata | raggio idrodinamico | volume |
| conta le particelle | no | sì |
| peso delle grandi | raggio alla sesta | volume, cioè raggio al cubo |
| tempo di una misura | 2 minuti | 1 minuto |
| campione richiesto | 1 mL | 10 mL in elettrolita |

La riga del peso è quella che rende i due strumenti complementari: il contatore sovrastima molto meno le particelle grandi, quindi su una distribuzione larga dà una media più rappresentativa.

La riga dell'intervallo mostra il limite: sotto il micrometro il contatore è cieco, perché l'impulso si confonde con il rumore.

## Come la stazione combina i due {#combina}

La procedura prevede tre passaggi, che Jun-ho Pak ha messo a punto dopo l'episodio dei risultati incoerenti.

**Primo.** Si misura con il contatore, che dà il numero di particelle sopra il micrometro e la loro distribuzione di volume.

**Secondo.** Si filtra a un micrometro e si misura il filtrato con la diffusione della luce, che dà la distribuzione sotto quella soglia senza essere disturbata dalle grandi.

**Terzo.** Si combinano le due distribuzioni, pesandole con i rispettivi conteggi.

Il risultato è una distribuzione completa da dieci nanometri a trenta micrometri, che nessuno dei due strumenti fornirebbe da solo.

Per le vescicole del secondo terrazzo la distribuzione combinata mostra due massimi: uno a 0,2 micrometri, con il novantatré per cento delle particelle, e uno a 3,1 micrometri, con il resto.

Il secondo massimo contiene però il novantanove per cento del volume totale, perché le particelle grandi pesano con il cubo del raggio.

Il quaderno dei confini riporta la morale: a seconda che si contino le particelle o si pesi il volume, la stessa sospensione sembra fatta di vescicole piccole oppure grandi, e la domanda decide quale risposta sia giusta.

## Domande {#esercizi}

::: esercizio Il principio [base]
Come fa lo strumento a misurare la dimensione senza vedere le particelle?
>>> soluzione
Misura la velocità delle fluttuazioni della luce diffusa, che dipende dal coefficiente di diffusione delle particelle, legato al raggio dalla relazione di Stokes ed Einstein.
:::

::: esercizio La sesta potenza [avanzato]
Perché una traccia di aggregati grandi domina la misura?
>>> soluzione
Perché l'intensità diffusa da una particella piccola rispetto alla lunghezza d'onda è proporzionale al raggio elevato alla sesta. Una particella dieci volte più grande diffonde un milione di volte di più.
:::

::: esercizio Il tempo di decorrelazione [avanzato]
Calcola il tempo di decorrelazione per una vescicola di 100 nm di diametro, con $q = 1{,}87\times10^{7}$ m⁻¹.
>>> soluzione
$D = k_BT/(6\pi\eta r) = 1{,}38\times10^{-23} \times 298/(6\pi \times 8{,}9\times10^{-4} \times 5{,}0\times10^{-8}) = 4{,}9\times10^{-12}$ m²/s; $\tau = 1/(Dq^2) = 1/(4{,}9\times10^{-12} \times 3{,}50\times10^{14}) = 5{,}8\times10^{-4}$ secondi.
:::

::: esercizio I due metodi [medio]
Perché la stazione usa insieme lo strumento e il microscopio?
>>> soluzione
Perché lo strumento è affidabile sulle vescicole piccole, che il microscopio non risolve, e inaffidabile su distribuzioni larghe, dove invece il microscopio misura direttamente.
:::
