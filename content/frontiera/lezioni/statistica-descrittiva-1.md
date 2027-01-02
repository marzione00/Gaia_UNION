---
unit: statistica-descrittiva-1
titolo: Indici di posizione e di dispersione
sottotitolo: Media, mediana e dispersione: che cosa resta di molti dati
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Medie uguali e distribuzioni diverse
Un ufficio ha tre sportelli. In ognuno l'attesa media è di dieci minuti, e il cartello all'ingresso lo dichiara con orgoglio. Allo sportello A si aspetta quasi sempre dieci minuti. Allo sportello B metà delle persone esce entro cinque, e qualcuno resta quasi un'ora. Allo sportello C l'attesa è brevissima oppure lunga, mai intermedia. Quale scegli, e che cosa manca al cartello?
:::

Un elenco di dati contiene tutto e non mostra nulla. Riassumerlo significa scegliere poche cifre che conservino ciò che serve e lascino andare il resto. La scelta ha sempre un prezzo, e la prima abilità di chi lavora con i dati è sapere che cosa ha perso per strada.

## L'idea in parole {#idea}

::: idea Dove stanno, e quanto si allargano
Due domande bastano per cominciare. **Dove sta il centro?** La media risponde con il punto di equilibrio, la mediana con chi si trova a metà della fila. **Quanto si allontanano i dati dal centro?** Se poco, il centro parla per tutti. Se molto, il centro descrive una persona che forse nessuno ha mai incontrato.
:::

Immagina un'asta graduata senza peso, con un sassolino per ogni dato appoggiato al suo valore. La media è il punto in cui l'asta sta in equilibrio su un dito. Un sassolino solo, molto lontano, basta a spostare il dito, come una persona leggera seduta in fondo all'altalena. La mediana conta i sassolini da una parte e dall'altra, senza badare alle distanze.

L'analogia ha due limiti.

- L'asta suggerisce che il centro sia un luogo dove si trovano dei dati. Nello sportello C il punto di equilibrio cade nel vuoto.
- I sassolini sono tutti uguali. Nei dati veri alcuni valori rappresentano più persone di altri, e vanno pesati.

## L'esperimento guidato {#esperimento}

::: previsione Sensibilità della media ai valori estremi
In un bar ci sono nove persone con un reddito annuo fra ventimila e quarantamila euro. Entra qualcuno che ne guadagna dieci milioni. Che cosa succede alla media e alla mediana dei redditi?
( ) Salgono entrambe di molto.
(x) La media supera il milione, la mediana si sposta appena.
( ) La media si sposta appena, la mediana supera il milione.
( ) Restano quasi ferme entrambe: è una persona sola.
>>> esito
La somma cresce di dieci milioni e si divide per dieci: la media passa da circa trentamila a più di un milione, un reddito che nel bar nessuno ha. La mediana avanza di mezzo posto nella fila. Per questo i redditi di un paese si raccontano di solito con la mediana.
:::

::: laboratorio dati
{"vista":"punti","x":[0,60],"passo":1,"unita":"min","scelte":[{"nome":"Sportello A","valori":[8,9,9,10,10,10,10,11,11,12]},{"nome":"Sportello B","valori":[2,2,3,4,5,5,6,8,15,50]},{"nome":"Sportello C","valori":[1,2,3,4,5,15,16,17,18,19]}]}
---
Passa da uno sportello all'altro e controlla che la media resti dieci. Poi, nello sportello B, porta il dato più grande da $50$ a $20$: quali numeri cambiano, e quali restano fermi? Tocca il disegno per aggiungere o togliere un'attesa.
:::

Spostando un solo valore la media scende da $10$ a $7$ e la deviazione standard si riduce a meno della metà, mentre la mediana e i quartili restano dove erano. I tre sportelli hanno la stessa media e sono tre esperienze diverse: uno prevedibile, uno quasi sempre rapido con qualche disastro, uno che lancia una moneta.

## Il formalismo {#formalismo}

::: definizione Media e mediana
Dati $x_1,\dots,x_n$, la **media** è $\bar x=\dfrac1n\sum_{i=1}^nx_i$. La **mediana** è il valore centrale dei dati in ordine crescente; con $n$ pari si prende la media dei due valori centrali.
:::

::: definizione Varianza e deviazione standard
Lo **scarto** di un dato è $x_i-\bar x$. La **varianza** è $s^2=\dfrac1{n-1}\sum_i(x_i-\bar x)^2$, e la **deviazione standard** è $s=\sqrt{s^2}$, che ha la stessa unità dei dati.
:::

Il quadrato serve a due cose: toglie i segni, altrimenti gli scarti sommati darebbero sempre zero, e fa pesare di più quelli grandi. La divisione per $n-1$ invece che per $n$ corregge un piccolo errore sistematico, spiegato nella stazione sulla stima; con molti dati la differenza è trascurabile.

::: lettura L'asta in equilibrio
{"w":432,"h":190,"items":[{"t":"rect","p":[20,114,392,7],"c":"body","r":3},{"t":"circle","p":[38.8,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[38.8,93,6.5],"c":"force","parte":"x"},{"t":"circle","p":[46.2,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[53.6,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[61.0,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[61.0,93,6.5],"c":"force","parte":"x"},{"t":"circle","p":[68.4,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[83.2,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[135.0,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[394.0,107,6.5],"c":"force2","parte":"x"},{"t":"line","p":[24.0,124.0,24.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[24.0,148.0],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[98.0,124.0,98.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[98.0,148.0],"s":"10","size":13.5,"c":"muted"},{"t":"line","p":[172.0,124.0,172.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[172.0,148.0],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[246.0,124.0,246.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[246.0,148.0],"s":"30","size":13.5,"c":"muted"},{"t":"line","p":[320.0,124.0,320.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[320.0,148.0],"s":"40","size":13.5,"c":"muted"},{"t":"line","p":[394.0,124.0,394.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[394.0,148.0],"s":"50","size":13.5,"c":"muted"},{"t":"poly","pts":[[98.0,152],[85.0,176],[111.0,176]],"close":true,"fill":true,"c":"accent","parte":"m"},{"t":"text","p":[120.0,172],"s":"media 10","size":16,"c":"accent","a":"start","parte":"m"},{"t":"line","p":[61.0,40,61.0,120],"c":"force3","w":2.6,"dash":true,"parte":"d"},{"t":"text","p":[69.0,46],"s":"mediana 5","size":16,"c":"force3","a":"start","parte":"d"}]}
---
$$\parte{m}{\bar x}=\frac{\parte{x}{2+2+3+4+5+5+6+8+15+50}}{10}=\parte{m}{10}\qquad\parte{d}{\text{mediana}=5}$$

[x] $x_1,\dots,x_{10}$ : le attese allo sportello B, un pallino per persona
[m] $\bar x$ : il punto di equilibrio, tirato a destra dal dato lontano
[d] $\text{mediana}$ : cinque persone da una parte e cinque dall'altra
:::

| | Che cosa minimizza | Quanto può spostarla un dato solo | Quando conviene |
|---|---|---|---|
| media | la somma dei quadrati degli scarti | quanto si vuole | conta il totale: costi, consumi, energia |
| mediana | la somma delle distanze | al massimo fino al dato vicino | conta il caso tipico: redditi, attese, prezzi |

La media ha un vantaggio che la mediana le invidia: conosciute le medie e le numerosità di due gruppi, si ottiene subito quella del gruppo unito, $\bar x=\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$. Con le mediane bisogna tornare ai dati.

::: approfondimento Adolphe Quetelet e l'uomo medio
Nel $1835$ l'astronomo belga Adolphe Quetelet applicò alle persone gli strumenti nati per le misure del cielo. Raccolse altezze, pesi, matrimoni, crimini, e propose l'«uomo medio», in cui vedeva il modello di cui ogni individuo sarebbe una copia imperfetta. L'idea ebbe un successo enorme e lasciò un equivoco. Per le misure di una stella la media avvicina un valore che esiste davvero. Per le altezze di un popolo la media descrive il popolo, e la varietà attorno a essa è il fenomeno da capire.
:::

## Le dimostrazioni {#dimostrazione}

**La media rende minima la somma dei quadrati.** Per ogni $c$ si scrive $x_i-c=(x_i-\bar x)+(\bar x-c)$. Elevando al quadrato e sommando, il doppio prodotto contiene $\sum_i(x_i-\bar x)=0$ e sparisce:

$$\sum_i(x_i-c)^2=\sum_i(x_i-\bar x)^2+n(\bar x-c)^2.$$

Il secondo termine è positivo per ogni $c\ne\bar x$. $\square$

**La mediana rende minima la somma delle distanze.** Sposta $c$ verso destra di un tratto piccolo $h$. Le distanze dai dati a sinistra crescono di $h$, quelle dai dati a destra diminuiscono di $h$. La somma cala finché a destra restano più dati che a sinistra, e smette di calare quando le due parti sono pari. $\square$

**Media e mediana sono vicine quanto lo consente la dispersione.** Sia $m$ la mediana e sia $\sigma^2=\tfrac1n\sum_i(x_i-\bar x)^2$. Allora

$$|\bar x-m|\le\frac1n\sum_i|x_i-m|\le\frac1n\sum_i|x_i-\bar x|\le\sigma.$$

Il primo passo dice che il valore assoluto di una media non supera la media dei valori assoluti, il secondo usa il punto precedente, il terzo la disuguaglianza fra media e media dei quadrati. $\square$

## Esempi svolti {#esempi}

::: esempio Indici di posizione e dispersione a confronto
Le attese allo sportello A sono $8,9,9,10,10,10,10,11,11,12$; allo sportello C sono $1,2,3,4,5,15,16,17,18,19$. Calcolare media, mediana e deviazione standard.

**Le medie.** Le somme valgono $100$ in entrambi i casi: $\bar x=10$.

**Le mediane.** In A i due valori centrali sono $10$ e $10$. In C sono $5$ e $15$, e la loro media è $10$: un'attesa che nessuno ha fatto.

**Le deviazioni.** In A i quadrati degli scarti sommano a $4+1+1+0+0+0+0+1+1+4=12$, quindi $s=\sqrt{12/9}\approx 1{,}15$. In C sommano a $2(81+64+49+36+25)=510$, quindi $s=\sqrt{510/9}\approx 7{,}53$.

**La lettura.** Media e mediana sono identiche nei due sportelli. Li distingue soltanto la dispersione, e la doppia gobba di C si vede unicamente disegnando i dati.
:::

::: esempio Media ponderata
Un corso ha due classi. La prima, $30$ studenti, ha media $24$; la seconda, $10$ studenti, ha media $28$. Qual è la media del corso?

**La tentazione.** $\tfrac{24+28}2=26$ tratta i due gruppi come se fossero uguali.

**Il conto.** I punti totali sono $30\cdot 24+10\cdot 28=1000$, divisi fra $40$ studenti: $25$.

**La lettura.** La media del totale sta fra le medie dei gruppi, più vicina a quella del gruppo grande.
:::

Il programma riassume i tre sportelli con la libreria `statistics` di Python. La funzione `stdev` divide per $n-1$.

```python Tre sportelli a confronto
from statistics import mean, median, stdev

attese = {
    "A": [8, 9, 9, 10, 10, 10, 10, 11, 11, 12],
    "B": [2, 2, 3, 4, 5, 5, 6, 8, 15, 50],
    "C": [1, 2, 3, 4, 5, 15, 16, 17, 18, 19],
}
for nome, v in attese.items():
    brevi = sum(x <= 5 for x in v)
    print(nome, f"{mean(v):5.1f} {median(v):5.1f} {stdev(v):6.2f}", brevi)
>>> uscita
A  10.0  10.0   1.15 0
B  10.0   5.0  14.56 6
C  10.0  10.0   7.53 5
```

Le colonne sono media, mediana, deviazione standard e numero di attese entro cinque minuti. La prima è uguale per tutti; ognuna delle altre racconta una differenza.

## Gli errori tipici {#errori}

::: errore Media confusa con valore tipico
Allo sportello B otto persone su dieci aspettano meno della media. Con dati molto asimmetrici la maggioranza sta da una parte sola, e la media descrive il totale diviso in parti uguali.
:::

::: errore Media delle medie di gruppo
Se i gruppi hanno numerosità diverse bisogna pesare. Lo stesso vale per le percentuali: il $50\%$ di due e il $10\%$ di mille non danno il $30\%$ di qualcosa.
:::

::: errore Posizione priva di dispersione
Un fiume profondo in media un metro può annegare chi lo attraversa. Accanto a ogni centro va scritto quanto i dati se ne allontanano, e con quale misura.
:::

## Esercizi {#esercizi}

::: esercizio Indici di cinque temperature [base]
Le temperature di cinque giorni sono $18,21,19,25,17$ gradi. Calcola media, mediana e deviazione standard.
>>> soluzione
**La media.** La somma è $100$, quindi $\bar x=20$.
---
**La mediana.** In ordine: $17,18,19,21,25$. Al centro c'è $19$.
---
**La deviazione.** I quadrati degli scarti sono $4,1,1,25,9$, in tutto $40$. $s=\sqrt{40/4}\approx 3{,}16$ gradi.
:::

::: esercizio Ricostruzione di un dato dalla media [base]
Sei misure hanno media $12$. Cinque di esse sono $10,11,12,12,14$. Quanto vale la sesta? La mediana cambia aggiungendola alle altre cinque?
>>> soluzione
**La sesta.** Il totale deve essere $72$, e le cinque note sommano a $59$: manca $13$.
---
**La mediana.** Con cinque dati è $12$. Con $10,11,12,12,13,14$ i due centrali sono $12$ e $12$: resta $12$.
:::

::: esercizio Trasformazione lineare degli indici [medio]
Una serie di temperature ha media $20\,^\circ\mathrm C$ e deviazione $5\,^\circ\mathrm C$. In gradi Fahrenheit $y=1{,}8\,x+32$. Quanto valgono media, deviazione e varianza della serie convertita?
>>> soluzione
**La media.** Segue la stessa formula: $1{,}8\cdot 20+32=68\,^\circ\mathrm F$.
---
**La deviazione.** Aggiungere $32$ sposta dati e media insieme e lascia fermi gli scarti; moltiplicare per $1{,}8$ li allunga: $9\,^\circ\mathrm F$.
---
**La varianza.** $9^2=81$, cioè $1{,}8^2=3{,}24$ volte i $25$ gradi quadrati di partenza.
:::

::: esercizio Aggiornamento progressivo della media [medio]
Un contatore conosce soltanto quante misure ha visto, $n$, e la loro media $\bar x_n$. Arriva $x_{n+1}$. Scrivi la nuova media senza rileggere i dati, e applicala: dopo nove misure di media $10$ arriva $20$.
>>> soluzione
**La formula.** $\bar x_{n+1}=\dfrac{n\bar x_n+x_{n+1}}{n+1}=\bar x_n+\dfrac{x_{n+1}-\bar x_n}{n+1}$.
---
**L'applicazione.** $10+\tfrac{20-10}{10}=11$.
---
**La lettura.** La media si sposta verso il nuovo dato di una frazione $\tfrac1{n+1}$ della distanza: più dati ha visto, meno si lascia sorprendere. Con la mediana una regola simile manca, perché serve ricordare la fila.
:::

::: esercizio Disuguaglianza di Chebyshev per i dati [avanzato]
Sia $\sigma^2=\tfrac1n\sum_i(x_i-\bar x)^2$. Dimostra che la quota dei dati con $|x_i-\bar x|\ge k\sigma$ è al massimo $\tfrac1{k^2}$. Quanti dati dello sportello B stanno oltre due deviazioni?
>>> soluzione
**La disuguaglianza.** Siano $q$ i dati lontani. Nella somma dei quadrati essi contribuiscono almeno $q\,k^2\sigma^2$, quindi $n\sigma^2\ge q\,k^2\sigma^2$ e $\tfrac qn\le\tfrac1{k^2}$.
---
**Lo sportello B.** I quadrati degli scarti sommano a $1908$, quindi $\sigma=\sqrt{190{,}8}\approx 13{,}8$ e due deviazioni sono $27{,}6$. Soltanto $50$ è più lontano da $10$: un dato su dieci, entro il massimo consentito di $\tfrac14$.
---
**Il legame.** È la disuguaglianza di Chebyshev della stazione sui teoremi limite, applicata alla legge che dà a ogni dato lo stesso peso.
:::

## Hai capito? {#domande}

::: domanda Media e mediana in dati asimmetrici
In una città la media dei prezzi delle case è molto più alta della mediana. Che cosa suggerisce?
( ) Più della metà delle case costa più della media. | Accade l'opposto: più della metà costa meno della mediana, che è già sotto la media.
(x) Poche case costosissime alzano la media. | La mediana le conta come una casa qualunque, la media sente quanto costano.
( ) C'è un errore di calcolo: le due cifre dovrebbero coincidere. | Coincidono quando i dati sono simmetrici attorno al centro.
:::

::: domanda Effetto di una traslazione
Un'azienda aggiunge cento euro a ogni stipendio. Che cosa cambia?
(x) Media e mediana salgono di cento, la deviazione standard resta uguale. | Tutti i dati si spostano insieme, e le distanze fra loro restano quelle.
( ) Aumenta soltanto la media. | Si sposta della stessa quantità anche la mediana.
( ) La media e la deviazione standard aumentano di cento. | Gli scarti dalla media restano uguali, perché anche la media si sposta.
:::

::: domanda Scelta dell'indice da comunicare
Vuoi informare chi entra in un ufficio in cui le attese sono spesso brevi e a volte lunghissime. Quale frase è più utile?
( ) «Attesa massima: cinquanta minuti.» | Il massimo dipende da una persona sola, e crescerà continuando a osservare.
(x) «Metà delle persone esce entro cinque minuti, nove su dieci entro quindici.» | Dice il caso tipico e quanto può andare male.
( ) «Attesa media: dieci minuti.» | Quasi nessuno aspetterà dieci minuti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La media è il punto di equilibrio e sente ogni dato; la mediana divide la fila a metà e ignora le distanze.
- La deviazione standard misura la distanza tipica dalla media, nella stessa unità dei dati.
- Un centro senza la sua dispersione dice poco, e a volte inganna.
- Per unire gruppi diversi si pesano le medie con le numerosità.
:::

**Prima di questa lezione**: [Variabili aleatorie e valore atteso](unit:variabili-discrete-1), per il valore atteso di una variabile; [Proiezione ortogonale](unit:ortogonalita-e-minimi-quadrati-1), dove la media è una proiezione.

**Dopo questa lezione**: [Quantili, scarti, asimmetria](unit:statistica-descrittiva-2).

**Per approfondire**: D. Spiegelhalter, *L'arte della statistica*, i primi due capitoli; D. Freedman, R. Pisani e R. Purves, *Statistica*, i capitoli su media e deviazione standard.
