---
id: m11
titolo: Il sequenziatore dell'avamposto
sottotitolo: Come si ottiene una sequenza di RNA ribosomiale e che cosa può andare storto
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: RNA ribosomiale; sequenza omologa; allineamento; sostegno dei rami; albero filogenetico
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.5; S. Goodwin et al., Coming of age: ten years of next-generation sequencing, Nature Reviews Genetics, 2016; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Domini
c-gr: g/9.81
---

L'avamposto a monte delle sorgenti ospita l'unico sequenziatore della rete di {{pianeta}}, un apparecchio a nanopori che occupa quanto un libro.

## Il percorso di un campione {#percorso}

| Fase | Operazione | Durata |
|---|---|---|
| raccolta | prelievo del tappeto in provetta sterile | minuti |
| estrazione | rottura delle cellule ed estrazione degli acidi nucleici | 2 ore |
| amplificazione | copia del gene ribosomiale con inneschi universali | 3 ore |
| sequenziamento | passaggio dei filamenti attraverso i nanopori | 6-20 ore |
| analisi | correzione, allineamento, ricostruzione dell'albero | variabile |

La terza fase è quella che decide quali organismi compariranno nel risultato, perché gli inneschi riconoscono soltanto le sequenze che possiedono le regioni conservate su cui si appaiano.

| Componente dell'apparecchio | Funzione |
|---|---|
| membrana con nanopori | lascia passare un filamento per volta |
| amplificatore di corrente | misura la variazione mentre le basi attraversano |
| cella usa e getta | contiene membrana ed elettrodi |
| unità di calcolo | converte il segnale elettrico in basi |

La prima riga porta il principio dell'apparecchio: ogni base che attraversa il poro modifica la corrente in modo caratteristico, e la sequenza si ricostruisce dalla traccia nel tempo.

## Che cosa può andare storto {#storto}

| Problema | Segno nel risultato | Rimedio |
|---|---|---|
| contaminazione da reagenti | sequenze di gruppi assenti dal campione | controlli in bianco a ogni serie |
| innesco che non si appaia | gruppi mancanti nel risultato | inneschi alternativi |
| errore nelle regioni omopolimeriche | inserzioni e delezioni spurie | copertura ripetuta |
| cella degradata | corrente instabile, letture corte | sostituzione della cella |

La prima riga è il problema più insidioso con campioni poveri di cellule, perché i reagenti contengono tracce di DNA batterico e, quando il campione ne contiene poco, quelle tracce dominano il risultato.

| Controllo del protocollo | Frequenza |
|---|---|
| bianco di estrazione | ogni serie |
| bianco di amplificazione | ogni serie |
| campione di riferimento noto | ogni settimana |
| confronto con una seconda cella | sui campioni dubbi |

La terza riga serve a verificare il tasso di errore dell'apparecchio, che la stazione misura in questo modo e riporta nel registro dei rami insieme ai dati della serie.

## Il tasso di errore {#errore}

| Grandezza | Valore misurato all'avamposto |
|---|---|
| errore per base, singola lettura | 4 % |
| errore dopo quindici letture sovrapposte | 0,2 % |
| errore sulle regioni omopolimeriche | più alto, fino al 12 % |
| copertura richiesta dal protocollo | 30 letture |

La seconda riga mostra l'effetto della copertura ripetuta: gli errori del nanoporo sono in gran parte casuali, quindi il consenso di molte letture li elimina, con l'eccezione della terza riga, dove l'errore è sistematico.

| Conseguenza per la filogenesi | Entità |
|---|---|
| errori residui su 1 500 posizioni | circa 3 |
| differenze fra sequenze dello stesso gruppo | 15-60 |
| differenze fra gruppi diversi | oltre 200 |

La prima riga resta molto sotto la seconda, quindi gli errori residui non alterano i raggruppamenti; il registro annota però che per distinguere ceppi molto vicini quella soglia diventa limitante.

## Il consumo {#consumo}

| Materiale | Consumo per campione | Scorta all'avamposto |
|---|---|---|
| celle di sequenziamento | 0,1 | 46 |
| reagenti di amplificazione | una dose | 820 dosi |
| reagenti di estrazione | una dose | 1 100 dosi |

La prima riga indica che una cella serve per dieci campioni raggruppati con marcature diverse, e la scorta residua limita il programma a circa quattrocento campioni, il che spiega la cadenza con cui la stazione pianifica le serie.

Kigongo annota nel registro che la scorta di celle è la grandezza che decide quanti campioni la colonia potrà ancora sequenziare, e che ogni serie va progettata come se fosse la penultima.

## Le marcature {#marcature}

Dieci campioni condividono una cella perché a ciascuno viene aggiunta una breve sequenza identificativa durante l'amplificazione.

| Elemento della marcatura | Lunghezza | Funzione |
|---|---|---|
| sequenza identificativa | 12 basi | assegna la lettura al campione |
| adattatore | 30 basi | lega il filamento al poro |
| distanziatore | 6 basi | separa la marcatura dal gene |

La prima riga va scelta con cura: due marcature che differiscono in poche posizioni possono scambiarsi per effetto degli errori di lettura, e il campione verrebbe attribuito a chi non gli appartiene.

| Distanza minima fra marcature | Letture attribuite al campione sbagliato |
|---|---|
| 2 basi | 1 su 400 |
| 4 basi | 1 su 9 000 |
| 6 basi | sotto 1 su 100 000 |

La terza riga è la scelta del protocollo, e il costo è una marcatura più lunga, quindi qualche base in meno di gene utile per lettura.

| Verifica a fine serie | Esito atteso |
|---|---|
| letture senza marcatura riconoscibile | sotto il 5 % |
| letture attribuite al bianco | poche decine |
| distribuzione fra i dieci campioni | entro un fattore tre |

L'ultima riga segnala gli squilibri di amplificazione: un campione che riceve dieci volte le letture di un altro indica una quantità di partenza molto diversa, e il registro annota il dato perché incide sul confronto fra le abbondanze dei gruppi.

## Domande {#esercizi}

::: esercizio Inneschi universali [base]
Perché gli inneschi universali limitano ciò che il sequenziatore può trovare?
>>> soluzione
Perché si appaiano soltanto sulle regioni conservate che conoscono: un organismo privo di quelle regioni non viene amplificato e resta assente dal risultato, anche se è presente nel campione.
:::

::: esercizio Copertura e consenso [medio]
Perché quindici letture sovrapposte riducono l'errore dal 4 allo 0,2 per cento?
>>> soluzione
Perché gli errori del nanoporo sono in gran parte casuali e indipendenti fra le letture: in ogni posizione la base corretta compare nella maggioranza delle letture, e il consenso la recupera. Restano gli errori sistematici, come quelli nelle regioni omopolimeriche, che si ripetono identici in tutte le letture.
:::

::: esercizio Contaminazione e campioni poveri [avanzato]
Perché la contaminazione da reagenti pesa di più sui campioni con poche cellule?
>>> soluzione
Perché l'amplificazione copia tutto il materiale presente, in proporzione alla quantità di partenza. Un campione ricco fornisce molte più copie del proprio gene ribosomiale rispetto alle tracce contenute nei reagenti, e queste restano trascurabili; un campione con poche cellule fornisce una quantità paragonabile a quella della contaminazione, e il risultato riporta entrambe senza distinguerle. I controlli in bianco servono proprio a misurare la componente introdotta dai reagenti.
:::
