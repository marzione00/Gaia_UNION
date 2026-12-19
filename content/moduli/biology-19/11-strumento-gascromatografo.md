---
id: m11
titolo: Il gascromatografo dell'avamposto
sottotitolo: Come si misurano i gas disciolti e che cosa falsa il risultato
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: quoziente di reazione; energia libera; chemiosintesi; soglia energetica minima; accettore finale di elettroni
fonti: manuale degli strumenti di {{colonia}}; T. M. McCollom, E. L. Shock, Geochemical constraints, 1997; Libro della galassia, capitolo «Respirazione, fermentazione e chemiosintesi», sezione Quanta energia basta per vivere
c-gr: g/9.81
---

L'avamposto sul bordo del campo di camini ospita il gascromatografo, collocato lì per ridurre il tempo fra il prelievo e la misura.

## Il principio {#principio}

| Componente | Funzione |
|---|---|
| colonna capillare | separa i gas secondo l'affinità con la fase stazionaria |
| gas di trasporto | porta il campione lungo la colonna |
| rivelatore a conducibilità termica | misura i gas inorganici |
| rivelatore a ionizzazione di fiamma | misura gli idrocarburi |
| integratore | converte i picchi in concentrazioni |

La prima riga realizza la separazione: ogni gas attraversa la colonna in un tempo caratteristico, e il tempo di ritenzione lo identifica.

| Gas | Tempo di ritenzione | Rivelatore |
|---|---|---|
| idrogeno | 1,2 minuti | conducibilità termica |
| azoto | 2,1 | conducibilità termica |
| metano | 3,4 | ionizzazione di fiamma |
| anidride carbonica | 5,8 | conducibilità termica |
| idrogeno solforato | 7,2 | conducibilità termica |

La prima riga esce per prima perché l'idrogeno è il gas più leggero e meno trattenuto, e la sua misura è anche la più importante per i calcoli energetici.

## L'estrazione dei gas disciolti {#estrazione}

| Passo | Operazione |
|---|---|
| 1 | prelievo in bottiglia pressurizzata, senza spazio di testa |
| 2 | trasferimento in siringa a tenuta |
| 3 | equilibrazione con un volume noto di gas inerte |
| 4 | iniezione dello spazio di testa nel cromatografo |
| 5 | calcolo della concentrazione originale dalle costanti di solubilità |

Il quinto passo richiede le costanti di Henry alla temperatura dell'equilibrazione, e il registro delle rese le riporta in appendice perché variano con la salinità del fluido.

| Gas | Costante di Henry a 25 gradi | Variazione fra 0 e 50 gradi |
|---|---|---|
| idrogeno | 7,8×10⁻⁴ moli per litro e bar | fattore 1,3 |
| metano | 1,4×10⁻³ | fattore 2,1 |
| anidride carbonica | 3,4×10⁻² | fattore 3,2 |

L'ultima riga mostra la dipendenza più forte dalla temperatura, e la sua misura richiede quindi di conoscere la temperatura di equilibrazione entro un grado.

## Che cosa falsa la misura {#falsa}

| Problema | Effetto | Rimedio |
|---|---|---|
| depressurizzazione del campione | perdita dei gas poco solubili | bottiglie a chiusura in profondità |
| spazio di testa nella bottiglia | ripartizione dei gas | riempimento completo |
| contaminazione da aria | azoto e ossigeno spuri | misura dell'azoto come controllo |
| deriva del rivelatore | concentrazioni sistematicamente errate | standard a ogni serie |

La prima riga è il problema che ha causato la perdita di nove campioni nelle prime due stagioni, e l'idrogeno, il meno solubile dei gas misurati, è quello che sfugge per primo.

| Controllo con l'azoto | Interpretazione |
|---|---|
| azoto conforme alla solubilità attesa | campione integro |
| azoto in eccesso | contaminazione da aria |
| azoto in difetto | perdita di gas, campione compromesso |

La seconda riga individua la contaminazione in modo quantitativo: l'eccesso di azoto misura il volume d'aria entrato, e la correzione sugli altri gas si calcola di conseguenza.

## La taratura {#taratura}

| Operazione | Frequenza |
|---|---|
| miscela standard a cinque gas | a ogni serie |
| bianco con gas di trasporto | a ogni serie |
| verifica dei tempi di ritenzione | settimanale |
| sostituzione della colonna | a 400 iniezioni |

La prima riga fornisce i fattori di risposta, e il registro delle rese annota che la miscela standard arriva da fuori e non si rinnova sul posto, con quattro bombolette residue pari a circa seicento serie.

Oyola annota che la precisione dello strumento, pari al due per cento sull'idrogeno, è molto superiore a quella con cui si conosce la temperatura dei fluidi lungo il condotto, quindi l'incertezza sul calcolo energetico proviene dal campo invece che dal laboratorio.

## Il bilancio delle misure {#bilancio}

| Grandezza | Valore |
|---|---|
| campioni analizzati in quattro stagioni | 214 |
| campioni scartati per depressurizzazione | 9 |
| campioni scartati per contaminazione da aria | 14 |
| serie con standard fuori tolleranza | 3 |

La terza riga è la causa di scarto più frequente, e deriva quasi sempre dal trasferimento in siringa, che il protocollo esegue ora sotto flusso di gas inerte.

| Modifica al protocollo | Effetto |
|---|---|
| trasferimento sotto gas inerte | scarti per aria da 11 a 3 su 100 |
| bottiglie a chiusura in profondità | scarti per depressurizzazione azzerati |
| doppio prelievo per ogni punto | permette di sostituire un campione perduto |

L'ultima riga è l'accorgimento più semplice e il più efficace in campagna, perché un secondo prelievo costa pochi minuti mentre un ritorno al camino costa un giorno di marcia.

## Che cosa lo strumento non misura {#nonmisura}

| Grandezza | Misurata |
|---|---|
| gas disciolti | sì |
| ioni in soluzione | no, richiede altri metodi |
| rapporti isotopici | no, richiede uno spettrometro |
| composti organici volatili | sì, con il rivelatore a fiamma |
| fosforo e azoto disciolti | no |

L'ultima riga è la lacuna che ha ritardato la scoperta del limite di fosforo: il programma disponeva dei gas con precisione del due per cento e dei nutrienti con stime di letteratura, e la prima misura diretta è arrivata soltanto nella terza stagione.

| Metodo per i nutrienti | Stato |
|---|---|
| colorimetria del fosforo | disponibile, in uso dalla terza stagione |
| colorimetria dell'azoto | disponibile |
| analisi degli ioni maggiori | per titolazione |

La prima riga ha fornito il valore di 0,2 micromoli per litro su cui poggia la stima della biomassa, e il registro delle rese annota che quel numero ha cambiato la conclusione del programma più di qualunque misura di gas.

## Domande {#esercizi}

::: esercizio Il primo picco [base]
Perché l'idrogeno esce per primo dalla colonna?
>>> soluzione
Perché è il gas più leggero e il meno trattenuto dalla fase stazionaria: attraversa la colonna nel tempo più breve, pari a 1,2 minuti.
:::

::: esercizio Il controllo con l'azoto [medio]
Come si riconosce una contaminazione da aria?
>>> soluzione
Dall'azoto: se la sua concentrazione eccede quella attesa dalla solubilità alla temperatura del prelievo, la differenza misura il volume d'aria entrato e consente di correggere gli altri gas.
:::

::: esercizio Dove sta l'incertezza [avanzato]
Perché l'incertezza sul calcolo energetico proviene dal campo invece che dal laboratorio?
>>> soluzione
Perché la precisione dello strumento sull'idrogeno è del due per cento, che si traduce in meno di un kilojoule per mole sull'energia, mentre la temperatura dei fluidi lungo il condotto è nota entro qualche grado e la sua variazione sposta l'energia di alcuni kilojoule per mole. La catena di misura è quindi limitata dal rilievo in campo, e perfezionare lo strumento non migliorerebbe il risultato.
:::
