---
id: m20
titolo: Problemi sulla luce e sulla fotosintesi
sottotitolo: Quattordici esercizi sui dati di {{pianeta}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: fotone; curva di risposta alla luce; punto di compensazione; saturazione luminosa; rendimento quantico; spettro stellare; indice di vegetazione; radiazione fotosinteticamente attiva
fonti: quaderno della luce di {{colonia}}; H. Lambers et al., Plant Physiological Ecology, 3ª ed.; Libro della galassia, capitolo «Fotosintesi e luce di altre stelle», sezione Esercizi
c-gr: g/9.81
c-fluxp: 100*flux
c-dayh: dayH
---

Il relitto del primo modulo di atterraggio, lasciato dove si è posato, ospita la postazione di calcolo dove il programma raccoglie i dati usati in questi problemi.

## Dati di riferimento {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| assimilazione massima | $A_{max}$ | 20 micromoli di anidride carbonica al metro quadrato al secondo |
| costante di semisaturazione | $K$ | 200 micromoli di fotoni |
| respirazione al buio | $R_d$ | 2 micromoli |
| irradianza a mezzogiorno | $I$ | 3 400 micromoli |
| flusso stellare relativo | non applicabile | {{fluxp|0}} per cento |
| durata del giorno | non applicabile | {{dayh|2}} ore |

La prima riga e la seconda definiscono la curva usata in tutti i problemi, nella forma $A=A_{max}I/(K+I)-R_d$.

| Costante | Valore |
|---|---|
| costante di Planck | 6,626×10⁻³⁴ joule per secondo |
| velocità della luce | 2,998×10⁸ metri al secondo |
| costante di Avogadro | 6,022×10²³ per mole |
| costante di Wien | 2,898×10⁻³ metri per kelvin |

Le quattro righe bastano per tutti i conti di questo modulo, e il quaderno della luce raccomanda di verificare le unità prima di ogni sostituzione numerica.

## Avvertenze {#avvertenze}

| Indicazione | Contenuto |
|---|---|
| cifre significative | tre, salvo diversa indicazione |
| verifica dimensionale | richiesta in ogni passaggio |
| confronto con il valore misurato | riportato dove disponibile |

La terza riga segnala che diversi problemi hanno una soluzione calcolata e una misurata, e il confronto fra le due fa parte della risposta attesa.

## Metodo di risoluzione {#metodo}

| Passo | Contenuto |
|---|---|
| individuare la grandezza richiesta | con la sua unità di misura |
| scrivere la relazione in forma simbolica | prima di sostituire |
| verificare le dimensioni | prodotto e rapporto delle unità |
| sostituire e calcolare | con tre cifre significative |
| confrontare con il valore misurato | dove la tabella lo riporta |

La terza riga è il controllo che il quaderno della luce raccomanda con più insistenza, perché la maggior parte degli errori dei registri nasce da una conversione mancata fra micromoli e moli o fra nanometri e metri.

| Conversione ricorrente | Fattore |
|---|---|
| da micromoli a moli | 10⁻⁶ |
| da nanometri a metri | 10⁻⁹ |
| da ore a secondi | 3 600 |
| da moli di anidride carbonica a grammi di carbonio | 12,011 |
| da grammi di carbonio a sostanza secca | circa 2,5 |

L'ultima riga è la meno ovvia, perché la sostanza secca contiene ossigeno e idrogeno oltre al carbonio, e trascurarla porta a sottostimare la resa di un fattore due e mezzo.

## Esercizi {#esercizi}

::: esercizio Energia di un fotone verde [base]
Calcola l'energia di un fotone a 550 nanometri in joule e in chilojoule per mole.
>>> soluzione
$E=hc/\lambda=6{,}626\times10^{-34}\cdot2{,}998\times10^{8}/550\times10^{-9}=3{,}61\times10^{-19}$ joule. Per mole: $3{,}61\times10^{-19}\cdot6{,}022\times10^{23}=2{,}18\times10^{5}$ joule, cioè 218 chilojoule per mole.
:::

::: esercizio Assimilazione a mezzogiorno [base]
Calcola l'assimilazione netta a 3 400 micromoli.
>>> soluzione
$A=20\cdot3400/(200+3400)-2=18{,}89-2=16{,}9$ micromoli di anidride carbonica al metro quadrato al secondo.
:::

::: esercizio Punto di compensazione [base]
Determina l'irradianza a cui l'assimilazione netta si annulla.
>>> soluzione
Ponendo $A=0$ si ottiene $I_c=KR_d/(A_{max}-R_d)=200\cdot2/18=22{,}2$ micromoli.
:::

::: esercizio Il massimo di emissione [base]
Calcola la lunghezza d'onda del massimo di emissione di una stella a 4 800 kelvin.
>>> soluzione
$\lambda_{max}=b/T=2{,}898\times10^{-3}/4800=6{,}04\times10^{-7}$ metri, cioè 604 nanometri.
:::

::: esercizio Indice di vegetazione [base]
Calcola l'indice con riflettanza 0,06 nel rosso e 0,44 nell'infrarosso.
>>> soluzione
$(0{,}44-0{,}06)/(0{,}44+0{,}06)=0{,}38/0{,}50=0{,}76$.
:::

::: esercizio Fotoni per molecola [medio]
Con otto fotoni a 620 nanometri per molecola di anidride carbonica e 478 chilojoule per mole conservati, calcola il rendimento energetico.
>>> soluzione
Energia di un fotone a 620 nanometri: 193 chilojoule per mole. Otto fotoni: 1 544 chilojoule per mole. Rendimento: $478/1544=0{,}310$.
:::

::: esercizio Effetto della schermatura [medio]
Calcola la perdita di assimilazione introdotta da una rete al venti per cento a mezzogiorno.
>>> soluzione
Con schermatura l'irradianza vale $3400\cdot0{,}80=2720$ micromoli e $A=20\cdot2720/2920-2=16{,}63$. Senza schermatura $A=16{,}89$. La perdita vale 0,26 micromoli, cioè l'1,5 per cento.
:::

::: esercizio Respirazione aumentata [medio]
Se la respirazione sale da 2 a 3 micromoli, come cambia il punto di compensazione?
>>> soluzione
$I_c=200\cdot3/(20-3)=35{,}3$ micromoli, contro 22,2 nel caso di riferimento: un aumento del cinquantanove per cento.
:::

::: esercizio Assimilazione massima maggiore [medio]
Con $A_{max}=25$ e gli altri parametri invariati, calcola il nuovo punto di compensazione.
>>> soluzione
$I_c=200\cdot2/(25-2)=17{,}4$ micromoli, inferiore al valore di riferimento: un apparato più efficiente compensa la respirazione con meno luce.
:::

::: esercizio Bilancio giornaliero dei fotoni [medio]
Stima le moli di fotoni raccolte in un giorno locale da un metro quadrato, assumendo un'irradianza media pari alla metà del valore di mezzogiorno.
>>> soluzione
Durata del giorno: {{dayh|2}} ore, cioè 69 300 secondi, dei quali metà illuminati. Con 1 700 micromoli medie: $1{,}7\times10^{-3}\cdot34\,650=58{,}9$ moli di fotoni.
:::

::: esercizio Dalla curva ai raccolti [avanzato]
Con l'assimilazione di 16,9 micromoli per dodici ore equivalenti di luce piena, calcola la massa di carbonio fissata al metro quadrato per giorno locale e confrontala con la resa misurata.
>>> soluzione
$16{,}9\times10^{-6}\cdot43\,200=0{,}730$ moli di anidride carbonica, pari a 8,76 grammi di carbonio e a circa 21,9 grammi di sostanza secca. In un ciclo di novantasette giorni terrestri questo darebbe oltre due chilogrammi al metro quadrato, mentre la resa misurata è 3,6 chilogrammi per raccolto: il conto resta sotto la misura perché parte dall'assimilazione di una singola foglia, mentre la chioma ne sovrappone più strati per unità di superficie di suolo, e il bilancio delle serre tiene conto a parte delle perdite per respirazione notturna, intercettazione incompleta e parti non edibili.
:::

::: esercizio Superficie necessaria [avanzato]
Calcola la superficie coltivata necessaria per un equipaggio di nove persone per un anno locale.
>>> soluzione
Fabbisogno: $0{,}55\cdot193{,}67\cdot9=959$ chilogrammi di sostanza secca. Resa annua: 7,2 chilogrammi al metro quadrato. Superficie: $959/7{,}2=133$ metri quadrati, contro i 640 installati, con un margine pari a un fattore 4,8 sulla sola copertura del fabbisogno.
:::

::: esercizio Il bordo e la stella [avanzato]
Spiega perché la posizione attesa del bordo spettrale dipende dalla stella, mentre l'energia di soglia della fotosintesi ossigenica non vi dipende.
>>> soluzione
L'energia di soglia discende dalla chimica dei centri di reazione, cioè dal potenziale necessario per ossidare l'acqua e ridurre l'accettore finale, e questo non dipende dalla sorgente luminosa. La posizione del bordo dipende invece da dove il pigmento smette di assorbire, cioè dal numero di fotoni che l'organismo combina per raggiungere la soglia. Intorno a una stella fredda, dove i fotoni sono meno energetici, un organismo potrebbe usarne un numero maggiore e spostare il taglio verso l'infrarosso, mantenendo la stessa energia complessiva. La soglia energetica resta fissa, e cambia il modo di raggiungerla.
:::

::: esercizio Curva e fotoinibizione [avanzato]
A 3 400 micromoli il modello prevede 16,9 e la misura dà 14,2. Discuti perché una nuova taratura dei parametri non risolve la discrepanza.
>>> soluzione
Una taratura modifica $A_{max}$, $K$ e $R_d$, cioè sposta la curva mantenendone la forma monotona crescente verso l'asintoto. La discrepanza osservata ha segno opposto: l'assimilazione diminuisce oltre 2 600 micromoli, quindi nessuna scelta dei tre parametri la riproduce. Inoltre lo scarto cresce con il tempo di esposizione, mentre i parametri sono costanti. Servirebbe un termine dipendente dalla dose cumulativa di luce, che il modello a tre parametri non contiene, e il programma lo tratta con una correzione empirica separata.
:::
