---
id: m07
titolo: Due a uno, ma di che cosa?
sottotitolo: Un errore annotato nel registro del faro di {{pianeta}}: le bombole della cella a combustibile di emergenza riempite con un rapporto due a uno in massa invece che in moli, un faro rimasto al buio dopo poche ore e un secondo conto fatto con un'equazione non bilanciata
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: rapporti stechiometrici fra moli; calcoli fra masse; reagente limitante e reagente in eccesso; equazioni chimiche e bilanciamento
fonti: J. Larminie, A. Dicks, Fuel Cell Systems Explained, 2ª edizione, Wiley, 2003, capitolo 2; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 4-1 e 4-4; Libro della galassia, capitolo «Stechiometria e reagente limitante», sezioni «Rapporti fra quantità chimiche» ed «Errori frequenti»
---
## L'annotazione {#annotazione}

Il faro che segnala l'approdo dei veicoli a {{colonia}} ha una cella a combustibile di emergenza, che accende la lanterna quando i pannelli solari non bastano, nelle lunghe notti di {{pianeta}}. Il manuale dice di riempire le bombole «in rapporto due a uno fra idrogeno e ossigeno». Un nuovo custode, al suo primo rifornimento, carica quattro chilogrammi d'idrogeno e due d'ossigeno, e annota nel registro: «Bombole caricate due a uno, autonomia prevista una settimana». La prima notte di nebbia di polvere, la lanterna si spegne dopo poche ore, con la bombola d'idrogeno ancora quasi piena.

## Dove sta l'errore {#errore}

Il rapporto due a uno del manuale si riferisce alle moli, e quindi alle molecole e ai volumi dei gas misurati alle stesse condizioni, come dice l'equazione:

$$\mathrm{2\,H_2 + O_2 \longrightarrow 2\,H_2O} .$$

Il custode lo ha applicato alle masse. Ma una molecola d'ossigeno pesa sedici volte una d'idrogeno, e due moli d'idrogeno, quattro grammi, reagiscono con una mole d'ossigeno, 32 grammi. In massa il rapporto è uno a otto, lontanissimo dal due a uno del manuale. Con due chilogrammi d'ossigeno, cioè 62,5 moli, reagiscono soltanto 125 moli d'idrogeno, 0,25 chilogrammi; gli altri 3,75 chilogrammi d'idrogeno restano nella bombola, inutilizzati. L'ossigeno è il reagente limitante, e l'energia prodotta è circa un sedicesimo di quella che i quattro chilogrammi d'idrogeno avrebbero potuto dare.

## Il conto corretto {#conto}

Per far reagire tutti e quattro i chilogrammi d'idrogeno, circa 1984 moli, servono 992 moli d'ossigeno, cioè circa 31,7 chilogrammi: otto volte la massa dell'idrogeno. Con queste bombole la cella darebbe, con un rendimento del sessanta per cento, circa 78 kilowattora, abbastanza per una settimana di notti con la lanterna accesa. Con le bombole caricate dal custode ne ha dati circa cinque.

## La seconda annotazione {#seconda}

Il custode, accortosi dell'errore, prova a calcolare quanta acqua la cella avrebbe dovuto produrre, per controllare il serbatoio di raccolta. Scrive la reazione come $\mathrm{H_2 + O_2 \rightarrow H_2O}$, senza bilanciarla, e conclude che ogni mole d'ossigeno dà una mole d'acqua: 62,5 moli, circa 1,1 chilogrammi. Il serbatoio ne contiene invece 2,25. L'equazione sbilanciata ha dimezzato il risultato, perché a destra c'era un solo atomo d'ossigeno contro i due di sinistra. Bilanciata, l'equazione dice che ogni mole d'ossigeno dà due moli d'acqua, 125 moli, 2,25 chilogrammi, in accordo con il serbatoio.

## Un controllo di buon senso {#buonsenso}

Henrique Lacerda usa le due annotazioni in classe, e chiede come il custode avrebbe potuto accorgersene prima. Per il primo errore, il controllo è la conservazione della massa: due chilogrammi d'ossigeno e quattro d'idrogeno non possono dare sei chilogrammi d'acqua, perché l'acqua contiene otto volte più ossigeno che idrogeno, in massa. Per il secondo, il controllo è contare gli atomi prima di usare un'equazione. In entrambi i casi bastava un minuto.

## La correzione nel registro {#correzione}

Sotto le annotazioni, la responsabile della manutenzione ha scritto due righe e ha corretto il manuale. Il rapporto fra idrogeno e ossigeno è due a uno in moli e in volume, uno a otto in massa; sulle bombole, che si riempiono pesandole, va indicato in massa. E nessun calcolo si fa con un'equazione non bilanciata.

## Perché otto {#otto}

Il custode si chiede da dove venga quel numero, otto. La risposta sta nelle masse molari. Nell'equazione $\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}$ il rapporto fra le moli è due a uno; una mole d'idrogeno pesa 2,016 grammi, una mole d'ossigeno 32,00. Due moli d'idrogeno pesano quindi 4,03 grammi, e il rapporto fra le masse è $32{,}00/4{,}03 \approx 7{,}9$, circa otto. In generale il rapporto fra le masse di due reagenti è il rapporto fra le moli moltiplicato per il rapporto fra le masse molari, e i due rapporti coincidono soltanto quando le masse molari sono uguali. Lo stesso otto ricompare nell'acqua: un chilogrammo d'acqua contiene circa 889 grammi d'ossigeno e 111 d'idrogeno.

## Un errore con una lunga storia {#storia}

Gli errori in cui un numero giusto viene letto nella grandezza sbagliata sono fra i più costosi della tecnica. Nel 1999 la sonda Mars Climate Orbiter della NASA andò perduta entrando nell'atmosfera di Marte: un programma a terra forniva gli impulsi dei motori in libbre-forza per secondo, e il software di navigazione li interpretava come newton per secondo. L'errore era di un fattore 4,45, e nessuno dei controlli lo aveva intercettato. Il custode del faro aveva commesso un errore della stessa famiglia: il due a uno era corretto, ma andava letto in moli. Da allora il registro del faro chiede di scrivere l'unità accanto a ogni rapporto. Henrique, leggendo la pagina, aggiunge un'osservazione per la classe. Se il custode avesse riempito le bombole misurando i volumi dei due gas alla stessa pressione e alla stessa temperatura, il rapporto due a uno sarebbe stato corretto: per il principio di Avogadro, nei gas il rapporto fra i volumi coincide con quello fra le moli. Lo stesso numero, due a uno, era giusto in volume e sbagliato in massa. Per questo, in un rapporto, l'unità conta quanto il numero.

## Domande {#esercizi}

::: esercizio La massa giusta [base]
Quanti chilogrammi d'ossigeno servono per far reagire 2,5 chilogrammi d'idrogeno nella cella?
>>> soluzione
$2{,}5 \times 8 = 20$ chilogrammi, con il rapporto in massa uno a otto. In moli: 1240 d'idrogeno, 620 d'ossigeno, cioè 19,8 chilogrammi.
:::

::: esercizio Il volume giusto [base]
Se i gas fossero misurati in volume, alla stessa temperatura e pressione, quanti litri d'ossigeno servirebbero per 100 litri d'idrogeno?
>>> soluzione
Cinquanta litri: a parità di temperatura e pressione, i volumi stanno come le moli.
:::

::: esercizio Un altro faro [base]
Le bombole di un secondo faro contengono tre chilogrammi d'idrogeno. Quanto ossigeno serve per consumarlo tutto nella cella?
>>> soluzione
Tre chilogrammi d'idrogeno sono 1488 moli; servono 744 moli d'ossigeno, circa 23,8 chilogrammi.
:::
