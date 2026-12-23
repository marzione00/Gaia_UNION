---
id: m17
titolo: Relazione sull'acqua del gesso
sottotitolo: Tre campioni di cristalli raccolti nei filtri dell'impianto, tre riscaldamenti e una formula da confermare, con la consegna e la griglia di valutazione
tipo: relazione
livello: approfondisci
minuti: 90
luogo: sito:miniera-abbandonata
concetti: idrati e acqua di cristallizzazione; formula minima; massa molare; cifre significative nei calcoli molari; composizione percentuale
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Brooks/Cole, 2014, capitoli sull'analisi gravimetrica e sul trattamento statistico dei dati; W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, voce «calcium sulfate dihydrate»; Libro della galassia, capitolo «Mole e quantità di sostanza», paragrafo «Idrati e analisi per riscaldamento»
c-ms: 136.14
c-mw: 18.015
c-x1: (1.2034-0.9513)/mw/(0.9513/ms)
c-x2: (1.1987-0.9478)/mw/(0.9478/ms)
c-x3: (1.2110-0.9640)/mw/(0.9640/ms)
c-m12: (x1+x2)/2
c-pw: 2*mw/(ms+2*mw)*100
c-p1: (1.2034-0.9513)/1.2034*100
c-xb: 0.5
c-pb: xb*mw/(ms+xb*mw)*100
---
## Il contesto {#contesto}

Nella vecchia miniera abbandonata a nord di {{colonia}}, dove i primi coloni scavarono ghiaccio prima di spostarsi nei crateri più ricchi, Bastien Leclerc ha trovato una vena di cristalli trasparenti, uguali a quelli che si depositano nei filtri dell'impianto di fusione. Li ha identificati come gesso, $\mathrm{CaSO_4\cdot 2H_2O}$, ma vuole confermarlo con una misura indipendente e affida il lavoro a un gruppo di studenti. La consegna è una relazione scientifica completa: misurare il numero di molecole d'acqua per unità di solfato di calcio in tre campioni, decidere se i risultati confermano la formula e discutere che cosa potrebbe falsarli.

## Il metodo {#metodo}

Il metodo è quello dell'analisi gravimetrica per riscaldamento. Ogni campione viene macinato, pesato in un crogiolo portato prima a massa costante, scaldato in una stufa a 250 gradi per due ore, raffreddato in un essiccatore e pesato di nuovo; il ciclo di riscaldamento si ripete finché due pesate successive differiscono di meno di due decimi di milligrammo. La massa persa è acqua; la massa residua è solfato di calcio anidro, con massa molare {{ms|2}} grammi per mole. Il numero di molecole d'acqua per unità di formula è

$$x = \frac{(m_0 - m_1)/M_{\mathrm{H_2O}}}{m_1/M_{\mathrm{CaSO_4}}} .$$

La bilancia ha una risoluzione di un decimo di milligrammo.

## I dati {#dati}

| Campione | Massa iniziale (g) | Massa finale (g) | Note del registro |
|---|---:|---:|---|
| 1 | 1,2034 | 0,9513 | tre cicli fino a massa costante |
| 2 | 1,1987 | 0,9478 | tre cicli fino a massa costante |
| 3 | 1,2110 | 0,9640 | un solo ciclo, a 150 gradi, per un guasto della stufa |

Con la formula del metodo i tre campioni danno $x$ pari a {{x1|3}}, {{x2|3}} e {{x3|3}}. La percentuale di massa persa dal primo campione è il {{p1|2}}%, mentre la formula del gesso prevede il {{pw|2}}%.

## Che cosa c'è da decidere {#decisione}

I primi due valori sono vicinissimi a due, e vicini fra loro: la loro media è {{m12|3}}. Il terzo è più basso, e il registro spiega perché il campione potrebbe essere diverso dagli altri: è stato scaldato una sola volta e a temperatura più bassa. Il gesso perde la sua acqua in due tappe. Fra circa cento e centocinquanta gradi diventa un semiidrato, la bassanite, $\mathrm{CaSO_4\cdot 0{,}5H_2O}$, che contiene mezza molecola d'acqua per unità di formula; soltanto a temperature più alte perde anche quella mezza molecola. Un campione rimasto a centocinquanta gradi può aver conservato una parte dell'acqua della bassanite, e il calcolo gli attribuisce allora meno acqua di quella che conteneva.

La decisione di escludere il terzo campione dalla media va giustificata con questa ragione di procedura, documentata nel registro, anziché con il fatto che il suo valore si discosta dagli altri. Escludere un dato soltanto perché si allontana dagli altri è una cattiva pratica: può nascondere un fenomeno reale. Escluderlo perché la procedura non è stata seguita è legittimo, a patto di dichiararlo.

## La consegna {#consegna}

La relazione, lunga circa tre pagine, deve contenere:

- uno scopo, formulato come domanda verificabile;
- il principio del metodo e la formula usata, con il significato dei simboli;
- i dati grezzi, con le unità e la risoluzione della bilancia;
- il calcolo di $x$ per ciascun campione, con tutti i passaggi per almeno uno;
- una stima dell'incertezza di $x$ dovuta alle pesate, sapendo che ciascuna ha un'incertezza di circa un decimo di milligrammo;
- una discussione del terzo campione, che decida in modo motivato se includerlo e calcoli quale valore di $x$ si otterrebbe se fosse rimasto interamente bassanite;
- una conclusione che risponda alla domanda iniziale e indichi una misura che potrebbe confermare il risultato con un metodo diverso.

Per la discussione può servire un dato: se il residuo fosse bassanite, la massa persa corrisponderebbe a una molecola e mezza d'acqua per unità di formula, e la percentuale d'acqua rimasta nel residuo sarebbe il {{pb|2}}% della sua massa.

## La griglia di valutazione {#griglia}

| Criterio | Che cosa si guarda | Punti |
|---|---|---:|
| Scopo e struttura | Domanda verificabile, sezioni in ordine, testo comprensibile da solo | 3 |
| Metodo | Formula corretta, ruolo dell'essiccatore e della massa costante spiegato | 3 |
| Calcoli | Valori di $x$ corretti, passaggi verificabili, cifre coerenti con la risoluzione | 4 |
| Incertezza | Stima ragionata dell'effetto delle pesate su $x$ | 3 |
| Discussione | Trattamento motivato del terzo campione, con il riferimento alla disidratazione in due tappe | 4 |
| Conclusione | Risposta chiara e proposta di una misura indipendente | 3 |

Il totale è di venti punti. Bastien aggiunge una nota: una buona relazione non nasconde il terzo campione in una nota a piè di pagina. Lo mostra, spiega perché è diverso e ne trae un'informazione, perché è proprio quel campione a raccontare che il gesso perde la sua acqua per gradi.

## Domande di controllo {#controllo}

::: esercizio L'incertezza delle pesate [avanzato]
Stima l'incertezza di $x$ per il primo campione, se ogni pesata ha un'incertezza di 0,1 milligrammi.
>>> soluzione
La massa d'acqua, circa 252 milligrammi, è incerta di circa 0,14 milligrammi, lo 0,06%; la massa residua, circa 951 milligrammi, di 0,1, lo 0,01%. L'incertezza relativa di $x$ è circa lo 0,06%, cioè circa 0,001 su 2,003: le pesate non spiegano scarti di qualche centesimo, che vanno attribuiti alla procedura.
:::
