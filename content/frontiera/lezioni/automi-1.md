---
unit: automi-1
titolo: Automi finiti deterministici
sottotitolo: Stati, transizioni e parole accettate, a partire da un tornello
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Memoria limitata su un flusso di simboli
Una sonda trasmette miliardi di simboli, ciascuno $0$ oppure $1$, uno dopo l'altro. A bordo c'è un dispositivo minuscolo che, alla fine, deve dire se gli $1$ ricevuti erano in numero pari. Quanta memoria gli serve?
:::

La prima idea è contare gli $1$ e controllare alla fine se il totale è pari. Il contatore però cresce: per arrivare a un miliardo occorrono circa trenta cifre binarie, e per una trasmissione più lunga ancora di più. Quanto più lunga è la sequenza, tanto più grande deve essere la memoria.

C'è una strada più economica. A ogni istante basta sapere se finora gli $1$ sono in numero pari oppure dispari. Quando arriva un $0$ la situazione resta com'è; quando arriva un $1$ si capovolge. Un solo interruttore con due posizioni risolve il problema per qualunque sequenza, anche per una che duri quanto l'universo.

La domanda generale è questa: **quali problemi si risolvono con una quantità di memoria fissata in partenza**, uguale per ingressi brevi e per ingressi lunghissimi? Le macchine che lavorano in queste condizioni si chiamano **automi finiti**. Si trovano negli ascensori, nei distributori, nei programmi che leggono il codice sorgente, nei protocolli di rete.

## L'idea in parole {#idea}

::: idea Lo stato riassume il passato
Un automa finito si trova sempre in uno fra pochi **stati**. Legge un simbolo alla volta e, in base allo stato in cui è e al simbolo che ha letto, passa a un nuovo stato. Del passato conserva una cosa sola: lo stato in cui si trova adesso.
:::

Un tornello della metropolitana è un automa con due stati, chiuso e aperto. Se si inserisce una moneta, si apre. Se si spinge quando è aperto, lascia passare una persona e si richiude. Se si spinge quando è chiuso, resta chiuso. Per comportarsi bene il tornello può ignorare quante persone siano passate oggi o quante monete abbia incassato: gli basta sapere se è aperto.

Il lavoro di chi progetta un automa consiste nel decidere quali aspetti del passato contano. Tutte le storie che portano a comportarsi allo stesso modo in futuro finiscono nello stesso stato.

Un'analogia: una persona legge un libro lunghissimo e ha con sé una lavagnetta su cui può esserci una sola parola, scelta da un elenco stabilito prima di cominciare. A ogni pagina può sostituire la parola con un'altra dello stesso elenco. Alla fine deve rispondere a una domanda guardando soltanto la lavagnetta.

L'analogia ha due limiti.

- La persona ricorda anche ciò che la lavagnetta omette. L'automa è interamente nel suo stato: dimentica davvero tutto il resto.
- La persona può tornare indietro di qualche pagina. L'automa legge una volta sola, da sinistra a destra.

## L'esperimento guidato {#esperimento}

Nel laboratorio il tornello legge una sequenza di eventi: $1$ è una moneta, $0$ è una spinta. Il cerchio doppio segna lo stato in cui si vuole trovare il tornello a fine giornata, cioè chiuso.

::: previsione Evoluzione di un tornello
Il tornello parte chiuso. Arrivano, in quest'ordine, moneta, moneta, spinta, spinta: la parola $1100$. Come si trova alla fine il tornello, e quante persone sono passate?
( ) Chiuso, e sono passate due persone.
(x) Chiuso, ed è passata una persona.
( ) Aperto, ed è passata una persona.
( ) Chiuso, e nessuno è passato.
>>> esito
La prima moneta apre. La seconda trova il tornello già aperto e lascia tutto com'è: il tornello ha due soli stati e quindi non può ricordare di averne ricevute due. La prima spinta fa passare una persona e chiude; la seconda trova chiuso. Per dare credito alla seconda moneta servirebbero altri stati, per esempio «aperto per due persone».
:::

::: laboratorio automi
{"esempio":"tornello","parola":"1100"}
---
Leggi la parola un passo alla volta, poi prova $1010$ e $0001$. In quali casi il tornello resta aperto alla fine della giornata?
:::

Il secondo laboratorio contiene l'automa della sonda. Accetta le sequenze con un numero pari di $1$.

::: laboratorio automi
{"esempio":"parita","parola":"10110"}
---
Prevedi prima se la parola sarà accettata. Prova poi con una sequenza di soli $0$ e con la parola vuota, cancellando tutto il testo: quanti $1$ contengono?
:::

La parola vuota viene accettata. Contiene zero volte il simbolo $1$, e zero è un numero pari. L'automa risponde correttamente senza alcun caso particolare, perché lo stato di partenza descrive proprio la situazione in cui si è letto ancora nulla.

## Il formalismo {#formalismo}

::: definizione Automa finito deterministico
Un **automa finito deterministico** è dato da:
- un insieme finito di **stati**;
- un **alfabeto**, cioè l'insieme dei simboli che può leggere;
- una **funzione di transizione** $\delta$, che a uno stato e a un simbolo associa uno stato;
- uno **stato iniziale**;
- alcuni **stati finali**.

Una parola è **accettata** se, leggendola dallo stato iniziale, si termina in uno stato finale.
:::

La funzione di transizione contiene tutto il comportamento. Si può scrivere come tabella oppure disegnare: un cerchio per ogni stato, una freccia per ogni transizione, un cerchio doppio per gli stati finali.

::: lettura Una transizione
{"w":440,"h":180,"items":[{"t":"poly","pts":[[149.3,99.1],[158.1,95.5],[166.9,92.3],[175.7,89.6],[184.5,87.4],[193.3,85.7],[202.1,84.4],[210.8,83.6],[219.5,83.4],[228.3,83.5],[237.0,84.2],[245.7,85.4],[254.3,87.0],[263.0,89.1],[271.6,91.7],[280.3,94.8]],"c":"accent","w":2.4,"parte":"a"},{"t":"arrow","p":[271.6,91.7,288.9,98.3],"c":"accent","w":2.4,"head":10,"parte":"a"},{"t":"text","p":[219.5,73.4],"s":"1","size":17,"c":"accent","parte":"a"},{"t":"poly","pts":[[290.7,124.9],[281.9,128.5],[273.1,131.7],[264.3,134.4],[255.5,136.6],[246.7,138.3],[237.9,139.6],[229.2,140.4],[220.5,140.6],[211.7,140.5],[203.0,139.8],[194.3,138.6],[185.7,137.0],[177.0,134.9],[168.4,132.3],[159.7,129.2]],"c":"muted","w":2},{"t":"arrow","p":[168.4,132.3,151.1,125.7],"c":"muted","w":2,"head":10},{"t":"text","p":[220.5,160.6],"s":"1","size":17,"c":"ax"},{"t":"poly","pts":[[106.1,83.2],[102.1,75.9],[100.3,69.6],[100.4,64.3],[102.1,59.9],[105.1,56.5],[109.1,54.1],[113.7,52.6],[118.7,52.1],[123.7,52.6],[128.5,54.1],[132.7,56.5],[136.0,59.9],[138.0,64.3],[138.6,69.6],[137.3,75.9]],"c":"muted","w":2},{"t":"arrow","p":[138.6,69.6,133.9,83.2],"c":"muted","w":2,"head":10},{"t":"text","p":[120.0,41.0],"s":"0","size":17,"c":"ax"},{"t":"poly","pts":[[306.1,83.2],[302.1,75.9],[300.3,69.6],[300.4,64.3],[302.1,59.9],[305.1,56.5],[309.1,54.1],[313.7,52.6],[318.7,52.1],[323.7,52.6],[328.5,54.1],[332.7,56.5],[336.0,59.9],[338.0,64.3],[338.6,69.6],[337.3,75.9]],"c":"muted","w":2},{"t":"arrow","p":[338.6,69.6,333.9,83.2],"c":"muted","w":2,"head":10},{"t":"text","p":[320.0,41.0],"s":"0","size":17,"c":"ax"},{"t":"arrow","p":[54,112,86,112],"c":"muted","w":2,"head":10},{"t":"circle","vuoto":true,"p":[120,112,32],"c":"force","parte":"q"},{"t":"circle","vuoto":true,"p":[120,112,27],"c":"force","parte":"q"},{"t":"text","p":[120,117],"s":"pari","size":14,"c":"force","parte":"q"},{"t":"circle","vuoto":true,"p":[320,112,32],"c":"force2","parte":"r"},{"t":"text","p":[320,117],"s":"dispari","size":14,"c":"force2","parte":"r"}]}
---
$$\delta(\parte{q}{\text{pari}},\,\parte{a}{1})=\parte{r}{\text{dispari}}$$

Il disegno intero contiene quattro frecce, e la tabella corrispondente ha quattro caselle.
[q] $\text{pari}$ : lo stato in cui l'automa si trova, con il cerchio doppio perché è finale
[a] $1$ : il simbolo che legge
[r] $\text{dispari}$ : lo stato in cui passa
:::

| Stato | legge $0$ | legge $1$ |
|---|---|---|
| pari (iniziale, finale) | pari | dispari |
| dispari | dispari | pari |

L'insieme delle parole accettate è il **linguaggio riconosciuto** dall'automa. «Linguaggio» qui ha un significato tecnico: un insieme di parole, finito o infinito, costruite con i simboli dell'alfabeto. Risolvere un problema con risposta sì o no equivale a riconoscere il linguaggio delle parole per cui la risposta è sì.

Un secondo esempio mostra che due soli simboli bastano per questioni meno ovvie: decidere se un numero scritto in binario è multiplo di $3$. Se finora abbiamo letto un numero $n$ e arriva la cifra $b$, il numero diventa $2n+b$. Il resto nella divisione per $3$ cambia di conseguenza:

$$r'=(2r+b)\bmod 3.$$

Per aggiornare il resto basta conoscere il resto precedente. Gli stati sono quindi tre, uno per ogni resto, e l'unico finale è lo zero.

::: laboratorio automi
{"esempio":"tre","parola":"10010"}
---
La parola $10010$ vale $18$ in base dieci. Segui i resti a ogni passo, poi prova $1101$, cioè $13$.
:::

## La dimostrazione {#dimostrazione}

::: legge Correttezza dell’automa dei resti
Dopo aver letto una parola binaria, l'automa a tre stati si trova nello stato $r$ se e solo se il numero letto ha resto $r$ nella divisione per $3$.
:::

**Dimostrazione.** Per induzione sulla lunghezza della parola. Alla parola vuota si associa il numero zero.

*Base.* Prima di leggere, il numero è $0$, il resto è $0$ e l'automa è nello stato iniziale, che corrisponde al resto $0$.

*Passo.* Supponiamo che dopo una parola che vale $n$ lo stato sia $r=n\bmod 3$. Si legge una cifra $b$. Il nuovo numero è $2n+b$. Poiché $n=3k+r$ per qualche intero $k$,

$$2n+b=3(2k)+(2r+b),$$

e il resto di $2n+b$ è lo stesso di $2r+b$. La transizione porta proprio nello stato $(2r+b)\bmod 3$. $\square$

L'argomento vale con qualunque divisore $m$ al posto di $3$: servono al massimo $m$ stati. Mostra anche perché l'automa funziona su numeri di lunghezza arbitraria, che nessuna memoria di dimensione fissata potrebbe contenere. L'affermazione dimostrata si chiama **invariante**: è vera all'inizio e ogni passo la conserva.

## Esempi svolti {#esempi}

::: esempio Divisibilità per tre di un numero binario
Stabilire con l'automa a tre stati se $13$ è multiplo di $3$.

**La parola.** $13$ in binario è $1101$.

**La lettura.** Dallo stato $0$:
- legge $1$: $(0+1)\bmod 3=1$;
- legge $1$: $(2+1)\bmod 3=0$;
- legge $0$: $(0+0)\bmod 3=0$;
- legge $1$: $(0+1)\bmod 3=1$.

**La conclusione.** Lo stato finale della lettura è $1$: la parola è rifiutata, e infatti $13=3\cdot 4+1$. Gli stati intermedi dicono anche che $1$, $3$ e $6$, cioè le parti iniziali $1$, $11$ e $110$, hanno resti $1$, $0$ e $0$.
:::

::: esempio Riconoscimento di due errori consecutivi
Un impianto segnala $1$ quando un controllo fallisce e $0$ quando riesce. Costruire un automa che accetti le sequenze in cui si sono verificati almeno due fallimenti consecutivi.

**Che cosa ricordare.** Ci sono tre situazioni: l'ultimo controllo è riuscito, oppure siamo all'inizio; l'ultimo controllo è fallito, ma quello prima no; i due fallimenti consecutivi ci sono già stati.

**Le transizioni.** Chiamiamo gli stati $A$, $B$ e $C$.

| Stato | legge $0$ | legge $1$ |
|---|---|---|
| $A$ (iniziale) | $A$ | $B$ |
| $B$ | $A$ | $C$ |
| $C$ (finale) | $C$ | $C$ |

**La particolarità.** Dallo stato $C$ si resta in $C$ qualunque cosa accada: l'allarme, una volta scattato, rimane.

**La verifica.** Su $01011$ gli stati sono $A,A,B,A,B,C$: accettata. Su $10101$ sono $A,B,A,B,A,B$: rifiutata.
:::

::: esempio Automa realizzato come programma
Un automa si traduce in un programma brevissimo: la tabella diventa un dizionario, la lettura un ciclo.

```python Un automa come tabella
def accetta(delta, iniziale, finali, parola):
    stato = iniziale
    for simbolo in parola:
        stato = delta[stato, simbolo]
    return stato in finali

multipli = {(r, str(b)): (2 * r + b) % 3 for r in range(3) for b in (0, 1)}

for n in (13, 18, 255):
    print(n, format(n, "b"), accetta(multipli, 0, {0}, format(n, "b")))

prova = all(accetta(multipli, 0, {0}, format(n, "b")) == (n % 3 == 0) for n in range(10000))
print(prova)
>>> uscita
13 1101 False
18 10010 True
255 11111111 True
True
```

**Un'osservazione.** La funzione `accetta` è la stessa per tutti gli automi: cambia soltanto la tabella. Il tempo è proporzionale alla lunghezza della parola, e la memoria usata per lo stato rimane costante.
:::

## Gli errori tipici {#errori}

::: errore Accettazione giudicata prima della fine
Durante la lettura l'automa può passare da uno stato finale e uscirne. Conta soltanto lo stato in cui si trova quando la parola è terminata. Leggendo $11$ con l'automa della parità si parte da uno stato finale, se ne esce e vi si ritorna.
:::

::: errore Stati associati alle posizioni
Chi comincia tende a creare uno stato per ogni simbolo della parola: «primo simbolo», «secondo simbolo». Un automa di questo tipo funziona solo su parole corte, perché gli stati finiscono. Uno stato descrive una situazione che può ripresentarsi molte volte, per esempio «gli $1$ letti finora sono dispari».
:::

::: errore Transizioni mancanti
In un automa deterministico da ogni stato deve partire una freccia per ogni simbolo. Se una situazione è senza rimedio, si aggiunge uno stato apposito, spesso chiamato **pozzo**, da cui è impossibile uscire. Dimenticarlo lascia indefinito il comportamento proprio nei casi sbagliati, che sono quelli da rifiutare.
:::

## Esercizi {#esercizi}

::: esercizio Traccia dell'automa di parità [base]
Scrivi la sequenza degli stati dell'automa della parità sulla parola $0110$ e stabilisci se è accettata. Che cosa cambia se si aggiunge un $1$ in fondo?
>>> soluzione
**La lettura.** Si parte da pari. Con $0$ si resta in pari, con $1$ si passa a dispari, con $1$ si torna a pari, con $0$ si resta in pari.
---
**La risposta.** L'ultimo stato è pari, che è finale: la parola è accettata. Contiene infatti due volte $1$.
---
**La parola allungata.** Con un altro $1$ si passa a dispari, e $01101$ è rifiutata. Aggiungere un $1$ capovolge sempre la risposta.
:::

::: esercizio Sequenza di eventi al tornello [base]
Il tornello, inizialmente chiuso, registra gli eventi $10110100$, dove $1$ è una moneta e $0$ una spinta. Quante persone passano? Quante monete vanno sprecate?
>>> soluzione
**Gli stati.** Partendo da chiuso: aperto, chiuso, aperto, aperto, chiuso, aperto, chiuso, chiuso.
---
**I passaggi.** Una persona passa quando si spinge con il tornello aperto, cioè a ogni cambio da aperto a chiuso. Succede tre volte.
---
**Le monete.** Ne sono state inserite quattro. Tre hanno aperto il tornello, una lo ha trovato già aperto ed è andata sprecata.
:::

::: esercizio Automa per i numeri pari [medio]
Costruisci un automa che accetti le parole binarie che rappresentano un numero pari, considerando la parola vuota come lo zero. Quanti stati servono?
>>> soluzione
**Che cosa ricordare.** Un numero binario è pari quando l'ultima cifra è $0$. Basta ricordare l'ultima cifra letta.
---
**Gli stati.** $P$, iniziale e finale: l'ultima cifra è $0$ o manca. $D$: l'ultima cifra è $1$.
---
**Le transizioni.** Da entrambi gli stati, leggendo $0$ si va in $P$, leggendo $1$ si va in $D$.
---
**Il confronto con i resti.** La regola $r'=(2r+b)\bmod 2$ dà $r'=b$: il nuovo resto dipende soltanto dalla cifra letta, e si ritrovano gli stessi due stati.
:::

::: esercizio Automa per i multipli di cinque [medio]
Scrivi la tabella dell'automa che riconosce i multipli di $5$ in binario e verificala sulla parola $11001$.
>>> soluzione
**La regola.** $r'=(2r+b)\bmod 5$, con cinque stati.
---
**La tabella.** Leggendo $0$: $0\to 0$, $1\to 2$, $2\to 4$, $3\to 1$, $4\to 3$. Leggendo $1$: $0\to 1$, $1\to 3$, $2\to 0$, $3\to 2$, $4\to 4$.
---
**La verifica.** Su $11001$ gli stati sono $0,1,3,1,2,0$. La parola è accettata, e $11001$ vale $16+8+1=25$.
:::

::: esercizio Automa prodotto [avanzato]
Costruisci un automa che accetti le parole binarie che soddisfano entrambe le condizioni: gli $1$ sono in numero pari e il numero rappresentato è multiplo di $3$. Quanti stati servono? Prova con $110$, $1001$ e $10101$.
>>> soluzione
**L'idea.** Si fanno lavorare i due automi in parallelo. Lo stato del nuovo automa è una coppia: la parità degli $1$ e il resto.
---
**Gli stati.** Le coppie possibili sono $2\cdot 3=6$. Lo stato iniziale è (pari, $0$), che è anche l'unico finale.
---
**Le transizioni.** Leggendo $b$, la parità si capovolge se $b=1$, e il resto diventa $(2r+b)\bmod 3$. Per esempio da (pari, $1$) leggendo $1$ si va in (dispari, $0$).
---
**Le prove.** $110$ vale $6$ e ha due $1$: accettata. $1001$ vale $9$ e ha due $1$: accettata. $10101$ vale $21$, multiplo di $3$, e ha tre $1$: rifiutata.
---
**In generale.** Due automi con $m$ e $n$ stati si combinano sempre in uno con al massimo $m\cdot n$ stati. Scegliendo gli stati finali si ottiene «entrambe le condizioni» oppure «almeno una».
:::

## Hai capito? {#domande}

::: domanda Parole che portano allo stesso stato
Un automa ha letto due parole diverse, $u$ e $v$, e si trova nello stesso stato. Che cosa si può concludere?
( ) Che $u$ e $v$ hanno la stessa lunghezza. | Parole di lunghezza qualunque possono portare nello stesso stato: $1$ e $111$, per esempio, con l'automa della parità.
(x) Che da quel momento in poi si comporterà nello stesso modo in entrambi i casi. | Il futuro dipende soltanto dallo stato e dai simboli ancora da leggere. L'automa ha perso ogni differenza fra $u$ e $v$.
( ) Che $u$ e $v$ sono entrambe accettate. | Lo sono se lo stato è finale; se è un altro stato, sono entrambe rifiutate.
:::

::: domanda Limite del conteggio con stati finiti
Un automa con quattro stati può dire, alla fine, quanti $1$ conteneva la parola, per parole di lunghezza qualsiasi?
( ) Sì, usando gli stati per contare in binario. | Con quattro stati si distinguono al massimo quattro situazioni, comunque si interpretino i loro nomi.
( ) Sì, se la parola viene letta due volte. | L'automa legge una volta sola, e una seconda lettura lascerebbe comunque quattro stati.
(x) No: può distinguere quattro situazioni, mentre i conteggi possibili sono infiniti. | Può però ricordare il resto della divisione per $4$, che assume soltanto quattro valori.
:::

::: domanda Parola di soli zeri
L'automa della parità legge $0000$. Qual è la risposta?
(x) Accettata, perché gli $1$ sono zero e zero è pari. | L'automa resta nello stato iniziale, che è finale.
( ) Rifiutata, perché mancano gli $1$. | La condizione riguarda il numero degli $1$. Zero soddisfa la condizione di essere pari.
( ) Dipende dal numero degli $0$. | Gli $0$ lasciano lo stato com'è, quindi il loro numero è ininfluente.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un automa finito ha una memoria fissata in partenza: lo stato in cui si trova.
- Lo stato riassume tutto ciò che del passato serve a decidere il futuro.
- Una parola è accettata se la lettura termina in uno stato finale; l'insieme delle parole accettate è il linguaggio riconosciuto.
- I multipli di $m$ in binario si riconoscono con $m$ stati, uno per ogni resto.
- Un invariante, dimostrato per induzione, spiega perché un automa risponde sempre correttamente.
:::

**Prima di questa lezione**: [Ricorsione e induzione](unit:ricorsione-2), per lo schema della dimostrazione.

**Dopo questa lezione**: [Definizione formale e non determinismo](unit:automi-2), con la definizione completa e gli automi che esplorano più strade insieme.

**Per provare il codice**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: M. Sipser, *Introduction to the Theory of Computation*, il primo capitolo.
