---
id: m09
titolo: Come si contano gli isomeri
sottotitolo: Il metodo sistematico, la formula ricorsiva e il teorema di Pólya
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:ragni
concetti: isomeria di struttura; catena carboniosa; alcano; formula bruta; gruppo alchilico
fonti: A. Cayley, On the Mathematical Theory of Isomers, Philosophical Magazine 47 (1874) 444-446; G. Pólya, Kombinatorische Anzahlbestimmungen für Gruppen, Graphen und chemische Verbindungen, Acta Mathematica 68 (1937) 145-254; T. W. G. Solomons, C. B. Fryhle, S. A. Snyder, Organic Chemistry, 12ª edizione, Wiley, 2016, capitolo 4; IUPAC, Compendium of Chemical Terminology (Gold Book), voce «constitutional isomerism»; Libro della galassia, capitolo «Chimica organica e scheletri carboniosi», sezione «L’isomeria di struttura»
---

## Il problema {#problema}

Quanti isomeri di struttura ha un alcano con $n$ atomi di carbonio? La domanda sembra combinatoria elementare e si rivela uno dei problemi più difficili della matematica applicata alla chimica.

La difficoltà sta nei duplicati. Costruire tutte le strutture è facile; riconoscere che due strutture apparentemente diverse sono la stessa molecola richiede un criterio, e il criterio richiede di sapere quando due alberi sono isomorfi.

## Il metodo sistematico {#sistematico}

Per piccoli valori di $n$ il conteggio si fa a mano, con il procedimento che il modulo sull'esperimento ha introdotto.

Si elencano le possibili lunghezze della catena principale, da $n$ fino al minimo compatibile. Per ciascuna lunghezza, si collocano i gruppi rimanenti su tutte le posizioni non equivalenti.

Per $\mathrm{C_6H_{14}}$ il conteggio dà questo.

| Catena principale | Sostituenti | Nome | Numero |
|---|---|---|---|
| 6 atomi | nessuno | esano | 1 |
| 5 atomi | un metile | 2-metilpentano, 3-metilpentano | 2 |
| 4 atomi | due metili | 2,2-dimetilbutano, 2,3-dimetilbutano | 2 |
| 4 atomi | un etile | sarebbe 2-etilbutano, cioè 3-metilpentano | 0 |

L'ultima riga è quella che insegna il metodo. Un etile su una catena di quattro atomi produce una struttura che ha in realtà una catena principale di cinque, quindi va nominata come metilpentano e risulta un duplicato.

La regola che il taccuino degli scheletri ne ricava è che un sostituente non può essere più lungo del tratto di catena principale che sta oltre il punto di diramazione, perché altrimenti la catena principale era stata scelta male.

## Il limite del metodo a mano {#limite}

Il metodo funziona fino a otto o nove atomi di carbonio e diventa impraticabile oltre, perché il numero di casi da esaminare cresce più in fretta del numero di isomeri.

Per $n = 10$ gli isomeri sono settantacinque, e le strutture candidate da esaminare sono diverse centinaia. Per $n = 15$ gli isomeri sono 4 347, e nessuna enumerazione manuale è affidabile.

Il problema attirò l'attenzione dei matematici proprio per questo. Arthur Cayley, nel 1874, pubblicò il primo tentativo di una formula generale, nell'ambito della sua teoria degli alberi. I suoi conteggi contenevano errori per dodici e tredici atomi di carbonio, scoperti pochi anni dopo.

## La formula ricorsiva {#ricorsiva}

L'approccio che funziona passa per i gruppi alchilici invece che per le molecole intere.

Sia $A_n$ il numero di gruppi alchilici distinti con $n$ atomi di carbonio, cioè il numero di modi di costruire un frammento $\mathrm{C}_n\mathrm{H}_{2n+1}$ con un punto di attacco. I primi valori sono 1, 1, 2, 4, 8, 17, 39, 89.

Un gruppo alchilico con $n$ atomi consiste in un carbonio di attacco legato a tre gruppi alchilici più piccoli, o a idrogeni al loro posto, le cui dimensioni sommano a $n-1$. Il conteggio richiede di contare le terne non ordinate, cioè di trattare come identiche le permutazioni dei tre gruppi.

La relazione che ne deriva si scrive con una funzione generatrice:

$$A(x) = 1 + \frac{x}{6}\left[A(x)^3 + 3A(x)A(x^2) + 2A(x^3)\right] ,$$

dove i tre termini corrispondono ai tre tipi di permutazione: quella che lascia i gruppi al loro posto, quelle che ne scambiano due e quelle che li ruotano tutti e tre, con i coefficienti che compensano i conteggi multipli.

La formula è dovuta a George Pólya, che nel 1937 la ricavò come caso particolare del suo teorema di enumerazione, uno dei risultati fondamentali della combinatoria.

## Dal gruppo alla molecola {#molecola}

Noti i numeri dei gruppi alchilici, il conteggio degli alcani richiede un ultimo passaggio.

Un alcano si ottiene unendo due gruppi alchilici con un legame, oppure disponendo quattro gruppi attorno a un carbonio centrale. Il conteggio va fatto evitando di contare due volte la stessa molecola, e il teorema di Pólya fornisce la formula.

Il risultato per i primi venti termini è questo.

| $n$ | Alcani | $n$ | Alcani |
|---|---|---|---|
| 1 | 1 | 11 | 159 |
| 2 | 1 | 12 | 355 |
| 3 | 1 | 13 | 802 |
| 4 | 2 | 14 | 1 858 |
| 5 | 3 | 15 | 4 347 |
| 6 | 5 | 16 | 10 359 |
| 7 | 9 | 17 | 24 894 |
| 8 | 18 | 18 | 60 523 |
| 9 | 35 | 19 | 148 284 |
| 10 | 75 | 20 | 366 319 |

La crescita è asintoticamente esponenziale, con un fattore di circa 2,8 per ogni atomo aggiunto.

## Che cosa il conteggio serve {#serve}

La domanda legittima è a che cosa serva sapere che gli alcani a venti atomi sono 366 319.

Il taccuino degli scheletri risponde con tre usi.

Il primo è il controllo di completezza: quando si separa una miscela e si identificano gli isomeri presenti, il numero teorico dice quanti potrebbero essercene, e la differenza misura la selettività della sintesi.

Il secondo è la stima della complessità analitica: un metodo che deve distinguere tutti gli isomeri di una formula deve avere un potere risolutivo adeguato al loro numero.

Il terzo è la progettazione della sintesi: una reazione che potrebbe produrre molti isomeri e ne produce pochi è una reazione selettiva, e il rapporto fra i due numeri quantifica la selettività.

Signe Dahlberg aggiunge che il conteggio serve soprattutto a capire perché le frazioni esistono: oltre i dieci atomi di carbonio nessuna separazione in composti puri è praticabile, e tutta l'industria degli idrocarburi lavora su miscele.

## Gli stereoisomeri, che il conteggio esclude {#stereo}

Il conteggio degli isomeri di struttura esclude gli stereoisomeri, e vale la pena di dire quanti ne aggiungerebbe.

Un isomero di struttura con uno o più centri stereogenici esiste in più forme stereoisomere. Per $n$ centri stereogenici indipendenti, le forme sono $2^n$.

Per gli alcani, i centri stereogenici compaiono a partire da sette atomi di carbonio: il 3-metilesano ne ha uno, quindi esiste in due enantiomeri.

| Atomi | Isomeri di struttura | Con gli stereoisomeri |
|---|---|---|
| 7 | 9 | 11 |
| 8 | 18 | 24 |
| 9 | 35 | 55 |
| 10 | 75 | 136 |

La differenza cresce in fretta, e per i composti con gruppi funzionali cresce molto di più, perché i gruppi funzionali creano centri stereogenici con facilità.

Il taccuino degli scheletri riporta l'osservazione che Nadira Haddad considera decisiva per il laboratorio: il gascromatografo con colonna ordinaria non separa gli enantiomeri, quindi tutti i conteggi che il laboratorio fa sui cromatogrammi riguardano gli isomeri di struttura. Separare gli enantiomeri richiede una colonna chirale, che la colonia non ha.

## Perché il problema è difficile {#difficile}

Vale la pena di spiegare perché il conteggio degli isomeri abbia richiesto Pólya invece di una formula elementare.

Il problema si riduce a contare gli alberi non etichettati con grado massimo quattro, cioè i grafi aciclici e connessi in cui nessun vertice ha più di quattro vicini e in cui i vertici non sono distinguibili.

La difficoltà sta nell'ultimo punto. Contare gli alberi etichettati è facile e si fa con la formula di Cayley; contare quelli non etichettati richiede di tenere conto delle simmetrie, e il numero di simmetrie dipende dalla forma dell'albero.

Il teorema di Pólya risolve esattamente questo problema: fornisce un metodo generale per contare configurazioni distinte sotto l'azione di un gruppo di simmetrie, e il conteggio degli isomeri ne è il caso che lo ha motivato.

Il risultato ha avuto una fortuna che va oltre la chimica: lo stesso teorema conta i grafi, le collane di perline, le configurazioni di scacchiere e molte altre cose, e la chimica organica è stata il problema su cui è nato.

## Domande {#esercizi}

::: esercizio Il duplicato nascosto [medio]
Perché il 2-etilbutano non è un isomero nuovo?
>>> soluzione
Perché la sua catena principale è in realtà di cinque atomi, contando attraverso l'etile. Il composto è il 3-metilpentano, già contato.
:::

::: esercizio I gruppi alchilici [medio]
Perché esistono quattro gruppi alchilici con quattro atomi di carbonio e solo due alcani?
>>> soluzione
Perché un gruppo alchilico ha un punto di attacco, e la stessa molecola dà gruppi diversi secondo da dove si toglie l'idrogeno. Dal butano si ottengono butile e sec-butile, dall'isobutano isobutile e terz-butile.
:::

::: esercizio La crescita [avanzato]
Dai dati della tabella, stima il fattore di crescita del numero di isomeri per ogni atomo aggiunto, fra 15 e 20 atomi.
>>> soluzione
$(366\,319/4\,347)^{1/5} = 84{,}3^{1/5} = 2{,}43$. Il fattore cresce lentamente verso il valore asintotico, che vale circa 2,8.
:::

::: esercizio L'uso del conteggio [medio]
A che cosa serve, in un impianto, conoscere il numero teorico di isomeri?
>>> soluzione
A misurare la selettività di una sintesi, confrontando gli isomeri effettivamente prodotti con quelli possibili, e a dimensionare il potere risolutivo richiesto al metodo analitico.
:::
