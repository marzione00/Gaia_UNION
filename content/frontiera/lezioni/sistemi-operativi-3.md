---
unit: sistemi-operativi-3
titolo: Regole di sostituzione delle pagine
sottotitolo: Quando la memoria è piena qualche pagina deve uscire, e scegliere bene è un esercizio di previsione
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Anomalia di Bélády
Un tecnico aggiunge memoria a una macchina che ne ha poca, sicuro di accelerarla. Le pagine da caricare dal disco passano da nove a **dieci**. Rimisura: dieci. Il programma è lo stesso, le richieste sono le stesse, e lo spazio è aumentato di un terzo. Com'è possibile?
:::

La colpa è della regola che decide quale pagina mandare via. Alcune regole hanno un difetto nascosto, scoperto nel 1969, che si manifesta soltanto con certe successioni di richieste. Capire quali regole ne sono libere è il cuore della lezione.

## L'idea in parole {#idea}

::: idea Un tavolo troppo piccolo
Lavori a un tavolo in cui stanno tre libri. La libreria è in fondo al corridoio. Quando ne serve un quarto, uno dei tre va riportato indietro. Quale? Potendo leggere il futuro, quello che servirà **più tardi** di tutti. Il futuro è ignoto, e si ripiega sul passato: si riporta quello che non si apre da più tempo.
:::

Il corridoio è lungo. Leggere una pagina dal disco dura circa mille volte più che leggerla dalla memoria. Per questo conviene spendere un po' di ragionamento sulla scelta, mentre in una cache, dove tutto si gioca in un nanosecondo, la regola deve essere semplicissima.

L'analogia ha due limiti.

- Un libro riportato è intatto. Una pagina modificata va riscritta sul disco prima di cedere il posto, e l'uscita costa due viaggi.
- Chi lavora ricorda quando ha aperto ogni libro. Annotare l'ora di ogni accesso alla memoria costerebbe più dell'accesso, e il sistema si accontenta di un indizio.

## L'esperimento guidato {#esperimento}

::: previsione Sostituzione con tre quadri
La memoria ha tre quadri vuoti. Arrivano le richieste $1,2,3,4,1,2,5,1,2,3,4,5$, ed esce sempre la pagina **entrata da più tempo**. Le pagine mancate sono nove. Con quattro quadri, quante saranno?
( ) $5$, una per ogni pagina diversa.
( ) $8$
( ) $9$, perché le richieste sono le stesse.
(x) $10$
>>> esito
Con quattro quadri le prime quattro richieste mancano, poi $1$ e $2$ si trovano. Arriva $5$ e fa uscire $1$, che serve subito dopo; $1$ fa uscire $2$, che serve subito dopo, e così via fino alla fine: sei mancate di fila. Il quadro in più ha cambiato **quando** le pagine escono, e le ha fatte uscire nel momento peggiore.
:::

::: laboratorio sistema
{"vista":"pagine","richieste":[1,2,3,4,1,2,5,1,2,3,4,5],"scelte":[{"nome":"la più vecchia, tre quadri","regola":"fifo","quadri":3},{"nome":"la più vecchia, quattro quadri","regola":"fifo","quadri":4},{"nome":"la meno usata di recente","regola":"lru","quadri":4},{"nome":"a orologio","regola":"orologio","quadri":4},{"nome":"chi vede il futuro","regola":"ottima","quadri":4}]}
---
Confronta i primi due esempi e trova la richiesta in cui le due storie si separano. Poi guarda quante mancate fanno le altre regole con quattro quadri. Quanto è lontana la migliore regola realizzabile da quella che conosce il futuro?
:::

Con quattro quadri: la più vecchia $10$, la meno usata di recente $8$, chi vede il futuro $6$. Le pagine diverse sono cinque, quindi cinque mancate sono inevitabili, e la sesta è il prezzo del quadro che manca.

## Il formalismo {#formalismo}

Quando un processo tocca una pagina assente il sistema: cerca un quadro libero; se manca, sceglie una pagina da far uscire e, se è stata modificata, la scrive sul disco; carica la pagina richiesta; aggiorna le tabelle; fa ripetere l'istruzione che si era fermata. Nel frattempo il processore lavora per altri.

::: definizione Regole di sostituzione
- **La più vecchia** (FIFO): esce chi è entrato da più tempo.
- **La meno usata di recente** (LRU): esce chi è stato richiesto più indietro nel tempo.
- **A orologio**: una lancetta gira sui quadri; a chi ha il segno «usata da poco» lo cancella e passa oltre; manda via il primo che ne è privo.
- **Ottima**: esce chi sarà richiesto più tardi, oppure mai più. Richiede il futuro, e serve da metro per le altre.
:::

La regola a orologio imita LRU con un bit solo per quadro, che il processore accende da sé a ogni accesso. È quella che, con varianti, usano quasi tutti i sistemi.

::: lettura Una lancetta che perdona una volta
{"w":420,"h":244,"items":[{"t":"poly","pts":[[129.0,27.0],[171.0,27.0],[171.0,65.0],[129.0,65.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[150.0,52.0],"s":"3","c":"force","size":18,"parte":"p"},{"t":"circle","p":[178.0,30.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[183.0,30.0],[183.0,29.6],[182.9,29.1],[182.8,28.7],[182.7,28.3],[182.5,27.9],[182.3,27.5],[182.1,27.1],[181.8,26.8],[181.5,26.5],[181.2,26.2],[180.9,25.9],[180.5,25.7],[180.1,25.5],[179.7,25.3],[179.3,25.2],[178.9,25.1],[178.4,25.0],[178.0,25.0],[177.6,25.0],[177.1,25.1],[176.7,25.2],[176.3,25.3],[175.9,25.5],[175.5,25.7],[175.1,25.9],[174.8,26.2],[174.5,26.5],[174.2,26.8],[173.9,27.1],[173.7,27.5],[173.5,27.9],[173.3,28.3],[173.2,28.7],[173.1,29.1],[173.0,29.6],[173.0,30.0],[173.0,30.4],[173.1,30.9],[173.2,31.3],[173.3,31.7],[173.5,32.1],[173.7,32.5],[173.9,32.9],[174.2,33.2],[174.5,33.5],[174.8,33.8],[175.1,34.1],[175.5,34.3],[175.9,34.5],[176.3,34.7],[176.7,34.8],[177.1,34.9],[177.6,35.0],[178.0,35.0],[178.4,35.0],[178.9,34.9],[179.3,34.8],[179.7,34.7],[180.1,34.5],[180.5,34.3],[180.9,34.1],[181.2,33.8],[181.5,33.5],[181.8,33.2],[182.1,32.9],[182.3,32.5],[182.5,32.1],[182.7,31.7],[182.8,31.3],[182.9,30.9],[183.0,30.4],[183.0,30.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[196.5,66.0],[238.5,66.0],[238.5,104.0],[196.5,104.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[217.5,91.0],"s":"7","c":"force","size":18,"parte":"p"},{"t":"circle","p":[245.5,69.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[250.5,69.0],[250.5,68.6],[250.4,68.1],[250.3,67.7],[250.2,67.3],[250.0,66.9],[249.8,66.5],[249.6,66.1],[249.3,65.8],[249.0,65.5],[248.7,65.2],[248.4,64.9],[248.0,64.7],[247.6,64.5],[247.2,64.3],[246.8,64.2],[246.4,64.1],[245.9,64.0],[245.5,64.0],[245.1,64.0],[244.6,64.1],[244.2,64.2],[243.8,64.3],[243.4,64.5],[243.0,64.7],[242.6,64.9],[242.3,65.2],[242.0,65.5],[241.7,65.8],[241.4,66.1],[241.2,66.5],[241.0,66.9],[240.8,67.3],[240.7,67.7],[240.6,68.1],[240.5,68.6],[240.5,69.0],[240.5,69.4],[240.6,69.9],[240.7,70.3],[240.8,70.7],[241.0,71.1],[241.2,71.5],[241.4,71.9],[241.7,72.2],[242.0,72.5],[242.3,72.8],[242.6,73.1],[243.0,73.3],[243.4,73.5],[243.8,73.7],[244.2,73.8],[244.6,73.9],[245.1,74.0],[245.5,74.0],[245.9,74.0],[246.4,73.9],[246.8,73.8],[247.2,73.7],[247.6,73.5],[248.0,73.3],[248.4,73.1],[248.7,72.8],[249.0,72.5],[249.3,72.2],[249.6,71.9],[249.8,71.5],[250.0,71.1],[250.2,70.7],[250.3,70.3],[250.4,69.9],[250.5,69.4],[250.5,69.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[196.5,144.0],[238.5,144.0],[238.5,182.0],[196.5,182.0]],"close":true,"c":"force4","w":2.2,"parte":"x"},{"t":"text","p":[217.5,169.0],"s":"1","c":"force4","size":18,"parte":"x"},{"t":"circle","p":[245.5,147.0,5],"c":"body","parte":"v"},{"t":"poly","pts":[[250.5,147.0],[250.5,146.6],[250.4,146.1],[250.3,145.7],[250.2,145.3],[250.0,144.9],[249.8,144.5],[249.6,144.1],[249.3,143.8],[249.0,143.5],[248.7,143.2],[248.4,142.9],[248.0,142.7],[247.6,142.5],[247.2,142.3],[246.8,142.2],[246.4,142.1],[245.9,142.0],[245.5,142.0],[245.1,142.0],[244.6,142.1],[244.2,142.2],[243.8,142.3],[243.4,142.5],[243.0,142.7],[242.6,142.9],[242.3,143.2],[242.0,143.5],[241.7,143.8],[241.4,144.1],[241.2,144.5],[241.0,144.9],[240.8,145.3],[240.7,145.7],[240.6,146.1],[240.5,146.6],[240.5,147.0],[240.5,147.4],[240.6,147.9],[240.7,148.3],[240.8,148.7],[241.0,149.1],[241.2,149.5],[241.4,149.9],[241.7,150.2],[242.0,150.5],[242.3,150.8],[242.6,151.1],[243.0,151.3],[243.4,151.5],[243.8,151.7],[244.2,151.8],[244.6,151.9],[245.1,152.0],[245.5,152.0],[245.9,152.0],[246.4,151.9],[246.8,151.8],[247.2,151.7],[247.6,151.5],[248.0,151.3],[248.4,151.1],[248.7,150.8],[249.0,150.5],[249.3,150.2],[249.6,149.9],[249.8,149.5],[250.0,149.1],[250.2,148.7],[250.3,148.3],[250.4,147.9],[250.5,147.4],[250.5,147.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[129.0,183.0],[171.0,183.0],[171.0,221.0],[129.0,221.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[150.0,208.0],"s":"9","c":"force","size":18,"parte":"p"},{"t":"circle","p":[178.0,186.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[183.0,186.0],[183.0,185.6],[182.9,185.1],[182.8,184.7],[182.7,184.3],[182.5,183.9],[182.3,183.5],[182.1,183.1],[181.8,182.8],[181.5,182.5],[181.2,182.2],[180.9,181.9],[180.5,181.7],[180.1,181.5],[179.7,181.3],[179.3,181.2],[178.9,181.1],[178.4,181.0],[178.0,181.0],[177.6,181.0],[177.1,181.1],[176.7,181.2],[176.3,181.3],[175.9,181.5],[175.5,181.7],[175.1,181.9],[174.8,182.2],[174.5,182.5],[174.2,182.8],[173.9,183.1],[173.7,183.5],[173.5,183.9],[173.3,184.3],[173.2,184.7],[173.1,185.1],[173.0,185.6],[173.0,186.0],[173.0,186.4],[173.1,186.9],[173.2,187.3],[173.3,187.7],[173.5,188.1],[173.7,188.5],[173.9,188.9],[174.2,189.2],[174.5,189.5],[174.8,189.8],[175.1,190.1],[175.5,190.3],[175.9,190.5],[176.3,190.7],[176.7,190.8],[177.1,190.9],[177.6,191.0],[178.0,191.0],[178.4,191.0],[178.9,190.9],[179.3,190.8],[179.7,190.7],[180.1,190.5],[180.5,190.3],[180.9,190.1],[181.2,189.8],[181.5,189.5],[181.8,189.2],[182.1,188.9],[182.3,188.5],[182.5,188.1],[182.7,187.7],[182.8,187.3],[182.9,186.9],[183.0,186.4],[183.0,186.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[61.5,144.0],[103.5,144.0],[103.5,182.0],[61.5,182.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[82.5,169.0],"s":"4","c":"force","size":18,"parte":"p"},{"t":"circle","p":[110.5,147.0,5],"c":"body","parte":"v"},{"t":"poly","pts":[[115.5,147.0],[115.5,146.6],[115.4,146.1],[115.3,145.7],[115.2,145.3],[115.0,144.9],[114.8,144.5],[114.6,144.1],[114.3,143.8],[114.0,143.5],[113.7,143.2],[113.4,142.9],[113.0,142.7],[112.6,142.5],[112.2,142.3],[111.8,142.2],[111.4,142.1],[110.9,142.0],[110.5,142.0],[110.1,142.0],[109.6,142.1],[109.2,142.2],[108.8,142.3],[108.4,142.5],[108.0,142.7],[107.6,142.9],[107.3,143.2],[107.0,143.5],[106.7,143.8],[106.4,144.1],[106.2,144.5],[106.0,144.9],[105.8,145.3],[105.7,145.7],[105.6,146.1],[105.5,146.6],[105.5,147.0],[105.5,147.4],[105.6,147.9],[105.7,148.3],[105.8,148.7],[106.0,149.1],[106.2,149.5],[106.4,149.9],[106.7,150.2],[107.0,150.5],[107.3,150.8],[107.6,151.1],[108.0,151.3],[108.4,151.5],[108.8,151.7],[109.2,151.8],[109.6,151.9],[110.1,152.0],[110.5,152.0],[110.9,152.0],[111.4,151.9],[111.8,151.8],[112.2,151.7],[112.6,151.5],[113.0,151.3],[113.4,151.1],[113.7,150.8],[114.0,150.5],[114.3,150.2],[114.6,149.9],[114.8,149.5],[115.0,149.1],[115.2,148.7],[115.3,148.3],[115.4,147.9],[115.5,147.4],[115.5,147.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"poly","pts":[[61.5,66.0],[103.5,66.0],[103.5,104.0],[61.5,104.0]],"close":true,"c":"force","w":2.2,"parte":"p"},{"t":"text","p":[82.5,91.0],"s":"6","c":"force","size":18,"parte":"p"},{"t":"circle","p":[110.5,69.0,5],"c":"force3","parte":"v"},{"t":"poly","pts":[[115.5,69.0],[115.5,68.6],[115.4,68.1],[115.3,67.7],[115.2,67.3],[115.0,66.9],[114.8,66.5],[114.6,66.1],[114.3,65.8],[114.0,65.5],[113.7,65.2],[113.4,64.9],[113.0,64.7],[112.6,64.5],[112.2,64.3],[111.8,64.2],[111.4,64.1],[110.9,64.0],[110.5,64.0],[110.1,64.0],[109.6,64.1],[109.2,64.2],[108.8,64.3],[108.4,64.5],[108.0,64.7],[107.6,64.9],[107.3,65.2],[107.0,65.5],[106.7,65.8],[106.4,66.1],[106.2,66.5],[106.0,66.9],[105.8,67.3],[105.7,67.7],[105.6,68.1],[105.5,68.6],[105.5,69.0],[105.5,69.4],[105.6,69.9],[105.7,70.3],[105.8,70.7],[106.0,71.1],[106.2,71.5],[106.4,71.9],[106.7,72.2],[107.0,72.5],[107.3,72.8],[107.6,73.1],[108.0,73.3],[108.4,73.5],[108.8,73.7],[109.2,73.8],[109.6,73.9],[110.1,74.0],[110.5,74.0],[110.9,74.0],[111.4,73.9],[111.8,73.8],[112.2,73.7],[112.6,73.5],[113.0,73.3],[113.4,73.1],[113.7,72.8],[114.0,72.5],[114.3,72.2],[114.6,71.9],[114.8,71.5],[115.0,71.1],[115.2,70.7],[115.3,70.3],[115.4,69.9],[115.5,69.4],[115.5,69.0]],"close":true,"c":"force3","w":1.6,"parte":"v"},{"t":"arrow","p":[150,124,150,74],"c":"force2","w":3,"parte":"l"},{"t":"poly","pts":[[158.5,91.1],[161.2,91.9],[163.9,93.0],[166.5,94.3],[168.9,95.8],[171.3,97.5],[173.4,99.4],[175.4,101.4],[177.3,103.7],[178.9,106.1],[180.3,108.6],[181.5,111.2],[182.5,113.9],[183.2,116.7],[183.7,119.5],[184.0,122.4],[184.0,125.3],[183.7,128.2],[183.3,131.0],[182.6,133.8],[181.6,136.5]],"c":"force2","w":1.8,"dash":true,"parte":"l"},{"t":"arrow","p":[183.3,131.0,181.6,136.5],"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[270,44],"s":"la lancetta parte qui","c":"force2","size":14,"a":"start","parte":"l"},{"t":"text","p":[270,104],"s":"segno: usata da poco","c":"force3","size":14,"a":"start","parte":"v"},{"t":"text","p":[270,164],"s":"esce la prima","c":"force4","size":14,"a":"start","parte":"x"},{"t":"text","p":[270,184],"s":"senza segno","c":"force4","size":14,"a":"start","parte":"x"}]}
---
$$\parte{l}{\text{lancetta}}:\;\parte{p}{3}\to\parte{p}{7}\to\parte{x}{1}\qquad\parte{v}{1\to0}$$

[l] lancetta : riprende da dove si era fermata l'ultima volta
[v] $1\to0$ : la $3$ e la $7$ sono state usate da poco: perdono il segno e restano
[x] $1$ : la prima senza segno: esce, e al suo posto entra la pagina nuova
[p] $3,7,9,4,6$ : se al giro seguente la $3$ è ancora senza segno, toccherà a lei
:::

::: legge Tempo effettivo di accesso
Se la memoria risponde in $t$, una pagina dal disco costa $D$ e una frazione $p$ degli accessi manca, il tempo medio è $t+p\,D$. Con $t=100$ ns e $D=100\,000$ ns, per restare entro il $10\%$ serve $p\le10^{-4}$: una mancata ogni diecimila accessi.
:::

Ogni programma in ogni fase usa un gruppo di pagine, il suo **insieme di lavoro**. Se ci sta tutto, le mancate sono rarissime. Se la somma degli insiemi di lavoro supera la memoria, ciascuno ruba quadri agli altri, tutti aspettano il disco, e la macchina sembra morta pur lavorando senza sosta. Il rimedio è fermarne qualcuno: con meno programmi si finisce prima.

::: approfondimento László Bélády e la regola ottima
László Bélády lavorava all'IBM negli anni Sessanta, quando far entrare un programma in memoria era un lavoro da specialisti. Nel 1966 pubblicò un confronto fra le regole di uscita, e dimostrò quanto fosse buona quella che conosce il futuro. Tre anni dopo, con Robert Nelson e Gerald Shedler, descrisse la successione che avete appena seguito. Fino a quel momento tutti davano per scontato che più memoria non potesse nuocere, e nessuno aveva pensato di dimostrarlo. In seguito si trovò la proprietà che mette al riparo: una regola è sicura se ciò che tiene in $k$ quadri è sempre contenuto in ciò che terrebbe in $k+1$. LRU ce l'ha, «la più vecchia» no.
:::

## Le dimostrazioni {#dimostrazione}

**LRU è al riparo.** Con $k$ quadri LRU tiene sempre le $k$ pagine diverse richieste più di recente. Con $k+1$ quadri tiene quelle e un'altra. Una pagina trovata con $k$ quadri si trova anche con $k+1$: le mancate non possono aumentare. $\square$

**Mandare via chi serve più tardi è il meglio.** Si prenda una qualsiasi successione di scelte $S$, e il primo momento in cui si allontana dalla regola ottima: questa manderebbe via $f$, richiesta più tardi, e $S$ manda via $e$. Si costruisca $S'$, uguale a $S$ fino a lì, che manda via $f$ e tiene $e$. Da quel momento le due memorie differiscono per una pagina: $S'$ ha $e$ dove $S$ ha $f$. Si fa fare a $S'$ ciò che fa $S$, finché accade una di queste cose.

Se $S$ manda via $f$, $S'$ manda via $e$, e le memorie tornano uguali. Se viene richiesta $e$, $S$ ha una mancata e $S'$ no; anche se $S$ per caricarla facesse uscire un'altra pagina, $S'$ può rimettersi in pari caricando $f$ al suo posto, con una mancata al più. La richiesta di $f$ arriva dopo quella di $e$, per scelta di $f$. Dunque $S'$ ha al più le mancate di $S$. Ripetendo si arriva alla regola ottima senza mai peggiorare. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra tre regole
Tre quadri, richieste $1,2,3,1,4,2,5,1,2,3$. Conta le mancate con la più vecchia, con LRU e con la regola ottima.

**La più vecchia.** $1,2,3$ entrano. $1$ c'è. $4$ caccia $1$; $2$ c'è; $5$ caccia $2$; $1$ caccia $3$; $2$ caccia $4$; $3$ caccia $5$. Mancate: $8$.

**LRU.** $4$ caccia $2$; $2$ caccia $3$; $5$ caccia $1$; $1$ caccia $4$; $2$ c'è; $3$ caccia $5$. Mancate: $8$.

**Ottima.** $4$ caccia $3$, che serve per ultima; $2$ c'è; $5$ caccia $4$; $1$ e $2$ ci sono; $3$ entra. Mancate: $6$.
:::

::: esempio Paginazione eccessiva
Un calcolo tocca in cerchio $1001$ pagine e i quadri sono $1000$, con LRU. Quante mancate ci sono per giro? E se i quadri fossero $1001$? Che cosa ne segue per il tempo, con cento accessi per pagina?

**Un quadro in meno.** Esce sempre la pagina che servirà fra un momento: $1001$ mancate per giro.

**Tutte dentro.** Dopo il primo giro, nessuna.

**Il tempo.** Per pagina, cento accessi da $100$ ns sono $10$ microsecondi; una mancata ne aggiunge $100$. Un quadro in meno su mille rende il programma undici volte più lento.
:::

Il programma confronta le quattro regole sulla successione di Bélády, poi cerca a caso altri esempi in cui un quadro in più peggiora le cose.

```python Quattro regole a confronto
import random

def mancate(richieste, k, regola):
    dentro, segno, m, l = [], {}, 0, 0
    for i, p in enumerate(richieste):
        if p in dentro:
            if regola == "lru":
                dentro.remove(p)
                dentro.append(p)
        else:
            m += 1
            if len(dentro) < k:
                dentro.append(p)
            elif regola == "orologio":
                while segno[dentro[l]]:
                    segno[dentro[l]] = False
                    l = (l + 1) % k
                dentro[l] = p
                l = (l + 1) % k
            else:
                if regola == "ottima":
                    dopo = richieste[i + 1 :]
                    dentro.remove(max(dentro, key=lambda q: dopo.index(q) if q in dopo else 999))
                else:
                    dentro.pop(0)
                dentro.append(p)
        segno[p] = True
    return m

R = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for regola in ("fifo", "orologio", "lru", "ottima"):
    print(regola, [mancate(R, k, regola) for k in (3, 4, 5)])

random.seed(1)
prove = [[random.randint(1, 6) for _ in range(20)] for _ in range(20000)]
for regola in ("fifo", "lru"):
    print(regola, sum(mancate(p, 4, regola) > mancate(p, 3, regola) for p in prove))
>>> uscita
fifo [9, 10, 5]
orologio [9, 10, 5]
lru [10, 8, 5]
ottima [7, 6, 5]
fifo 13
lru 0
```

Su questa successione anche l'orologio peggiora: qui ogni pagina ha sempre il segno, e la lancetta si riduce a «la più vecchia». Fra ventimila successioni a caso i casi sfortunati sono pochi ed esistono; per LRU sono zero, come dice la dimostrazione.

## Gli errori tipici {#errori}

::: errore Anzianità di caricamento e anzianità d'uso
Una pagina caricata all'avvio e usata a ogni istante è la più vecchia e la più preziosa. FIFO la manda via, LRU la tiene. La differenza fra le due regole sta tutta qui.
:::

::: errore Memoria piena interpretata come guasto
Un sistema sano tiene la memoria quasi sempre piena: ciò che avanza ospita copie di file letti da poco, pronte a cedere il posto. Il sintomo da guardare è il numero di pagine che vanno e vengono dal disco.
:::

::: errore Aumento del carico durante la paginazione eccessiva
Quando gli insiemi di lavoro superano la memoria il processore risulta quasi fermo, e viene la tentazione di dargli altro da fare. Ogni programma in più toglie quadri agli altri e aumenta le mancate.
:::

## Esercizi {#esercizi}

::: esercizio FIFO e LRU con due quadri [base]
Con due quadri e richieste $1,2,1,3,1,2$, conta le mancate con la più vecchia e con LRU.
>>> soluzione
**La più vecchia.** $1$, $2$ entrano; $1$ c'è; $3$ caccia $1$; $1$ caccia $2$; $2$ caccia $3$. Cinque.
---
**LRU.** $3$ caccia $2$, perché $1$ è più recente; $1$ c'è; $2$ caccia $3$. Quattro.
:::

::: esercizio Costo medio delle mancate [base]
La memoria risponde in $80$ ns, il disco in $0{,}2$ ms. Quanto dura in media un accesso con una mancata ogni $100\,000$? E una ogni $1000$?
>>> soluzione
**Rara.** $80+200\,000/100\,000=82$ ns.
---
**Frequente.** $80+200=280$ ns: tre volte e mezzo più lento, con il $99{,}9\%$ di accessi riusciti.
:::

::: esercizio Algoritmo dell'orologio [medio]
Tre quadri, regola a orologio, richieste $1,2,3,2,4,2,5$. Una pagina entra con il segno acceso. Segui quadri, segni e lancetta. Quante mancate ci sono?
>>> soluzione
**Fino a $4$.** Entrano $1,2,3$, tutte con il segno; $2$ c'è. Arriva $4$: la lancetta cancella i segni di $1$, $2$, $3$, torna a $1$ e la caccia. Ora $4$ ha il segno, la lancetta è su $2$.
---
**Poi.** $2$ c'è e riprende il segno. Arriva $5$: la lancetta perdona $2$, trova $3$ senza segno e la caccia.
---
**Il conto.** Mancano $1,2,3,4,5$: cinque, il minimo possibile. «La più vecchia» avrebbe cacciato $2$.
:::

::: esercizio Grado di multiprogrammazione sostenibile [medio]
Una macchina ha $16$ GiB. Il sistema ne usa $2$, e ogni programma ha un insieme di lavoro di $1{,}5$ GiB. Quanti se ne possono far girare insieme senza affondare? Se ne arrivano dodici uguali, da un'ora di lavoro ciascuno, conviene avviarli tutti?
>>> soluzione
**Il limite.** $14/1{,}5=9{,}3$: nove.
---
**Dodici.** Servirebbero $18$ GiB: le mancate si moltiplicherebbero, e un accesso su mille basta a raddoppiare i tempi o peggio. Conviene avviarne nove e far partire gli altri man mano che finiscono.
:::

::: esercizio Competitività di LRU [avanzato]
Con $k$ quadri, si dividano le richieste in tratti: un tratto finisce appena prima che compaia la $(k+1)$-esima pagina diversa dal suo inizio. Dimostra che in ogni tratto LRU ha al più $k$ mancate, e che qualunque regola, anche quella ottima, ne ha almeno una per ogni passaggio da un tratto al successivo. Che cosa se ne conclude?
>>> soluzione
**LRU.** Un tratto contiene al più $k$ pagine diverse. Una pagina richiesta nel tratto resta fra le $k$ più recenti fino alla fine del tratto, quindi manca al più una volta: al più $k$ mancate.
---
**Chiunque.** Si guardi dalla seconda richiesta di un tratto alla prima del seguente. La prima pagina del tratto è in memoria, e in quell'intervallo se ne chiedono altre $k$ diverse da lei. In tutto sono $k+1$: almeno una manca.
---
**La conclusione.** LRU fa al più circa $k$ volte le mancate della regola ottima. Il caso del giro da $k+1$ pagine raggiunge quel rapporto. Senza conoscere il futuro nessuna regola fissa può garantire di meglio. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione della regola ottima
A che cosa serve la regola ottima, che nessuno può realizzare?
( ) A far girare i programmi molto importanti. | Anche per loro il futuro è ignoto.
(x) A sapere quanto margine resta alle regole vere. | Se LRU ne è vicina, cercare di meglio è fatica sprecata.
( ) A nulla, è una curiosità. | Un minimo sicuro è un metro prezioso.
:::

::: domanda Regole soggette all'anomalia
Con quale regola aggiungere un quadro può aumentare le mancate?
( ) Ottima | È il minimo per ogni numero di quadri, e con più quadri può sempre comportarsi come con meno.
( ) LRU | Ciò che tiene in $k$ quadri è contenuto in ciò che tiene in $k+1$.
(x) La più vecchia | È l'anomalia di Bélády.
:::

::: domanda Diagnosi di una macchina lenta
Il processore è usato al $5\%$, il disco lavora senza sosta e tutto è lentissimo. Che cosa conviene fare?
(x) Chiudere qualche programma, o aggiungere memoria. | Gli insiemi di lavoro superano i quadri disponibili.
( ) Comprare un processore più veloce. | Aspetterebbe il disco ancora più a lungo, in proporzione.
( ) Avviare altri programmi, visto che il processore è libero. | Toglierebbero altri quadri a chi ne ha già pochi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una pagina assente ferma l'istruzione, arriva dal disco, e l'istruzione si ripete.
- La regola ottima manda via chi serve più tardi; LRU scommette che il futuro somigli al passato recente.
- Con «la più vecchia» più memoria può dare più mancate; con LRU mai.
- Se gli insiemi di lavoro superano la memoria conviene far girare meno programmi.
:::

**Prima di questa lezione**: [Memoria virtuale](unit:sistemi-operativi-2).

**Dopo questa lezione**: [Creazione dei processi e scrittura sicura dei file](unit:sistemi-operativi-4).

**Per approfondire**: L. Bélády, R. Nelson e G. Shedler, *An Anomaly in Space-Time Characteristics of Certain Programs Running in a Paging Machine*, 1969; R. Arpaci-Dusseau e A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*.
