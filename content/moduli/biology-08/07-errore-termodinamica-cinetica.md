---
id: m07
titolo: Possibile non vuol dire rapido
sottotitolo: L'errore che la colonia ha pagato con un reattore fermo
tipo: errore
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: energia di Gibbs; energia di attivazione; catalizzatore; legge di Arrhenius; reazione esoergonica
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., capp. 3, 17; J. R. Morris et al., Biology: How Life Works, 2ª ed., §6.3-6.4; Libro della galassia, capitolo «Energia, enzimi e catalisi», sezione I catalizzatori
c-gr: g/9.81
---

L'impianto abbandonato a nord di {{colonia}} doveva produrre metanolo dall'anidride carbonica dell'atmosfera e dall'idrogeno dell'elettrolisi.

Fu costruito, riempito e acceso, e restò inerte. Il quaderno delle barriere conserva la vicenda come il caso di scuola della colonia sulla differenza fra le due domande.

## Il calcolo che convinse tutti {#calcolo}

Il progetto si basava su un conto corretto.

La reazione fra anidride carbonica e idrogeno che produce metanolo e acqua liquidi ha energia di Gibbs standard di meno 9,0 chilojoule per mole a venticinque gradi, quindi è esoergonica.

$$\mathrm{CO_2} + 3\,\mathrm{H_2} \longrightarrow \mathrm{CH_3OH} + \mathrm{H_2O}$$

La costante di equilibrio corrispondente vale

$$K = e^{9\,000/(8{,}314 \times 298)} = 38 ,$$

e con le pressioni parziali previste nel reattore la resa all'equilibrio risultava del sessantadue per cento.

Il conto era giusto, e il reattore non produsse metanolo misurabile in sei mesi.

## Che cosa mancava {#mancava}

Mancava la seconda domanda.

La reazione ha un'energia di attivazione elevatissima, perché richiede la rottura del doppio legame fra carbonio e ossigeno e il trasferimento di sei atomi di idrogeno.

Senza catalizzatore la barriera supera i duecento chilojoule per mole, e la velocità a temperatura ambiente è inimmaginabilmente bassa.

| Temperatura | Fattore di Boltzmann per Ea = 200 kJ/mol |
|---|---|
| 25 °C | 8,7×10⁻³⁶ |
| 100 °C | 9,8×10⁻²⁹ |
| 250 °C | 1,1×10⁻²⁰ |
| 400 °C | 3,0×10⁻¹⁶ |

Anche a quattrocento gradi, senza catalizzatore, la frazione di urti con energia sufficiente resta di tre parti su dieci milioni di miliardi.

Gli impianti industriali usano catalizzatori a base di rame, zinco e alluminio, che abbassano la barriera a circa settanta chilojoule per mole e lavorano a duecentocinquanta gradi e cinquanta bar.

Il reattore della colonia era stato riempito con un letto di allumina, che è il supporto del catalizzatore invece del catalizzatore.

## La diagnosi {#diagnosi}

L'indagine durò due mesi e procedette per esclusione.

| Ipotesi | Verifica | Esito |
|---|---|---|
| reagenti impuri | analisi dei gas in ingresso | esclusa, purezza del 99,8 % |
| perdite dal reattore | prova di tenuta in pressione | esclusa |
| temperatura insufficiente | lettura delle termocoppie | confermata la temperatura di progetto |
| equilibrio sfavorevole | ricalcolo con le pressioni reali | resa attesa del 58 %, confermata favorevole |
| catalizzatore assente | analisi del letto | confermata: solo allumina |

L'ultima riga chiuse il caso.

L'errore era stato commesso nella fase di progetto, quando l'elenco dei materiali riportava «allumina catalitica» e nessuno aveva chiesto quale metallo vi fosse depositato sopra.

Il quaderno annota che l'aggettivo aveva fatto il danno: un supporto si chiama catalitico perché è destinato a portare un catalizzatore, invece che per una propria attività.

## L'errore generale {#generale}

Il caso locale è un esempio di un errore che la letteratura chiama confusione fra termodinamica e cinetica, e che si presenta in molte forme.

| Forma dell'errore | Esempio |
|---|---|
| dedurre la velocità dal segno dell'energia di Gibbs | «la reazione è spontanea, quindi avverrà» |
| dedurre l'equilibrio dalla velocità | «la reazione è veloce, quindi la resa sarà alta» |
| attribuire a un catalizzatore uno spostamento dell'equilibrio | «il catalizzatore aumenta la resa» |
| attribuire alla temperatura solo l'effetto cinetico | dimenticare che la costante cambia con la temperatura |

La terza riga merita un commento, perché compare anche in testi divulgativi.

Un catalizzatore aumenta la resa in un impianto reale, e lo fa per una ragione indiretta: permette di lavorare a temperatura più bassa, dove la costante di equilibrio è più favorevole. L'effetto passa quindi per la temperatura, invece di essere un effetto del catalizzatore sull'equilibrio.

La quarta riga è l'errore simmetrico, e il caso dell'ammoniaca ne è l'esempio classico: scaldare accelera e peggiora la resa insieme.

## Che cosa la colonia ha cambiato {#cambiato}

Dopo l'episodio la colonia ha adottato tre regole per i progetti di impianto.

**Prima regola.** Ogni reazione del progetto porta due numeri, l'energia di Gibbs alle condizioni di esercizio e l'energia di attivazione con il catalizzatore previsto.

**Seconda regola.** Ogni catalizzatore è identificato dalla fase attiva, con il metallo e il suo carico percentuale, invece che dal supporto.

**Terza regola.** Ogni impianto nuovo viene provato su scala di laboratorio, con un reattore da cinquanta millilitri, prima della costruzione.

La terza regola ha un costo di qualche settimana e ha già evitato due errori analoghi, uno su un reattore di metanazione e uno sull'impianto dei concimi.

Il metanolo, oggi, {{colonia}} lo produce in un reattore nuovo con catalizzatore a base di rame e zinco, a duecentoquaranta gradi e quaranta bar, con una resa per passaggio del diciannove per cento e un riciclo che porta la conversione complessiva al novantatré.

## Domande {#esercizi}

::: esercizio Le due domande [base]
Quali due numeri la prima regola della colonia richiede per ogni reazione di un progetto?
>>> soluzione
L'energia di Gibbs alle condizioni di esercizio, che dice se la reazione può avvenire e fin dove, e l'energia di attivazione con il catalizzatore previsto, che dice quanto in fretta.
:::

::: esercizio Il catalizzatore e la resa [medio]
In che senso un catalizzatore aumenta la resa di un impianto, se non sposta l'equilibrio?
>>> soluzione
Permette di condurre la reazione a temperatura più bassa, dove la costante di equilibrio è più favorevole per una reazione esotermica. L'aumento di resa passa quindi per la temperatura di esercizio invece che per un effetto diretto sull'equilibrio.
:::

::: esercizio La prova di laboratorio [avanzato]
La terza regola prescrive una prova su scala ridotta. Quali grandezze vanno misurate perché la prova sia informativa, e quali effetti non si possono vedere su quella scala?
>>> soluzione
Vanno misurate la conversione per passaggio in funzione di temperatura e pressione, la selettività verso il prodotto desiderato, la velocità di disattivazione del catalizzatore nel tempo e la dipendenza della conversione dalla portata, che fornisce il tempo di contatto necessario.
:::
