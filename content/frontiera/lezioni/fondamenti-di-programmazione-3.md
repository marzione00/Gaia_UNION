---
unit: fondamenti-di-programmazione-3
titolo: Funzioni e scomposizione dei problemi
sottotitolo: Funzioni con un compito solo, nomi che indicano oggetti, e una caccia agli errori che si dimezza a ogni passo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scomposizione di un problema sul calendario
Si vuole un programma che, data una data di nascita, dica che giorno della settimana era e stampi il mese intero, con i giorni in colonna. Chi comincia a scrivere si perde presto: anni bisestili, mesi di lunghezza diversa, il primo giorno da spostare a destra. Dopo cento righe qualcosa è sbagliato, e l'errore può stare ovunque. Come si affronta un problema troppo grande per tenerlo in testa tutto insieme?
:::

Come si mangia qualunque cosa grande: a pezzi. Ma tagliare a caso peggiora le cose. Un buon pezzo si capisce da solo, si prova da solo, e si può rifare senza toccare gli altri.

## L'idea in parole {#idea}

::: idea Gli specialisti e lo sportello
Un ufficio funziona perché ogni impiegato ha un compito e uno sportello. Chi arriva consegna una richiesta, aspetta, riceve una risposta. Come lavori l'impiegato dietro lo sportello è affar suo: può usare un registro o un computer, e nessuno in fila se ne accorge. Una **funzione** è uno sportello: un nome, che cosa si consegna, che cosa si riceve.
:::

Il problema del calendario diventa quattro sportelli: è bisestile quest'anno? quanti giorni ha questo mese? che giorno della settimana è questa data? come si dispone un mese in una griglia? Ognuno usa i precedenti, e ciascuno sta in cinque righe.

L'analogia ha due limiti.

- Un impiegato ricorda i clienti passati. Una funzione ben fatta dimentica tutto: stessa domanda, stessa risposta.
- Allo sportello si consegna una copia del documento. A una funzione si consegna l'**originale**: se lo modifica, la modifica resta.

## L'esperimento guidato {#esperimento}

::: previsione Scambio di parametri in una funzione
La funzione `scambia(x, y)` esegue `t = x`, `x = y`, `y = t` e basta. Con `a = 1`, `b = 2`, che cosa valgono `a` e `b` dopo `scambia(a, b)`?
( ) $2$ e $1$.
(x) $1$ e $2$, come prima.
( ) Tutti e due $2$.
( ) Il programma dà un errore.
>>> esito
`x` e `y` sono nomi **della funzione**: vivono quanto la chiamata. All'inizio indicano gli stessi valori di `a` e `b`, poi si scambiano fra loro, e alla fine spariscono. `a` e `b` nessuno li ha toccati. Per far uscire qualcosa da una funzione serve `return`.
:::

::: laboratorio programma
{"scelte":[{"nome":"uno scambio che si perde","codice":["def scambia(x, y):","    t = x","    x = y","    y = t","a = 1","b = 2","scambia(a, b)","print(a, b)"]},{"nome":"uno scambio che esce","codice":["def scambia(x, y):","    return y, x","a = 1","b = 2","a, b = scambia(a, b)","print(a, b)"]},{"nome":"due nomi, una lista","codice":["def aggiungi(v, x):","    v.append(x)","a = [3, 5]","b = a","c = a + []","aggiungi(b, 8)","c[0] = 9","print(a, b, c)"]}]}
---
Guarda gli spazi con il nome della funzione: quando nascono, quando spariscono? Nel terzo esempio segui le frecce e prevedi, prima dell'ultima riga, che cosa stamperanno `a`, `b` e `c`.
:::

`b = a` copia una **freccia**, e i due nomi indicano la stessa lista: ciò che si aggiunge passando per `b` si vede anche da `a`. `a + []` costruisce invece una lista nuova con gli stessi elementi, e da quel momento `c` vive per conto suo.

## Il formalismo {#formalismo}

::: definizione Funzione, parametri, spazio dei nomi
Una **funzione** associa a un elenco di **parametri** un blocco di istruzioni. Una **chiamata** calcola gli argomenti, crea uno spazio di nomi nuovo in cui ogni parametro indica l'oggetto ricevuto, esegue il blocco e restituisce il valore di `return`. Poi lo spazio sparisce. I nomi assegnati nel blocco appartengono a quello spazio: fuori possono esistere nomi uguali, e sono altri.
:::

::: lettura Due nomi per lo stesso oggetto
{"w":400,"h":184,"items":[{"t":"text","p":[74,30],"s":"programma","c":"muted","size":14},{"t":"poly","pts":[[40,42],[108,42],[108,76],[40,76]],"close":true,"c":"force2","w":2,"parte":"a"},{"t":"text","p":[74,65],"s":"a","c":"force2","size":18,"parte":"a"},{"t":"text","p":[74,122],"s":"dentro la funzione","c":"muted","size":14},{"t":"poly","pts":[[40,134],[108,134],[108,168],[40,168]],"close":true,"c":"force4","w":2,"parte":"v"},{"t":"text","p":[74,157],"s":"v","c":"force4","size":18,"parte":"v"},{"t":"arrow","p":[112,60,222,92],"c":"force2","w":2.4,"parte":"a"},{"t":"arrow","p":[112,150,222,118],"c":"force4","w":2.4,"parte":"v"},{"t":"text","p":[228,72],"s":"una lista sola","c":"force","size":14,"a":"start","parte":"o"},{"t":"poly","pts":[[228,84],[270,84],[270,126],[228,126]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[249.0,111.3],"s":"3","c":"force","size":18,"parte":"o"},{"t":"poly","pts":[[270,84],[312,84],[312,126],[270,126]],"close":true,"c":"force","w":1.8,"parte":"o"},{"t":"text","p":[291.0,111.3],"s":"5","c":"force","size":18,"parte":"o"},{"t":"poly","pts":[[312,84],[354,84],[354,126],[312,126]],"close":true,"c":"force3","w":1.8,"parte":"m"},{"t":"text","p":[333.0,111.3],"s":"8","c":"force3","size":18,"parte":"m"},{"t":"text","p":[333,148],"s":"append(8)","c":"force3","size":15,"parte":"m"}]}
---
$$\parte{a}{a}\to\parte{o}{\ell}\leftarrow\parte{v}{v}\qquad\qquad\parte{m}{\ell=[3,5]\;\longrightarrow\;\ell=[3,5,8]}$$

[a] $a$ : un nome del programma, che indica la lista $\ell$
[v] $v$ : il parametro della funzione: durante la chiamata indica lo **stesso** oggetto
[o] $\ell$ : l'oggetto, uno solo: numeri e testi restano immutabili, liste e dizionari possono cambiare
[m] `append` : cambia l'oggetto, e tutti i nomi che lo indicano se ne accorgono
:::

Assegnare a un nome **sposta la sua freccia**; modificare un oggetto cambia ciò che sta in fondo alla freccia. Tutta la differenza fra i due esempi del laboratorio è qui.

Una funzione è **pura** se il risultato dipende soltanto dagli argomenti e se fuori lascia tutto com'era. Una funzione pura si prova con una tabella di domande e risposte, senza preparare nulla.

::: legge Sostituibilità delle funzioni
Se due funzioni rispettano lo stesso contratto, una può prendere il posto dell'altra in ogni programma che si affida soltanto al contratto, e il programma resta corretto.
:::

È la ragione per cui conviene nascondere il **come**. Chi usa `giorni_del_mese` deve conoscere la domanda e la risposta. Se domani diventa più veloce, nessun altro pezzo se ne accorge.

**Dove tagliare.** Tre segnali dicono che un pezzo di codice vuole diventare una funzione: gli si può dare un nome che dice **che cosa** fa; compare due volte; per spiegarlo si scriverebbe un commento.

::: approfondimento Occultamento dell'informazione
Nel $1972$ David Parnas prese un programma piccolo, che produceva un indice di titoli, e lo divise in due modi. Il primo seguiva l'ordine delle operazioni: leggere, ruotare, ordinare, stampare. Era quello che chiunque avrebbe disegnato alla lavagna. Il secondo assegnava a ogni pezzo una **decisione** da tenere segreta: come sono conservate le righe, come si ordina. Poi immaginò i cambiamenti probabili. Nel primo modo una decisione diversa sulla memoria costringeva a toccare quasi tutti i pezzi; nel secondo, uno solo. Da allora la regola è questa: si elencano le decisioni che potrebbero cambiare, e se ne chiude una in ogni pezzo. È anche il modo in cui è fatta una rete, dove ogni strato ignora il lavoro degli altri.
:::

## Le dimostrazioni {#dimostrazione}

**La sostituzione è sicura.** Sia $f$ con contratto $\{P\}\,f\,\{Q\}$. Il programma che la usa è corretto grazie a un ragionamento che, a ogni chiamata, dimostra $P$ e poi usa $Q$. Se $g$ soddisfa $\{P\}\,g\,\{Q\}$, mettendo $g$ al posto di $f$ ogni passo del ragionamento resta valido, parola per parola. Quindi il programma è ancora corretto. L'ipotesi è che nessun passo usi qualcosa che $f$ faceva e il contratto taceva. $\square$

**Trovare un errore dimezzando.** Un calcolo ha $n$ passaggi in fila. Il dato iniziale è giusto, il risultato è sbagliato. Si controlla il valore a metà strada: se è giusto l'errore sta nella seconda parte, altrimenti nella prima. L'invariante è «giusto al passaggio $a$, sbagliato al passaggio $b$». Quando $b=a+1$, il passaggio da $a$ a $b$ ha trasformato un valore giusto in uno sbagliato: eccolo. L'intervallo si dimezza ogni volta, quindi bastano $\lceil\log_2n\rceil$ controlli. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo del giorno della settimana
Dai gli sportelli del calendario e trova il giorno del $20$ luglio $1969$. Il $1$° gennaio $1900$ era lunedì.

**I pezzi.** `bisestile(a)`; `giorni_del_mese(m, a)`, che la usa; `giorni_dal_1900(g, m, a)`, che somma gli anni interi, i mesi interi e i giorni; `giorno(g, m, a)`, il resto diviso $7$.

**Gli anni.** Dal $1900$ al $1968$ sono $69$ anni, di cui $17$ bisestili ($1904,\dots,1968$): $69\cdot365+17=25\,202$ giorni.

**I mesi e i giorni.** Da gennaio a giugno $181$ giorni, più $19$ di luglio già passati: in tutto $25\,402=7\cdot3628+6$. Sei giorni dopo un lunedì è **domenica**: quella domenica due uomini camminarono sulla Luna.
:::

::: esempio Ricerca binaria di un errore fra le versioni
Un programma funzionava lunedì e oggi sbaglia. In mezzo ci sono $300$ modifiche, ciascuna conservata. Quante prove servono per trovare quella colpevole?

**Il conto.** $2^8=256<300\le512=2^9$: nove. Una prova ogni cinque minuti, tre quarti d'ora.

**Che cosa serve.** Poter tornare a qualunque versione, e una prova che dica «giusto» o «sbagliato» senza dubbi. È ciò che fa il comando `git bisect`. Senza pezzi piccoli e versioni frequenti la strada resta quella lunga.
:::

Il programma mette insieme gli sportelli, confronta il risultato con il calendario del linguaggio per due secoli, e stampa un mese.

```python Un calendario a pezzi
from datetime import date, timedelta

def bisestile(a):
    return (a % 4 == 0 and a % 100 != 0) or a % 400 == 0

def giorni_del_mese(m, a):
    if m == 2:
        return 29 if bisestile(a) else 28
    return 30 if m in (4, 6, 9, 11) else 31

def giorno(g, m, a):
    """0 = lunedì. Vale dal 1900 in poi."""
    n = sum(366 if bisestile(x) else 365 for x in range(1900, a))
    n += sum(giorni_del_mese(x, a) for x in range(1, m))
    return (n + g - 1) % 7

def mese(m, a):
    caselle = [""] * giorno(1, m, a) + [str(g) for g in range(1, giorni_del_mese(m, a) + 1)]
    return [" ".join(c.rjust(2) for c in caselle[k : k + 7]) for k in range(0, len(caselle), 7)]

nomi = "lun mar mer gio ven sab dom".split()
print(nomi[giorno(20, 7, 1969)], nomi[giorno(1, 1, 2000)])
d, errori = date(1900, 1, 1), 0
while d.year < 2100:
    errori += giorno(d.day, d.month, d.year) != d.weekday()
    d += timedelta(days=1)
print("errori:", errori)
print("\n".join(mese(2, 2027)))
>>> uscita
dom sab
errori: 0
 1  2  3  4  5  6  7
 8  9 10 11 12 13 14
15 16 17 18 19 20 21
22 23 24 25 26 27 28
```

Febbraio $2027$ comincia di lunedì e ha $28$ giorni: riempie un rettangolo perfetto. Ogni funzione si è potuta provare da sola, e l'ultima si legge come una frase.

## Gli errori tipici {#errori}

::: errore Funzione con due responsabilità
Una funzione che calcola la media e la stampa obbliga a stampare chi voleva soltanto il numero. Calcolare e mostrare sono due compiti: due funzioni.
:::

::: errore Modifica del dato ricevuto
Una funzione che per comodità ordina la lista ricevuta la cambia anche a chi l'ha chiamata, magari cento righe più in là. O si lavora su una copia, o il contratto lo dichiara.
:::

::: errore Dipendenza da una variabile globale
Una funzione che legge un nome esterno, per esempio `sconto`, dà risposte diverse a parità di argomenti, e per provarla bisogna ricostruire il mondo. Ciò che serve si passa come parametro.
:::

## Esercizi {#esercizi}

::: esercizio Riassegnamento e modifica sul posto [base]
`f(v)` esegue `v = v + [1]`; `g(v)` esegue `v += [1]`, che allunga la lista sul posto. Con `a = [0]`, che cosa contiene `a` dopo `f(a)`? E dopo `g(a)`?
>>> soluzione
**La prima.** `v + [1]` è una lista nuova, e l'assegnamento sposta la freccia di `v`. `a` resta $[0]$.
---
**La seconda.** L'oggetto stesso si allunga: `a` diventa $[0,1]$. Una differenza di un segno, e due contratti diversi.
:::

::: esercizio Funzioni pure e funzioni con effetti [base]
Quali di queste funzioni sono pure: l'area di un cerchio dato il raggio; il numero di secondi dalla mezzanotte; la lista ricevuta, ordinata in una copia; un numero estratto a caso; la stampa di una riga?
>>> soluzione
**Pure.** L'area e la copia ordinata: dipendono dagli argomenti e lasciano tutto com'era.
---
**Impure.** I secondi dipendono dall'orologio, l'estrazione da uno stato nascosto, la stampa cambia il mondo. Sono utili: conviene tenerle ai margini, e passare i loro valori a funzioni pure.
:::

::: esercizio Scomposizione del calcolo di uno scontrino [medio]
Un programma legge un elenco di prodotti con prezzo e quantità, applica il «tre per due» sui prodotti segnati, aggiunge l'imposta e stampa lo scontrino. Proponi le funzioni, con che cosa ricevono e restituiscono. Quali si provano senza stampare nulla?
>>> soluzione
**I pezzi.** `pagati(quantità, in_offerta)` dice quanti pezzi si pagano: $q-\lfloor q/3\rfloor$ se in offerta. `totale_riga(prodotto)` moltiplica per il prezzo. `totale(prodotti)` somma. `con_imposta(importo, aliquota)`. `righe(prodotti)` prepara i testi. Infine una riga stampa.
---
**Le prove.** Tutte tranne la stampa sono pure. Per `pagati` bastano pochi casi: $0,1,2,3,5,6$ pezzi danno $0,1,2,2,4,4$.
---
**Un cambiamento.** Se domani l'offerta diventa «cinque per tre» si tocca una sola funzione.
:::

::: esercizio Numero di percorsi da collaudare [medio]
Un blocco unico contiene dieci scelte `if` indipendenti, una dopo l'altra. Quante strade diverse lo attraversano? Se invece si divide in dieci funzioni con una scelta ciascuna, quante prove bastano per percorrere ogni strada di ogni funzione? Che cosa resta da controllare?
>>> soluzione
**Tutto insieme.** Ogni scelta raddoppia: $2^{10}=1024$ strade.
---
**Diviso.** Due prove per funzione: $20$.
---
**Che cosa resta.** Che i pezzi si parlino bene: poche prove del programma intero, sui casi che attraversano più funzioni. Il guadagno c'è se le scelte sono davvero indipendenti; se una dipende dall'altra il taglio è nel posto sbagliato.
:::

::: esercizio Correttezza della ricerca con errori intermittenti [avanzato]
Le versioni sono $0,\dots,n$; la $0$ è giusta, la $n$ è sbagliata. Fra le due l'errore può essere comparso, sparito e ricomparso più volte. Dimostra che la ricerca a metà trova comunque una versione giusta seguita da una sbagliata. Che cosa invece può mancare?
>>> soluzione
**L'invariante.** «La versione $a$ è giusta e la $b$ è sbagliata», con $a<b$. Vale all'inizio.
---
**Il passo.** Si prova $m$ fra $a$ e $b$. Se è giusta diventa la nuova $a$, se è sbagliata la nuova $b$: la frase resta vera in **ogni** caso, senza ipotesi su che cosa accade altrove. L'intervallo cala, e quando $b=a+1$ la coppia è trovata. $\square$
---
**Che cosa può mancare.** Se i cambi da giusto a sbagliato sono più d'uno, se ne trova uno qualunque, che può essere il primo oppure un altro. Lo stesso ragionamento dimostra che una funzione continua negativa in un estremo e positiva nell'altro si annulla, e trova uno zero fra i tanti.
:::

## Hai capito? {#domande}

::: domanda Valore restituito in assenza di `return`
Una funzione calcola `r` e finisce senza `return`. Chi l'ha chiamata può usare `r`?
(x) No: il nome è sparito con la chiamata. | Per consegnare un valore serve `return`.
( ) Sì, se la funzione è stata chiamata una volta sola. | Il numero di chiamate è indifferente.
( ) Sì, scrivendo lo stesso nome. | Quel nome vive nello spazio della chiamata, che è sparito.
:::

::: domanda Condivisione di un riferimento
Una lista risulta modificata, e nessuna riga vicina la tocca. Qual è la prima ipotesi?
( ) La memoria si è guastata. | È l'ultima ipotesi, dopo tutte le altre.
(x) Un altro nome indica lo stesso oggetto, e qualcuno l'ha modificato da lì. | Succede passando la lista a una funzione che la altera.
( ) Le liste si riordinano da sole. | Una lista cambia soltanto quando una riga lo ordina.
:::

::: domanda Criterio di una buona scomposizione
Quale descrizione indica un pezzo tagliato bene?
( ) «Legge i dati, li corregge e poi manda la posta.» | Tre compiti: cambieranno per ragioni diverse.
(x) «Dati mese e anno, restituisce quanti giorni ha il mese.» | Un compito, un ingresso, un'uscita: si prova con una tabella.
( ) «Le righe da $100$ a $200$.» | È un tratto di testo, e il compito resta ignoto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una funzione è un nome, ciò che riceve, ciò che restituisce; il come resta nascosto.
- I suoi nomi nascono e spariscono con la chiamata; gli oggetti ricevuti sono gli originali.
- Le funzioni pure si provano da sole. Il resto si tiene ai margini.
- Un errore si cerca dimezzando fra un punto giusto e uno sbagliato.
:::

**Prima di questa lezione**: [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2). Sotto il cofano, una chiamata è spiegata in [Pila e convenzioni di chiamata](unit:istruzioni-e-assembly-3).

**Dopo questa lezione**: [Interpretazione e convalida dei dati](unit:fondamenti-di-programmazione-4), [Definizione ricorsiva di una funzione](unit:ricorsione-1).

**Per approfondire**: D. L. Parnas, *On the Criteria To Be Used in Decomposing Systems into Modules*, 1972; H. Abelson e G. J. Sussman, *Structure and Interpretation of Computer Programs*, primo capitolo.
