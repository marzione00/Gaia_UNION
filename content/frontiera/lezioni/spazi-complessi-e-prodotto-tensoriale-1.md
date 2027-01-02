---
unit: spazi-complessi-e-prodotto-tensoriale-1
titolo: Numeri complessi e prodotto tensoriale
sottotitolo: Numeri con una direzione, e il modo di descrivere due cose insieme
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Interferenza e sistemi composti
Due altoparlanti emettono la stessa nota. In un punto della stanza il suono è forte, un passo più in là quasi sparisce. Sommando soltanto due intensità positive questo è impossibile. Che tipo di numeri descrive un'onda? Seconda questione: due monete truccate si lanciano insieme. Quanti numeri servono per descrivere tutte le possibilità, e bastano sempre i due numeri delle singole monete?
:::

Le due questioni aprono le due porte che mancano per entrare nella fisica quantistica e nel calcolo quantistico. La prima chiede numeri con una grandezza e una direzione, che si possano rinforzare o cancellare: i **numeri complessi**. La seconda chiede come si costruisce lo spazio di un sistema formato da due parti: il **prodotto tensoriale**. L'algebra lineare vista finora resta valida quasi parola per parola.

## L'idea in parole {#idea}

::: idea Un numero complesso è una lancetta, due sistemi sono una tabella
Un numero complesso è una freccia nel piano, come la lancetta di un orologio. Sommare due numeri significa mettere le frecce in fila; moltiplicarli significa moltiplicare le lunghezze e sommare gli angoli. Due frecce lunghe uguali e opposte si annullano, e così due onde. Quando invece si uniscono due sistemi, le possibilità del primo si incrociano con quelle del secondo: si riempie una tabella, e i numeri delle caselle si moltiplicano se i due sistemi si ignorano.
:::

Un armadio con tre camicie e quattro paia di pantaloni contiene dodici abbinamenti. Se scelgo a caso, e la camicia non influenza i pantaloni, la probabilità di un abbinamento è il prodotto. Se invece ho gusti precisi, alcuni abbinamenti compaiono spesso e altri mai, e la tabella va compilata casella per casella.

L'analogia ha due limiti.

- Le probabilità degli abbinamenti sono numeri positivi. Nei sistemi quantistici le caselle contengono numeri complessi, che si possono cancellare a vicenda.
- Una lancetta gira a scatti e in un verso. Un numero complesso può avere qualunque angolo, e la sua lunghezza può cambiare.

## L'esperimento guidato {#esperimento}

::: previsione Distribuzione congiunta non fattorizzabile
Due monete danno questi risultati: testa-testa metà delle volte, croce-croce l'altra metà, gli altri due mai. Si può descrivere la tabella $\begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$ assegnando a ciascuna moneta le proprie probabilità e moltiplicando?
( ) Sì, con $\tfrac12$ e $\tfrac12$ per ciascuna.
( ) Sì, con monete truccate in modo adatto.
(x) No, nessuna scelta funziona.
( ) Dipende da chi lancia per primo.
>>> esito
Con probabilità $(p,1-p)$ e $(q,1-q)$ la casella testa-croce vale $p(1-q)$, e deve essere zero: quindi $p=0$ oppure $q=1$. Nel primo caso testa-testa vale zero, nel secondo croce-croce vale zero. In entrambi la tabella è diversa. Le due monete sono **correlate**, e la descrizione appartiene alla coppia.
:::

::: laboratorio circuiti
{"qubit":2,"porte":"RY(pi/3) 1; H 0","esempi":false,"strumenti":["ampiezze"]}
---
Due sistemi quantistici, uno per filo, con due possibilità ciascuno. Le quattro barre sono le quattro caselle della tabella. Avanza una porta alla volta e osserva come i numeri del primo si dividono fra le possibilità del secondo.
:::

Dopo la prima porta il filo in alto è descritto da circa $(0{,}87;\;0{,}5)$ e quello in basso da $(1;\,0)$: le quattro caselle sono $0{,}87;\,0;\,0{,}5;\,0$. Dopo la seconda il filo in basso diventa circa $(0{,}71;\;0{,}71)$, e ogni casella è il prodotto di un numero del primo e uno del secondo. In questo circuito i due fili si ignorano, e la tabella di quattro numeri si ricostruisce da due coppie. Aggiungendo una porta che li collega questa possibilità cade, come per le monete della previsione.

## Il formalismo {#formalismo}

::: definizione Numero complesso
Un **numero complesso** è $z=x+iy$, con $x,y$ reali e $i^2=-1$. Il suo **coniugato** è $\bar z=x-iy$, il **modulo** è $|z|=\sqrt{x^2+y^2}$, e $z\bar z=|z|^2$. L'insieme dei numeri complessi si indica con $\mathbb{C}$.
:::

Con la **formula di Eulero**, $e^{i\theta}=\cos\theta+i\sin\theta$, ogni numero diverso da zero si scrive $z=re^{i\theta}$, dove $r=|z|$ è la lunghezza della freccia e $\theta$ il suo angolo, detto **fase**. Il prodotto diventa trasparente: $r_1e^{i\theta_1}\cdot r_2e^{i\theta_2}=r_1r_2\,e^{i(\theta_1+\theta_2)}$. Moltiplicare per $e^{i\theta}$ significa ruotare di $\theta$, e moltiplicare per $i$ significa ruotare di $90°$.

Lo spazio $\mathbb{C}^n$ contiene le liste di $n$ numeri complessi. Somme, multipli, indipendenza, basi, matrici, determinanti e autovalori funzionano come in $\mathbb{R}^n$, con coefficienti complessi. Cambia soltanto il prodotto scalare, argomento della prossima lezione.

::: definizione Prodotto tensoriale di due vettori
Siano $\vect{a}=(a_1,\dots,a_m)$ e $\vect{b}=(b_1,\dots,b_n)$. Il **prodotto tensoriale** $\vect{a}\otimes\vect{b}$ è la lista degli $mn$ prodotti $a_ib_j$, in ordine: prima tutti quelli con $a_1$, poi quelli con $a_2$, e così via.
:::

::: lettura Due coppie, quattro caselle
{"w":400,"h":186,"items":[{"t":"rect","vuoto":true,"p":[150,14,84,32],"c":"force2","r":7,"parte":"b"},{"t":"text","p":[192.0,36],"s":"b₁","size":18,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[242,14,84,32],"c":"force2","r":7,"parte":"b"},{"t":"text","p":[284.0,36],"s":"b₂","size":18,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[62,58,70,38],"c":"force","r":7,"parte":"a"},{"t":"text","p":[97,83],"s":"a₁","size":18,"i":true,"c":"force","parte":"a"},{"t":"rect","vuoto":true,"p":[150,58,84,38],"c":"accent","r":5},{"t":"text","p":[192.0,83],"s":"a₁ b₁","size":17,"i":true,"c":"ax"},{"t":"text","p":[225,71],"s":"1","size":11,"c":"muted"},{"t":"rect","vuoto":true,"p":[242,58,84,38],"c":"accent","r":5},{"t":"text","p":[284.0,83],"s":"a₁ b₂","size":17,"i":true,"c":"ax"},{"t":"text","p":[317,71],"s":"2","size":11,"c":"muted"},{"t":"rect","vuoto":true,"p":[62,104,70,38],"c":"force","r":7,"parte":"a"},{"t":"text","p":[97,129],"s":"a₂","size":18,"i":true,"c":"force","parte":"a"},{"t":"rect","vuoto":true,"p":[150,104,84,38],"c":"accent","r":5},{"t":"text","p":[192.0,129],"s":"a₂ b₁","size":17,"i":true,"c":"ax"},{"t":"text","p":[225,117],"s":"3","size":11,"c":"muted"},{"t":"rect","vuoto":true,"p":[242,104,84,38],"c":"accent","r":5},{"t":"text","p":[284.0,129],"s":"a₂ b₂","size":17,"i":true,"c":"ax"},{"t":"text","p":[317,117],"s":"4","size":11,"c":"muted"},{"t":"text","p":[200,172],"s":"i numeri piccoli danno l’ordine nella lista","size":13.5,"c":"muted"}]}
---
$$\begin{pmatrix}\parte{a}{a_1}\\\parte{a}{a_2}\end{pmatrix}\otimes\begin{pmatrix}\parte{b}{b_1}\\\parte{b}{b_2}\end{pmatrix}=\begin{pmatrix}\parte{a}{a_1}\parte{b}{b_1}\\\parte{a}{a_1}\parte{b}{b_2}\\\parte{a}{a_2}\parte{b}{b_1}\\\parte{a}{a_2}\parte{b}{b_2}\end{pmatrix}$$

[a] $a_1,a_2$ : i numeri del primo sistema: ciascuno moltiplica un'intera copia del secondo
[b] $b_1,b_2$ : i numeri del secondo, che scorrono più in fretta
:::

Lo spazio di un sistema composto contiene tutti questi prodotti e anche le loro somme. La sua dimensione è il prodotto delle due.

| Due sistemi | Si uniscono i cataloghi | Si uniscono i sistemi |
|---|---|---|
| esempio | una freccia sul piano e un numero | una moneta e un dado |
| descrizione | si mette una lista dopo l'altra | si moltiplicano le possibilità |
| dimensione | $m+n$ | $m\cdot n$ |
| tre sistemi a due stati | $6$ | $8$ |
| cinquanta sistemi a due stati | $100$ | più di un milione di miliardi |

::: legge Criterio di separabilità
Un vettore $(c_{11},c_{12},c_{21},c_{22})$ è un prodotto $\vect{a}\otimes\vect{b}$ esattamente quando $c_{11}c_{22}=c_{12}c_{21}$. Un vettore di questo tipo si dice **separabile**.
:::

La condizione è un determinante nullo: la tabella $2\times 2$ dei $c_{ij}$ ha rango al massimo $1$.

::: approfondimento Origine e uso dei numeri complessi
I numeri complessi nacquero nel Cinquecento come artificio per risolvere equazioni di terzo grado, e per secoli furono chiamati immaginari con un certo sospetto. L'elettrotecnica li adottò perché una corrente alternata ha un'ampiezza e un ritardo, proprio come una freccia ha lunghezza e angolo. In questi casi sono una comodità: si potrebbe lavorare con seni e coseni. Nella meccanica quantistica hanno un ruolo più profondo. Gli stati di un sistema si descrivono con ampiezze complesse, le probabilità sono i quadrati dei moduli, e le fasi, invisibili quando si guarda un'ampiezza sola, decidono che cosa accade quando più ampiezze si sommano.
:::

## Le dimostrazioni {#dimostrazione}

**Il prodotto somma gli angoli.** $(\cos\alpha+i\sin\alpha)(\cos\beta+i\sin\beta)=(\cos\alpha\cos\beta-\sin\alpha\sin\beta)+i(\sin\alpha\cos\beta+\cos\alpha\sin\beta)$, per $i^2=-1$. Le due parentesi sono le formule di addizione: il risultato è $\cos(\alpha+\beta)+i\sin(\alpha+\beta)$. Le lunghezze $r_1$ e $r_2$ si moltiplicano a parte. $\square$

**La condizione per i prodotti.** Se $c_{ij}=a_ib_j$, allora $c_{11}c_{22}=a_1b_1a_2b_2=c_{12}c_{21}$.

Viceversa, supponiamo $c_{11}c_{22}=c_{12}c_{21}$. Se la tabella è tutta nulla basta prendere $\vect{a}=\vect{0}$. Altrimenti una riga è diversa da zero, diciamo la prima, $(c_{11},c_{12})$: la chiamiamo $\vect{b}$. Il determinante nullo dice che la seconda riga è un multiplo $k$ della prima, quindi $c_{2j}=kb_j$. Con $\vect{a}=(1,k)$ si ha $c_{ij}=a_ib_j$. Se è nulla la prima riga e diversa da zero la seconda, si prende $\vect{a}=(0,1)$ e $\vect{b}$ uguale alla seconda riga. $\square$

## Esempi svolti {#esempi}

::: esempio Somma di due onde sfasate
In un punto le due onde arrivano con ampiezza $1$ e una differenza di fase $\theta$. Quanto è forte il suono per $\theta=0°$, $90°$, $180°$?

**La somma.** $1+e^{i\theta}$, con intensità $|1+e^{i\theta}|^2=(1+\cos\theta)^2+\sin^2\theta=2+2\cos\theta$.

**I tre casi.** $4$, $2$, $0$. Una sola sorgente darebbe $1$: insieme possono dare quattro volte tanto, oppure silenzio.

**La lettura.** In media sui punti della stanza si trova $2$, la somma delle intensità. L'interferenza sposta l'energia da un posto all'altro, senza crearla.
:::

::: esempio Potenza in forma polare
Calcolare $(1+i)^8$.

**La forma polare.** $|1+i|=\sqrt2$ e l'angolo è $45°$: $1+i=\sqrt2\,e^{i\pi/4}$.

**La potenza.** $(\sqrt2)^8=16$ e $8\cdot45°=360°$: il risultato è $16$, un numero reale.

**Il controllo.** $(1+i)^2=2i$, $(2i)^2=-4$, $(-4)^2=16$.
:::

::: esempio Distribuzione congiunta di moneta e dado
La moneta ha probabilità $(0{,}6;\;0{,}4)$, il dado $(0{,}5;\;0{,}3;\;0{,}2)$. Scrivere la descrizione della coppia, se si ignorano.

**Il prodotto.** $(0{,}30;\;0{,}18;\;0{,}12;\;0{,}20;\;0{,}12;\;0{,}08)$: sei numeri, con somma $1$.

**Il ritorno.** Sommando i primi tre si ritrova $0{,}6$; sommando il primo e il quarto si ritrova $0{,}5$. Da una descrizione della coppia si ricavano sempre quelle delle parti, sommando sulle possibilità dell'altra.

**Il verso difficile.** Dalle parti alla coppia si passa soltanto sapendo che sono indipendenti. Le monete della previsione hanno parti $\left(\tfrac12,\tfrac12\right)$, identiche a quelle di due monete oneste e separate, e la coppia è tutt'altra cosa.
:::

## Gli errori tipici {#errori}

::: errore Somma dei moduli
$|z+w|$ è in generale minore di $|z|+|w|$. Con $z=1$ e $w=-1$ la somma è nulla, mentre i moduli danno $2$. La differenza è tutta l'interferenza.
:::

::: errore Somma delle dimensioni di due sistemi
Tre bit hanno $2\cdot2\cdot2=8$ configurazioni. Chi pensa a $6$ sta contando i cassetti, mentre servono le combinazioni di ciò che contengono.
:::

::: errore Ordine dei fattori nel prodotto tensoriale
$(1,2)\otimes(3,4)=(3,4,6,8)$ e $(3,4)\otimes(1,2)=(3,6,4,8)$. I numeri sono gli stessi e stanno in posti diversi: bisogna decidere all'inizio quale sistema viene per primo.
:::

## Esercizi {#esercizi}

::: esercizio Operazioni elementari fra numeri complessi [base]
Con $z=3+4i$ e $w=1-2i$ calcola $z+w$, $zw$, $|z|$ e $\tfrac zw$.
>>> soluzione
**Somma e modulo.** $4+2i$ e $\sqrt{9+16}=5$.
---
**Il prodotto.** $3-6i+4i-8i^2=11-2i$.
---
**Il quoziente.** Si moltiplica sopra e sotto per $\bar w=1+2i$: $\tfrac{(3+4i)(1+2i)}{5}=\tfrac{3+6i+4i-8}{5}=-1+2i$.
:::

::: esercizio Calcolo di un prodotto tensoriale [base]
Calcola $(2,-1)\otimes(1,0,3)$ e indica la dimensione.
>>> soluzione
**Il calcolo.** Due copie del secondo, moltiplicate per $2$ e per $-1$: $(2,0,6,-1,0,-3)$.
---
**La dimensione.** $2\cdot3=6$.
:::

::: esercizio Riconoscimento di vettori prodotto [medio]
Quali di questi vettori sono prodotti: $(2,4,3,6)$; $(1,1,1,-1)$; $(0,0,5,-5)$? Trova i fattori quando esistono.
>>> soluzione
**Il primo.** $2\cdot6=4\cdot3$: sì. $(2,3)\otimes(1,2)$.
---
**Il secondo.** $1\cdot(-1)=-1$ e $1\cdot1=1$: no.
---
**Il terzo.** $0=0$: sì. $(0,1)\otimes(5,-5)$.
:::

::: esercizio Radici quarte dell'unità [medio]
Trova i quattro numeri complessi con $z^4=1$ e calcola la loro somma. Che cosa cambia con $z^n=1$?
>>> soluzione
**Le soluzioni.** Lunghezza $1$, angolo che moltiplicato per $4$ dà un multiplo di $360°$: $1,\,i,\,-1,\,-i$.
---
**La somma.** $1+i-1-i=0$.
---
**In generale.** Con $\omega=e^{2\pi i/n}$ le soluzioni sono $1,\omega,\dots,\omega^{n-1}$, i vertici di un poligono regolare. La somma $S$ soddisfa $\omega S=S$, perché moltiplicare per $\omega$ le permuta, e con $\omega\neq1$ si ha $S=0$.
:::

::: esercizio Parametri dei vettori prodotto [avanzato]
Un vettore di $\mathbb{C}^4$ è descritto da quattro numeri complessi. Quanti numeri complessi liberi servono per descrivere un prodotto $\vect{a}\otimes\vect{b}$ con $\vect{a},\vect{b}$ in $\mathbb{C}^2$? E per $n$ sistemi a due stati?
>>> soluzione
**Il conto ingenuo.** Due per $\vect{a}$ e due per $\vect{b}$: quattro.
---
**La ridondanza.** $(c\,\vect{a})\otimes\left(\tfrac1c\vect{b}\right)$ è lo stesso vettore per ogni $c\neq0$. Un parametro è superfluo: ne restano tre.
---
**Il confronto.** Tre contro quattro: i prodotti sono una parte sottile dello spazio, individuata dall'equazione $c_{11}c_{22}=c_{12}c_{21}$.
---
**Con $n$ sistemi.** I prodotti hanno $2n-(n-1)=n+1$ parametri, lo spazio $2^n$. Con $n=10$ sono $11$ contro $1024$: quasi tutti gli stati di un sistema composto sono privi di una descrizione per parti.
:::

## Hai capito? {#domande}

::: domanda Invarianza del modulo per rotazione
Si moltiplica un numero complesso per $e^{i\theta}$. Che cosa cambia?
( ) La lunghezza della freccia. | $|e^{i\theta}|=\sqrt{\cos^2\theta+\sin^2\theta}=1$, quindi il modulo resta uguale.
(x) L'angolo della freccia. | La fase aumenta di $\theta$.
( ) Niente. | Accade soltanto quando $\theta$ è un multiplo di $360°$.
:::

::: domanda Dimensione di dieci sistemi uniti
Si uniscono dieci sistemi, ciascuno con tre stati. Che dimensione ha lo spazio complessivo?
( ) $30$ | È la somma, che vale quando si affiancano liste.
( ) $1000$ | Sarebbe $10^3$, cioè tre sistemi con dieci stati.
(x) $59\,049$ | $3^{10}$: ogni sistema triplica le combinazioni.
:::

::: domanda Marginali uguali e distribuzioni diverse
Due coppie di monete hanno le stesse probabilità per ogni singola moneta. Le due coppie si comportano allo stesso modo?
( ) Sì, perché le parti determinano l'insieme. | Le parti dicono soltanto le somme per righe e per colonne della tabella.
(x) Non necessariamente. | $\begin{pmatrix}\tfrac14&\tfrac14\\\tfrac14&\tfrac14\end{pmatrix}$ e $\begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$ hanno le stesse somme e contenuti diversi.
( ) No, mai. | Se in entrambe le coppie le monete si ignorano, le tabelle coincidono.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un numero complesso è una freccia: nel prodotto le lunghezze si moltiplicano e gli angoli si sommano.
- Le frecce possono cancellarsi: è l'interferenza.
- L'algebra lineare vale anche con coefficienti complessi.
- Unendo due sistemi le dimensioni si moltiplicano, e $\vect{a}\otimes\vect{b}$ contiene tutti i prodotti.
- Quasi tutti i vettori del sistema composto sfuggono ai prodotti; per due sistemi a due stati decide $c_{11}c_{22}=c_{12}c_{21}$.
:::

**Prima di questa lezione**: [Combinazioni lineari e indipendenza](unit:spazi-basi-e-dimensione-1) e [Applicazioni lineari e matrici](unit:applicazioni-lineari-1).

**Dopo questa lezione**: [Prodotto hermitiano e matrici unitarie](unit:spazi-complessi-e-prodotto-tensoriale-2).

**Per approfondire**: T. Needham, *Visual Complex Analysis*, il primo capitolo; R. Feynman, *QED: la strana teoria della luce e della materia*, dove le ampiezze sono raccontate come lancette.
