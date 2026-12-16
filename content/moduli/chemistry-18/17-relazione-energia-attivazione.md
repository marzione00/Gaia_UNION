---
id: m17
titolo: Un'energia di attivazione, misurata con cura
sottotitolo: La relazione di laboratorio di una classe di {{colonia}}, scritta nel vecchio laboratorio della miniera abbandonata di {{pianeta}}: la stessa reazione a cinque temperature, la retta di Arrhenius con la sua pendenza e la sua incertezza, e la prova con il catalizzatore che abbassa la barriera di diciassette kilojoule per mole
tipo: relazione
livello: applica
minuti: 50
luogo: sito:miniera-abbandonata
concetti: grafico di Arrhenius; energia di attivazione; equazione di Arrhenius; catalizzatori; confronto fra due temperature; fattore preesponenziale
fonti: A. I. Vogel, Vogel's Textbook of Quantitative Chemical Analysis, 6ª edizione, Prentice Hall, 2000, capitolo 15; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitolo 4; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; Libro della galassia, capitolo «Temperatura e attivazione», sezione «Il grafico di Arrhenius»
---
## Scopo {#scopo}

Il vecchio laboratorio della miniera abbandonata di {{pianeta}} ha cinque bagni ancora funzionanti, ed è il posto dove la scuola fa le misure che richiedono mezza giornata. L'obiettivo è determinare l'energia di attivazione della decomposizione dell'acqua ossigenata catalizzata dallo ioduro, e confrontarla con quella della stessa reazione catalizzata da un sale di ferro.

La reazione è $\mathrm{2\,H_2O_2 \rightarrow 2\,H_2O + O_2}$, e si segue misurando il volume d'ossigeno sviluppato in funzione del tempo.

## Apparato {#apparato}

Cinque bagni termostatati a 283, 293, 303, 313 e 323 kelvin, verificati con il termometro tarato del laboratorio; palloni da 250 millilitri con tappo e tubo di raccolta; cilindri graduati capovolti sull'acqua per la raccolta del gas; cronometri; soluzione di acqua ossigenata 0,200 molare; ioduro di potassio 0,100 molare; solfato di ferro(III) 0,0100 molare.

## Procedura {#procedura}

In ogni pallone si mettono cinquanta millilitri d'acqua ossigenata e si lascia venti minuti nel bagno. Si aggiungono cinque millilitri di soluzione di ioduro, si tappa e si fa partire il cronometro, registrando il volume d'ossigeno ogni trenta secondi per i primi cinque minuti.

La costante di pseudo primo ordine si ricava dalla pendenza del grafico del logaritmo del volume residuo, cioè della differenza fra il volume finale e quello raccolto, contro il tempo.

La seconda parte ripete la serie con il sale di ferro al posto dello ioduro, alla stessa concentrazione di catalizzatore.

## Dati {#dati}

| $T$ (K) | $1/T$ (10⁻³ K⁻¹) | $k$ con ioduro (s⁻¹) | $\ln k$ | $k$ con ferro (s⁻¹) | $\ln k$ |
|---|---|---|---|---|---|
| 283 | 3,534 | $1{,}05 \times 10^{-3}$ | −6,86 | $4{,}6 \times 10^{-3}$ | −5,38 |
| 293 | 3,413 | $2{,}10 \times 10^{-3}$ | −6,17 | $8{,}2 \times 10^{-3}$ | −4,80 |
| 303 | 3,300 | $4{,}00 \times 10^{-3}$ | −5,52 | $1{,}42 \times 10^{-2}$ | −4,25 |
| 313 | 3,195 | $7{,}40 \times 10^{-3}$ | −4,91 | $2{,}40 \times 10^{-2}$ | −3,73 |
| 323 | 3,096 | $1{,}32 \times 10^{-2}$ | −4,33 | $3{,}95 \times 10^{-2}$ | −3,23 |

## Analisi {#analisi}

Per la serie con lo ioduro, la pendenza della retta vale

$$m = \frac{-4{,}33 - (-6{,}86)}{(3{,}096 - 3{,}534)\times 10^{-3}} = -5780\ \text{K},$$

e quindi $E_a = 5780 \times 8{,}314 = 48{,}0$ kilojoule per mole. L'intercetta dà $\ln A = 13{,}6$, cioè $A = 8 \times 10^5$ al secondo.

Per la serie con il ferro, la pendenza vale $-4915$ kelvin, e l'energia di attivazione 40,9 kilojoule per mole.

La differenza fra le due barriere è di 7,1 kilojoule per mole. A 293 kelvin il ferro risulta 3,9 volte più veloce dello ioduro, mentre il solo fattore di Boltzmann, con quella differenza di barriera, prevederebbe un fattore venti. Il fattore preesponenziale del ferro è quindi circa cinque volte minore, e compensa in parte la barriera più bassa: è un esempio di quella compensazione fra entalpia ed entropia di attivazione che si osserva spesso nelle serie di catalizzatori simili.

## L'incertezza {#incertezza}

La retta è stata adattata con il metodo dei minimi quadrati, e l'incertezza sulla pendenza risulta di 90 kelvin, cioè dell'1,6 per cento: l'energia di attivazione è quindi $48{,}0 \pm 0{,}8$ kilojoule per mole.

Gli studenti analizzano da dove viene l'incertezza. Le temperature sono note a un decimo di grado, e contribuiscono poco; le costanti hanno un'incertezza del tre per cento ciascuna, dovuta soprattutto alla lettura del volume di gas; l'intervallo di quaranta gradi è abbastanza ampio da contenere bene la pendenza.

Ingvild Rasch fa notare il contrasto con il fattore preesponenziale: ricavato per estrapolazione fino a $1/T = 0$, ha un'incertezza di un fattore due, e si riporta con una sola cifra significativa.

## Fonti di errore {#errori}

La temperatura della miscela, che va misurata dopo l'aggiunta del catalizzatore: la reazione è esotermica e in cinque minuti scalda la soluzione di qualche decimo.

La raccolta del gas, perché l'ossigeno si scioglie un poco nell'acqua del cilindro e il volume letto è minore del vero nei primi istanti.

La pressione, che su {{pianeta}}, a {{pBar|2}} bar, rende i volumi raccolti maggiori che sulla Terra a parità di moli: il conto delle moli richiede l'equazione dei gas con la pressione locale, e il laboratorio ha una tabella di conversione affissa al muro.

La concentrazione del catalizzatore, che deve essere identica nelle cinque prove, perché la costante di pseudo primo ordine le è proporzionale.

## Conclusioni {#conclusioni}

L'energia di attivazione della decomposizione catalizzata dallo ioduro risulta di $48{,}0 \pm 0{,}8$ kilojoule per mole, quella catalizzata dal ferro di $40{,}9 \pm 0{,}9$. Il secondo catalizzatore abbassa la barriera di 7,1 kilojoule per mole e accelera la reazione di quattro volte a temperatura ambiente, meno di quanto la sola barriera prevederebbe.

La relazione si chiude con la frase che Ingvild fa scrivere a tutti: un'energia di attivazione si misura su almeno quattro temperature distanti fra loro, e si riporta sempre con la sua incertezza e con l'intervallo in cui è stata determinata.

## Il confronto con i valori di letteratura {#letteratura}

La relazione si chiude con un confronto che Ingvild chiede sempre. I valori pubblicati per la decomposizione dell'acqua ossigenata catalizzata dallo ioduro stanno fra 45 e 58 kilojoule per mole, secondo le condizioni; il valore trovato dalla classe, 48,0, cade dentro quell'intervallo.

La dispersione dei valori pubblicati, fa notare Olof, è un'informazione invece che un difetto della letteratura. Dipende dalle condizioni: la forza ionica della soluzione, il pH, la presenza di tracce di metalli che catalizzano anch'essi la reazione. Due laboratori che misurano la stessa reazione in soluzioni diverse ottengono energie di attivazione diverse, ed entrambi hanno ragione.

Ne segue la regola per la relazione: accanto al valore vanno sempre le condizioni, cioè le concentrazioni, il pH, il solvente e l'intervallo di temperature. Un'energia di attivazione senza condizioni è un numero senza indirizzo.

Gli studenti notano la differenza rispetto a una grandezza termodinamica come l'entalpia di formazione, che è tabulata una volta per tutte nello stato standard. Le grandezze cinetiche dipendono dal cammino, e il cammino dipende dall'ambiente.

## Domande {#esercizi}

::: esercizio La previsione al freddo [medio]
Con $E_a = 48{,}0$ kilojoule per mole e $k = 2{,}10 \times 10^{-3}$ al secondo a 293 kelvin, quanto vale la costante a 260 kelvin?
>>> soluzione
$\ln(k_2/k_1) = (48\,000/8{,}314)(1/293 - 1/260) = -2{,}50$, quindi $k_2 = 2{,}10 \times 10^{-3} \times 0{,}082 = 1{,}7 \times 10^{-4}$ al secondo.
:::

::: esercizio Il contributo del preesponenziale [medio]
A 293 kelvin il ferro è 3,9 volte più veloce dello ioduro, e la differenza di barriera prevederebbe un fattore venti. Qual è il rapporto fra i fattori preesponenziali?
>>> soluzione
$3{,}9/20 = 0{,}20$: il fattore preesponenziale del ferro è un quinto di quello dello ioduro.
:::

::: esercizio Le condizioni da dichiarare [medio]
Quali informazioni devono accompagnare un'energia di attivazione perché un altro laboratorio possa confrontarla con la propria?
>>> soluzione
L'intervallo di temperature, le concentrazioni dei reagenti e del catalizzatore, il solvente, il pH e la forza ionica, oltre al metodo di misura della velocità.
:::
