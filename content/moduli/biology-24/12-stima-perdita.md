---
id: m12
titolo: Quanta atmosfera perde un pianeta di nana rossa
sottotitolo: Stima dalla fuga idrodinamica e dall'erosione
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: perdita atmosferica; fuga idrodinamica; radiazione ultravioletta; campo magnetico planetario; fase di presequenza principale
fonti: registro delle nane di {{colonia}}, stime di perdita; I. Ribas et al., The habitability of Proxima Centauri b, Astronomy and Astrophysics, 2016; Libro della galassia, capitolo «Abitabilità attorno alle nane rosse», sezione Con o senza atmosfera
c-gr: g/9.81
---

Il frammento di meteorite ferroso che segna l'ingresso del campo di telescopi porta incisa la formula della fuga idrodinamica, e la stima che segue la applica ai pianeti censiti.

## La formula {#formula}

| Elemento | Contenuto |
|---|---|
| meccanismo | l'ultravioletto estremo riscalda l'alta atmosfera, che si espande e sfugge |
| grandezza che lo controlla | flusso ultravioletto estremo |
| limite superiore della perdita | tutta l'energia assorbita va in lavoro contro la gravità |
| espressione | $\dot M=\eta\pi F R^3/(GM)$ |

La quarta riga è la forma che il programma usa, dove $\eta$ è l'efficienza con cui l'energia assorbita diventa fuga, $F$ il flusso ultravioletto estremo e $R$ e $M$ il raggio e la massa del pianeta.

| Grandezza | Valore per un pianeta terrestre |
|---|---|
| efficienza | 0,1 |
| flusso ultravioletto estremo alla Terra | 0,0046 watt al metro quadrato |
| raggio | 6,37×10⁶ metri |
| massa | 5,97×10²⁴ chilogrammi |

Le quattro righe insieme danno una perdita di riferimento, e la sezione seguente la calcola.

## Il conto {#conto}

| Passo | Operazione | Risultato |
|---|---|---|
| numeratore | efficienza per pi greco, per flusso, per raggio al cubo | 3,74×10¹⁷ |
| denominatore | costante gravitazionale per massa | 3,98×10¹⁴ |
| perdita per la Terra oggi | rapporto | 9,4×10² chilogrammi al secondo |
| in un miliardo di anni | moltiplicato per il tempo | 3,0×10¹⁹ chilogrammi |

L'ultima riga va confrontata con la massa dell'atmosfera terrestre, pari a 5,15×10¹⁸ chilogrammi, che la perdita calcolata eccede di circa sei volte.

| Osservazione | Contenuto |
|---|---|
| la Terra conserva la propria atmosfera | corretto |
| il calcolo dà un limite superiore | sì, l'efficienza reale è minore |
| il campo magnetico terrestre devia il vento | sì |
| l'atmosfera terrestre è pesante | l'azoto e l'ossigeno sfuggono poco |

La quarta riga è la correzione più importante, perché la fuga idrodinamica trascina via efficacemente soltanto i gas leggeri.

## L'applicazione ai pianeti di nana rossa {#applicazione}

| Grandezza | Pianeta nella zona abitabile di una nana rossa |
|---|---|
| flusso ultravioletto estremo, rispetto alla Terra | 30 volte |
| durante la presequenza | fino a 300 volte |
| perdita attuale, con efficienza 0,1 | 2,8×10⁴ chilogrammi al secondo |
| perdita durante la presequenza | 2,8×10⁵ |

L'ultima riga, mantenuta per trecento milioni di anni, darebbe una perdita complessiva di 2,7×10²¹ chilogrammi, cioè cinquecento volte la massa dell'atmosfera terrestre.

| Grandezza | Valore |
|---|---|
| massa di un oceano terrestre | 1,4×10²¹ chilogrammi |
| perdita calcolata durante la presequenza | 2,7×10²¹ |
| rapporto | 1,9 |
| interpretazione | fino a due oceani perduti, con efficienza 0,1 |

L'ultima riga è un limite superiore, e il registro delle nane annota che efficienze realistiche, fra 0,01 e 0,1, danno da un quinto a due oceani.

## Le ipotesi {#ipotesi}

| Ipotesi | Incertezza |
|---|---|
| efficienza della fuga | un ordine di grandezza |
| flusso ultravioletto durante la presequenza | un fattore tre |
| durata della presequenza | un fattore due |
| composizione dell'atmosfera iniziale | sconosciuta |

La prima riga domina il risultato, e il programma la considera irriducibile senza una misura diretta su un pianeta in quella fase.

| Efficienza | Oceani perduti durante la presequenza |
|---|---|
| 0,01 | 0,19 |
| 0,03 | 0,57 |
| 0,10 | 1,9 |

Le tre righe coprono l'intervallo plausibile, e Adeyemi annota nel registro delle nane che l'esito cambia qualitativamente da un estremo all'altro: con il valore massimo un pianeta con una sola massa oceanica resta asciutto, con il minimo ne conserva i quattro quinti.

## Il confronto con i pianeti censiti {#censiti}

| Pianeta | Flusso ultravioletto estremo, rispetto alla Terra | Perdita calcolata con efficienza 0,1 |
|---|---|---|
| il più interno di TRAPPIST-1 | oltre 100 | 9,4×10⁴ chilogrammi al secondo |
| il pianeta e di TRAPPIST-1 | circa 35 | 3,3×10⁴ |
| Proxima b | circa 30 | 2,8×10⁴ |
| un pianeta di stella M1 | circa 8 | 7,5×10³ |

L'ultima riga è l'unico caso in cui la perdita calcolata resta sotto il decimo di quella dei primi, e il registro delle nane annota che una delle due atmosfere rilevate appartiene proprio a un pianeta di stella di questa classe.

| Grandezza | Pianeti di stelle M0 e M1 | Di stelle da M5 a M8 |
|---|---|---|
| perdita calcolata | 7,5×10³ chilogrammi al secondo | 9,4×10⁴ |
| rapporto | 1 | 12,5 |
| atmosfere rilevate | 1 su 3 | 0 su 3 |

L'ultima riga è coerente con le prime due, e il registro annota che tre casi per classe non bastano a dichiarare la correlazione.

## Che cosa il limite superiore significa {#limite}

| Affermazione | Validità |
|---|---|
| la perdita calcolata è il valore effettivo | errata, è un limite |
| la perdita effettiva è minore o uguale | corretta |
| un'atmosfera che sopravvive al limite sopravvive sempre | corretta |
| un'atmosfera che non sopravvive al limite è esclusa | errata |

La terza riga è il modo in cui il programma usa il calcolo, perché un limite superiore consente di dichiarare sicuri i casi favorevoli invece di escludere quelli sfavorevoli.

| Pianeta | Perdita al limite in un miliardo di anni | Massa dell'atmosfera rilevata | Esito |
|---|---|---|---|
| il primo con atmosfera | 2,4×10²⁰ chilogrammi | circa 6×10¹⁸ | sopravvivenza non spiegata dal limite |
| il secondo con atmosfera | 6,3×10²⁰ | circa 4×10¹⁸ | la stessa |

Le due righe mostrano che il limite supera la massa rilevata di uno o due ordini di grandezza, e il registro delle nane annota che l'efficienza effettiva deve dunque essere molto minore di un decimo oppure l'atmosfera si è riformata.

## Domande {#esercizi}

::: esercizio La perdita di riferimento [base]
Calcola la perdita per fuga idrodinamica della Terra con efficienza 0,1.
>>> soluzione
$\dot M=0{,}1\cdot\pi\cdot0{,}0046\cdot(6{,}37\times10^{6})^3/(6{,}67\times10^{-11}\cdot5{,}97\times10^{24})=9{,}4\times10^{2}$ chilogrammi al secondo.
:::

::: esercizio Perché la Terra non è svuotata [medio]
Perché il calcolo dà una perdita sei volte l'atmosfera terrestre in un miliardo di anni?
>>> soluzione
Perché è un limite superiore: assume che un decimo dell'energia ultravioletta assorbita vada interamente in lavoro contro la gravità e che l'atmosfera sia trascinata via in blocco. In realtà l'efficienza è molto minore, il campo magnetico devia parte del vento e i gas pesanti come l'azoto non vengono trascinati.
:::

::: esercizio Il bilancio dell'acqua [avanzato]
Perché l'efficienza della fuga decide l'esito del conto?
>>> soluzione
Perché la perdita si confronta con l'acqua disponibile, tipicamente una massa oceanica per un pianeta roccioso di dimensioni terrestri. Con efficienza 0,1 la presequenza di una nana rossa piccola rimuove 1,9 oceani e il pianeta resta asciutto; con efficienza 0,01 ne rimuove 0,19 e ne conserva i quattro quinti. Un ordine di grandezza di incertezza produce quindi due conclusioni opposte, e per questo il programma considera la misura delle atmosfere più informativa del calcolo.
:::
