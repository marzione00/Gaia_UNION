---
id: m07
titolo: Tre prove accanto al relitto Tenmo
sottotitolo: Fra le due metà di una nave scientifica precipitata, un controllo delle distanze misurate introduce tre dimostrazioni: perché un fattore negativo inverte il verso, perché il quadrato conserva l'ordine fra numeri positivi e perché un lato di un triangolo non supera mai la somma degli altri due
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:relitto
concetti: ordine e verso della disuguaglianza; trasformazioni che conservano o invertono il verso; disequazioni irrazionali; valore assoluto come distanza; disuguaglianze notevoli
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ordine, trasformazioni e dominio», «Il valore assoluto misura una distanza» e «Radicali: prima il segno, poi il quadrato»; Euclide, Elementi, libro I, proposizione 20
c-ve: vesc
---
## Tre distanze da controllare {#distanze}

Il Naufragium Tenmo è una nave scientifica della stessa classe di quelle che servono ancora il sistema. Quindici anni fa, mentre scendeva verso {{colonia}}, i suoi motori di frenata si guastarono, e la nave cadde. Con un'aria di appena {{pBar|3}} bar la discesa dipendeva tutta dai motori, e allo schianto lo scafo si è spezzato in due. Recuperarlo richiederebbe di riportarlo oltre la velocità di fuga del pianeta, {{ve|1}} km/s.

Vanni Brancaleoni deve posizionare tre riflettori intorno ai tronconi per un rilievo, e Galeazzo Malaspina lo aiuta con il telemetro. Le distanze misurate fra i tre riflettori sono 120, 85 e 40 metri. Vanni controlla subito che $85+40=125$ sia almeno 120: le tre misure possono essere i lati di un triangolo. Galeazzo chiede da dove venga quella regola, e Vanni promette una dimostrazione per la sera, alla scuola della colonia, insieme a due altre che servono di continuo con le disequazioni.

## Prima prova: il fattore negativo {#negativo}

**Enunciato.** Se $a<b$ e $c<0$, allora $ac>bc$.

**Dimostrazione.** Da $a<b$ segue che la differenza $b-a$ è positiva. Il prodotto di un numero positivo per un numero negativo è negativo, quindi $c\,(b-a)<0$. Sviluppando, $cb-ca<0$, cioè $ca>cb$.

La prova usa soltanto due fatti: che $a<b$ equivale a $b-a>0$, e la regola dei segni del prodotto. La stessa strada mostra che con $c>0$ il verso si conserva, perché allora $c\,(b-a)$ è positivo, e che con $c=0$ si ottiene l'uguaglianza $0=0$, che perde l'informazione. Galeazzo osserva che la regola dell'inversione, imparata come una prescrizione, è una conseguenza della regola dei segni.

## Seconda prova: il quadrato fra numeri positivi {#quadrato}

**Enunciato.** Se $0\le a<b$, allora $a^2<b^2$. Viceversa, se $a$ e $b$ sono positivi o nulli e $a^2<b^2$, allora $a<b$.

**Dimostrazione.** La differenza dei quadrati si scompone: $b^2-a^2=(b-a)(b+a)$. Se $0\le a<b$, il primo fattore è positivo, e anche il secondo, perché $b>0$ e $a\ge0$. Il prodotto è positivo, quindi $b^2>a^2$. Per il viceversa, se $a$ e $b$ sono positivi o nulli e $a^2<b^2$, allora $(b-a)(b+a)>0$; il secondo fattore è positivo o nullo, e il caso nullo è escluso perché il prodotto sarebbe zero; quindi è positivo, e anche il primo deve esserlo: $b>a$.

La prova spiega la regola pratica delle disequazioni irrazionali. Elevare al quadrato è una trasformazione equivalente soltanto quando entrambi i membri sono positivi o nulli; per questo, prima di elevare, si controllano il dominio della radice e il segno dell'altro membro. Se i segni sono diversi, il quadrato può invertire l'ordine, come in $-3<2$ e $9>4$, e la prova non vale più.

**Corollario.** La radice quadrata conserva l'ordine: se $0\le a<b$, allora $\sqrt a<\sqrt b$. Infatti, se fosse $\sqrt a\ge\sqrt b$, elevando al quadrato due numeri positivi o nulli si otterrebbe $a\ge b$, contro l'ipotesi.

## Terza prova: la disuguaglianza triangolare {#triangolare}

**Enunciato.** Per ogni coppia di numeri reali $a$ e $b$ vale $|a+b|\le|a|+|b|$.

**Dimostrazione.** I due membri sono positivi o nulli, quindi per la seconda prova basta confrontarne i quadrati. Il quadrato del primo membro è $(a+b)^2=a^2+2ab+b^2$. Il quadrato del secondo è $(|a|+|b|)^2=a^2+2|a||b|+b^2$, perché $|a|^2=a^2$. La differenza vale $2\,(|a||b|-ab)$, e poiché ogni numero è minore o uguale al proprio valore assoluto, vale $ab\le|ab|=|a||b|$, e la differenza è positiva o nulla. Quindi $(a+b)^2\le(|a|+|b|)^2$, e anche $|a+b|\le|a|+|b|$.

L'uguaglianza vale quando $ab=|ab|$, cioè quando $a$ e $b$ hanno lo stesso segno o uno dei due è zero. Se hanno segni opposti, sommandoli una parte si cancella, e il valore assoluto della somma è strettamente minore della somma dei valori assoluti.

**Lettura geometrica.** Ponendo $a=x-y$ e $b=y-z$, la disuguaglianza diventa $|x-z|\le|x-y|+|y-z|$: la distanza diretta fra due punti della retta non supera la somma delle distanze passando per un terzo punto. Nel piano vale lo stesso fatto per le distanze fra tre punti, e la proposizione 20 del primo libro degli Elementi di Euclide lo enuncia per i triangoli: in ogni triangolo due lati presi insieme sono maggiori del terzo.

Vanni aggiunge che la disuguaglianza triangolare vale anche per le distanze fra punti del piano e dello spazio, e che i programmi di navigazione la usano per scartare le misure impossibili prima di calcolare una posizione. Un controllo che costa una somma evita di costruire un rilievo su un dato sbagliato.

## Una quarta prova: il valore assoluto come fascia {#fascia}

Galeazzo chiede di dimostrare anche la regola che usa di più, quella che trasforma una distanza in una catena. Vanni la scrive così.

**Enunciato.** Se $r\ge0$, allora $|x|\le r$ equivale a $-r\le x\le r$.

**Dimostrazione.** Il valore assoluto di $x$ è il più grande fra $x$ e $-x$: vale $x$ se $x\ge0$ e $-x$ se $x<0$. Dire che il più grande dei due numeri $x$ e $-x$ è al più $r$ equivale a dire che lo sono entrambi, cioè $x\le r$ e $-x\le r$. La seconda condizione, moltiplicata per $-1$, diventa $x\ge-r$. Le due condizioni insieme formano la catena $-r\le x\le r$.

Sostituendo $x$ con $x-c$ si ottiene la forma con il centro, $|x-c|\le r$ se e soltanto se $c-r\le x\le c+r$, usata nelle serre e negli allarmi. La prova mostra anche perché con una soglia negativa la disequazione è impossibile: il massimo fra $x$ e $-x$ è sempre positivo o nullo, quindi resta maggiore di qualunque numero negativo.

## Il controllo di Vanni {#controllo-vanni}

La terza prova giustifica il controllo fatto accanto al relitto. Tre misure possono essere le distanze fra tre punti soltanto se ciascuna non supera la somma delle altre due; basta controllare la più grande. Con 120, 85 e 40 metri il controllo passa, perché $120\le125$. Se il telemetro avesse dato 30 invece di 40, si sarebbe avuto $85+30=115<120$, e una delle misure sarebbe stata certamente sbagliata. Il caso limite, $120=85+35$, corrisponderebbe a tre riflettori allineati.

Il controllo lascia aperto quale misura sia sbagliata e garantisce con certezza che almeno una lo è; in più è gratuito, perché richiede una somma. Per questo i programmi di rilievo lo applicano automaticamente a ogni terna di distanze.

## Che cosa resta {#bilancio}

Le tre prove riducono le regole delle disequazioni a pochi fatti: l'ordine si legge sul segno di una differenza, il segno di un prodotto segue la regola dei segni, e la differenza di due quadrati si scompone. Da questi fatti seguono l'inversione del verso per i fattori negativi, la conservazione dell'ordine per i quadrati e le radici fra numeri positivi, e la disuguaglianza triangolare, che dà un controllo immediato su ogni terna di distanze. Prima di chiudere la lezione, Galeazzo rifà il conto con la terna delle misure del relitto, e trova ancora 125, più di 120.

## Domande di controllo {#controllo}

::: esercizio Il verso con un fattore negativo [avanzato]
Usa la prima prova per mostrare che, se $a<b$, allora $5-2a>5-2b$.
>>> soluzione
Moltiplicando $a<b$ per $-2$, negativo, si ottiene $-2a>-2b$. Aggiungendo 5 ai due membri il verso si conserva: $5-2a>5-2b$. In termini della prova, $(-2)(b-a)<0$, cioè $-2b+2a<0$.
:::

::: esercizio Il quadrato e i segni [avanzato]
Da $-4<3$ si può dedurre $16<9$? Da $1<3$ si può dedurre $1<9$? Spiega con la seconda prova.
>>> soluzione
No nel primo caso: $-4$ è negativo, l'ipotesi $0\le a$ della prova manca, e infatti $16>9$. Sì nel secondo: entrambi i numeri sono positivi, $b^2-a^2=(3-1)(3+1)=8>0$, e quindi $1<9$.
:::

::: esercizio Tre misure [avanzato]
Le distanze fra tre punti misurate con un telemetro sono 50, 72 e 125 metri. Sono compatibili? E 50, 72 e 120?
>>> soluzione
Nel primo caso $50+72=122<125$: le misure sono incompatibili, almeno una è sbagliata. Nel secondo $50+72=122\ge120$, e anche gli altri controlli passano, quindi le misure sono compatibili con un triangolo.
:::
