---
unit: insiemi-e-relazioni-3
titolo: Cardinalità degli insiemi infiniti
sottotitolo: Confrontare insiemi infiniti con le frecce, e scoprire che hanno grandezze diverse
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Albergo di Hilbert
Un albergo ha una stanza per ogni numero naturale, $0,1,2,3,\dots$, e sono tutte occupate. Arriva un nuovo ospite. Si può sistemare senza mandare via nessuno? E se arriva una comitiva infinita?
:::

Con stanze finite la risposta è no. Qui basta chiedere a ciascuno di spostarsi nella stanza seguente: la $0$ si libera. Per la comitiva si chiede a chi sta nella stanza $n$ di passare nella $2n$, e si liberano tutte le dispari. L'esempio è di David Hilbert, e mostra che l'intuizione formata sugli insiemi finiti va lasciata alla porta. Serve una definizione di «avere lo stesso numero di elementi» che funzioni anche quando contare è impossibile.

## L'idea in parole {#idea}

::: idea Confrontare senza contare
In una sala da ballo, per sapere se i cavalieri sono tanti quanti le dame, basta guardare se le coppie si formano senza lasciare nessuno solo. Due insiemi hanno la stessa grandezza quando esiste una corrispondenza biunivoca fra loro. La definizione ignora i numeri, e perciò vale anche per insiemi infiniti.
:::

Con questa regola i numeri pari sono tanti quanti i naturali: $n\leftrightarrow 2n$ accoppia tutti. Una parte può essere grande quanto il tutto. Galileo lo notò nei *Discorsi* con i quadrati perfetti, e ne concluse che «maggiore» e «uguale» sono parole fuori luogo per l'infinito. Due secoli e mezzo dopo Georg Cantor le rimise al loro posto, e trovò infiniti che di coppie non ne vogliono sapere.

L'analogia ha due limiti.

- In sala da ballo un solo tentativo basta. Con insiemi infiniti un accoppiamento può lasciare qualcuno solo e un altro riuscire: conta che ne **esista** uno buono.
- Per dire che due insiemi hanno grandezze diverse bisogna escludere **tutti** gli accoppiamenti possibili. Serve un ragionamento, e Cantor ne trovò uno memorabile.

## L'esperimento guidato {#esperimento}

::: previsione Numerabilità dei razionali
Fra due numeri naturali vicini ci sono infinite frazioni. Le frazioni positive sono:
( ) Molte di più dei naturali.
(x) Tante quante i naturali.
( ) Impossibili da confrontare con i naturali.
( ) Infinite volte i naturali.
>>> esito
Si possono mettere in fila: prima quelle con numeratore più denominatore uguale a $2$, poi a $3$, poi a $4$, e così via. Ogni gruppo è finito, quindi ogni frazione ha il suo posto. «Infinite volte i naturali» è vero e lascia la grandezza com'è: un'infinità di comitive infinite entra nell'albergo.
:::

::: laboratorio relazioni
{"vista":"funzione","scelte":[{"nome":"n va in 2n","righe":["1000","0100","0010","0001"],"x":["0","1","2","3"],"y":["0","2","4","6"]},{"nome":"due elementi, quattro parti","righe":["0100","1000"],"x":["a","b"],"y":["∅","{a}","{b}","{a,b}"]},{"nome":"tre elementi, otto parti","righe":["01000000","00001000","00000010"],"x":["a","b","c"],"y":["∅","{a}","{b}","{c}","{a,b}","{a,c}","{b,c}","{a,b,c}"]}]}
---
Il primo esempio è l'inizio di un accoppiamento che continua all'infinito. Negli altri due a destra ci sono i sottoinsiemi dell'insieme di sinistra. Per ogni elemento chiediti: sta dentro il sottoinsieme a cui è associato? Raccogli quelli che ne stanno fuori. Il sottoinsieme che ottieni è raggiunto da una freccia?
:::

Nel secondo esempio $a\mapsto\{a\}$ e $b\mapsto\varnothing$: soltanto $b$ sta fuori dal proprio sottoinsieme, e infatti $\{b\}$ è scoperto. Nel terzo $a\mapsto\{a\}$, $b\mapsto\{a,b\}$, $c\mapsto\{b,c\}$: ciascuno sta dentro il suo, e scoperto è $\varnothing$. Cambiando le frecce cambia il sottoinsieme, e la regola continua a trovarne uno mancato. Lo stesso ragionamento funziona per insiemi infiniti.

## Il formalismo {#formalismo}

::: definizione Stessa cardinalità
Due insiemi hanno la **stessa cardinalità**, $|A|=|B|$, se esiste una funzione biunivoca fra loro. Si scrive $|A|\le|B|$ se esiste una funzione iniettiva da $A$ a $B$.
:::

Per gli insiemi finiti si ritrova il numero di elementi. Un insieme è infinito, in questo linguaggio, quando ha la stessa cardinalità di una sua parte propria: l'albergo pieno che trova posto è la definizione stessa di infinito. Un teorema rassicurante, di Cantor, Bernstein e Schröder, dice che da $|A|\le|B|$ e $|B|\le|A|$ segue $|A|=|B|$; spesso trovare due funzioni iniettive è più facile che trovarne una biunivoca.

::: definizione Insieme numerabile
Un insieme è **numerabile** se è finito oppure ha la cardinalità di $\mathbb N$, indicata con $\aleph_0$ («alef zero»). In pratica: se i suoi elementi si possono mettere in una fila $a_0,a_1,a_2,\dots$ in cui ciascuno compare, prima o poi.
:::

| Insieme | Come si mette in fila |
|---|---|
| $\mathbb Z$ | $0,1,-1,2,-2,3,\dots$ |
| $\mathbb N\times\mathbb N$ | per diagonali, secondo la somma delle due coordinate |
| $\mathbb Q$ | come sopra, saltando le frazioni ripetute |
| i testi scritti con un alfabeto finito | per lunghezza, e a parità di lunghezza in ordine alfabetico |

L'ultima riga ha una conseguenza notevole. Romanzi, dimostrazioni, programmi per calcolatore sono testi, e tutti quelli possibili formano un insieme numerabile.

::: legge Teorema di Cantor
Nessuna funzione $f:A\to\mathcal P(A)$ è suriettiva. Quindi $|A|<|\mathcal P(A)|$ per ogni insieme $A$, finito o infinito.
:::

::: lettura La diagonale che sfugge a ogni elenco
{"w":420,"h":240,"items":[{"t":"text","p":[50,34],"s":"s₀","c":"force2","size":18,"i":true,"parte":"r"},{"t":"poly","pts":[[117.0,28.0],[116.9,26.8],[116.8,25.6],[116.5,24.4],[116.2,23.2],[115.7,22.1],[115.1,21.0],[114.5,20.0],[113.7,19.0],[112.9,18.1],[112.0,17.3],[111.0,16.5],[110.0,15.9],[108.9,15.3],[107.8,14.8],[106.6,14.5],[105.4,14.2],[104.2,14.1],[103.0,14.0],[101.8,14.1],[100.6,14.2],[99.4,14.5],[98.2,14.8],[97.1,15.3],[96.0,15.9],[95.0,16.5],[94.0,17.3],[93.1,18.1],[92.3,19.0],[91.5,20.0],[90.9,21.0],[90.3,22.1],[89.8,23.2],[89.5,24.4],[89.2,25.6],[89.1,26.8],[89.0,28.0],[89.1,29.2],[89.2,30.4],[89.5,31.6],[89.8,32.8],[90.3,33.9],[90.9,35.0],[91.5,36.0],[92.3,37.0],[93.1,37.9],[94.0,38.7],[95.0,39.5],[96.0,40.1],[97.1,40.7],[98.2,41.2],[99.4,41.5],[100.6,41.8],[101.8,41.9],[103.0,42.0],[104.2,41.9],[105.4,41.8],[106.6,41.5],[107.8,41.2],[108.9,40.7],[110.0,40.1],[111.0,39.5],[112.0,38.7],[112.9,37.9],[113.7,37.0],[114.5,36.0],[115.1,35.0],[115.7,33.9],[116.2,32.8],[116.5,31.6],[116.8,30.4],[116.9,29.2],[117.0,28.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[103,34],"s":"0","c":"force","size":18,"parte":"d"},{"t":"text","p":[141,34],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,34],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,34],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,34],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,34],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,34],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,32],"s":"…","c":"muted","size":18},{"t":"text","p":[50,64],"s":"s₁","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,64],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[155.0,58.0],[154.9,56.8],[154.8,55.6],[154.5,54.4],[154.2,53.2],[153.7,52.1],[153.1,51.0],[152.5,50.0],[151.7,49.0],[150.9,48.1],[150.0,47.3],[149.0,46.5],[148.0,45.9],[146.9,45.3],[145.8,44.8],[144.6,44.5],[143.4,44.2],[142.2,44.1],[141.0,44.0],[139.8,44.1],[138.6,44.2],[137.4,44.5],[136.2,44.8],[135.1,45.3],[134.0,45.9],[133.0,46.5],[132.0,47.3],[131.1,48.1],[130.3,49.0],[129.5,50.0],[128.9,51.0],[128.3,52.1],[127.8,53.2],[127.5,54.4],[127.2,55.6],[127.1,56.8],[127.0,58.0],[127.1,59.2],[127.2,60.4],[127.5,61.6],[127.8,62.8],[128.3,63.9],[128.9,65.0],[129.5,66.0],[130.3,67.0],[131.1,67.9],[132.0,68.7],[133.0,69.5],[134.0,70.1],[135.1,70.7],[136.2,71.2],[137.4,71.5],[138.6,71.8],[139.8,71.9],[141.0,72.0],[142.2,71.9],[143.4,71.8],[144.6,71.5],[145.8,71.2],[146.9,70.7],[148.0,70.1],[149.0,69.5],[150.0,68.7],[150.9,67.9],[151.7,67.0],[152.5,66.0],[153.1,65.0],[153.7,63.9],[154.2,62.8],[154.5,61.6],[154.8,60.4],[154.9,59.2],[155.0,58.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[141,64],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[179,64],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,64],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,64],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,64],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,64],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,62],"s":"…","c":"muted","size":18},{"t":"text","p":[50,94],"s":"s₂","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,94],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,94],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[193.0,88.0],[192.9,86.8],[192.8,85.6],[192.5,84.4],[192.2,83.2],[191.7,82.1],[191.1,81.0],[190.5,80.0],[189.7,79.0],[188.9,78.1],[188.0,77.3],[187.0,76.5],[186.0,75.9],[184.9,75.3],[183.8,74.8],[182.6,74.5],[181.4,74.2],[180.2,74.1],[179.0,74.0],[177.8,74.1],[176.6,74.2],[175.4,74.5],[174.2,74.8],[173.1,75.3],[172.0,75.9],[171.0,76.5],[170.0,77.3],[169.1,78.1],[168.3,79.0],[167.5,80.0],[166.9,81.0],[166.3,82.1],[165.8,83.2],[165.5,84.4],[165.2,85.6],[165.1,86.8],[165.0,88.0],[165.1,89.2],[165.2,90.4],[165.5,91.6],[165.8,92.8],[166.3,93.9],[166.9,95.0],[167.5,96.0],[168.3,97.0],[169.1,97.9],[170.0,98.7],[171.0,99.5],[172.0,100.1],[173.1,100.7],[174.2,101.2],[175.4,101.5],[176.6,101.8],[177.8,101.9],[179.0,102.0],[180.2,101.9],[181.4,101.8],[182.6,101.5],[183.8,101.2],[184.9,100.7],[186.0,100.1],[187.0,99.5],[188.0,98.7],[188.9,97.9],[189.7,97.0],[190.5,96.0],[191.1,95.0],[191.7,93.9],[192.2,92.8],[192.5,91.6],[192.8,90.4],[192.9,89.2],[193.0,88.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[179,94],"s":"0","c":"force","size":18,"parte":"d"},{"t":"text","p":[217,94],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,94],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,94],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,94],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,92],"s":"…","c":"muted","size":18},{"t":"text","p":[50,124],"s":"s₃","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,124],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,124],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,124],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[231.0,118.0],[230.9,116.8],[230.8,115.6],[230.5,114.4],[230.2,113.2],[229.7,112.1],[229.1,111.0],[228.5,110.0],[227.7,109.0],[226.9,108.1],[226.0,107.3],[225.0,106.5],[224.0,105.9],[222.9,105.3],[221.8,104.8],[220.6,104.5],[219.4,104.2],[218.2,104.1],[217.0,104.0],[215.8,104.1],[214.6,104.2],[213.4,104.5],[212.2,104.8],[211.1,105.3],[210.0,105.9],[209.0,106.5],[208.0,107.3],[207.1,108.1],[206.3,109.0],[205.5,110.0],[204.9,111.0],[204.3,112.1],[203.8,113.2],[203.5,114.4],[203.2,115.6],[203.1,116.8],[203.0,118.0],[203.1,119.2],[203.2,120.4],[203.5,121.6],[203.8,122.8],[204.3,123.9],[204.9,125.0],[205.5,126.0],[206.3,127.0],[207.1,127.9],[208.0,128.7],[209.0,129.5],[210.0,130.1],[211.1,130.7],[212.2,131.2],[213.4,131.5],[214.6,131.8],[215.8,131.9],[217.0,132.0],[218.2,131.9],[219.4,131.8],[220.6,131.5],[221.8,131.2],[222.9,130.7],[224.0,130.1],[225.0,129.5],[226.0,128.7],[226.9,127.9],[227.7,127.0],[228.5,126.0],[229.1,125.0],[229.7,123.9],[230.2,122.8],[230.5,121.6],[230.8,120.4],[230.9,119.2],[231.0,118.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[217,124],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[255,124],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[293,124],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,124],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,122],"s":"…","c":"muted","size":18},{"t":"text","p":[50,154],"s":"s₄","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,154],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[269.0,148.0],[268.9,146.8],[268.8,145.6],[268.5,144.4],[268.2,143.2],[267.7,142.1],[267.1,141.0],[266.5,140.0],[265.7,139.0],[264.9,138.1],[264.0,137.3],[263.0,136.5],[262.0,135.9],[260.9,135.3],[259.8,134.8],[258.6,134.5],[257.4,134.2],[256.2,134.1],[255.0,134.0],[253.8,134.1],[252.6,134.2],[251.4,134.5],[250.2,134.8],[249.1,135.3],[248.0,135.9],[247.0,136.5],[246.0,137.3],[245.1,138.1],[244.3,139.0],[243.5,140.0],[242.9,141.0],[242.3,142.1],[241.8,143.2],[241.5,144.4],[241.2,145.6],[241.1,146.8],[241.0,148.0],[241.1,149.2],[241.2,150.4],[241.5,151.6],[241.8,152.8],[242.3,153.9],[242.9,155.0],[243.5,156.0],[244.3,157.0],[245.1,157.9],[246.0,158.7],[247.0,159.5],[248.0,160.1],[249.1,160.7],[250.2,161.2],[251.4,161.5],[252.6,161.8],[253.8,161.9],[255.0,162.0],[256.2,161.9],[257.4,161.8],[258.6,161.5],[259.8,161.2],[260.9,160.7],[262.0,160.1],[263.0,159.5],[264.0,158.7],[264.9,157.9],[265.7,157.0],[266.5,156.0],[267.1,155.0],[267.7,153.9],[268.2,152.8],[268.5,151.6],[268.8,150.4],[268.9,149.2],[269.0,148.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[255,154],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[293,154],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[331,154],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,152],"s":"…","c":"muted","size":18},{"t":"text","p":[50,184],"s":"s₅","c":"force2","size":18,"i":true,"parte":"r"},{"t":"text","p":[103,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[141,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[179,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[217,184],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"text","p":[255,184],"s":"0","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[307.0,178.0],[306.9,176.8],[306.8,175.6],[306.5,174.4],[306.2,173.2],[305.7,172.1],[305.1,171.0],[304.5,170.0],[303.7,169.0],[302.9,168.1],[302.0,167.3],[301.0,166.5],[300.0,165.9],[298.9,165.3],[297.8,164.8],[296.6,164.5],[295.4,164.2],[294.2,164.1],[293.0,164.0],[291.8,164.1],[290.6,164.2],[289.4,164.5],[288.2,164.8],[287.1,165.3],[286.0,165.9],[285.0,166.5],[284.0,167.3],[283.1,168.1],[282.3,169.0],[281.5,170.0],[280.9,171.0],[280.3,172.1],[279.8,173.2],[279.5,174.4],[279.2,175.6],[279.1,176.8],[279.0,178.0],[279.1,179.2],[279.2,180.4],[279.5,181.6],[279.8,182.8],[280.3,183.9],[280.9,185.0],[281.5,186.0],[282.3,187.0],[283.1,187.9],[284.0,188.7],[285.0,189.5],[286.0,190.1],[287.1,190.7],[288.2,191.2],[289.4,191.5],[290.6,191.8],[291.8,191.9],[293.0,192.0],[294.2,191.9],[295.4,191.8],[296.6,191.5],[297.8,191.2],[298.9,190.7],[300.0,190.1],[301.0,189.5],[302.0,188.7],[302.9,187.9],[303.7,187.0],[304.5,186.0],[305.1,185.0],[305.7,183.9],[306.2,182.8],[306.5,181.6],[306.8,180.4],[306.9,179.2],[307.0,178.0]],"close":true,"c":"force","w":2.6,"parte":"d"},{"t":"text","p":[293,184],"s":"1","c":"force","size":18,"parte":"d"},{"t":"text","p":[331,184],"s":"1","c":"force2","size":18,"parte":"r"},{"t":"text","p":[370,182],"s":"…","c":"muted","size":18},{"t":"line","p":[36,202,384,202],"c":"muted","w":1.4},{"t":"text","p":[50,228],"s":"t","c":"force3","size":20,"i":true,"parte":"t"},{"t":"text","p":[103,228],"s":"1","c":"force3","size":20,"parte":"t"},{"t":"text","p":[141,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[179,228],"s":"1","c":"force3","size":20,"parte":"t"},{"t":"text","p":[217,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[255,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[293,228],"s":"0","c":"force3","size":20,"parte":"t"},{"t":"text","p":[331,226],"s":"…","c":"force3","size":18,"parte":"t"}]}
---
$$\parte{r}{s_n}=s_{n0}\,s_{n1}\,s_{n2}\dots\qquad \parte{d}{s_{nn}}\qquad \parte{t}{t_n}=1-\parte{d}{s_{nn}}$$

[r] $s_n$ : le righe dell'elenco: ciascuna è una successione infinita di $0$ e $1$
[d] $s_{nn}$ : la diagonale: la cifra $n$ della riga $n$
[t] $t_n$ : la successione con ogni cifra della diagonale cambiata: differisce dalla riga $n$ al posto $n$, quindi manca dall'elenco
:::

Le successioni di $0$ e $1$ sono dunque **più** dei numeri naturali, e lo stesso vale per i numeri reali, che si scrivono con infinite cifre. La cardinalità di $\mathbb R$ si chiama **del continuo**, ed è uguale a quella di $\mathcal P(\mathbb N)$. Applicando di nuovo il teorema si trova $\mathcal P(\mathbb R)$, ancora più grande, poi $\mathcal P(\mathcal P(\mathbb R))$. Gli infiniti sono a loro volta infiniti, e la scala è senza un ultimo gradino.

Il confronto porta un messaggio per l'informatica. Le funzioni da $\mathbb N$ a $\{0,1\}$ sono tante quante le successioni di $0$ e $1$, cioè più che numerabili. I programmi sono numerabili. Quasi tutte le funzioni sono quindi prive di un programma che le calcoli, e il ragionamento lo dimostra senza esibirne nemmeno una.

::: approfondimento Ipotesi del continuo
Fra $\mathbb N$ e $\mathbb R$ esiste un insieme di grandezza intermedia? Cantor era convinto di no, e cercò invano di dimostrarlo per anni: è l'**ipotesi del continuo**, la prima dell'elenco di problemi che Hilbert presentò nel 1900. La risposta arrivò in due tempi e sorprese tutti. Kurt Gödel mostrò intorno al 1940 che dagli assiomi usuali della teoria degli insiemi è impossibile smentirla. Paul Cohen mostrò nel 1963 che è impossibile anche dimostrarla. Si può aggiungere come assioma l'ipotesi o la sua negazione, e in entrambi i casi la teoria resta coerente, se lo era prima. La situazione ricorda il postulato delle parallele: accettarlo o negarlo dà geometrie diverse, tutte legittime. Se esista una ragione per preferire una delle due strade è una discussione ancora aperta.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema di Cantor.** Sia $f:A\to\mathcal P(A)$ qualsiasi, e sia $D=\{a\in A : a\notin f(a)\}$, l'insieme di chi sta fuori dal proprio sottoinsieme. Supponiamo $D=f(d)$ per qualche $d$. Se $d\in D$, per definizione di $D$ si ha $d\notin f(d)=D$. Se $d\notin D$, allora $d$ soddisfa la condizione, e $d\in D$. In entrambi i casi una contraddizione. Quindi $D$ è fuori dall'immagine di $f$. Infine $a\mapsto\{a\}$ è iniettiva, da cui $|A|\le|\mathcal P(A)|$. $\square$

**La diagonale è lo stesso ragionamento.** Un sottoinsieme di $\mathbb N$ è una successione di $0$ e $1$, con $1$ al posto $n$ se $n$ gli appartiene. $D$ ha $1$ al posto $n$ quando $n\notin f(n)$, cioè quando la riga $n$ ha $0$ al posto $n$: è la diagonale cambiata. $\square$

## Esempi svolti {#esempi}

::: esempio Enumerazione delle coppie
Trovare il posto della coppia $(3,2)$ nella fila $(0,0)$; $(0,1),(1,0)$; $(0,2),(1,1),(2,0)$; $\dots$

**La diagonale.** Somma $3+2=5$. Prima ci sono le diagonali di somma $0,1,2,3,4$, con $1+2+3+4+5=15$ coppie.

**Dentro la diagonale.** $(0,5),(1,4),(2,3),(3,2)$: è la quarta.

**Il posto.** Contando da zero, $15+3=18$. In generale $\dfrac{(a+b)(a+b+1)}2+a$, una formula biunivoca fra $\mathbb N\times\mathbb N$ e $\mathbb N$.
:::

::: esempio Equipotenza fra segmento e retta
L'intervallo $(0,1)$ ha tanti punti quanti l'intera retta reale?

**Una funzione.** $f(x)=\tan\!\big(\pi(x-\tfrac12)\big)$ cresce da $-\infty$ a $+\infty$ mentre $x$ va da $0$ a $1$.

**È biunivoca.** Crescente, quindi iniettiva; continua e illimitata nei due versi, quindi suriettiva.

**La conclusione.** $|(0,1)|=|\mathbb R|$. Lunghezza e cardinalità misurano cose diverse.
:::

::: esempio Numeri definibili
Quanti numeri reali si possono descrivere con una frase o con un programma?

**Le descrizioni.** Sono testi, quindi numerabili.

**I reali.** Sono più che numerabili.

**Ciò che resta.** Tolta un'infinità numerabile, avanza un insieme ancora più che numerabile. I numeri che incontriamo, da $\tfrac13$ a $\pi$, sono un'eccezione fra i reali.
:::

Il programma percorre tutte le frazioni positive senza mai ripeterne una, con una formula che passa da ciascuna alla successiva. Poi applica la diagonale a un elenco di parole.

```python Una fila di frazioni, una parola mancante
from fractions import Fraction

q, posto = Fraction(1), {}
for n in range(1000):
    posto[q] = n
    q = 1 / (2 * (q.numerator // q.denominator) - q + 1)
print(*list(posto)[:9], "...", len(posto), "tutte diverse")
print("posto di 3/5:", posto[Fraction(3, 5)], " 22/7:", posto[Fraction(22, 7)])

elenco = ["01101", "11010", "00011", "10110", "01011"]
nuova = "".join("1" if riga[n] == "0" else "0" for n, riga in enumerate(elenco))
print(nuova, nuova in elenco)
>>> uscita
1 1/2 2 1/3 3/2 2/3 3 1/4 4/3 ... 1000 tutte diverse
posto di 3/5: 9  22/7: 518
10100 False
```

La formula è di Neil Calkin e Herbert Wilf, del 2000, nella versione di Moshe Newman: dimostra di nuovo che le frazioni sono numerabili, e questa volta senza salti.

## Gli errori tipici {#errori}

::: errore Conclusione da una corrispondenza fallita
La funzione $n\mapsto 2n$, vista da $\mathbb N$ a $\mathbb N$, lascia fuori i dispari, e questo dice qualcosa soltanto di quella funzione. $|A|<|B|$ richiede che **ogni** funzione da $A$ a $B$ manchi qualcuno.
:::

::: errore Aggiunta dell'elemento diagonale all'elenco
«Trovata la successione che manca, la si mette in testa all'elenco.» Il nuovo elenco ha la sua diagonale e la sua successione mancante. L'argomento colpisce qualunque elenco, compreso quello corretto.
:::

::: errore Argomento diagonale applicato ai razionali
Dall'elenco delle frazioni in forma decimale la diagonale produce un numero fuori dall'elenco, e niente di strano: quel numero è irrazionale. Il ragionamento prova qualcosa quando la successione nuova appartiene all'insieme che si credeva elencato.
:::

## Esercizi {#esercizi}

::: esercizio Corrispondenze biunivoche con i naturali [base]
Trova una corrispondenza biunivoca fra $\mathbb N$ e: i numeri dispari; i multipli di $5$; gli interi $\mathbb Z$.
>>> soluzione
**Dispari e multipli.** $n\mapsto 2n+1$ e $n\mapsto 5n$.
---
**Gli interi.** $0,1,-1,2,-2,\dots$: $n\mapsto\tfrac{n+1}2$ se $n$ è dispari, $n\mapsto-\tfrac n2$ se è pari.
:::

::: esercizio Unione di due insiemi numerabili [base]
Nell'albergo pieno arrivano due comitive infinite, $a_0,a_1,\dots$ e $b_0,b_1,\dots$ Assegna le stanze.
>>> soluzione
**Gli ospiti presenti.** Dalla stanza $n$ alla $3n$.
---
**I nuovi.** $a_n$ nella $3n+1$, $b_n$ nella $3n+2$. Ogni stanza ha un solo ospite, perché ogni numero ha un solo resto nella divisione per $3$.
:::

::: esercizio Classificazione di insiemi infiniti [medio]
Di' se sono numerabili: le password di lunghezza qualsiasi; gli insiemi **finiti** di numeri naturali; tutti gli insiemi di numeri naturali; i punti del piano con coordinate razionali.
>>> soluzione
**Le password.** Sì: testi finiti su un alfabeto finito.
---
**Gli insiemi finiti.** Sì. A $\{2,5\}$ si associa $2^2+2^5=36$: ogni insieme finito diventa un numero, attraverso la sua scrittura binaria.
---
**Tutti gli insiemi.** No: è $\mathcal P(\mathbb N)$.
---
**I punti razionali.** Sì: $\mathbb Q\times\mathbb Q$ è fatto di coppie di elementi numerabili, e si percorre per diagonali.
:::

::: esercizio Famiglie di dischi disgiunti [medio]
Nel piano sono disegnati dei dischi, a due a due senza punti in comune. Possono essere più che numerabili?
>>> soluzione
**Un rappresentante.** Ogni disco contiene un punto con coordinate razionali, perché i razionali sono fitti.
---
**Una funzione iniettiva.** Dischi disgiunti hanno rappresentanti diversi: disco $\mapsto$ punto è iniettiva verso $\mathbb Q\times\mathbb Q$, numerabile. I dischi sono numerabili.
---
**Il contrasto.** Con le circonferenze, prive dell'interno, la risposta cambia: quelle con lo stesso centro e raggio qualsiasi sono tante quante i reali.
:::

::: esercizio Non numerabilità delle funzioni crescenti [avanzato]
Dimostra che le funzioni $f:\mathbb N\to\mathbb N$ sono più che numerabili, usando la diagonale. Poi mostra che lo sono anche soltanto quelle crescenti.
>>> soluzione
**L'elenco e la funzione nuova.** Dato un elenco $f_0,f_1,f_2,\dots$, sia $g(n)=f_n(n)+1$. $g$ differisce da $f_n$ in $n$, per ogni $n$.
---
**Le crescenti.** Dato un elenco di funzioni crescenti, sia $h(n)=f_0(0)+f_1(1)+\dots+f_n(n)+n+1$.
---
**Il controllo.** $h(n)-h(n-1)=f_n(n)+1\ge1$: $h$ è crescente. E $h(n)\ge f_n(n)+1>f_n(n)$: manca dall'elenco. $\square$
:::

## Hai capito? {#domande}

::: domanda Requisiti di un'enumerazione
Per dimostrare che un insieme è numerabile bisogna:
( ) Mostrare che è infinito. | Anche i reali lo sono.
(x) Descrivere una fila in cui ogni elemento ha un posto. | È una funzione suriettiva da $\mathbb N$.
( ) Calcolare quanti elementi ha. | Con insiemi infiniti si confronta, senza contare.
:::

::: domanda Enumerazione incompleta degli interi
Qualcuno elenca gli interi così: prima tutti i positivi, $1,2,3,\dots$, poi lo zero, poi i negativi. Che cosa non va?
(x) Lo zero e i negativi restano senza un posto. | I positivi occupano tutti i posti: il numero d'ordine dello zero manca.
( ) Niente, prima o poi ci si arriva. | Prima dello zero ci sono infiniti numeri.
( ) Gli interi sono più che numerabili. | Alternando i segni la fila riesce.
:::

::: domanda Assenza di una cardinalità massima
Esiste un insieme più grande di tutti?
( ) Sì, $\mathbb R$. | $\mathcal P(\mathbb R)$ ha cardinalità maggiore.
( ) Sì, l'insieme di tutti gli insiemi. | Dovrebbe contenere le proprie parti, che sono di più: la prossima lezione ne ricava un paradosso.
(x) No, le parti di un insieme sono sempre di più. | $|A|<|\mathcal P(A)|$ per ogni $A$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Stessa cardinalità vuol dire che esiste una corrispondenza biunivoca.
- $\mathbb N$, $\mathbb Z$, $\mathbb Q$ e tutti i testi possibili sono numerabili.
- La diagonale costruisce, da ogni elenco, un elemento che manca: $\mathbb R$ è più che numerabile.
- $|A|<|\mathcal P(A)|$ sempre: gli infiniti sono senza un massimo.
:::

**Prima di questa lezione**: [Relazioni, funzioni, classi](unit:insiemi-e-relazioni-2), [Tecniche di dimostrazione](unit:logica-3).

**Dopo questa lezione**: [Basi di dati, ordini, paradossi](unit:insiemi-e-relazioni-4).

**Per approfondire**: E. Nagel e J. R. Newman, *La prova di Gödel*; M. Aigner e G. Ziegler, *Proofs from THE BOOK*, il capitolo sugli insiemi e l'ipotesi del continuo.
