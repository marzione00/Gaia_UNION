---
unit: spazi-basi-e-dimensione-1
titolo: Combinazioni lineari e indipendenza
sottotitolo: Combinazioni di vettori, direzioni superflue e coordinate
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Sintesi additiva dei colori
Ogni punto di uno schermo contiene tre minuscole sorgenti: una rossa, una verde, una blu. Regolandone l'intensità si ottengono milioni di colori. Ne basterebbero due? Ne servirebbe una quarta? E se i due colori scelti per due sorgenti fossero quasi uguali, che cosa andrebbe perso?
:::

La domanda riguarda il numero di ingredienti indipendenti che bastano a produrre tutto il resto. Compare ovunque: quanti comandi servono a un drone per raggiungere ogni posizione, quante misure bastano a ricostruire un segnale, quante cifre servono per descrivere uno stato. L'algebra lineare le dà un nome, **dimensione**, e un metodo per calcolarla.

## L'idea in parole {#idea}

::: idea Ingredienti che nessun altro sa imitare
Un gruppo di vettori è una lista di ingredienti, e una combinazione è una ricetta. Se un ingrediente si ottiene mescolando gli altri, si può togliere senza perdere nessun piatto. Quando ogni ingrediente rimasto è insostituibile e la lista produce ancora tutto, si è trovata una base. Il numero dei suoi elementi è sempre lo stesso, qualunque strada si sia seguita per arrivarci.
:::

Una pianta di città con strade perpendicolari aiuta a vedere le coordinate. Per indicare un incrocio bastano due numeri: quanti isolati verso est, quanti verso nord. Una terza strada in diagonale può accorciare il cammino, e nessun incrocio nuovo diventa raggiungibile grazie a lei.

L'analogia ha due limiti.

- Le strade di una città permettono passi interi. Con i vettori si possono usare quantità qualsiasi, anche frazionarie e negative.
- Le strade perpendicolari sono comode, e l'angolo retto è un lusso: due direzioni qualsiasi, purché diverse, raggiungono comunque ogni punto del piano.

## L'esperimento guidato {#esperimento}

::: previsione Combinazione di vettori quasi paralleli
Si vuole raggiungere il punto $(3,2)$ combinando $\vect{b}_1=(1,1)$ e $\vect{b}_2=(1,\,0{,}9)$, due frecce che puntano quasi nella stessa direzione. Che cosa succede?
( ) È impossibile, perché le due frecce sono troppo simili.
( ) Bastano quantità piccole, più o meno $1{,}5$ e $1{,}5$.
(x) È possibile, con quantità grandi e di segno opposto.
( ) Ci sono infiniti modi.
>>> esito
Il sistema $x+y=3$, $x+0{,}9y=2$ dà $0{,}1y=1$, cioè $y=10$ e $x=-7$. Le due frecce sono indipendenti, quindi il piano è tutto raggiungibile e in un modo solo. La somiglianza si paga in un'altra moneta: servono quantità enormi che in gran parte si compensano, e un piccolo errore su una freccia sposta molto il risultato.
:::

::: laboratorio trasformazioni
{"vista":"base","matrice":[[2,-1],[1,1]],"vettore":[3,3]}
---
Le due frecce colorate sono la base, il punto è il bersaglio. Leggi quante copie di ciascuna servono. Poi cambia le frecce: cerca due direzioni che rendano intere le coordinate del bersaglio, e prova infine a metterle sulla stessa retta.
:::

Il punto del piano resta fermo mentre le frecce cambiano, e i due numeri che lo descrivono cambiano con loro. Con $\vect{b}_1=(2,1)$ e $\vect{b}_2=(-1,1)$ il punto $(3,3)$ si scrive $2\vect{b}_1+1\vect{b}_2$, quindi ha coordinate $2$ e $1$. Le coordinate appartengono alla coppia formata da punto e base: separate dalla base, sono due numeri senza significato.

Quando le due frecce finiscono sulla stessa retta il reticolo si schiaccia. I bersagli fuori dalla retta diventano irraggiungibili, quelli sulla retta si raggiungono in infiniti modi. È lo stesso bivio incontrato con i sistemi lineari, letto ora come una proprietà delle frecce.

## Il formalismo {#formalismo}

::: definizione Combinazione lineare e spazio generato
Una **combinazione lineare** di $\vect{v}_1,\dots,\vect{v}_k$ è un vettore della forma $c_1\vect{v}_1+\dots+c_k\vect{v}_k$, con $c_1,\dots,c_k$ numeri reali. L'insieme di tutte le combinazioni si chiama **spazio generato** e si scrive $\operatorname{span}(\vect{v}_1,\dots,\vect{v}_k)$.
:::

Nello spazio a tre dimensioni un vettore diverso da zero genera una retta per l'origine, due vettori con direzioni diverse un piano per l'origine, tre vettori che non stanno in uno stesso piano generano tutto.

::: definizione Dipendenza e indipendenza
I vettori $\vect{v}_1,\dots,\vect{v}_k$ sono **linearmente indipendenti** se l'unica combinazione che dà il vettore nullo ha tutti i coefficienti nulli. In caso contrario sono **linearmente dipendenti**.
:::

La definizione tratta tutti i vettori allo stesso modo, senza chiedere quale sia di troppo. Il legame con l'idea di ingrediente superfluo è una piccola legge, dimostrata più avanti.

::: legge Caratterizzazione della dipendenza
I vettori $\vect{v}_1,\dots,\vect{v}_k$, con $k\ge 2$, sono dipendenti esattamente quando almeno uno di loro è combinazione lineare degli altri.
:::

::: lettura Le coordinate rispetto a due frecce
{"w":440,"h":260,"items":[{"t":"line","p":[388.0,252.0,432.0,230.0],"c":"muted","w":1},{"t":"line","p":[70.0,252.0,8.0,190.0],"c":"muted","w":1},{"t":"line","p":[256.0,252.0,432.0,164.0],"c":"muted","w":1},{"t":"line","p":[202.0,252.0,44,94],"c":"muted","w":1},{"t":"line","p":[124.0,252.0,432.0,98.0],"c":"muted","w":1},{"t":"line","p":[334.0,252.0,132,50],"c":"muted","w":1},{"t":"line","p":[8.0,244.0,396,50],"c":"muted","w":1},{"t":"line","p":[432.0,218.0,222.0,8.0],"c":"muted","w":1},{"t":"line","p":[8.0,178.0,348.0,8.0],"c":"muted","w":1},{"t":"line","p":[432.0,86.0,354.0,8.0],"c":"muted","w":1},{"t":"line","p":[8.0,112.0,216.0,8.0],"c":"muted","w":1},{"t":"arrow","p":[176,226,264,182],"c":"force","w":3.4,"parte":"b"},{"t":"arrow","p":[264,182,352,138],"c":"force","w":3.4,"parte":"b"},{"t":"arrow","p":[352,138,308,94],"c":"force2","w":3.4,"parte":"c"},{"t":"arrow","p":[176,226,132,182],"c":"force2","w":2.2,"parte":"c"},{"t":"circle","p":[308,94,6.5],"c":"accent","parte":"v"},{"t":"circle","p":[176,226,4],"c":"ax"},{"t":"text","p":[232,228.0],"s":"b₁","size":19,"i":true,"c":"force","parte":"b"},{"t":"text","p":[320,184.0],"s":"b₁","size":19,"i":true,"c":"force","parte":"b"},{"t":"text","p":[352.0,110.0],"s":"b₂","size":19,"i":true,"c":"force2","parte":"c"},{"t":"text","p":[286,88],"s":"v","size":20,"i":true,"c":"accent","parte":"v"},{"t":"text","p":[172,248],"s":"0","size":15,"c":"muted"}]}
---
$$\parte{v}{\begin{pmatrix}3\\3\end{pmatrix}}=2\,\parte{b}{\begin{pmatrix}2\\1\end{pmatrix}}+1\,\parte{c}{\begin{pmatrix}-1\\1\end{pmatrix}}$$

[v] $\vect{v}$ : il punto da raggiungere
[b] $\vect{b}_1$ : la prima direzione: se ne usano due copie
[c] $\vect{b}_2$ : la seconda direzione: se ne usa una copia
:::

Per sapere se dei vettori di $\mathbb{R}^n$ sono indipendenti si mettono in colonna in una matrice e si riduce.

| Domanda sui vettori | Domanda sulla matrice $A$ delle colonne |
|---|---|
| $\vect{b}$ sta nello spazio generato? | $A\vect{x}=\vect{b}$ ha soluzione? |
| sono indipendenti? | ogni colonna ha un pivot? |
| generano tutto $\mathbb{R}^n$? | ogni riga ha un pivot? |

Ne segue subito un limite: più di $n$ vettori di $\mathbb{R}^n$ sono sempre dipendenti, perché una matrice con $n$ righe ha al massimo $n$ pivot, e qualche colonna ne resta priva.

::: approfondimento Metamerismo
La luce che arriva da un oggetto è una curva: un'intensità per ogni lunghezza d'onda, quindi un'infinità di numeri. L'occhio la riassume in tre, perché ha tre tipi di recettori sensibili al colore. Due luci fisicamente diverse che producono gli stessi tre numeri appaiono identiche: è il motivo per cui uno schermo con tre sorgenti può imitare un tramonto. La dimensione tre appartiene quindi all'osservatore, più che alla luce. Molti uccelli hanno quattro tipi di recettori, e ai loro occhi i nostri schermi mancherebbero di un ingrediente.
:::

## Le dimostrazioni {#dimostrazione}

**Dipendenti equivale ad avere un vettore di troppo.** Supponiamo che i vettori siano dipendenti: esiste una combinazione $c_1\vect{v}_1+\dots+c_k\vect{v}_k=\vect{0}$ con almeno un coefficiente diverso da zero, diciamo $c_j$. Portando gli altri termini a destra e dividendo per $c_j$ si ottiene $\vect{v}_j$ come combinazione dei rimanenti. La divisione è lecita proprio perché $c_j\neq 0$.

Viceversa, se $\vect{v}_j$ è combinazione degli altri, portandolo dalla loro parte si trova una combinazione che dà $\vect{0}$ e in cui $\vect{v}_j$ ha coefficiente $-1$. Quindi i vettori sono dipendenti. $\square$

**Con vettori indipendenti le coordinate sono uniche.** Supponiamo che $\vect{v}=c_1\vect{v}_1+\dots+c_k\vect{v}_k$ e anche $\vect{v}=d_1\vect{v}_1+\dots+d_k\vect{v}_k$. Sottraendo, $\vect{0}=(c_1-d_1)\vect{v}_1+\dots+(c_k-d_k)\vect{v}_k$. L'indipendenza obbliga ogni coefficiente a essere nullo, quindi $c_i=d_i$ per ogni $i$. $\square$

## Esempi svolti {#esempi}

::: esempio Verifica di indipendenza nello spazio
I vettori $(1,2,1)$, $(2,1,3)$, $(4,5,5)$ sono indipendenti?

**La riduzione.** Si mettono in colonna: $\begin{pmatrix}1&2&4\\2&1&5\\1&3&5\end{pmatrix}$. Con $R_2\leftarrow R_2-2R_1$ e $R_3\leftarrow R_3-R_1$ le righe diventano $(0,-3,-3)$ e $(0,1,1)$, e con $R_3\leftarrow R_3+\tfrac13R_2$ l'ultima si azzera.

**La relazione.** La terza colonna è senza pivot. Risalendo, $y=1$ e $x=4-2=2$: infatti $2(1,2,1)+(2,1,3)=(4,5,5)$.

**La lettura.** I tre vettori stanno in uno stesso piano, generato dai primi due. Il terzo si può togliere senza perdere nessun punto raggiungibile.
:::

::: esempio Aggiunta di una quarta sorgente
Su uno schermo il giallo $(1,1,0)$ si ottiene accendendo rosso $(1,0,0)$ e verde $(0,1,0)$ in parti uguali. Che cosa aggiunge una quarta sorgente gialla?

**L'algebra.** Il giallo è combinazione dei primi due: i quattro vettori sono dipendenti e lo spazio generato resta $\mathbb{R}^3$. Le ricette diventano infinite: $(1,1,0)$ si scrive $1R+1V$, oppure $1G$, oppure $\tfrac12R+\tfrac12V+\tfrac12G$.

**La realtà.** Le intensità vere hanno un minimo, zero, e un massimo. Con questi limiti la quarta sorgente può servire: raddoppia la luminosità massima del giallo. L'algebra lineare descrive le combinazioni possibili, e i vincoli fisici vanno aggiunti a parte.
:::

::: esempio Coordinate in una base assegnata
Scrivere $(7,1)$ come combinazione di $\vect{b}_1=(2,1)$ e $\vect{b}_2=(1,-2)$.

**Il sistema.** $2x+y=7$ e $x-2y=1$. Dalla seconda $x=1+2y$, e nella prima $2+5y=7$, quindi $y=1$ e $x=3$.

**Il controllo.** $3(2,1)+(1,-2)=(7,1)$. Rispetto a questa base il punto ha coordinate $(3,1)$.
:::

::: esempio Comandi ridondanti di un robot
Un robot con ruote speciali ha tre comandi di movimento: avanti $(0,1)$, di lato $(1,0)$, in diagonale $(1,1)$, ciascuno con una velocità positiva o negativa. Uno dei motori si guasta. Quali guasti lo lasciano capace di raggiungere ogni punto?

**Due a due.** Avanti e di lato generano il piano; avanti e diagonale anche, perché $(1,1)-(0,1)=(1,0)$; di lato e diagonale anche, per lo stesso motivo. Qualunque comando si rompa, gli altri due bastano.

**La lettura.** Il comando in più è superfluo per l'algebra e prezioso per l'affidabilità: tre vettori dipendenti nel piano, a due a due indipendenti, sopportano la perdita di uno qualsiasi. Con un secondo guasto il robot resta confinato su una retta.
:::

## Gli errori tipici {#errori}

::: errore Indipendenza verificata a coppie
Tre vettori possono avere direzioni tutte diverse ed essere dipendenti lo stesso, come $(1,0)$, $(0,1)$, $(1,1)$. L'indipendenza riguarda l'intero gruppo, e si controlla con una sola riduzione.
:::

::: errore Rimozione di un vettore indispensabile
Fra $(1,0,0)$, $(2,0,0)$, $(0,1,0)$ il terzo è insostituibile, benché il gruppo sia dipendente. Si può togliere uno dei primi due, a scelta.
:::

::: errore Vettore nullo e dipendenza
Un gruppo che contiene $\vect{0}$ è sempre dipendente: basta moltiplicarlo per $1$ e tutti gli altri per $0$.
:::

## Esercizi {#esercizi}

::: esercizio Appartenenza a uno spazio generato [base]
Il vettore $(1,4)$ sta nello spazio generato da $(2,1)$ e $(1,3)$? Con quali coefficienti?
>>> soluzione
**Il sistema.** $2x+y=1$, $x+3y=4$.
---
**La soluzione.** Da $y=1-2x$ si ha $x+3-6x=4$, quindi $x=-\tfrac15$ e $y=\tfrac75$.
---
**La risposta.** Sì, e i coefficienti sono unici, perché i due vettori hanno direzioni diverse.
:::

::: esercizio Dipendenza al variare di un parametro [base]
Per quale $k$ i vettori $(1,k)$ e $(k,9)$ sono dipendenti?
>>> soluzione
**La condizione.** Due vettori del piano sono dipendenti quando il determinante è nullo: $9-k^2=0$.
---
**I valori.** $k=3$ dà $(1,3)$ e $(3,9)$, il triplo; $k=-3$ dà $(1,-3)$ e $(-3,9)$, meno il triplo.
:::

::: esercizio Estrazione di un insieme indipendente [medio]
Quanti e quali dei vettori $(1,1,0)$, $(0,1,1)$, $(1,2,1)$, $(1,0,-1)$ bastano a generare lo stesso spazio?
>>> soluzione
**In colonna.** $\begin{pmatrix}1&0&1&1\\1&1&2&0\\0&1&1&-1\end{pmatrix}$. Con $R_2\leftarrow R_2-R_1$ la seconda riga è $(0,1,1,-1)$, uguale alla terza.
---
**I pivot.** Sono due, nelle prime due colonne: bastano $(1,1,0)$ e $(0,1,1)$.
---
**Le relazioni.** Il terzo è la loro somma, il quarto la differenza $(1,1,0)-(0,1,1)$. Tutti e quattro stanno nel piano $x-y+z=0$.
:::

::: esercizio Indipendenza di somma e differenza [medio]
I vettori $\vect{u},\vect{v}$ sono indipendenti. Lo sono anche $\vect{u}+\vect{v}$ e $\vect{u}-\vect{v}$? E $\vect{u}+\vect{v}$, $\vect{v}+\vect{w}$, $\vect{u}-\vect{w}$, se $\vect{u},\vect{v},\vect{w}$ sono indipendenti?
>>> soluzione
**La prima coppia.** Da $a(\vect{u}+\vect{v})+b(\vect{u}-\vect{v})=\vect{0}$ si ha $(a+b)\vect{u}+(a-b)\vect{v}=\vect{0}$, quindi $a+b=0$ e $a-b=0$. L'unica soluzione è $a=b=0$: sono indipendenti.
---
**La terna.** Sottraendo il secondo dal primo: $(\vect{u}+\vect{v})-(\vect{v}+\vect{w})=\vect{u}-\vect{w}$. Il terzo è combinazione dei primi due, quindi i tre sono dipendenti.
:::

::: esercizio Estensione di un insieme indipendente [avanzato]
$\vect{v}_1,\dots,\vect{v}_k$ sono indipendenti e $\vect{w}$ sta fuori dal loro spazio generato. Dimostra che $\vect{v}_1,\dots,\vect{v}_k,\vect{w}$ sono ancora indipendenti.
>>> soluzione
**L'ipotesi da esaminare.** Sia $c_1\vect{v}_1+\dots+c_k\vect{v}_k+d\,\vect{w}=\vect{0}$.
---
**Il coefficiente di $\vect{w}$.** Se $d\neq 0$ si potrebbe dividere per $d$ e scrivere $\vect{w}$ come combinazione dei $\vect{v}_i$, contro l'ipotesi. Quindi $d=0$.
---
**Gli altri.** Resta $c_1\vect{v}_1+\dots+c_k\vect{v}_k=\vect{0}$, e l'indipendenza di partenza dà $c_1=\dots=c_k=0$.
---
**Il senso.** È il modo di costruire una base: si aggiunge ogni volta un vettore che sta fuori, finché fuori non resta più niente.
:::

## Hai capito? {#domande}

::: domanda Dipendenza di quattro vettori nello spazio
Si scelgono quattro vettori qualsiasi di $\mathbb{R}^3$. Che cosa si può dire con certezza?
( ) Generano tutto $\mathbb{R}^3$. | Possono anche stare tutti su una retta: il numero da solo non basta.
(x) Sono dipendenti. | Una matrice con tre righe ha al massimo tre pivot, quindi almeno una delle quattro colonne ne è priva.
( ) Tre di loro sono indipendenti. | Dipende dalla scelta; con quattro vettori di un piano al massimo due sono indipendenti.
:::

::: domanda Conclusioni da una relazione lineare
Si sa che $2\vect{u}-3\vect{v}+0\vect{w}=\vect{0}$. Quale conclusione è corretta?
( ) $\vect{w}$ è combinazione degli altri due. | Il suo coefficiente è zero, quindi la relazione tace su $\vect{w}$.
( ) I tre vettori sono indipendenti. | Esiste una combinazione nulla con coefficienti diversi da zero: è la definizione di dipendenza.
(x) $\vect{u}$ è un multiplo di $\vect{v}$. | Si ricava $\vect{u}=\tfrac32\vect{v}$, dividendo per il coefficiente $2$.
:::

::: domanda Coordinate e cambiamento di frecce
Rispetto alle frecce $(1,0)$ e $(0,1)$ un punto ha coordinate $(4,2)$. Quali sono le sue coordinate rispetto a $(2,0)$ e $(0,2)$?
(x) $(2,1)$ | Le frecce sono lunghe il doppio, quindi ne serve la metà.
( ) $(8,4)$ | Raddoppiare le frecce dimezza le copie necessarie: le due cose vanno in verso opposto.
( ) $(4,2)$ | Il punto è lo stesso, le coordinate dipendono dalla base.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo spazio generato è l'insieme di tutto ciò che si ottiene combinando certi vettori.
- Vettori indipendenti: nessuno si ottiene dagli altri, e ogni combinazione si scrive in un solo modo.
- Per controllare, si mettono i vettori in colonna e si contano i pivot.
- In $\mathbb{R}^n$ più di $n$ vettori sono sempre dipendenti.
- Le coordinate hanno senso soltanto insieme alla base in cui sono scritte.
:::

**Prima di questa lezione**: [Riduzione a gradini, rango e parametri liberi](unit:sistemi-lineari-2).

**Dopo questa lezione**: [Spazi vettoriali, basi, dimensione](unit:spazi-basi-e-dimensione-2), dove le stesse idee valgono per polinomi, segnali e messaggi; [Reticoli e basi](unit:crittografia-su-reticoli-1), dove i coefficienti devono essere interi.

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, il capitolo sugli spazi vettoriali; S. Lang, *Algebra lineare*.
