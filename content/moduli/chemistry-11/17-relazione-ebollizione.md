---
id: m17
titolo: L'acqua che bolle a ogni pressione
sottotitolo: La relazione di laboratorio di Mariam Tchelidze sulle temperature di ebollizione dell'acqua misurate in una camera a vuoto ricavata nella miniera abbandonata di {{pianeta}}, da un'atmosfera fino alla pressione esterna, con la retta di Clausius e Clapeyron e l'entalpia di vaporizzazione
tipo: relazione
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: ebollizione e pressione esterna; equazione di Clausius e Clapeyron; evaporazione e tensione di vapore; calore latente; ordini di grandezza
fonti: W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 6; Libro della galassia, capitolo «Stati della materia e transizioni», sezioni «L'equazione di Clausius e Clapeyron» e «L'ebollizione»
c-pmb: pBar*1000
---
## Scopo {#scopo}

La miniera abbandonata a est di {{colonia}} conserva, a cento metri dall'ingresso, una camera d'acciaio a tenuta usata un tempo per asciugare i campioni di roccia sotto vuoto. Il laboratorio termico l'ha recuperata per una serie di misure. Questa relazione descrive la prima: la temperatura di ebollizione dell'acqua a otto pressioni diverse, da un'atmosfera fino a quella esterna, circa {{pmb|0}} millibar. Lo scopo è verificare l'equazione di Clausius e Clapeyron e ricavarne l'entalpia di vaporizzazione dell'acqua.

## Apparato {#apparato}

Un pallone di vetro da mezzo litro con duecento millilitri d'acqua distillata e alcuni frammenti di ceramica porosa, riscaldato da una piastra elettrica; un termometro a resistenza con la punta immersa nel vapore, appena sopra il liquido, con risoluzione di un decimo di grado; la camera a vuoto, che contiene il pallone, collegata a una pompa e a una valvola di regolazione; un manometro assoluto con risoluzione di un decimo di millibar.

## Procedura {#procedura}

Si porta la camera alla pressione voluta, si accende la piastra e si aspetta che l'acqua bolla in modo regolare. Si legge la temperatura quando resta stabile per due minuti. Si passa poi alla pressione successiva, più bassa, lasciando raffreddare l'acqua prima di riprendere il riscaldamento. Il termometro sta nel vapore, sopra il liquido, per evitare l'errore del surriscaldamento. Il vapore che lascia un liquido in ebollizione regolare si trova alla temperatura di equilibrio, anche quando il liquido, sul fondo, è qualche decimo di grado più caldo.

## Dati {#dati}

| Pressione (mbar) | Temperatura (°C) | $1000/T$ (K⁻¹) | $\ln P$ |
|---|---|---|---|
| 1013 | 100,0 | 2,680 | 6,921 |
| 800 | 93,5 | 2,727 | 6,685 |
| 600 | 86,0 | 2,784 | 6,397 |
| 400 | 75,9 | 2,865 | 5,991 |
| 200 | 60,1 | 3,001 | 5,298 |
| 100 | 45,8 | 3,135 | 4,605 |
| 50 | 32,9 | 3,267 | 3,912 |
| 22,4 | 19,4 | 3,418 | 3,109 |

## Analisi {#analisi}

La temperatura di ebollizione scende di ottanta gradi quando la pressione scende di quarantacinque volte. Riportando il logaritmo della pressione in funzione dell'inverso della temperatura assoluta, gli otto punti si dispongono su una retta, con una deviazione massima di pochi centesimi nel logaritmo. La retta migliore ha una pendenza di circa $-5150$ kelvin. Moltiplicando per $-R$:

$$\Delta H_{\mathrm{vap}} \approx 5150 \times 8{,}314 \approx 42{,}8\ \text{kJ/mol} .$$

Il valore è una media fra quelli tabulati a cento gradi, 40,7, e a venti gradi, 44,2: la retta riassume un intervallo di ottanta gradi, in cui l'entalpia di vaporizzazione cambia di circa l'otto per cento. Lo si vede anche calcolando la pendenza su tratti diversi: fra 1013 e 400 millibar si ottengono circa 41,8 kilojoule per mole, fra 100 e 22,4 millibar circa 44,0. I punti, guardati da vicino, disegnano una curva leggermente concava, segno che l'entalpia non è costante.

## Il punto più basso {#esterno}

L'ultimo punto, a 22,4 millibar, è la pressione esterna di {{pianeta}}. L'acqua vi bolle a 19,4 gradi. La misura conferma, con l'acqua della colonia, ciò che i moduli precedenti avevano ricavato dalle tabelle: all'aperto l'acqua liquida può esistere soltanto fra zero e circa diciannove gradi, e oltre bolle. A questa pressione, l'ebollizione è stata vivace anche con la piastra a potenza minima, e l'acqua nel pallone si è raffreddata appena spenta la piastra, coprendosi di ghiaccio sui bordi dopo pochi minuti.

## Fonti di errore {#errori}

Il manometro ha una risoluzione di un decimo di millibar; a 22,4 millibar, un errore di due decimi di millibar sposta la temperatura di ebollizione di circa un decimo di grado. Il termometro nel vapore evita il surriscaldamento, ma a bassa pressione il vapore che sale si raffredda a contatto con il vetro, e la lettura potrebbe essere un poco bassa; per ridurre l'effetto, il collo del pallone è stato avvolto in un isolante. L'aria disciolta nell'acqua, liberata nelle prime fasi del riscaldamento, potrebbe alterare la pressione letta: per questo, prima di ogni serie, l'acqua è stata fatta bollire a lungo per degasarla. Il confronto con le tabelle dell'acqua mostra scarti di uno o due decimi di grado, entro la precisione dichiarata.

## Conclusioni {#conclusioni}

L'equazione di Clausius e Clapeyron descrive bene la relazione fra temperatura di ebollizione e pressione su un intervallo di ottanta gradi, con un'entalpia di vaporizzazione media di circa 43 kilojoule per mole. Per calcoli precisi su intervalli larghi conviene usare l'entalpia relativa al tratto che interessa, o le tabelle complete. La camera della miniera abbandonata si è rivelata adatta a misure a pressione controllata, e il laboratorio la userà anche per le tensioni di vapore del ghiaccio.

## Il confronto con le tabelle {#tabelle}

Le tabelle internazionali dell'acqua, calcolate con le formule dell'IAPWS da migliaia di misure, danno temperature di ebollizione che differiscono da quelle misurate di non più di due decimi di grado. Lo scarto maggiore si trova a 22,4 millibar, dove la pressione è più difficile da misurare con precisione relativa. Il confronto ha un secondo uso: permette di controllare lo strumento. Un termometro che segnasse sistematicamente mezzo grado in più a ogni pressione rivelerebbe un errore di taratura; un manometro che sbagliasse dello stesso numero di millibar a ogni pressione produrrebbe scarti crescenti verso le pressioni basse. Gli scarti osservati sono piccoli e senza tendenza, e la relazione conclude che entrambi gli strumenti sono affidabili.

## Domande {#esercizi}

::: esercizio Due punti bastano [medio]
Con i soli punti a 1013 e a 22,4 millibar, quale entalpia di vaporizzazione si ricava?
>>> soluzione
$\Delta H = R\ln(1013/22{,}4)/(1/292{,}55 - 1/373{,}15) = 8{,}314 \times 3{,}812/7{,}383\cdot10^{-4} \approx 42{,}9$ kilojoule per mole.
:::

::: esercizio Una pressione intermedia [medio]
Usando la retta della relazione, a quale temperatura bolle l'acqua a 300 millibar? Parti dal punto a 400 millibar e 75,9 gradi, con 42,8 kilojoule per mole.
>>> soluzione
$1/T = 1/349{,}05 - (8{,}314/42\,800)\ln(300/400) \approx 0{,}0028649 + 0{,}0000559 = 0{,}0029208$, cioè $T \approx 342{,}4$ kelvin, circa 69,2 gradi. Le tabelle danno 69,1.
:::
