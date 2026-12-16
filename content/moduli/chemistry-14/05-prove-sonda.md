---
id: m05
titolo: Le prove del reattore della sonda
sottotitolo: Cinque prove di un piccolo reattore di Sabatier montato su una sonda automatica di {{pianeta}}, con rapporti diversi fra idrogeno e anidride carbonica, lette come un insieme di dati: il reagente limitante che cambia, la resa, i bilanci del carbonio e dell'idrogeno
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: reagente limitante e reagente in eccesso; resa teorica e resa percentuale; conservazione della massa; rapporti stechiometrici fra moli; avanzamento di reazione
fonti: J. A. Hoffman e altri, Mars Oxygen ISRU Experiment (MOXIE): preparing for human Mars exploration, Science Advances 8 (2022) eabp8636; P. Sabatier, J.-B. Senderens, Nouvelles synthèses du méthane, Comptes rendus de l'Académie des sciences 134 (1902) 514-516; Libro della galassia, capitolo «Stechiometria e reagente limitante», sezioni «Il reagente limitante» e «L'avanzamento di una reazione»
c-chday: 9.5e-3*60*dayH*16.04
---
## I dati {#dati}

Prima di costruire il grande reattore della colonia, i fondatori di {{colonia}} posarono su {{pianeta}} una sonda automatica con un reattore di Sabatier in miniatura, per verificare che l'aria del pianeta potesse diventare metano. Su Marte, a partire dal 2021, uno strumento simile, MOXIE, a bordo del rover Perseverance, aveva prodotto ossigeno dall'anidride carbonica dell'aria del pianeta. La sonda è ancora al suo posto, e il registro del reattore conserva le sue prime cinque prove. In ciascuna, il reattore riceveva dieci millimoli al minuto d'anidride carbonica e una quantità diversa d'idrogeno.

| Prova | $\mathrm{H_2}$ in ingresso | $\mathrm{CO_2}$ in ingresso | $\mathrm{CH_4}$ in uscita | $\mathrm{H_2}$ in uscita | $\mathrm{CO_2}$ in uscita |
|---|---|---|---|---|---|
| 1 | 20 | 10 | 4,8 | 0,8 | 5,2 |
| 2 | 30 | 10 | 7,2 | 1,2 | 2,8 |
| 3 | 40 | 10 | 9,5 | 2,0 | 0,5 |
| 4 | 50 | 10 | 9,8 | 10,8 | 0,2 |
| 5 | 60 | 10 | 9,9 | 20,4 | 0,1 |

Tutti i valori sono in millimoli al minuto. La reazione è $\mathrm{CO_2 + 4\,H_2 \rightarrow CH_4 + 2\,H_2O}$; l'acqua prodotta viene condensata e pesata a parte.

## Prima osservazione: il limitante cambia {#limitante}

Dividendo le moli in ingresso per i coefficienti, nelle prime due prove l'idrogeno dà 5 e 7,5, l'anidride carbonica 10: il limitante è l'idrogeno. Nella terza prova i due numeri coincidono, 10 e 10: i reagenti sono nel rapporto esatto dell'equazione, quattro a uno. Nelle ultime due l'idrogeno dà 12,5 e 15: il limitante diventa l'anidride carbonica. Il metano in uscita segue la stessa logica: cresce quasi in proporzione all'idrogeno nelle prime prove, e si ferma vicino a dieci nelle ultime, perché non c'è più anidride carbonica da trasformare.

## Seconda osservazione: la resa {#resa}

La resa teorica di metano è il numero più piccolo fra le moli divise per i coefficienti: 5, 7,5, 10, 10 e 10. Le rese misurate sono quindi del 96, 96, 95, 98 e 99 per cento. Nelle prove con un reagente in grande eccesso la resa è più alta: l'eccesso spinge l'equilibrio verso i prodotti e lascia meno del limitante non reagito. Nella terza prova, con i reagenti in proporzione esatta, restano un poco di entrambi, perché la reazione raggiunge l'equilibrio prima di consumarli del tutto.

## Terza osservazione: i bilanci {#bilanci}

Il carbonio entra soltanto come anidride carbonica, dieci millimoli al minuto, ed esce come metano e come anidride carbonica non reagita. In ogni prova la somma torna: $4{,}8 + 5{,}2 = 10$, $7{,}2 + 2{,}8 = 10$, e così via. Anche l'idrogeno torna: nella prima prova entrano 20 millimoli di $\mathrm{H_2}$, ne escono 0,8 come idrogeno, $2 \times 4{,}8 = 9{,}6$ nel metano, che ha quattro atomi d'idrogeno, cioè due molecole di $\mathrm{H_2}$ per ogni metano, e $2 \times 4{,}8 = 9{,}6$ nell'acqua; in tutto 20. I bilanci per elemento sono il controllo più sicuro dei dati di un reattore: una differenza indicherebbe una fuga o una reazione secondaria, per esempio la formazione di monossido di carbonio.

## Quarta osservazione: che cosa conviene {#scelta}

I tecnici della prima spedizione dovevano scegliere il rapporto di lavoro del grande reattore. Con poco idrogeno, molta anidride carbonica esce senza aver reagito; quel gas però è gratuito, e basta aspirarlo dall'aria. Con molto idrogeno, il metano è quasi tutto quello possibile, ma l'idrogeno in eccesso, costoso da produrre, va separato e rimandato in circolo. La scelta cadde su un rapporto appena sotto quattro a uno, con l'idrogeno come limitante e un piccolo eccesso d'anidride carbonica, che la colonia usa ancora oggi.

## Quinta osservazione: dalla sonda alla colonia {#scala}

Nella terza prova, la più vicina al rapporto dell'equazione, la sonda produceva 9,5 millimoli di metano al minuto. In un giorno terrestre di 1440 minuti sono 13,7 moli, circa 219 grammi di metano, e 27,4 moli d'acqua, circa 493 grammi. Il giorno di {{pianeta}} dura circa {{dayH|0}} ore: in un giorno del pianeta la sonda produceva quindi circa {{chday|0}} grammi di metano. I fondatori usarono questi numeri per dimensionare il grande reattore di {{colonia}}.

L'acqua prodotta, scissa dall'elettrolizzatore, restituisce soltanto metà dell'idrogeno consumato e libera ossigeno. Dall'acqua di un giorno terrestre della sonda, 27,4 moli, si ottengono 13,7 moli d'ossigeno, circa 438 grammi: poco più della metà di quanto respira una persona in un giorno. L'altra metà dell'idrogeno resta legata nel metano, due moli per ogni mole, e per questo il ciclo della colonia ha bisogno d'acqua presa dalle riserve del pianeta. La sonda avrebbe impiegato più di dodici anni terrestri per riempire un serbatoio da una tonnellata di metano; un reattore mille volte più grande lo riempie in meno di cinque giorni. Fra l'esperimento e l'impianto cambiano le moli in gioco, di un fattore mille; i rapporti fra le moli, scritti nell'equazione, restano gli stessi.

## Domande {#esercizi}

::: esercizio Una sesta prova [medio]
In una sesta prova entrano 35 millimoli al minuto d'idrogeno e 10 d'anidride carbonica, e la resa è del 96 per cento. Quanto metano, idrogeno e anidride carbonica escono?
>>> soluzione
Il limitante è l'idrogeno, $35/4 = 8{,}75$; il metano è $0{,}96 \times 8{,}75 = 8{,}4$. Si consumano $4 \times 8{,}4 = 33{,}6$ millimoli d'idrogeno, ne escono 1,4; si consumano 8,4 di anidride carbonica, ne escono 1,6.
:::

::: esercizio L'acqua della terza prova [medio]
Quanti grammi d'acqua al minuto produce il reattore nella terza prova?
>>> soluzione
$2 \times 9{,}5 = 19$ millimoli al minuto, cioè $0{,}019 \times 18{,}02 \approx 0{,}34$ grammi al minuto.
:::

::: esercizio Un giorno di sonda [medio]
Quanta anidride carbonica consuma la sonda in un giorno terrestre, nelle condizioni della terza prova?
>>> soluzione
Entrano 10 millimoli al minuto e ne escono 0,5: ne reagiscono 9,5, cioè 13,7 moli al giorno, circa 602 grammi.
:::
