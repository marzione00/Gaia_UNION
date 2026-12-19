---
id: m14
titolo: Dalle biofirme alle tecnofirme
sottotitolo: Che cosa cambia quando il segnale è artificiale
tipo: ponte
livello: approfondisci
minuti: 55
luogo: minore:affioramento
concetti: biofirma; falso positivo; rapporto di verosimiglianza; probabilità a priori
fonti: quaderno dei bacini di {{colonia}}, note di raccordo; Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Come si pesano le prove
c-albp: 100*albedo
---

L'affioramento di travertino lungo il sentiero dei bacini espone le stratificazioni dei tappeti antichi, e il programma vi tiene la sessione di raccordo verso il capitolo sulle tecnofirme.

## Che cosa il capitolo ha stabilito {#stabilito}

| Risultato | Contenuto |
|---|---|
| una biofirma è un confronto | fra produzione biologica e abiotica, invece di una proprietà assoluta |
| il bilancio lega abbondanza e flusso | con il tempo di vita come fattore |
| il disequilibrio va scomposto nelle sue coppie | il valore da solo non distingue l'origine |
| i falsi positivi dell'ossigeno sono almeno tre | tutti legati alla fotolisi con fuga dell'idrogeno |
| i falsi negativi sono numerosi | e {{pianeta}} ne è un esempio |

Le cinque righe compongono gli strumenti con cui il capitolo successivo affronta i segnali artificiali, e la prima resta la più generale.

## Che cosa cambia con le tecnofirme {#cambia}

| Aspetto | Biofirme | Tecnofirme |
|---|---|---|
| processo che le produce | metabolismo, noto in un caso | tecnologia, nota in un caso |
| probabilità abiotica | stimabile con la chimica | stimabile per alcuni segnali |
| durata attesa | miliardi di anni | ignota |
| ambiguità tipica | gas con sorgenti multiple | segnali con sorgenti naturali |
| soglia di prova | cinque deviazioni standard e conferme | la stessa |

La terza riga introduce la differenza principale: una biosfera dura quanto le condizioni la permettono, mentre la durata di una civiltà tecnologica è il parametro meno vincolato dell'intera disciplina.

Il passaggio comporta inoltre un cambiamento nel tipo di segnale cercato. Le biofirme sono sottoprodotti involontari di un metabolismo, quindi vanno cercate dove il metabolismo opera; le tecnofirme possono essere sottoprodotti, come l'inquinamento atmosferico o il calore di scarto, oppure segnali intenzionali, come una trasmissione radio diretta. La seconda categoria non ha equivalente fra le biofirme, e richiede ipotesi sulle intenzioni invece che sulla chimica.

## Che cosa resta valido del metodo {#valido}

| Elemento | Trasferibile alle tecnofirme |
|---|---|
| struttura del rapporto di verosimiglianza | sì |
| necessità di stimare la probabilità del segnale senza la causa ipotizzata | sì |
| soglia di cinque deviazioni standard | sì |
| conferme indipendenti | sì |
| bilancio stazionario | soltanto per i sottoprodotti atmosferici |
| disequilibrio chimico | soltanto per gas artificiali persistenti |

Le ultime due righe hanno applicazioni specifiche: un gas industriale privo di sorgenti naturali, come certi composti fluorurati, obbedisce allo stesso bilancio e produce un disequilibrio con una probabilità abiotica bassissima.

I composti fluorurati costituiscono il caso più interessante del raccordo. Alcuni di essi hanno tempi di vita atmosferici di migliaia di anni e nessuna sorgente naturale nota, quindi il loro rapporto di verosimiglianza sarebbe elevatissimo: la loro rilevabilità resta però minima, perché le abbondanze necessarie superano di molto quelle terrestri. Il capitolo successivo ne discute i numeri.

## Il caso locale {#locale}

{{pianeta}} ospita una colonia, quindi produce tecnofirme oltre a biofirme, e il programma ne ha compilato l'inventario per completezza.

| Tecnofirma locale | Entità |
|---|---|
| emissioni radio della colonia | rilevabili a pochi anni luce con antenne dedicate |
| calore di scarto degli impianti | trascurabile rispetto al flusso stellare |
| composti fluorurati in atmosfera | sotto il limite di rilevazione |
| modifiche della superficie | i bacini coltivati coprono 400 chilometri quadrati |

La prima riga costituisce l'unica tecnofirma rilevabile, e il modulo sull'analogia la elenca fra gli indizi che una sonda in sorvolo troverebbe.

Il confronto fra le due categorie, sullo stesso pianeta, fornisce una lezione che il registro riporta: la biosfera locale, attiva da ere geologiche e distribuita su due milioni di chilometri quadrati, produce segnali al limite della rilevabilità, mentre la colonia, presente da pochi decenni su quattrocento chilometri quadrati, produce un segnale radio rilevabile a distanze stellari. Le tecnofirme possono quindi risultare più visibili delle biofirme che le precedono.

## Il formalismo che i due capitoli condividono {#formalismo}

Lo schema bayesiano si applica identico alle due categorie, e il programma lo usa come strumento comune. Un indizio modifica la fiducia nell'ipotesi in misura pari al rapporto fra la probabilità di osservarlo se l'ipotesi è vera e quella di osservarlo se è falsa, e indizi indipendenti moltiplicano i rispettivi rapporti. Il risultato dipende inoltre dalla probabilità attribuita all'ipotesi prima della misura, che per entrambe le categorie resta una stima.

| Grandezza | Significato | Difficoltà di stima |
|---|---|---|
| probabilità a priori | fiducia prima della misura | elevata, nessun campione |
| probabilità del dato con l'ipotesi | quanto spesso la causa produce il segnale | media, un caso noto |
| probabilità del dato senza l'ipotesi | quanto spesso altri processi lo producono | elevata, richiede completezza |
| rapporto di verosimiglianza | rapporto fra le due precedenti | eredita le difficoltà |

La terza riga costituisce il termine più difficile in entrambi i casi, perché richiede di enumerare processi alternativi compresi quelli non ancora immaginati.

L'aritmetica dello schema produce risultati che il programma considera istruttivi. Partendo da una probabilità a priori dell'uno per cento, un indizio con rapporto di verosimiglianza dieci porta la fiducia a circa il nove per cento, cioè resta bassa; due indizi indipendenti dello stesso valore la portano a circa il cinquanta per cento; servono rapporti di verosimiglianza complessivi di centinaia per raggiungere una fiducia elevata. Due indizi che dipendono dallo stesso processo contano invece come uno solo, perché due bande dello stesso gas misurano la stessa cosa.

| Indizi | Rapporto complessivo | Probabilità a posteriori partendo dall'uno per cento |
|---|---|---|
| uno, con rapporto 10 | 10 | circa il 9 per cento |
| due indipendenti, con rapporto 10 ciascuno | 100 | circa il 50 |
| tre indipendenti, con rapporto 10 ciascuno | 1 000 | circa il 91 |
| due dipendenti dallo stesso processo | 10 | circa il 9 |

L'ultima riga contiene l'errore più frequente nelle valutazioni, e il programma la cita ogni volta che una relazione presenta due bande della stessa specie come due indizi.

## Domande {#esercizi}

::: esercizio La differenza principale [base]
Quale differenza separa le biofirme dalle tecnofirme?
>>> soluzione
La durata attesa: una biosfera dura quanto le condizioni la permettono, mentre la durata di una civiltà tecnologica resta il parametro meno vincolato della disciplina.
:::

::: esercizio I composti fluorurati [medio]
Perché un composto fluorurato avrebbe un rapporto di verosimiglianza elevato?
>>> soluzione
Perché ha tempi di vita atmosferici di migliaia di anni e nessuna sorgente naturale nota, quindi la probabilità di osservarlo in assenza di tecnologia è bassissima: il limite è la rilevabilità, perché servirebbero abbondanze molto superiori a quelle terrestri.
:::

::: esercizio La visibilità relativa [avanzato]
Perché su {{pianeta}} la tecnofirma è più visibile della biofirma?
>>> soluzione
Perché i due segnali hanno nature diverse. La biosfera produce metano, un gas che si accumula fino a dodici parti per milione e la cui rilevazione richiederebbe oltre duecento transiti con strumenti spaziali; il segnale è passivo, diluito nell'atmosfera e confuso con le bande di altre specie. La colonia produce invece emissioni radio concentrate in banda stretta, con una potenza irradiata che nessun processo naturale riproduce a quelle frequenze, rilevabili con antenne dedicate a distanze di pochi anni luce. Il confronto mostra che la visibilità dipende dalla concentrazione del segnale nello spazio delle frequenze oltre che dalla sua intensità, e che due milioni di chilometri quadrati di tappeti producono un segnale più debole di quattrocento chilometri quadrati di insediamento.
:::

## Fonti {#fonti}

Quaderno dei bacini di {{colonia}}, note di raccordo. Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Come si pesano le prove.
