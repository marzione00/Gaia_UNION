---
id: m09
titolo: Dalla legge di Stefan e Boltzmann alla temperatura di equilibrio
sottotitolo: Derivazione della formula e del modello a uno strato
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: legge di Stefan e Boltzmann; temperatura di equilibrio; bilancio radiativo; albedo; modello a uno strato; emissività
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11ª ed., capitolo 7; quaderno della zona di {{colonia}}; Libro della galassia, capitolo «La zona abitabile», sezione La temperatura di equilibrio
c-gr: g/9.81
---

L'arco di roccia sul bordo del cratere offre il punto da cui si osserva l'intero altopiano, e il programma vi tiene le esercitazioni di calcolo in tuta.

## Il punto di partenza {#partenza}

| Elemento | Contenuto |
|---|---|
| legge di Stefan e Boltzmann | $j=\sigma T^4$ per un corpo nero |
| costante | $\sigma=5{,}670\times10^{-8}$ watt al metro quadrato per kelvin alla quarta |
| forma per un corpo grigio | $j=\varepsilon\sigma T^4$ |
| ipotesi del calcolo | il pianeta emette come un corpo nero nell'infrarosso |

La quarta riga è l'approssimazione che il modulo sull'esperimento verifica sulle lastre, dove le vernici hanno emissività prossima all'unità e l'alluminio lucido no.

## L'equilibrio radiativo {#equilibrio}

| Passo | Risultato |
|---|---|
| energia intercettata al secondo | $\pi R^2 S$ |
| frazione assorbita | $(1-A)$ |
| energia assorbita | $\pi R^2(1-A)S$ |
| energia emessa | $4\pi R^2\sigma T^4$ |
| uguaglianza | $\pi R^2(1-A)S=4\pi R^2\sigma T^4$ |
| semplificazione | $(1-A)S=4\sigma T^4$ |
| soluzione | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |

La sesta riga contiene la proprietà notevole della derivazione: il raggio scompare, quindi il risultato vale per un pianeta di qualunque dimensione.

| Verifica dimensionale | Contenuto |
|---|---|
| primo membro | watt al metro quadrato |
| secondo membro | watt al metro quadrato per kelvin alla quarta, per kelvin alla quarta |
| esito | le due parti hanno le stesse unità |

La terza riga chiude il controllo, e il quaderno della zona prescrive di eseguirlo prima di ogni sostituzione numerica.

## Il modello a uno strato {#strato}

| Ipotesi | Contenuto |
|---|---|
| strato isotermo a temperatura $T_a$ | semplificazione |
| trasparente nel visibile | lascia passare il flusso stellare |
| emissività $\varepsilon$ nell'infrarosso | assorbe ed emette la stessa frazione |
| emissione verso l'alto e verso il basso uguali | conseguenza dell'isotropia |

La quarta riga è l'ingrediente che produce l'effetto serra, e il resto della derivazione la mette in equazione.

| Bilancio | Equazione |
|---|---|
| allo strato | $\varepsilon\sigma T_s^4=2\varepsilon\sigma T_a^4$ |
| da cui | $T_a^4=T_s^4/2$ |
| al suolo | $\sigma T_s^4=(1-A)S/4+\varepsilon\sigma T_a^4$ |
| sostituendo | $\sigma T_s^4=\sigma T_{eq}^4+\varepsilon\sigma T_s^4/2$ |
| raccogliendo | $\sigma T_s^4(1-\varepsilon/2)=\sigma T_{eq}^4$ |
| soluzione | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |

La seconda riga contiene il risultato che rende lo strato più freddo del suolo di un fattore pari alla radice quarta di due, e questa differenza di temperatura è ciò che consente il trasferimento di energia verso il basso.

## I casi limite {#limiti}

| Emissività | Fattore | Temperatura superficiale |
|---|---|---|
| 0 | 1,000 | uguale a quella di equilibrio |
| 0,070, come {{pianeta}} | 1,00893 | 321,03 kelvin |
| 0,5 | 1,0746 | 341,9 |
| 1 | 1,1892 | 378,4 |

L'ultima riga è il massimo consentito dal modello, e il quaderno della zona la segnala come il limite oltre il quale occorre un calcolo a più strati.

| Generalizzazione a più strati opachi | Fattore |
|---|---|
| uno strato | $2^{1/4}=1{,}189$ |
| due strati | $3^{1/4}=1{,}316$ |
| $n$ strati | $(n+1)^{1/4}$ |

L'ultima riga mostra che il riscaldamento cresce lentamente con il numero di strati, e per raddoppiare la temperatura ne servirebbero quindici, perché la radice quarta di sedici vale due.

## Verifica sui dati di {{colonia}} {#verifica}

| Grandezza | Valore calcolato | Valore misurato |
|---|---|---|
| temperatura di equilibrio | 318,19 kelvin | 318,2 dalla radiazione uscente |
| temperatura superficiale con emissività 0,070 | 321,03 | 321,0 dalla rete di sonde |
| radiazione discendente media | 21,1 watt al metro quadrato | 21 |
| temperatura dello strato atmosferico | 269,9 kelvin | 271 dal sondaggio radiometrico |

L'ultima riga è la verifica più stringente, perché la temperatura dello strato discende dalla relazione $T_a=T_s/2^{1/4}$ e nessuna misura è entrata nel suo calcolo.

| Scarto | Valore |
|---|---|
| sulla temperatura superficiale | 0,03 kelvin |
| sulla radiazione discendente | 0,5 per cento |
| sulla temperatura dello strato | 1,1 kelvin |

L'ultima riga rientra nell'incertezza del sondaggio, che vale due kelvin, e Baldracchi annota nel quaderno della zona che l'accordo regge perché l'atmosfera locale è davvero sottile e quasi isoterma.

## Il confronto con l'esperienza delle lastre {#lastre}

| Configurazione | Rapporto fra area emittente e intercettante | Fattore sulla temperatura |
|---|---|---|
| sfera | 4 | 1,000 |
| lastra con retro isolato | 1 | 1,414 |
| lastra a due facce | 2 | 1,189 |

La seconda riga descrive la configurazione dell'esperienza, e spiega perché le lastre raggiungano temperature molto superiori alla temperatura di equilibrio del pianeta a parità di flusso.

| Grandezza | Lastra nera dell'esperienza | {{pianeta}} |
|---|---|---|
| flusso | 1 000 watt al metro quadrato | 3 057 |
| albedo | 0,06 | {{albedo|4}} |
| emissività | 0,96 | 1, per ipotesi |
| rapporto geometrico | 1 | 4 |
| temperatura di equilibrio | 89 gradi | 45 |

L'ultima riga mostra che la lastra è più calda del pianeta nonostante un flusso tre volte minore, e la causa sta interamente nel rapporto geometrico.

## L'ipotesi di temperatura uniforme {#uniforme}

| Ipotesi | Contenuto |
|---|---|
| il pianeta ha una sola temperatura | semplificazione |
| in realtà varia con la latitudine e con l'ora | su {{pianeta}} di 71 gradi in un giorno |
| l'emissione dipende dalla quarta potenza | una media di temperature non dà la media delle emissioni |
| conseguenza | la temperatura di equilibrio sovrastima la media effettiva |

La terza riga contiene il problema matematico: la media della quarta potenza eccede la quarta potenza della media, quindi un pianeta con forti escursioni irraggia più di quanto la sua temperatura media suggerisca.

| Caso | Temperatura media | Temperatura efficace di emissione |
|---|---|---|
| uniforme a 321 kelvin | 321 | 321 |
| metà a 357 e metà a 286 kelvin | 321 | 327 |
| metà a 393 e metà a 250 | 321 | 343 |

L'ultima riga mostra uno scarto di ventidue kelvin a parità di media, e il quaderno della zona annota che su {{pianeta}}, con escursione di 71 gradi, la correzione vale circa sei kelvin, poco oltre l'incertezza del calcolo, quindi registrata e non applicata.

## Domande {#esercizi}

::: esercizio Il raggio che scompare [base]
Perché la temperatura di equilibrio non dipende dal raggio del pianeta?
>>> soluzione
Perché il raggio compare al quadrato in entrambi i membri del bilancio, nell'area del disco che intercetta e in quella della sfera che emette, quindi si semplifica.
:::

::: esercizio Lo strato più freddo [medio]
Perché lo strato atmosferico è più freddo del suolo di un fattore pari alla radice quarta di due?
>>> soluzione
Perché assorbe una sola volta la radiazione del suolo e la riemette due volte, verso l'alto e verso il basso: il bilancio dà $T_a^4=T_s^4/2$, quindi $T_a=T_s/2^{1/4}$, cioè il 16 per cento in meno in temperatura assoluta.
:::

::: esercizio La verifica indipendente [avanzato]
Perché la temperatura dello strato è la verifica più stringente?
>>> soluzione
Perché è l'unica grandezza del modello che non entra nella sua taratura. L'emissività è stata ricavata dalle temperature di equilibrio e superficiale, e verificata con il rapporto fra radiazione discendente e ascendente: due strade che usano le stesse grandezze. La temperatura dello strato discende invece dalla sola relazione $T_a=T_s/2^{1/4}$, cioè da una previsione del modello, e il sondaggio radiometrico la misura in modo indipendente. L'accordo entro 1,1 kelvin su un'incertezza di due conferma quindi la struttura del modello invece dei suoi parametri.
:::
