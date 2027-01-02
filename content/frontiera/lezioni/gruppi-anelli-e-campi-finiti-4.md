---
unit: gruppi-anelli-e-campi-finiti-4
titolo: Codici di Reed-Solomon e scambio di chiavi
sottotitolo: Due usi dei campi finiti: ricostruire dati perduti con i polinomi, e accordarsi su un segreto parlando ad alta voce
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ridondanza contro i guasti di due dischi
Un archivio contiene dati che riempiono quattro dischi. Se ne vogliono usare sei, in modo che **due qualsiasi** possano rompersi insieme senza perdere nulla. Copiare ogni disco tre volte ne richiederebbe dodici. Con sei è possibile?
:::

È possibile, ed è quello che fanno i grandi archivi in rete. Il quinto disco potrebbe contenere la somma $\oplus$ dei primi quattro: basta a ricostruirne uno. Per il sesto serve una combinazione diversa, indipendente dalla prima comunque si scelgano i due guasti, e qui la sola somma si arrende. Occorre moltiplicare e dividere byte, quindi un campo finito. La stazione sugli spazi vettoriali ha riparato un bit con il codice di Hamming; i polinomi riparano blocchi interi. La seconda parte della lezione usa gli stessi strumenti per uno scopo in apparenza opposto, nascondere.

## L'idea in parole {#idea}

::: idea Più punti del necessario
Due punti individuano una retta, tre una parabola, $k$ punti un polinomio di grado minore di $k$. I dati diventano un polinomio, e invece del polinomio si conservano i suoi valori in **più** punti di quelli necessari. Persi alcuni valori, quelli rimasti bastano a ritrovarlo. Se alcuni valori sono sbagliati, si cerca il polinomio che passa per la maggior parte dei punti.
:::

Un muratore tira un filo fra due chiodi. Se ne pianta sei sulla stessa linea, può perderne quattro e il filo resta individuato; se due sono stati spostati da un urto, si vede a occhio quali, perché gli altri sono ancora allineati.

L'analogia ha due limiti.

- L'occhio giudica «quasi allineato». In un campo finito le distanze mancano: un punto sta sulla retta oppure no, e il conto è esatto.
- Se i chiodi spostati sono la maggioranza, l'occhio si fida della linea sbagliata. Ogni codice ha un limite dichiarato, e oltre quello la correzione può ingannare.

## L'esperimento guidato {#esperimento}

::: previsione Errori correggibili con valori aggiuntivi
Un messaggio di due numeri diventa una retta, e la si invia con sei punti. Quanti valori possono arrivare **sbagliati**, senza sapere quali, perché chi riceve ritrovi con certezza la retta?
( ) Nessuno
( ) Uno
(x) Due
( ) Quattro
>>> esito
Con due errori restano quattro punti allineati. Un'altra retta ne tocca al più uno di quelli, più i due sbagliati: tre. La maggioranza decide senza ambiguità. Con tre errori due rette possono avere tre punti ciascuna. Quattro è invece il numero di valori che si possono **perdere** sapendo quali: ne restano due, e bastano.
:::

Il laboratorio serve alla seconda parte. Due persone vogliono accordarsi su un numero segreto usando una linea ascoltata da tutti, e l'orologio delle potenze offre una strada a senso unico.

::: laboratorio orologio
{"vista":"potenze","a":5,"n":23,"scelte":[{"nome":"5, modulo 23","a":5,"n":23},{"nome":"2, modulo 23","a":2,"n":23},{"nome":"3, modulo 43","a":3,"n":43},{"nome":"5, modulo 97","a":5,"n":97}]}
---
Scegli un esponente $k$ e trova $5^k$ sul grafico: un'occhiata. Ora fai il contrario: per quale $k$ si ha $5^k\equiv11\pmod{23}$? E per quale $k$ si ha $5^k\equiv11\pmod{97}$? Quanto lavoro in più, passando da $23$ a $97$?
:::

All'andata si calcola con i quadrati; al ritorno si cerca, punto per punto. Con un modulo di centinaia di cifre l'andata costa ancora poche migliaia di moltiplicazioni, e per il ritorno, il **logaritmo discreto**, un metodo rapido è sconosciuto.

## Il formalismo {#formalismo}

**Prima parte: ricostruire.** Si fissa un campo finito con $q$ elementi e $n\le q$ punti distinti $x_1,\dots,x_n$.

::: definizione Codice di Reed e Solomon
I dati $(a_0,\dots,a_{k-1})$ sono i coefficienti di $f(x)=a_0+a_1x+\dots+a_{k-1}x^{k-1}$. La parola inviata è $\big(f(x_1),\dots,f(x_n)\big)$, con $n>k$.
:::

La **distanza** fra due parole è il numero di posti in cui differiscono, come nel codice di Hamming, e un codice di distanza minima $d$ ripara $\lfloor(d-1)/2\rfloor$ errori.

::: legge Distanza minima e correzione
Il codice ha distanza minima $d=n-k+1$, la più grande possibile per quei valori di $n$ e $k$. Ricostruisce fino a $n-k$ simboli **cancellati**, cioè perduti in posti noti, oppure corregge fino a $\left\lfloor\tfrac{n-k}2\right\rfloor$ simboli **sbagliati** in posti ignoti.
:::

::: lettura Una retta su un orologio, con due punti sbagliati
{"w":420,"h":256,"items":[{"t":"line","p":[38.4,226,334.8,226],"c":"muted","w":0.8},{"t":"text","p":[24.4,231],"s":"0","size":14,"c":"muted"},{"t":"line","p":[38.4,196,334.8,196],"c":"muted","w":0.8},{"t":"text","p":[24.4,201],"s":"1","size":14,"c":"muted"},{"t":"line","p":[38.4,166,334.8,166],"c":"muted","w":0.8},{"t":"text","p":[24.4,171],"s":"2","size":14,"c":"muted"},{"t":"line","p":[38.4,136,334.8,136],"c":"muted","w":0.8},{"t":"text","p":[24.4,141],"s":"3","size":14,"c":"muted"},{"t":"line","p":[38.4,106,334.8,106],"c":"muted","w":0.8},{"t":"text","p":[24.4,111],"s":"4","size":14,"c":"muted"},{"t":"line","p":[38.4,76,334.8,76],"c":"muted","w":0.8},{"t":"text","p":[24.4,81],"s":"5","size":14,"c":"muted"},{"t":"line","p":[38.4,46,334.8,46],"c":"muted","w":0.8},{"t":"text","p":[24.4,51],"s":"6","size":14,"c":"muted"},{"t":"line","p":[54,235.0,54,37.0],"c":"muted","w":0.8},{"t":"text","p":[54,253.0],"s":"0","size":14,"c":"muted"},{"t":"line","p":[106,235.0,106,37.0],"c":"muted","w":0.8},{"t":"text","p":[106,253.0],"s":"1","size":14,"c":"muted"},{"t":"line","p":[158,235.0,158,37.0],"c":"muted","w":0.8},{"t":"text","p":[158,253.0],"s":"2","size":14,"c":"muted"},{"t":"line","p":[210,235.0,210,37.0],"c":"muted","w":0.8},{"t":"text","p":[210,253.0],"s":"3","size":14,"c":"muted"},{"t":"line","p":[262,235.0,262,37.0],"c":"muted","w":0.8},{"t":"text","p":[262,253.0],"s":"4","size":14,"c":"muted"},{"t":"line","p":[314,235.0,314,37.0],"c":"muted","w":0.8},{"t":"text","p":[314,253.0],"s":"5","size":14,"c":"muted"},{"t":"line","p":[43.6,148.0,139.8,37.0],"c":"force2","w":2.6,"parte":"f"},{"t":"line","p":[150.2,235.0,324.4,34.0],"c":"force2","w":2.6,"parte":"f"},{"t":"circle","p":[54,136,8],"c":"force3","parte":"b"},{"t":"line","p":[106,76,106,196],"c":"force4","w":2,"dash":true,"parte":"e"},{"t":"poly","pts":[[113.0,76.0],[113.0,75.4],[112.9,74.8],[112.8,74.2],[112.6,73.6],[112.3,73.0],[112.1,72.5],[111.7,72.0],[111.4,71.5],[110.9,71.1],[110.5,70.6],[110.0,70.3],[109.5,69.9],[109.0,69.7],[108.4,69.4],[107.8,69.2],[107.2,69.1],[106.6,69.0],[106.0,69.0],[105.4,69.0],[104.8,69.1],[104.2,69.2],[103.6,69.4],[103.0,69.7],[102.5,69.9],[102.0,70.3],[101.5,70.6],[101.1,71.1],[100.6,71.5],[100.3,72.0],[99.9,72.5],[99.7,73.0],[99.4,73.6],[99.2,74.2],[99.1,74.8],[99.0,75.4],[99.0,76.0],[99.0,76.6],[99.1,77.2],[99.2,77.8],[99.4,78.4],[99.7,79.0],[99.9,79.5],[100.3,80.0],[100.6,80.5],[101.1,80.9],[101.5,81.4],[102.0,81.7],[102.5,82.1],[103.0,82.3],[103.6,82.6],[104.2,82.8],[104.8,82.9],[105.4,83.0],[106.0,83.0],[106.6,83.0],[107.2,82.9],[107.8,82.8],[108.4,82.6],[109.0,82.3],[109.5,82.1],[110.0,81.7],[110.5,81.4],[110.9,80.9],[111.4,80.5],[111.7,80.0],[112.1,79.5],[112.3,79.0],[112.6,78.4],[112.8,77.8],[112.9,77.2],[113.0,76.6],[113.0,76.0]],"close":true,"c":"force4","w":2,"parte":"e"},{"t":"circle","p":[106,196,8],"c":"force4","parte":"e"},{"t":"circle","p":[158,226,8],"c":"force3","parte":"b"},{"t":"circle","p":[210,166,8],"c":"force3","parte":"b"},{"t":"line","p":[262,106,262,226],"c":"force4","w":2,"dash":true,"parte":"e"},{"t":"poly","pts":[[269.0,106.0],[269.0,105.4],[268.9,104.8],[268.8,104.2],[268.6,103.6],[268.3,103.0],[268.1,102.5],[267.7,102.0],[267.4,101.5],[266.9,101.1],[266.5,100.6],[266.0,100.3],[265.5,99.9],[265.0,99.7],[264.4,99.4],[263.8,99.2],[263.2,99.1],[262.6,99.0],[262.0,99.0],[261.4,99.0],[260.8,99.1],[260.2,99.2],[259.6,99.4],[259.0,99.7],[258.5,99.9],[258.0,100.3],[257.5,100.6],[257.1,101.1],[256.6,101.5],[256.3,102.0],[255.9,102.5],[255.7,103.0],[255.4,103.6],[255.2,104.2],[255.1,104.8],[255.0,105.4],[255.0,106.0],[255.0,106.6],[255.1,107.2],[255.2,107.8],[255.4,108.4],[255.7,109.0],[255.9,109.5],[256.3,110.0],[256.6,110.5],[257.1,110.9],[257.5,111.4],[258.0,111.7],[258.5,112.1],[259.0,112.3],[259.6,112.6],[260.2,112.8],[260.8,112.9],[261.4,113.0],[262.0,113.0],[262.6,113.0],[263.2,112.9],[263.8,112.8],[264.4,112.6],[265.0,112.3],[265.5,112.1],[266.0,111.7],[266.5,111.4],[266.9,110.9],[267.4,110.5],[267.7,110.0],[268.1,109.5],[268.3,109.0],[268.6,108.4],[268.8,107.8],[268.9,107.2],[269.0,106.6],[269.0,106.0]],"close":true,"c":"force4","w":2,"parte":"e"},{"t":"circle","p":[262,226,8],"c":"force4","parte":"e"},{"t":"circle","p":[314,46,8],"c":"force3","parte":"b"},{"t":"text","p":[372,60],"s":"giusto","c":"force3","size":15,"parte":"b"},{"t":"text","p":[372,100],"s":"sbagliato","c":"force4","size":15,"parte":"e"},{"t":"text","p":[372,140],"s":"3 + 2x","c":"force2","size":17,"parte":"f"}]}
---
$$\parte{f}{f(x)=3+2x}\pmod7\qquad\parte{b}{4\text{ punti giusti}}\;>\;\parte{a}{1+2}$$

[f] $3+2x$ : la retta: modulo $7$ esce in alto e rientra in basso
[b] $4$ : i punti arrivati bene, tutti sulla retta
[e] $2$ : i punti sbagliati, spostati in verticale
[a] $1+2$ : quanti punti può toccare al massimo un'altra retta: uno di quelli giusti e i due sbagliati
:::

Nei codici reali il campo è $\mathbb F_{256}$ e ogni simbolo è un byte. Un graffio che rovina quaranta bit di fila tocca al più sei byte, e per il codice sono sei errori soltanto: ecco perché i dischi ottici, i codici a quadretti e le sonde spaziali usano simboli grandi. I sei dischi del problema sono un codice con $k=4$ e $n=6$: per ogni gruppo di quattro byte di dati si calcola un polinomio di grado al più $3$, e ogni disco ne conserva un valore.

**Seconda parte: accordarsi.** Nel 1976 Whitfield Diffie e Martin Hellman pubblicarono un modo di creare un segreto comune senza essersi mai incontrati.

::: legge Scambio di chiavi di Diffie e Hellman
Sono pubblici un gruppo ciclico e un generatore $g$. Ada sceglie in segreto $a$ e invia $A=g^a$. Bruno sceglie in segreto $b$ e invia $B=g^b$. Ada calcola $B^a$, Bruno $A^b$: ottengono lo stesso elemento $g^{ab}$.
:::

| Chi | Conosce | Può calcolare |
|---|---|---|
| Ada | $g,\;a,\;A,\;B$ | $B^a=g^{ab}$ |
| Bruno | $g,\;b,\;A,\;B$ | $A^b=g^{ab}$ |
| chi ascolta | $g,\;A,\;B$ | $A\cdot B=g^{a+b}$, che è inutile |

Lo schema chiede soltanto un gruppo in cui le potenze siano facili e i logaritmi difficili. I gruppi usati oggi sono spesso formati dai punti di una curva su un campo finito, dove numeri di $256$ bit danno la sicurezza che con i resti ne richiederebbe tremila.

::: approfondimento Autenticazione nello scambio di chiavi
Lo scambio ha un punto debole che la matematica da sola lascia aperto: Ada è certa di avere un segreto comune con **qualcuno**, senza sapere con chi. Un intruso in mezzo alla linea può fare due scambi, uno con Ada fingendosi Bruno e uno con Bruno fingendosi Ada, e leggere tutto mentre passa. Per questo i messaggi $A$ e $B$ vanno firmati, e le firme hanno bisogno di una fiducia iniziale: nei browser la danno i certificati, garantiti da autorità note in anticipo. C'è poi il futuro. L'algoritmo di Peter Shor, su un calcolatore quantistico grande e affidabile, troverebbe logaritmi e fattori in tempi brevi. Una macchina così ancora manca, e gli istituti di standardizzazione hanno già scelto metodi diversi, fondati su problemi di geometria in [reticoli di molte dimensioni](unit:crittografia-su-reticoli-1). La crittografia è una scienza in cui si cambia la serratura prima che qualcuno costruisca la chiave.
:::

## Le dimostrazioni {#dimostrazione}

**La distanza è $n-k+1$.** Siano $f\neq g$ di grado minore di $k$. La differenza $f-g$ è un polinomio non nullo di grado minore di $k$, quindi si annulla in al più $k-1$ punti, perché siamo in un campo. Le due parole coincidono in al più $k-1$ posti e differiscono in almeno $n-k+1$. $\square$

**Di più è impossibile.** In un codice con $q^k$ parole di lunghezza $n$ e distanza $d$, si cancellino gli ultimi $d-1$ simboli di ogni parola. Le parole accorciate sono ancora tutte diverse, e hanno $n-d+1$ simboli: $q^k\le q^{n-d+1}$, cioè $d\le n-k+1$. È il limite di Singleton. $\square$

**Ricostruire.** Per $k$ punti con ascisse diverse passa un solo polinomio di grado minore di $k$: $f(x)=\sum_iy_i\prod_{j\neq i}\dfrac{x-x_j}{x_i-x_j}$. Le divisioni sono lecite perché ogni elemento diverso da zero ha un inverso. $\square$

## Esempi svolti {#esempi}

::: esempio Ricostruzione da simboli cancellati
Su $\mathbb Z_7$ tre dati formano $f(x)=a+bx+cx^2$, inviato nei punti $0,\dots,6$. Arrivano soltanto $f(0)=1$, $f(2)=3$, $f(6)=6$.

**Le equazioni.** $a=1$. Poi $2b+4c=2$, e $6b+36c=5$, cioè $-b+c=5$.

**La soluzione.** Dalla prima, moltiplicata per $4$, che è l'inverso di $2$: $b+2c=1$. Sommando: $3c=6$, $c=2$, $b=1-4=-3\equiv4$.

**I dati.** $(1,4,2)$, e i valori mancanti si ricalcolano: $1,0,3,3,0,1,6$. Quattro perdite su sette, nessuna conseguenza.
:::

::: esempio Correzione di due errori su una retta
Su $\mathbb Z_7$ il messaggio $(3,2)$ diventa la retta $f(x)=3+2x$, inviata nei punti $0,\dots,5$: $3,5,0,2,4,6$. Arriva $3,1,0,2,0,6$.

**La distanza.** $n-k+1=6-2+1=5$: si correggono due errori.

**La ricerca.** La retta per $(0,3)$ e $(2,0)$ ha pendenza $\tfrac{-3}2\equiv-3\cdot4=-12\equiv2$: $3+2x$. Passa per quattro dei sei punti ricevuti.

**La certezza.** Un'altra retta coincide con questa in un punto al massimo, quindi può passare al più per $1+2=3$ dei punti ricevuti. Il messaggio è $(3,2)$.
:::

::: esempio Scambio di Diffie e Hellman
Pubblici $p=23$ e $g=5$. Ada sceglie $a=9$, Bruno $b=14$.

**I messaggi.** $A=5^9\equiv11$, $B=5^{14}\equiv13$.

**Il segreto.** Ada: $13^9\equiv3$. Bruno: $11^{14}\equiv3$.

**Chi ascolta** ha visto $23,5,11,13$, e con numeri così piccoli trova $a$ in ventidue prove. Con primi di seicento cifre le prove sarebbero più degli atomi dell'universo.
:::

Il programma prova tutti i modi di sbagliare fino a tre simboli, e cerca ogni volta la retta più vicina.

```python Riparare e accordarsi
from itertools import combinations, product

q, n = 7, 6
parola = lambda a, b: [(a + b * x) % q for x in range(n)]
rette = {d: parola(*d) for d in product(range(q), repeat=2)}

def vicine(w):
    dist = {d: sum(u != v for u, v in zip(w, r)) for d, r in rette.items()}
    minima = min(dist.values())
    return [d for d, m in dist.items() if m == minima]

for e in range(4):
    giuste, dubbie, prove = 0, 0, 0
    for posti in combinations(range(n), e):
        for scarti in product(range(1, q), repeat=e):
            w = parola(3, 2)
            for i, s in zip(posti, scarti):
                w[i] = (w[i] + s) % q
            v = vicine(w)
            prove, giuste, dubbie = prove + 1, giuste + (v == [(3, 2)]), dubbie + (len(v) > 1)
    print("errori", e, "giuste", giuste, "dubbie", dubbie, "su", prove)

p, g, a, b = 23, 5, 9, 14
A, B = pow(g, a, p), pow(g, b, p)
print(A, B, pow(B, a, p), pow(A, b, p))
>>> uscita
errori 0 giuste 1 dubbie 0 su 1
errori 1 giuste 36 dubbie 0 su 36
errori 2 giuste 540 dubbie 0 su 540
errori 3 giuste 288 dubbie 3672 su 4320
11 13 3 3
```

Fino a due errori la risposta è sempre giusta. Con tre, quasi sempre c'è un dubbio fra più rette, e in alcuni casi vince quella sbagliata.

## Gli errori tipici {#errori}

::: errore Correzione oltre la capacità del codice
Oltre il limite la parola più vicina può essere quella di un altro messaggio, e il ricevitore la consegna senza sospetti. Per questo si tiene un margine: si correggono meno errori del possibile, e si dichiara illeggibile il resto.
:::

::: errore Codici confusi con cifrari
Un codice correttore è pubblico e aiuta chiunque a leggere. Un cifrario impedisce di leggere a chi è senza chiave. Molte trasmissioni usano entrambi: prima si cifra, poi si protegge dagli errori.
:::

::: errore Generatore di ordine basso
Con $p=23$ e $g=22$ le potenze sono soltanto $1$ e $22$, e il segreto si indovina. Il sottogruppo generato da $g$ deve essere grande, e il suo ordine va controllato.
:::

## Esercizi {#esercizi}

::: esercizio Codifica con una retta su $\mathbb Z_5$ [base]
Su $\mathbb Z_5$ codifica il messaggio $(4,3)$ con $f(x)=4+3x$ nei punti $0,1,2,3,4$. Quante cancellazioni e quanti errori sopporta?
>>> soluzione
**La parola.** $4,\;7\equiv2,\;10\equiv0,\;13\equiv3,\;16\equiv1$.
---
**La capacità.** $n-k=3$ cancellazioni, oppure $\lfloor3/2\rfloor=1$ errore.
:::

::: esercizio Localizzazione di un errore [base]
Con lo stesso codice arriva $1,3,0,1,4$. Un solo valore è sbagliato: quale, e qual era il messaggio?
>>> soluzione
**Una prova.** La retta per $(0,1)$ e $(1,3)$ ha pendenza $2$: darebbe $1,3,0,2,4$.
---
**Il confronto.** Coincide in quattro posti su cinque: è quella giusta, e l'errore è nel punto $3$.
---
**Il messaggio.** $(1,2)$.
:::

::: esercizio Scambio di chiavi con numeri piccoli [medio]
Con $p=17$, $g=3$, $a=4$, $b=7$ calcola i due messaggi e il segreto comune. Poi mettiti nei panni di chi ascolta e trova $a$ da $A$.
>>> soluzione
**I messaggi.** $3^4=81\equiv13$. $3^7=3^4\cdot3^3\equiv13\cdot10=130\equiv11$.
---
**Il segreto.** $11^4$: $11^2=121\equiv2$, $2^2=4$. Dall'altra parte $13^7$ dà ancora $4$.
---
**Chi ascolta.** Potenze di $3$: $3,9,10,13$. Al quarto tentativo trova $13$: $a=4$.
:::

::: esercizio Confronto fra codici e copie multiple [medio]
Un archivio divide ogni file in $10$ parti e ne aggiunge $4$ calcolate con un codice di Reed e Solomon. Un altro conserva tre copie intere. Quanto spazio usano, e quanti dischi rotti sopportano? Che cosa costa di più nel primo caso?
>>> soluzione
**Lo spazio.** $\tfrac{14}{10}=1{,}4$ volte i dati, contro $3$.
---
**La resistenza.** $4$ dischi qualsiasi contro $2$ copie.
---
**Il prezzo.** Per ricostruire una parte bisogna leggerne dieci e fare i conti nel campo; con le copie se ne legge una. Si usa il codice per i dati che si leggono di rado.
:::

::: esercizio Condivisione di un segreto di Shamir [avanzato]
Un numero segreto $s$ va diviso fra cinque persone, in modo che due qualsiasi possano ricostruirlo e una sola non ne sappia nulla. Usa una retta su $\mathbb Z_{11}$ con $f(0)=s$. Con $f(1)=2$ e $f(4)=6$ trova $s$. Perché una sola persona è all'oscuro?
>>> soluzione
**La distribuzione.** Si sceglie a caso la pendenza $m$, e alla persona $i$ si dà $f(i)=s+mi$.
---
**La ricostruzione.** $m=\tfrac{6-2}{4-1}=\tfrac43$. L'inverso di $3$ modulo $11$ è $4$: $m=16\equiv5$. Quindi $s=2-5=-3\equiv8$.
---
**Una persona sola.** Conosce $f(i)$. Per ogni possibile $s$ esiste esattamente una pendenza che lo rende compatibile, perché $i$ è invertibile: gli undici valori restano tutti ugualmente possibili. $\square$
---
**In generale.** Con un polinomio di grado $k-1$ servono $k$ persone. L'idea è di Adi Shamir, del 1979, ed è lo stesso codice di prima usato per nascondere.
:::

## Hai capito? {#domande}

::: domanda Cancellazioni ed errori
Lo stesso codice ripara $6$ simboli cancellati oppure $3$ sbagliati. Perché la differenza?
(x) Di un simbolo sbagliato bisogna scoprire anche il posto. | Sapere dove guardare vale metà della ridondanza.
( ) I simboli cancellati contengono meno informazione. | Contenevano la stessa; ciò che cambia è quanto si sa del danno.
( ) È un difetto dell'algoritmo. | Il limite vale per qualunque metodo di correzione.
:::

::: domanda Sicurezza del messaggio pubblico
Nello scambio di Diffie e Hellman, perché Ada può inviare $g^a$ in chiaro?
( ) Perché nessuno ascolta. | Lo schema presuppone che tutti ascoltino.
( ) Perché $a$ verrà cambiato. | La ragione sta nella difficoltà del ritorno.
(x) Perché risalire da $g^a$ ad $a$ è troppo lungo, in un gruppo scelto bene. | È il problema del logaritmo discreto.
:::

::: domanda Ridondanza necessaria
Un messaggio di $3$ simboli è inviato come valori di un polinomio di grado al più $2$ in $7$ punti. Quanti errori si correggono?
(x) $2$ | $d=7-3+1=5$, e $\lfloor4/2\rfloor=2$.
( ) $4$ | $4$ è il numero di cancellazioni riparabili.
( ) $3$ | Con tre errori un altro polinomio potrebbe passare per altrettanti punti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I dati sono un polinomio, e si conservano i suoi valori in più punti del necessario.
- Reed e Solomon: $d=n-k+1$, quindi $n-k$ cancellazioni oppure $\lfloor(n-k)/2\rfloor$ errori.
- In un campo due polinomi diversi si incontrano poco: è tutto il segreto.
- Diffie e Hellman: $\left(g^a\right)^b=\left(g^b\right)^a$, facile per chi conosce un esponente.
:::

**Prima di questa lezione**: [Costruzione di un campo finito](unit:gruppi-anelli-e-campi-finiti-3), [Polinomi, segnali e codici](unit:spazi-basi-e-dimensione-4).

**Dopo questa lezione**: [Password, modelli, canali di trasmissione](unit:entropia-e-informazione-4), [Grafi e cammini euleriani](unit:grafi-e-alberi-1); [Reticoli a moduli e ML-KEM](unit:crittografia-su-reticoli-4), dove gli anelli di polinomi proteggono una chiave.

**Per approfondire**: D. MacKay, *Information Theory, Inference, and Learning Algorithms*; S. Singh, *Codici e segreti*.
