---
id: m15
titolo: Gas nel sangue
sottotitolo: Ponte fra la fisica dei gas e la medicina, raccontato dalla medica della colonia accanto a uno scheletro trovato sul ghiaccio, sulla respirazione come scambio di pressioni parziali, sull'aria degli alveoli, sulla legge di Henry, sulla malattia da decompressione studiata da John Scott Haldane e sul limite di Armstrong sotto cui il sangue bolle alla temperatura del corpo
tipo: ponte
livello: approfondisci
minuti: 40
luogo: minore:ossa
concetti: pressioni parziali; equazione del gas ideale; diffusione; gas reali; teoria cinetica della pressione
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Teoria cinetica dei gas»; W. Henry, «Experiments on the quantity of gases absorbed by water», Philosophical Transactions of the Royal Society 93 (1803); A. E. Boycott, G. C. C. Damant e J. S. Haldane, «The prevention of compressed-air illness», Journal of Hygiene 8 (1908)
c-pal: 0.21*(100-6.3)-5.3/0.8
c-pmar: 0.21*(101.3-6.3)-5.3/0.8
c-psu: (30-6.3)-5.3/0.8
c-pmin: 0.21*(101.3-6.3)+6.3
c-Rr: 79/30
c-arm: 6.3/(pPa/1000)
---
## Lo scheletro sul ghiaccio {#ossa}

Durante un giro sulla banchisa, Solveig Brekke e Oluwaseun Adeyemi trovano uno scheletro sottile, lungo poco più di un metro, ripulito dal vento e mezzo coperto dalla brina. Appartiene a uno degli esapodi che vivono vicino alla costa, animali a sei zampe che i biologi della colonia studiano da anni senza aver ancora capito del tutto come respirino un'aria così sottile e quasi priva d'ossigeno. Solveig si china a guardarlo, poi dice che, per quanto riguarda gli esseri umani, la risposta la conosce bene: un corpo umano senza protezione, su questo pianeta, perderebbe conoscenza in una decina di secondi, per ragioni che sono tutte di fisica dei gas.

Le ragioni sono tre, e collegano la fisica dei gas alla medicina: la respirazione, la decompressione e il limite di Armstrong.

## Respirare è scambiare pressioni parziali {#respiro}

L'aria entra nei polmoni e arriva negli alveoli, minuscole sacche dalla parete sottilissima, avvolte da capillari sanguigni. Attraverso la parete l'ossigeno passa nel sangue e l'anidride carbonica passa nell'aria. Il passaggio avviene per [diffusione](unit:physics-18#s-6-6): ogni gas va dalla regione in cui la sua pressione parziale è più alta a quella in cui è più bassa, indipendentemente dagli altri gas presenti.

L'aria negli alveoli è diversa da quella respirata. È satura di vapore acqueo, che alla temperatura del corpo, 37 °C, ha una pressione parziale di 6,3 kPa; e contiene l'anidride carbonica che arriva dal sangue, con una pressione parziale di circa 5,3 kPa. Una semplice applicazione della legge di Dalton, che i fisiologi chiamano equazione dell'aria alveolare, permette di stimare la pressione parziale dell'ossigeno negli alveoli. Al livello del mare terrestre vale circa {{pmar|1}} kPa. Nei moduli della colonia, a 100 kPa, circa {{pal|1}} kPa: praticamente lo stesso.

L'equazione mostra un fatto importante: il vapore acqueo e l'anidride carbonica occupano una parte fissa della pressione negli alveoli, circa 12 kPa in tutto, qualunque sia la pressione esterna. Quando la pressione totale cala, la parte che resta all'ossigeno si riduce molto più in fretta della pressione stessa.

## L'ossigeno nelle tute {#tute}

Le tute della colonia lavorano a 30 kPa, con ossigeno puro. Con l'equazione dell'aria alveolare, la pressione parziale dell'ossigeno negli alveoli vale circa {{psu|1}} kPa, più che al livello del mare. Per avere negli alveoli lo stesso ossigeno del livello del mare, con ossigeno puro, basterebbe una pressione di circa {{pmin|1}} kPa: le tute hanno un margine.

La bassa pressione delle tute serve a renderle flessibili. Una tuta a 100 kPa sarebbe rigida come un pallone gonfio, e muovere le dita richiederebbe una forza enorme; a 30 kPa il lavoro è faticoso ma possibile. Il prezzo da pagare è un rischio diverso, che Solveig conosce bene.

## La legge di Henry e la decompressione {#henry}

Nel 1803 il chimico inglese William Henry mostrò che la quantità di un gas che si scioglie in un liquido è proporzionale alla pressione parziale di quel gas sopra il liquido. Nel corpo di un colono che vive nei moduli, l'azoto dell'aria, con una pressione parziale di circa 79 kPa, è sciolto nel sangue e nei tessuti in proporzione a quella pressione.

Se il colono passa in fretta dai moduli alla tuta, la pressione intorno a lui scende da 100 a 30 kPa. L'azoto sciolto nei tessuti si trova sovrasaturo, come l'anidride carbonica in una bottiglia di acqua frizzante appena aperta, e può formare bolle. Le bolle nei tessuti e nei vasi sanguigni causano la malattia da decompressione, con dolori alle articolazioni, disturbi neurologici e, nei casi gravi, la morte. Il rapporto fra la pressione dell'azoto nei tessuti e la pressione esterna vale circa {{Rr|1}}, ben sopra i valori considerati sicuri.

La malattia era nota fra i palombari e fra gli operai che scavavano le fondazioni dei ponti in camere ad aria compressa. Nel 1908 il fisiologo scozzese John Scott Haldane, con Arthur Boycott e Guybon Damant, pubblicò uno studio sulla prevenzione della malattia, basato su esperimenti con capre. Haldane propose di risalire per tappe, lasciando ai tessuti il tempo di liberare l'azoto per diffusione, e osservò che il corpo tollera senza danni un dimezzamento della pressione. Le sue tabelle di decompressione furono adottate dalla marina britannica e sono all'origine di quelle usate ancora oggi.

Per evitare il rischio, i coloni che escono in tuta respirano ossigeno puro per un certo tempo prima di uscire. L'ossigeno sostituisce l'azoto negli alveoli, la pressione parziale dell'azoto nell'aria respirata cala quasi a zero, e l'azoto dei tessuti diffonde nel sangue e viene espirato. Gli astronauti delle stazioni spaziali seguono procedure simili prima delle uscite extraveicolari.

## Il limite di Armstrong {#armstrong}

La terza ragione è la più drammatica. L'acqua bolle quando la pressione del suo vapore uguaglia la pressione esterna, e alla temperatura del corpo umano, 37 °C, la pressione del vapore acqueo è di circa 6,3 kPa. Sotto quella pressione esterna, i liquidi del corpo esposti, come la saliva, le lacrime e il liquido che bagna gli alveoli, bollono alla temperatura corporea. Il valore prende il nome del medico militare statunitense Harry George Armstrong, che lo studiò negli anni Trenta; sulla Terra corrisponde a una quota di circa diciotto o diciannove chilometri.

La pressione dell'aria del pianeta, {{pBar|3}} bar, è circa {{arm|1}} volte più bassa del limite di Armstrong. Per un essere umano esposto senza tuta, oltre all'aria irrespirabile, ci sarebbe il vapore: i suoi liquidi esposti comincerebbero a bollire, e i tessuti si gonfierebbero per il vapore che si forma. Il sangue nei vasi è protetto per un po' dalla pressione dei vasi stessi, ma la perdita di coscienza, per la mancanza d'ossigeno, arriverebbe dopo una decina di secondi.

## Riassunto {#riassunto}

La respirazione è uno scambio di gas per diffusione, guidato dalle pressioni parziali. Negli alveoli il vapore acqueo e l'anidride carbonica occupano circa 12 kPa, e con la legge di Dalton si stima la pressione dell'ossigeno disponibile: nei moduli è la stessa del livello del mare, nelle tute con ossigeno puro a 30 kPa è un poco più alta. La legge di Henry lega la quantità di gas sciolto nei tessuti alla sua pressione parziale; una caduta rapida della pressione esterna libera bolle d'azoto e causa la malattia da decompressione, che Haldane imparò a prevenire con la risalita per tappe. Sotto i 6,3 kPa del limite di Armstrong i liquidi del corpo bollono a 37 °C, e l'aria del pianeta è molto sotto quel limite.

## Domande di controllo {#controllo}

::: esercizio L'ossigeno in montagna [base]
Sulla cima dell'Everest la pressione è di circa 33,7 kPa. Usa l'equazione dell'aria alveolare per stimare la pressione parziale dell'ossigeno negli alveoli, con le stesse ipotesi del modulo.
>>> soluzione
$0{,}21 \times (33{,}7 - 6{,}3) - 5{,}3/0{,}8 \approx 5{,}75 - 6{,}6 < 0$. Il risultato negativo indica che le ipotesi sono cadute. In quota chi respira accelera il respiro e abbassa l'anidride carbonica degli alveoli molto sotto 5,3 kPa. Senza quell'adattamento la cima dell'Everest sarebbe irraggiungibile senza ossigeno.
:::

::: esercizio La bottiglia frizzante [medio]
Perché una bottiglia d'acqua frizzante fa bolle quando la si apre, e quasi nessuna quando resta chiusa?
>>> soluzione
Nella bottiglia chiusa l'anidride carbonica sopra il liquido ha una pressione parziale alta, e quella sciolta è in equilibrio con essa secondo la legge di Henry. Aperta la bottiglia, la pressione parziale sopra il liquido cala, il gas sciolto si trova in eccesso e forma bolle.
:::

::: esercizio La tuta più morbida [avanzato]
Si propone una tuta a 20 kPa di ossigeno puro, più flessibile. Con l'equazione dell'aria alveolare, è accettabile?
>>> soluzione
$(20 - 6{,}3) - 6{,}6 \approx 7{,}1$ kPa: circa metà dell'ossigeno alveolare del livello del mare, come a una quota terrestre di circa tremila metri per chi non è acclimatato. Per un lavoro faticoso, con un margine così ridotto, la proposta è rischiosa.
:::
