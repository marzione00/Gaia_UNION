---
unit: crittografia-su-reticoli-2
titolo: Apprendimento con errori
sottotitolo: Un sistema di equazioni lineari che si risolve a scuola, e che un disturbo di un'unità rende intrattabile
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Equazioni vere a meno di uno
Due numeri segreti, $x$ e $y$, compresi fra $0$ e $16$. Si conoscono tre relazioni, calcolate come su un quadrante di $17$ ore, e ciascuna può essere sbagliata di un'unità in più o in meno:

$$12x+5y\approx2,\qquad14x+10y\approx3,\qquad13x+y\approx8\pmod{17}.$$

Quanto valgono $x$ e $y$? E se i numeri segreti fossero cinquecento, con mille relazioni?
:::

Senza errori basterebbe l'[eliminazione di Gauss](unit:sistemi-lineari-2), e cinquecento incognite si risolverebbero in meno di un secondo. Con gli errori, il caso da due incognite si affronta provandole tutte, e quello da cinquecento resiste a ogni calcolatore conosciuto. Nel $2005$ Oded Regev chiamò questo problema **apprendimento con errori**. Oggi protegge una buona parte del traffico della rete.

## L'idea in parole {#idea}

::: idea Un orologio con la sola lancetta dei minuti
Due lavori durano ciascuno un numero ignoto di minuti. Per conoscerli si fanno alcune prove: dodici volte il primo e cinque volte il secondo, di fila, e alla fine si guarda l'orologio. All'orologio manca la lancetta delle ore, e la vista sbaglia di un minuto. Ogni prova dà dunque un numero fra $0$ e $59$, privo del totale delle ore trascorse, e un poco incerto.
:::

Se ci fosse la lancetta delle ore l'incertezza sarebbe innocua: dividendo per dodici si ridurrebbe a cinque secondi. Se la vista fosse perfetta basterebbero due prove. Il difetto nasce dall'unione delle due cose. Per isolare il primo lavoro bisogna moltiplicare e sottrarre le letture, e ogni moltiplicazione ingrandisce l'errore di un minuto finché copre tutto il quadrante.

L'analogia ha due limiti.

- Con due lavori le possibilità sono $3600$, e si provano tutte. Con cinquecento sono $60^{500}$.
- Chi guarda l'orologio sbaglia suo malgrado. Nella crittografia l'errore è aggiunto apposta, e chi lo ha scelto lo conosce.

## L'esperimento guidato {#esperimento}

Ogni casella è una coppia $(x,y)$ possibile: $289$ in tutto. Una casella resta verde finché tutte le equazioni conosciute tornano a meno di un'unità. Il contorno giallo è la soluzione che si trova risolvendo le prime due come se fossero esatte.

::: previsione Equazioni sufficienti
Con gli errori, quante equazioni servono, di solito, perché resti verde una casella sola?
( ) Due, quante le incognite.
(x) Circa quattro.
( ) Circa diciassette.
( ) Nessun numero basta: l'incertezza resta.
>>> esito
Circa quattro. Ogni equazione lascia in piedi tre valori su diciassette, e $289\cdot\bigl(\tfrac3{17}\bigr)^4\approx0{,}3$: gli intrusi spariscono. L'informazione per trovare il segreto arriva presto. Ciò che manca, in grande, è un modo veloce di usarla.
:::

::: laboratorio reticoli
{"vista":"errori","equazioni":1,"seme":2,"scelte":[{"nome":"(5, 12)","segreto":[5,12]},{"nome":"(11, 3)","segreto":[11,3]}]}
---
Aggiungi un'equazione alla volta e conta le caselle verdi. Dove sta il contorno giallo rispetto al segreto? Togli gli errori e confronta. Poi tocca una casella spenta: la colonna a destra dice di quanto sbaglia ogni equazione.
:::

Senza errori il giallo cade sul segreto già con due equazioni. Con gli errori cade lontano, in una casella qualunque, anche se ogni equazione sbaglia di un'unità al più.

## Il formalismo {#formalismo}

I calcoli si fanno [modulo](unit:aritmetica-modulare-1) un intero $q$. «Piccolo» significa vicino a $0$ sul quadrante, in un verso o nell'altro: modulo $17$ il numero $16$ è piccolo, perché vale $-1$.

::: definizione Problema dell'apprendimento con errori
Sia $\vect s$ un segreto, un vettore di $n$ numeri modulo $q$. Si conoscono $m$ righe $\vect a_i$ scelte a sorte e i numeri

$$b_i=\vect a_i\cdot\vect s+e_i\pmod q,$$

dove gli $e_i$ sono errori piccoli, scelti a sorte e taciuti.

- **Ricerca**: trovare $\vect s$.
- **Decisione**: distinguere le coppie $(\vect a_i,b_i)$ da coppie del tutto casuali.
:::

In forma compatta $\vect b=A\vect s+\vect e$, con $A$ una tabella $m\times n$. Le misure usate oggi sono $q=3329$, $n$ da $512$ a $1024$, errori fra $-3$ e $3$.

::: lettura Equazioni come strisce
{"w":420,"h":222,"items":[{"t":"rect","p":[36,24,184,168],"c":"muted","r":6,"vuoto":true},{"t":"poly","pts":[[48.7,127.3],[201.1,71.8],[207.3,88.7],[54.9,144.2],[48.7,127.3]],"c":"force","w":1.8,"parte":"a"},{"t":"poly","pts":[[107.8,187.1],[130.4,26.4],[148.2,28.9],[125.6,189.6],[107.8,187.1]],"c":"force2","w":1.8,"parte":"a"},{"t":"poly","pts":[[186.4,165.0],[58.5,65.1],[69.6,51.0],[197.5,150.9],[186.4,165.0]],"c":"accent","w":1.8,"parte":"a"},{"t":"circle","p":[128,108,6],"c":"ax","parte":"s"},{"t":"text","p":[128,210],"s":"segreti possibili","size":14.5,"c":"muted"},{"t":"text","p":[250,58],"s":"ogni equazione","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[250,78],"s":"è una striscia","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[250,124],"s":"il segreto sta","size":15,"c":"ax","a":"start","parte":"s"},{"t":"text","p":[250,144],"s":"in tutte","size":15,"c":"ax","a":"start","parte":"s"}]}
---
$$\bigl|\,b_i-\parte{a}{\vect a_i\cdot\vect s}\,\bigr|\le\eta\quad\text{per ogni }i,\qquad\parte{s}{\vect s}\in\mathbb Z_q^n$$

[a] $\vect a_i\cdot\vect s$ : un'equazione esatta sarebbe una retta; con l'errore diventa una striscia larga $2\eta+1$
[s] $\vect s$ : il segreto, nell'intersezione di tutte
:::

::: legge Unicità del segreto
Con errori fra $-\eta$ e $\eta$, il numero medio di segreti sbagliati compatibili con $m$ equazioni è circa

$$q^n\Bigl(\frac{2\eta+1}q\Bigr)^m.$$

Diventa minore di uno quando $m>n\,\dfrac{\ln q}{\ln\frac q{2\eta+1}}$.
:::

Per $q=3329$, $n=512$ e $\eta=3$ bastano $674$ equazioni: poche più delle incognite. Il segreto è determinato, e nessuno sa calcolarlo.

**Perché Gauss fallisce.** Per eliminare un'incognita si sottrae da un'equazione un multiplo di un'altra. Il moltiplicatore è un numero qualunque modulo $q$, e moltiplica anche l'errore. Dopo il primo passo un errore di un'unità vale tipicamente un quarto di $q$; dopo il secondo è uniforme, e l'equazione ha smesso di dire alcunché.

::: legge Errori e reticoli
I punti $A\vect x\bmod q$, al variare di $\vect x$, insieme a tutti i multipli di $q$, formano un [reticolo](unit:crittografia-su-reticoli-1) in $m$ dimensioni. Il vettore $\vect b=A\vect s+\vect e$ è un punto del reticolo spostato di $\vect e$: trovare $\vect s$ significa trovare il punto più vicino a $\vect b$.
:::

La tabella $A$ è una base cattiva di quel reticolo, scelta a sorte. Chi pubblica $A$ e $\vect b$ pubblica un bersaglio vicinissimo a un punto, e tiene per sé quale.

::: legge Dal caso medio al caso peggiore
Chi sapesse risolvere l'apprendimento con errori su esemplari scelti a sorte, con errori abbastanza ampi rispetto a $\sqrt n$, saprebbe trovare vettori quasi minimi in **qualunque** reticolo di dimensione $n$.
:::

::: approfondimento Una dimostrazione quantistica per una difesa dai quanti
Il teorema di Regev ha un dettaglio curioso: la sua dimostrazione usa un calcolatore quantistico. Dice che **se** qualcuno sapesse risolvere le equazioni con errori, allora una macchina quantistica, chiamando in aiuto quella soluzione, risolverebbe i reticoli peggiori. La macchina resta sulla carta, e compare dentro il ragionamento, come un numero immaginario in un calcolo che finisce con un numero reale. Lo strumento più temuto dai cifrari di ieri serve a dare fiducia a quelli di oggi. Il lavoro ricevette il premio Gödel nel $2018$.
:::

## Le dimostrazioni {#dimostrazione}

**Il conto dei segreti compatibili.** Fissiamo un segreto sbagliato $\vect s'\ne\vect s$. Per $q$ primo la differenza $\vect a_i\cdot(\vect s-\vect s')$ è un numero uniforme modulo $q$, perché almeno una componente di $\vect s-\vect s'$ è invertibile e il coefficiente corrispondente è a sorte. Quindi lo scarto $b_i-\vect a_i\cdot\vect s'$ è uniforme, e cade fra $-\eta$ e $\eta$ con probabilità $\tfrac{2\eta+1}q$. Le $m$ equazioni sono indipendenti, e i segreti sbagliati sono $q^n-1$. $\square$

**Gli errori dopo un'eliminazione.** Da $\vect a_1$ e $\vect a_2$ si elimina la prima incognita con il moltiplicatore $k=a_{21}a_{11}^{-1}$: l'errore diventa $e_2-k\,e_1$. Il numero $k$ è uniforme modulo $q$. Se $e_1=\pm1$ anche $k\,e_1$ è uniforme: una sola sottrazione basta a cancellare ogni notizia, salvo quando $e_1=0$. $\square$

**Il reticolo.** La somma di due punti della forma $A\vect x+q\vect z$, con $\vect x$ e $\vect z$ interi, ha la stessa forma, e così l'opposto di uno di essi: sono le combinazioni intere delle colonne di $A$ e dei vettori $q\,\vect u_i$, con $\vect u_i$ i vettori della base canonica. Il vettore $\vect b$ dista $|\vect e|$ dal punto $A\vect s+q\vect z$ giusto. $\square$

## Esempi svolti {#esempi}

::: esempio Le tre equazioni iniziali
Il segreto è $(5,12)$. Controlla le tre equazioni, e risolvi le prime due come se fossero esatte.

**Gli scarti.** $12\cdot5+5\cdot12=120\equiv1$, scritto $2$: errore $+1$. $14\cdot5+10\cdot12=190\equiv3$: errore $0$. $13\cdot5+12=77\equiv9$, scritto $8$: errore $-1$.

**La soluzione esatta.** $12x+5y=2$ e $14x+10y=3$ danno $(12,9)$: infatti $144+45=189\equiv2$ e $168+90=258\equiv3$.

**La lettura.** Un errore di un'unità in una sola equazione ha spostato la risposta da $(5,12)$ a $(12,9)$. Nessuna delle due cifre si è salvata.
:::

::: esempio Ultimo candidato
Con le tre equazioni restano compatibili $(5,12)$ e $(0,7)$. La quarta è $7x+14y\approx15$. Chi resta?

**Il primo.** $35+168=203\equiv16$: scarto $-1$. Passa.

**Il secondo.** $98\equiv13$: scarto $+2$. Cade.
:::

::: esempio Equazioni per un sistema reale
Con $q=3329$, $n=512$ ed errori fra $-3$ e $3$, quante equazioni determinano il segreto?

**Il conto.** $m>512\cdot\tfrac{\ln3329}{\ln(3329/7)}=512\cdot\tfrac{8{,}110}{6{,}164}=673{,}6$.

**La lettura.** Un cifrario ne pubblica $512$ o poche più, e già così un solo segreto è davvero plausibile. La protezione è tutta nel costo del calcolo.
:::

```python Eliminazione di Gauss con e senza errori
import numpy as np

q = 3329

def risolvi(A, b):
    """Eliminazione di Gauss modulo q; None se la tabella è degenere."""
    A, b = A.copy(), b.copy()
    for c in range(len(b)):
        p = next((r for r in range(c, len(b)) if A[r, c] % q), None)
        if p is None:
            return None
        A[[c, p]], b[[c, p]] = A[[p, c]], b[[p, c]]
        k = pow(int(A[c, c]), -1, q)
        A[c], b[c] = A[c] * k % q, b[c] * k % q
        for r in range(len(b)):
            if r != c:
                b[r] = (b[r] - A[r, c] * b[c]) % q
                A[r] = (A[r] - A[r, c] * A[c]) % q
    return b

rng = np.random.default_rng(1)
print("incognite   cifre giuste: senza errori   con errori fra -3 e 3")
for n in (1, 2, 4, 8, 16, 32):
    giuste = np.zeros(2)
    for _ in range(200):
        A, s = rng.integers(0, q, (n, n)), rng.integers(0, q, n)
        e = rng.integers(0, 2, (n, 3)).sum(1) - rng.integers(0, 2, (n, 3)).sum(1)
        for j, b in enumerate((A @ s % q, (A @ s + e) % q)):
            x = risolvi(A, b)
            if x is not None:
                giuste[j] += (x == s).mean() / 2
    print(f"{n:6} {giuste[0]:25.0f}% {giuste[1]:22.1f}%")
>>> uscita
incognite   cifre giuste: senza errori   con errori fra -3 e 3
     1                       100%                   35.0%
     2                       100%                    9.0%
     4                       100%                    0.5%
     8                       100%                    0.0%
    16                       100%                    0.0%
    32                       100%                    0.0%
```

Con una sola incognita ci si salva quando l'errore è zero, una volta su tre. Da quattro in su il metodo è cieco.

## Gli errori tipici {#errori}

::: errore Media di molte equazioni
Nei problemi di [regressione](unit:regressione-1) gli errori si smorzano raccogliendo più dati e minimizzando la somma dei quadrati. Modulo $q$ la strada è chiusa: una differenza di $16$ e una di $-1$ sono la stessa cosa, la somma dei quadrati ha minimi ovunque, e scendere lungo la pendenza non porta a nulla.
:::

::: errore Errori più grandi per più sicurezza
Errori ampi rendono il problema più duro, e oltre un certo limite anche insolubile per chi possiede il segreto: $b$ diventa un numero qualunque. Il cifrario vive in un corridoio, che la [prossima lezione](unit:crittografia-su-reticoli-3) misura.
:::

::: errore Sicurezza attribuita alla casualità di A
La tabella $A$ è pubblica, e chiunque può vederla. Deve essere scelta **senza trucchi**: qualcuno potrebbe costruirla insieme a una base corta del suo reticolo, e leggere tutto. Per questo nei sistemi reali $A$ si ricava da un breve seme, con una funzione che chiunque può ricalcolare.
:::

## Esercizi {#esercizi}

::: esercizio Controllo di due candidati [base]
Modulo $17$, con errori fra $-1$ e $1$: $3x+8y\approx4$, $11x+2y\approx9$, $6x+5y\approx12$. Quale fra $(2,4)$ e $(5,3)$ è compatibile?
>>> soluzione
**Il primo.** $6+32=38\equiv4$, scarto $0$; $22+8=30\equiv13$, scarto $-4$: cade.
---
**Il secondo.** $15+24=39\equiv5$, $55+6=61\equiv10$, $30+15=45\equiv11$: scarti $-1$, $-1$, $+1$. È compatibile.
:::

::: esercizio Numero di equazioni [base]
Con $q=97$, $n=4$ ed errori fra $-2$ e $2$, quante equazioni servono perché il segreto sia unico, in media? Quanti segreti bisognerebbe provare a forza?
>>> soluzione
**Le equazioni.** $m>4\cdot\tfrac{\ln97}{\ln19{,}4}=4\cdot\tfrac{4{,}575}{2{,}965}=6{,}2$: sette.
---
**I segreti.** $97^4\approx8{,}9\cdot10^7$: pochi secondi. Con $n=40$ sarebbero $10^{79}$.
:::

::: esercizio Somme e prodotti di errori [medio]
Ogni errore vale $-1$, $0$ o $1$ con probabilità $\tfrac14,\tfrac12,\tfrac14$. Quanto vale tipicamente la somma di cento errori? E il prodotto di un errore per un numero a caso modulo $3329$? Quale operazione può fare chi cifra?
>>> soluzione
**La somma.** La varianza di ciascuno è $\tfrac12$, quella della somma $50$: circa $7$, in un senso o nell'altro.
---
**Il prodotto.** Uniforme su tutto il quadrante, appena l'errore è diverso da zero.
---
**La regola.** Sommare equazioni è innocuo, moltiplicarle per numeri grandi è rovinoso. Il cifrario userà soltanto somme; chi attacca è costretto ai prodotti.
:::

::: esercizio Segreto sostituito dagli errori [medio]
Siano $A_0$ e $\vect b_0$ le prime $n$ equazioni, con $A_0$ invertibile. Mostra che le altre si possono riscrivere con $\vect e_0$ come incognita al posto di $\vect s$. Che vantaggio dà?
>>> soluzione
**La sostituzione.** $\vect s=A_0^{-1}(\vect b_0-\vect e_0)$. Un'altra equazione $b=\vect a\cdot\vect s+e$ diventa $b-\vect a A_0^{-1}\vect b_0=-\vect aA_0^{-1}\vect e_0+e$.
---
**La forma.** È di nuovo un'equazione con errori: coefficienti $-\vect aA_0^{-1}$, ancora casuali, e segreto $\vect e_0$.
---
**Il vantaggio.** Il nuovo segreto è **piccolo**. Scegliere segreti piccoli fin dall'inizio lascia il problema duro quanto prima, e permette chiavi più corte: i cifrari reali fanno così.
:::

::: esercizio Dalla decisione alla ricerca [avanzato]
Un oracolo distingue le coppie con errori dalle coppie casuali, con $q$ primo e non troppo grande. Usalo per trovare la prima componente $s_1$ del segreto.
>>> soluzione
**Il tentativo.** Si suppone $s_1=k$. A ogni coppia $(\vect a,b)$ si aggiunge un numero a caso $r$: la prima componente di $\vect a$ diventa $a_1+r$, e $b$ diventa $b+r\,k$.
---
**Se $k$ è giusto.** $b+rk=(\vect a+r\vect u_1)\cdot\vect s+e$: le coppie nuove hanno la stessa forma, e l'oracolo le riconosce.
---
**Se $k$ è sbagliato.** Resta un termine $r(k-s_1)$, uniforme perché $k-s_1$ è invertibile: le coppie sono casuali, e l'oracolo lo dice. Bastano al più $q$ tentativi per componente. Distinguere è difficile quanto trovare. $\square$
:::

## Hai capito? {#domande}

::: domanda Origine della difficoltà
Perché il metodo di Gauss fallisce con errori di un'unità?
( ) I calcolatori arrotondano i numeri interi. | I calcoli modulo $q$ sono esatti.
(x) Eliminare un'incognita moltiplica l'errore per numeri grandi, e modulo $q$ diventa uniforme. | Un solo passo cancella quasi ogni notizia.
( ) Le equazioni con errori sono incompatibili fra loro. | Un segreto compatibile c'è sempre, quello vero.
:::

::: domanda Informazione e calcolo
Ottocento equazioni determinano un solo segreto di $512$ componenti. Che cosa si conclude?
( ) Le equazioni sono troppe, e il cifrario è insicuro. | Il costo degli attacchi noti resta enorme.
( ) Il segreto è quindi pubblico. | Nessuno sa trovarlo in tempo utile.
(x) L'informazione c'è tutta, e la protezione sta nel costo del calcolo. | È la differenza rispetto al cifrario a uso unico.
:::

::: domanda Senso della riduzione di Regev
Che cosa garantisce il teorema sul caso peggiore?
( ) Serve una macchina quantistica per cifrare. | Compare soltanto nella dimostrazione.
(x) Scegliere esemplari a sorte dà problemi difficili quanto i reticoli peggiori. | Mancano chiavi deboli dovute alla cattiva sorte.
( ) Nessun algoritmo risolverà mai i reticoli. | Il teorema collega due problemi, senza dire quanto siano difficili.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'apprendimento con errori chiede di trovare $\vect s$ da $\vect b=A\vect s+\vect e\pmod q$, con $\vect e$ piccolo e ignoto.
- Poche equazioni più delle incognite determinano il segreto; nessuno sa calcolarlo in grande.
- Eliminare incognite moltiplica gli errori e li rende uniformi; sommare equazioni li lascia piccoli.
- È un problema del punto più vicino in un reticolo dato da una base cattiva.
- Esemplari a sorte sono difficili quanto i reticoli peggiori.
:::

**Prima di questa lezione**: [Reticoli e basi](unit:crittografia-su-reticoli-1); [Aritmetica delle classi di resto](unit:aritmetica-modulare-1).

**Dopo questa lezione**: [Cifrario di Regev](unit:crittografia-su-reticoli-3).

**Per approfondire**: O. Regev, «On lattices, learning with errors, random linear codes, and cryptography», *Journal of the ACM*, 2009; O. Regev, «The learning with errors problem», *IEEE Conference on Computational Complexity*, 2010; C. Peikert, «A decade of lattice cryptography», *Foundations and Trends in Theoretical Computer Science*, 2016.
