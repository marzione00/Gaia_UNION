---
unit: insiemi-e-relazioni-4
titolo: Basi di dati, ordini, paradossi
sottotitolo: Le relazioni al lavoro: interrogare tabelle, mettere in fila compiti, scoprire i limiti della parola «insieme»
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ordine di installazione di componenti
Un programma ha bisogno di sei componenti. La grafica richiede la libreria matematica e il sistema a finestre; il sistema a finestre richiede il nucleo; anche la matematica richiede il nucleo; l'applicazione richiede la grafica e la rete; la rete richiede il nucleo. In quale ordine installarli?
:::

Il nucleo va per primo e l'applicazione per ultima. Fra matematica e finestre, invece, l'ordine è indifferente: nessuna delle due ha bisogno dell'altra. Le precedenze formano una relazione che mette in fila alcune coppie e lascia libere altre. Relazioni come questa governano compilazioni, cantieri, piani di studio. Altre relazioni, fatte di righe e colonne, sono ciò che una base di dati custodisce. Le proprietà studiate nelle lezioni precedenti dicono che cosa si può chiedere loro.

## L'idea in parole {#idea}

::: idea Prima si scrive la relazione, poi la si interroga
Una tabella è un insieme di righe, e ogni riga è una frase vera: «Ada ha preso $28$ in fisica». Le domande sono operazioni fra insiemi: scegliere righe, tenere colonne, unire tabelle che hanno una colonna in comune. Un ordine è una tabella con due colonne, «viene prima» e «viene dopo», e la domanda è come disporre tutti senza violarla.
:::

Vestirsi al mattino è un ordine parziale. Le calze vengono prima delle scarpe, la camicia prima della giacca, e fra calze e camicia ciascuno fa come vuole. Le mattine corrette sono molte, e quelle sbagliate si riconoscono subito.

L'analogia ha due limiti.

- I vestiti si vedono, e un ordine impossibile salta all'occhio. Fra migliaia di componenti un ciclo di richieste, $A$ chiede $B$ che chiede $C$ che chiede $A$, si nasconde bene, e va cercato con un algoritmo.
- Ogni guardaroba è un insieme senza sorprese. Lasciando formare insiemi con qualunque descrizione, invece, si arriva a una contraddizione, e la fine della lezione la mostra.

## L'esperimento guidato {#esperimento}

::: previsione Numero di ordinamenti compatibili
I sei componenti del problema si possono installare in molti ordini corretti. Quanti?
( ) $1$
( ) $2$
(x) $8$
( ) $720$
>>> esito
Nucleo al primo posto e applicazione all'ultimo. In mezzo ci sono matematica, finestre, grafica e rete, con la grafica dopo matematica e finestre. Senza la rete gli ordini sono due; la rete si può inserire in ciascuno dei quattro posti: $2\cdot 4=8$. Senza vincoli sarebbero $6!=720$.
:::

::: laboratorio relazioni
{"vista":"proprieta","scelte":[{"nome":"le richieste dirette","righe":["011100","000010","000010","000001","000001","000000"],"nomi":["N","M","F","R","G","A"]},{"nome":"divide","righe":["111111","010111","001011","000101","000011","000001"],"nomi":["1","2","3","4","6","12"]},{"nome":"un ciclo","righe":["1100","0110","1010","0001"],"nomi":["A","B","C","D"]}]}
---
Una freccia da $a$ a $b$ dice che $a$ viene prima di $b$. Nel primo esempio $N$ è il nucleo, $M$ la matematica, $F$ le finestre, $R$ la rete, $G$ la grafica, $A$ l'applicazione. Aggiungi ciò che manca per la riflessività e per la transitività: compare una fila possibile. Fai lo stesso con il ciclo: perché l'antisimmetria si rompe?
:::

La chiusura trasforma le richieste dirette in quelle complete: l'applicazione ha bisogno del nucleo anche se nessuno l'ha scritto. Nel ciclo la chiusura aggiunge le frecce di ritorno, e $A$ verrebbe prima e dopo $B$. Un ciclo di precedenze è un ordine impossibile, e il laboratorio lo segnala con una coppia reciproca.

## Il formalismo {#formalismo}

**Le tabelle.** Una relazione può avere più di due colonne: un insieme di terne, di quaterne. Edgar Codd propose nel 1970 di vedere così le basi di dati, e di interrogarle con poche operazioni.

| Operazione | Simbolo | Che cosa fa | In SQL |
|---|---|---|---|
| selezione | $\sigma_{c}(R)$ | tiene le righe che soddisfano $c$ | `WHERE` |
| proiezione | $\pi_{X}(R)$ | tiene le colonne in $X$, senza doppioni | `SELECT DISTINCT` |
| giunzione | $R\bowtie S$ | unisce le righe che coincidono nelle colonne comuni | `JOIN` |
| unione, differenza | $\cup$, $\setminus$ | fra tabelle con le stesse colonne | `UNION`, `EXCEPT` |

Ogni operazione prende tabelle e restituisce una tabella, quindi le domande si compongono come formule. «I nomi di chi ha superato fisica» è $\pi_{\text{nome}}\big(\sigma_{\text{corso}=\text{fisica}}(\text{Studenti}\bowtie\text{Esami})\big)$.

**Gli ordini.** Il confronto fra due elementi può mancare, e la definizione ne tiene conto.

::: definizione Ordine parziale e totale
Una relazione riflessiva, antisimmetrica e transitiva su $A$ è un **ordine parziale**, e si scrive $a\preceq b$. Se inoltre due elementi qualsiasi sono confrontabili, $a\preceq b$ oppure $b\preceq a$, l'ordine è **totale**.
:::

I numeri con $\le$ hanno un ordine totale. L'inclusione $\subseteq$ fra insiemi e la divisibilità fra numeri sono ordini parziali: $\{1\}$ e $\{2\}$ sono inconfrontabili, e così $4$ e $6$.

::: lettura I divisori di dodici
{"w":420,"h":256,"items":[{"t":"line","p":[196.6,210.6,163.4,177.4],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[223.4,210.6,256.6,177.4],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[137.0,150.1,103.0,113.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[163.0,150.1,197.0,113.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[257.0,150.1,223.0,113.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[103.0,86.1,137.0,49.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[197.0,86.1,163.0,49.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[112,100,188,100],"c":"force4","w":1.8,"dash":true,"parte":"n"},{"t":"circle","p":[210,224,19],"c":"body","parte":"m"},{"t":"poly","pts":[[229.0,224.0],[228.9,222.3],[228.7,220.7],[228.4,219.1],[227.9,217.5],[227.2,216.0],[226.5,214.5],[225.6,213.1],[224.6,211.8],[223.4,210.6],[222.2,209.4],[220.9,208.4],[219.5,207.5],[218.0,206.8],[216.5,206.1],[214.9,205.6],[213.3,205.3],[211.7,205.1],[210.0,205.0],[208.3,205.1],[206.7,205.3],[205.1,205.6],[203.5,206.1],[202.0,206.8],[200.5,207.5],[199.1,208.4],[197.8,209.4],[196.6,210.6],[195.4,211.8],[194.4,213.1],[193.5,214.5],[192.8,216.0],[192.1,217.5],[191.6,219.1],[191.3,220.7],[191.1,222.3],[191.0,224.0],[191.1,225.7],[191.3,227.3],[191.6,228.9],[192.1,230.5],[192.8,232.0],[193.5,233.5],[194.4,234.9],[195.4,236.2],[196.6,237.4],[197.8,238.6],[199.1,239.6],[200.5,240.5],[202.0,241.2],[203.5,241.9],[205.1,242.4],[206.7,242.7],[208.3,242.9],[210.0,243.0],[211.7,242.9],[213.3,242.7],[214.9,242.4],[216.5,241.9],[218.0,241.2],[219.5,240.5],[220.9,239.6],[222.2,238.6],[223.4,237.4],[224.6,236.2],[225.6,234.9],[226.5,233.5],[227.2,232.0],[227.9,230.5],[228.4,228.9],[228.7,227.3],[228.9,225.7],[229.0,224.0]],"close":true,"c":"force","w":2.2,"parte":"m"},{"t":"text","p":[210,229.5],"s":"1","c":"force","size":18,"parte":"m"},{"t":"circle","p":[150,164,19],"c":"body","parte":"i"},{"t":"poly","pts":[[169.0,164.0],[168.9,162.3],[168.7,160.7],[168.4,159.1],[167.9,157.5],[167.2,156.0],[166.5,154.5],[165.6,153.1],[164.6,151.8],[163.4,150.6],[162.2,149.4],[160.9,148.4],[159.5,147.5],[158.0,146.8],[156.5,146.1],[154.9,145.6],[153.3,145.3],[151.7,145.1],[150.0,145.0],[148.3,145.1],[146.7,145.3],[145.1,145.6],[143.5,146.1],[142.0,146.8],[140.5,147.5],[139.1,148.4],[137.8,149.4],[136.6,150.6],[135.4,151.8],[134.4,153.1],[133.5,154.5],[132.8,156.0],[132.1,157.5],[131.6,159.1],[131.3,160.7],[131.1,162.3],[131.0,164.0],[131.1,165.7],[131.3,167.3],[131.6,168.9],[132.1,170.5],[132.8,172.0],[133.5,173.5],[134.4,174.9],[135.4,176.2],[136.6,177.4],[137.8,178.6],[139.1,179.6],[140.5,180.5],[142.0,181.2],[143.5,181.9],[145.1,182.4],[146.7,182.7],[148.3,182.9],[150.0,183.0],[151.7,182.9],[153.3,182.7],[154.9,182.4],[156.5,181.9],[158.0,181.2],[159.5,180.5],[160.9,179.6],[162.2,178.6],[163.4,177.4],[164.6,176.2],[165.6,174.9],[166.5,173.5],[167.2,172.0],[167.9,170.5],[168.4,168.9],[168.7,167.3],[168.9,165.7],[169.0,164.0]],"close":true,"c":"ax","w":2.2,"parte":"i"},{"t":"text","p":[150,169.5],"s":"2","c":"ax","size":18,"parte":"i"},{"t":"circle","p":[270,164,19],"c":"body","parte":"i"},{"t":"poly","pts":[[289.0,164.0],[288.9,162.3],[288.7,160.7],[288.4,159.1],[287.9,157.5],[287.2,156.0],[286.5,154.5],[285.6,153.1],[284.6,151.8],[283.4,150.6],[282.2,149.4],[280.9,148.4],[279.5,147.5],[278.0,146.8],[276.5,146.1],[274.9,145.6],[273.3,145.3],[271.7,145.1],[270.0,145.0],[268.3,145.1],[266.7,145.3],[265.1,145.6],[263.5,146.1],[262.0,146.8],[260.5,147.5],[259.1,148.4],[257.8,149.4],[256.6,150.6],[255.4,151.8],[254.4,153.1],[253.5,154.5],[252.8,156.0],[252.1,157.5],[251.6,159.1],[251.3,160.7],[251.1,162.3],[251.0,164.0],[251.1,165.7],[251.3,167.3],[251.6,168.9],[252.1,170.5],[252.8,172.0],[253.5,173.5],[254.4,174.9],[255.4,176.2],[256.6,177.4],[257.8,178.6],[259.1,179.6],[260.5,180.5],[262.0,181.2],[263.5,181.9],[265.1,182.4],[266.7,182.7],[268.3,182.9],[270.0,183.0],[271.7,182.9],[273.3,182.7],[274.9,182.4],[276.5,181.9],[278.0,181.2],[279.5,180.5],[280.9,179.6],[282.2,178.6],[283.4,177.4],[284.6,176.2],[285.6,174.9],[286.5,173.5],[287.2,172.0],[287.9,170.5],[288.4,168.9],[288.7,167.3],[288.9,165.7],[289.0,164.0]],"close":true,"c":"ax","w":2.2,"parte":"i"},{"t":"text","p":[270,169.5],"s":"3","c":"ax","size":18,"parte":"i"},{"t":"circle","p":[90,100,19],"c":"body","parte":"n"},{"t":"poly","pts":[[109.0,100.0],[108.9,98.3],[108.7,96.7],[108.4,95.1],[107.9,93.5],[107.2,92.0],[106.5,90.5],[105.6,89.1],[104.6,87.8],[103.4,86.6],[102.2,85.4],[100.9,84.4],[99.5,83.5],[98.0,82.8],[96.5,82.1],[94.9,81.6],[93.3,81.3],[91.7,81.1],[90.0,81.0],[88.3,81.1],[86.7,81.3],[85.1,81.6],[83.5,82.1],[82.0,82.8],[80.5,83.5],[79.1,84.4],[77.8,85.4],[76.6,86.6],[75.4,87.8],[74.4,89.1],[73.5,90.5],[72.8,92.0],[72.1,93.5],[71.6,95.1],[71.3,96.7],[71.1,98.3],[71.0,100.0],[71.1,101.7],[71.3,103.3],[71.6,104.9],[72.1,106.5],[72.8,108.0],[73.5,109.5],[74.4,110.9],[75.4,112.2],[76.6,113.4],[77.8,114.6],[79.1,115.6],[80.5,116.5],[82.0,117.2],[83.5,117.9],[85.1,118.4],[86.7,118.7],[88.3,118.9],[90.0,119.0],[91.7,118.9],[93.3,118.7],[94.9,118.4],[96.5,117.9],[98.0,117.2],[99.5,116.5],[100.9,115.6],[102.2,114.6],[103.4,113.4],[104.6,112.2],[105.6,110.9],[106.5,109.5],[107.2,108.0],[107.9,106.5],[108.4,104.9],[108.7,103.3],[108.9,101.7],[109.0,100.0]],"close":true,"c":"force4","w":2.2,"parte":"n"},{"t":"text","p":[90,105.5],"s":"4","c":"force4","size":18,"parte":"n"},{"t":"circle","p":[210,100,19],"c":"body","parte":"n"},{"t":"poly","pts":[[229.0,100.0],[228.9,98.3],[228.7,96.7],[228.4,95.1],[227.9,93.5],[227.2,92.0],[226.5,90.5],[225.6,89.1],[224.6,87.8],[223.4,86.6],[222.2,85.4],[220.9,84.4],[219.5,83.5],[218.0,82.8],[216.5,82.1],[214.9,81.6],[213.3,81.3],[211.7,81.1],[210.0,81.0],[208.3,81.1],[206.7,81.3],[205.1,81.6],[203.5,82.1],[202.0,82.8],[200.5,83.5],[199.1,84.4],[197.8,85.4],[196.6,86.6],[195.4,87.8],[194.4,89.1],[193.5,90.5],[192.8,92.0],[192.1,93.5],[191.6,95.1],[191.3,96.7],[191.1,98.3],[191.0,100.0],[191.1,101.7],[191.3,103.3],[191.6,104.9],[192.1,106.5],[192.8,108.0],[193.5,109.5],[194.4,110.9],[195.4,112.2],[196.6,113.4],[197.8,114.6],[199.1,115.6],[200.5,116.5],[202.0,117.2],[203.5,117.9],[205.1,118.4],[206.7,118.7],[208.3,118.9],[210.0,119.0],[211.7,118.9],[213.3,118.7],[214.9,118.4],[216.5,117.9],[218.0,117.2],[219.5,116.5],[220.9,115.6],[222.2,114.6],[223.4,113.4],[224.6,112.2],[225.6,110.9],[226.5,109.5],[227.2,108.0],[227.9,106.5],[228.4,104.9],[228.7,103.3],[228.9,101.7],[229.0,100.0]],"close":true,"c":"force4","w":2.2,"parte":"n"},{"t":"text","p":[210,105.5],"s":"6","c":"force4","size":18,"parte":"n"},{"t":"circle","p":[150,36,19],"c":"body","parte":"x"},{"t":"poly","pts":[[169.0,36.0],[168.9,34.3],[168.7,32.7],[168.4,31.1],[167.9,29.5],[167.2,28.0],[166.5,26.5],[165.6,25.1],[164.6,23.8],[163.4,22.6],[162.2,21.4],[160.9,20.4],[159.5,19.5],[158.0,18.8],[156.5,18.1],[154.9,17.6],[153.3,17.3],[151.7,17.1],[150.0,17.0],[148.3,17.1],[146.7,17.3],[145.1,17.6],[143.5,18.1],[142.0,18.8],[140.5,19.5],[139.1,20.4],[137.8,21.4],[136.6,22.6],[135.4,23.8],[134.4,25.1],[133.5,26.5],[132.8,28.0],[132.1,29.5],[131.6,31.1],[131.3,32.7],[131.1,34.3],[131.0,36.0],[131.1,37.7],[131.3,39.3],[131.6,40.9],[132.1,42.5],[132.8,44.0],[133.5,45.5],[134.4,46.9],[135.4,48.2],[136.6,49.4],[137.8,50.6],[139.1,51.6],[140.5,52.5],[142.0,53.2],[143.5,53.9],[145.1,54.4],[146.7,54.7],[148.3,54.9],[150.0,55.0],[151.7,54.9],[153.3,54.7],[154.9,54.4],[156.5,53.9],[158.0,53.2],[159.5,52.5],[160.9,51.6],[162.2,50.6],[163.4,49.4],[164.6,48.2],[165.6,46.9],[166.5,45.5],[167.2,44.0],[167.9,42.5],[168.4,40.9],[168.7,39.3],[168.9,37.7],[169.0,36.0]],"close":true,"c":"force2","w":2.2,"parte":"x"},{"t":"text","p":[150,41.5],"s":"12","c":"force2","size":18,"parte":"x"},{"t":"text","p":[182,42],"s":"massimo","c":"force2","size":15,"a":"start","parte":"x"},{"t":"text","p":[246,230],"s":"minimo","c":"force","size":15,"a":"start","parte":"m"}]}
---
$$\parte{m}{1}\;\mid\;\parte{i}{2}\;\mid\;\parte{i}{6}\;\mid\;\parte{x}{12}\qquad\parte{n}{4\nmid 6,\;\;6\nmid 4}$$

[m] $1$ : il **minimo**: divide tutti
[x] $12$ : il **massimo**: è multiplo di tutti
[i] $2\mid6$ : un tratto unisce due elementi se il primo precede il secondo e nessuno sta in mezzo; il resto si ottiene salendo
[n] $4,6$ : nessuna salita li collega: sono inconfrontabili
:::

Un elemento è **minimale** se nessun altro lo precede. Di minimali ce ne possono essere molti, mentre il minimo, che precede tutti, è al più uno. Fra i divisori di $12$ diversi da $1$, i minimali sono $2$ e $3$, e il minimo manca.

::: legge Ordinamento topologico
Ogni ordine parziale su un insieme finito si può estendere a un ordine totale: si sceglie un elemento minimale, lo si mette in fila, lo si toglie, e si ripete.
:::

::: approfondimento Paradosso di Russell
Per Cantor un insieme era una raccolta qualsiasi di oggetti descritti da una proprietà. Nel 1901 Bertrand Russell provò la proprietà «non appartenere a se stesso». Sia $R=\{x : x\notin x\}$. $R$ appartiene a $R$? Se sì, deve soddisfare la proprietà, e quindi $R\notin R$. Se no, la soddisfa, e quindi $R\in R$. In breve $R\in R\leftrightarrow R\notin R$, una contraddizione. È il ragionamento della diagonale rivolto contro l'insieme di tutti gli insiemi. Il rimedio, costruito da Zermelo e da altri nei primi decenni del Novecento, è limitare le regole di formazione: una proprietà può **ritagliare** un insieme da uno già dato, $\{x\in A : P(x)\}$, e da sola è insufficiente a crearne uno. Con questa cautela il ragionamento di Russell cambia natura: dimostra che $\{x\in A : x\notin x\}$ sta fuori da $A$, quindi che nessun insieme contiene tutto. Una contraddizione è diventata un teorema.
:::

## Le dimostrazioni {#dimostrazione}

**Un minimale esiste sempre.** Sia $A$ un insieme finito con almeno un elemento, dotato di un ordine parziale. Si parte da $a_0$ qualsiasi. Se ha un predecessore diverso da sé, si passa a quello, e così via: $a_0\succ a_1\succ a_2\succ\dots$ Gli elementi incontrati sono tutti diversi: se uno tornasse, per transitività precederebbe e seguirebbe il vicino, contro l'antisimmetria. $A$ è finito, quindi il cammino si ferma, e si ferma in un minimale. $\square$

**L'ordinamento è corretto.** Ogni elemento entra in fila quando è minimale fra i rimasti, cioè quando tutti i suoi predecessori sono già entrati. Quindi $a\preceq b$ con $a\neq b$ implica che $a$ sta prima di $b$. $\square$

## Esempi svolti {#esempi}

::: esempio Interrogazione di due tabelle
Studenti $=\{(1,\text{Ada}),(2,\text{Bo}),(3,\text{Cy})\}$, Esami $=\{(1,\text{F},28),(1,\text{M},30),(2,\text{M},24)\}$. Chi ha dato matematica e mai fisica?

**Due selezioni.** Codici con M: $\{1,2\}$. Codici con F: $\{1\}$.

**La differenza.** $\{1,2\}\setminus\{1\}=\{2\}$, e la giunzione con gli studenti dà Bo.

**La scorciatoia sbagliata.** Selezionare le righe con corso diverso da F terrebbe $(1,\text{M},30)$, quindi anche Ada. «Mai» riguarda tutte le righe di uno studente, e una riga alla volta è impossibile vederlo.
:::

::: esempio Dimensione di una giunzione
Una tabella di $1000$ clienti e una di $50\,000$ ordini, ciascuno con il codice del suo cliente.

**Prodotto e giunzione.** $1000\times50\,000$ coppie, cinquanta milioni. Quelle che coincidono nel codice sono $50\,000$: ogni ordine trova un solo cliente, perché da ordine a cliente c'è una **funzione**.

**La chiave.** Una colonna che identifica le righe si chiama chiave: su di essa la proiezione è iniettiva.

**Se la chiave manca.** Due clienti con lo stesso codice raddoppierebbero le righe dei loro ordini, e i totali sarebbero sbagliati in silenzio.
:::

::: esempio Ordinamenti totali di un ordine parziale
Calze prima di scarpe, camicia prima di giacca: in quanti ordini ci si può vestire?

**Tutti gli ordini.** $4!=24$.

**Le simmetrie.** In metà degli ordini le calze precedono le scarpe, e in metà di questi la camicia precede la giacca. Restano $24:4=6$.

**Un vincolo in più.** Se le scarpe vanno anche dopo la camicia, il conto per simmetria si ferma, e conviene elencare: gli ordini sono $5$.
:::

Il programma esegue una giunzione con una riga di Python, poi mette in fila i componenti e riconosce un ciclo.

```python Una giunzione e una fila
studenti = {(1, "Ada"), (2, "Bo"), (3, "Cy")}
esami = {(1, "F", 28), (1, "M", 30), (2, "M", 24)}
giunzione = {(n, c, v) for i, n in studenti for j, c, v in esami if i == j}
print(sorted(giunzione))

def fila(richiede):
    richiede, uscita = {k: set(v) for k, v in richiede.items()}, []
    while richiede:
        liberi = sorted(k for k, v in richiede.items() if not v)
        if not liberi:
            return uscita, "ciclo fra " + " ".join(sorted(richiede))
        k = liberi[0]
        uscita.append(k)
        del richiede[k]
        for v in richiede.values():
            v.discard(k)
    return uscita, "completa"

componenti = {"N": "", "M": "N", "F": "N", "R": "N", "G": "MF", "A": "GR"}
print(*fila(componenti))
print(*fila(componenti | {"M": "NG"}))
>>> uscita
[('Ada', 'F', 28), ('Ada', 'M', 30), ('Bo', 'M', 24)]
['N', 'F', 'M', 'G', 'R', 'A'] completa
['N', 'F', 'R'] ciclo fra A G M
```

Nel secondo caso la matematica chiede la grafica, che chiede la matematica. Il programma installa ciò che può e si ferma, indicando i componenti ancora bloccati: nel gruppo c'è il ciclo, insieme a chi lo aspetta.

## Gli errori tipici {#errori}

::: errore Massimo confuso con massimale
«Il miglior telefono» è un massimo che di solito manca. Se si confrontano prezzo e batteria, un telefono è superato quando un altro è migliore in entrambi; quelli mai superati sono molti, e la scelta fra loro richiede un criterio in più.
:::

::: errore Elementi inconfrontabili trattati come uguali
$4$ e $6$ sono inconfrontabili per divisibilità, e così $4$ e $3$; ma $3$ divide $6$. L'inconfrontabilità manca di transitività, quindi raggruppare gli elementi inconfrontabili in classi è impossibile.
:::

::: errore Righe duplicate in una tabella
Nella teoria una relazione è un insieme. I sistemi reali conservano le righe ripetute finché non si scrive `DISTINCT`, e contare righe o contare persone dà numeri diversi.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento di ordini parziali e totali [base]
Quali sono ordini parziali, e quali totali? Fra parole, l'ordine alfabetico; fra persone, «è antenato di, o è la stessa persona»; fra persone, «è alto almeno quanto»; fra insiemi, $\subseteq$.
>>> soluzione
**Alfabetico.** Totale: due parole diverse si confrontano sempre.
---
**Antenati.** Parziale: due cugini sono inconfrontabili.
---
**Altezza.** Manca l'antisimmetria: due persone diverse possono essere alte uguali.
---
**Inclusione.** Parziale, appena l'insieme di partenza ha due elementi.
:::

::: esercizio Espressioni di algebra relazionale [base]
Dalle due tabelle dell'esempio ricava con selezioni, proiezioni e giunzioni: i nomi di chi ha un voto da $28$ in su; i corsi sostenuti da Ada; gli studenti senza esami.
>>> soluzione
**La prima.** Righe con voto $\ge28$: entrambe di codice $1$. Giunzione e proiezione sul nome: Ada, una volta sola.
---
**La seconda.** Selezione sul nome dopo la giunzione, proiezione sul corso: F e M.
---
**La terza.** Tutti i codici meno quelli presenti negli esami: $\{1,2,3\}\setminus\{1,2\}=\{3\}$, Cy.
:::

::: esercizio Diagramma di Hasse dei divisori di $30$ [medio]
Disegna l'ordine di divisibilità sui divisori di $30$ e confrontalo con l'inclusione fra i sottoinsiemi di $\{2,3,5\}$.
>>> soluzione
**I divisori.** $1$; $2,3,5$; $6,10,15$; $30$. Otto in quattro piani, e ogni tratto moltiplica per un primo.
---
**Il confronto.** A ogni divisore si associa l'insieme dei suoi fattori primi: $6\mapsto\{2,3\}$, $1\mapsto\varnothing$. È biunivoca.
---
**L'ordine si conserva.** $a\mid b$ se e solo se i fattori di $a$ sono fra quelli di $b$. I due diagrammi sono lo stesso cubo. Con $12=2^2\cdot 3$ il trucco fallisce, perché il $2$ compare due volte.
:::

::: esercizio Ordinamenti topologici dei divisori di $12$ [medio]
In quanti modi si possono mettere in fila i divisori di $12$ in modo che ciascuno venga dopo tutti i suoi divisori?
>>> soluzione
**Gli estremi.** $1$ per primo, $12$ per ultimo. Restano $2,3,4,6$ con $2$ prima di $4$ e di $6$, $3$ prima di $6$.
---
**Si elenca secondo l'ultimo.** Se chiude $6$: $2,3,4$ con $2$ prima di $4$, tre modi. Se chiude $4$: $2,3,6$ con $6$ dopo entrambi, due modi.
---
**Il totale.** $5$ file.
:::

::: esercizio Paradosso del barbiere [avanzato]
Un barbiere rade tutti e soli gli abitanti del villaggio che rinunciano a radersi da soli. Mostra che un tale barbiere, abitante del villaggio, è impossibile. Un bibliotecario vuole poi compilare il catalogo di tutti i cataloghi che non citano se stessi. Ci riesce?
>>> soluzione
**In formula.** Con $S(x,y)$ «$x$ rade $y$»: $\exists b\,\forall x\,\big(S(b,x)\leftrightarrow\lnot S(x,x)\big)$.
---
**Il caso fatale.** Per $x=b$ si legge $S(b,b)\leftrightarrow\lnot S(b,b)$, una contraddizione. Il barbiere manca, e niente di strano: la descrizione era incoerente.
---
**Il catalogo.** È lo stesso schema: arrivati alla riga del catalogo stesso, scriverla e ometterla sono entrambi errori. Per gli insiemi la conclusione è identica, e per questo l'esistenza va garantita da un assioma.
:::

## Hai capito? {#domande}

::: domanda Vincoli ciclici
Un piano di lavoro contiene: $A$ prima di $B$, $B$ prima di $C$, $C$ prima di $A$. Che cosa si può fare?
( ) Partire da $A$, che è scritto per primo. | $A$ aspetta $C$.
(x) Togliere almeno una richiesta. | Nel ciclo manca un elemento minimale da cui cominciare.
( ) Cercare con pazienza un ordine corretto. | L'antisimmetria è violata: ordini corretti sono assenti.
:::

::: domanda Risultato di una giunzione naturale
Tabella $R$ con le righe $(1,a)$, $(2,b)$ e tabella $S$ con $(1,x)$, $(1,y)$, $(3,z)$. La giunzione sulla prima colonna ha:
(x) $2$ righe. | $(1,a,x)$ e $(1,a,y)$; $2$ e $3$ sono senza compagno.
( ) $6$ righe. | È il prodotto cartesiano, prima di confrontare i codici.
( ) $3$ righe. | La riga $(3,z)$ resta fuori: in $R$ manca il $3$.
:::

::: domanda Restrizioni alla formazione degli insiemi
Che cosa insegna il paradosso di Russell sulla parola «insieme»?
( ) Che gli insiemi infiniti sono contraddittori. | L'infinito è estraneo al ragionamento.
( ) Che la logica ha un errore. | Il ragionamento è valido: cade l'ipotesi da cui parte.
(x) Che una descrizione da sola può mancare di un insieme corrispondente. | Una proprietà ritaglia da un insieme già dato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una tabella è una relazione; selezione, proiezione e giunzione la interrogano.
- Ordine parziale: riflessivo, antisimmetrico, transitivo. Alcune coppie possono essere inconfrontabili.
- Un insieme finito ordinato ha sempre un minimale: togliendoli uno alla volta si ottiene una fila corretta.
- Una proprietà ritaglia un insieme da un altro. Usata senza limiti porta al paradosso di Russell.
:::

**Prima di questa lezione**: [Relazioni, funzioni, classi](unit:insiemi-e-relazioni-2), [Cardinalità degli insiemi infiniti](unit:insiemi-e-relazioni-3).

**Dopo questa lezione**: [Principio di induzione](unit:induzione-e-ricorrenze-1), [Gradi, cammini, alberi](unit:grafi-e-alberi-2).

**Per approfondire**: B. Russell, *Introduzione alla filosofia matematica*; R. Ramakrishnan e J. Gehrke, *Sistemi di basi di dati*.
