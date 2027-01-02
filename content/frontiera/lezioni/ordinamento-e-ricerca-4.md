---
unit: ordinamento-e-ricerca-4
titolo: Motori di ricerca e indice inverso
sottotitolo: Come fa un motore di ricerca a rispondere prima che tu abbia finito di aspettare
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Indice inverso di un motore di ricerca
Scrivi «vulcani Islanda» e in un quinto di secondo compaiono le pagine che contengono entrambe le parole, fra decine di miliardi. Leggere una pagina richiede almeno qualche microsecondo: rileggerle tutte a ogni domanda prenderebbe ore. Che cosa è stato preparato **prima**, e perché rispondere diventa così rapido?
:::

La risposta è l'indice analitico, quello in fondo ai libri. Da ogni parola porta alle pagine. Con le pagine **in ordine**, trovare quelle comuni a due parole diventa una passeggiata lungo due elenchi.

## L'idea in parole {#idea}

::: idea Due elenchi e due dita
Hai l'elenco in ordine alfabetico degli iscritti a scacchi e quello degli iscritti a teatro, e cerchi chi è in entrambi. Metti un dito in cima a ciascuno. Se i nomi sono uguali, hai trovato: segna e fai scendere tutte e due le dita. Se uno viene prima nell'alfabeto, **quello** non può essere nell'altro elenco: fai scendere solo il suo dito. In una passata hai finito.
:::

È lo stesso movimento con cui si fondono due file ordinate. L'ordine permette di scartare senza guardare: chi è rimasto indietro è escluso per sempre.

L'analogia ha due limiti.

- Due elenchi di classe hanno lunghezze simili. «Islanda» sta in milioni di pagine e «il» in miliardi: con elenchi così diversi conviene **saltare** invece di camminare.
- Con gli iscritti si vogliono tutti i nomi. Una ricerca trova milioni di pagine e ne mostra dieci: bisogna anche decidere quali.

## L'esperimento guidato {#esperimento}

::: previsione Intersezione di elenchi di lunghezza diversa
Una parola rara compare in mille pagine, una comune in dieci milioni. I due elenchi sono ordinati. Quale metodo trova le pagine comuni con meno confronti?
( ) Le due dita.
(x) Cercare ognuna delle mille nell'elenco lungo, dimezzando.
( ) Cercare ognuna delle dieci milioni nell'elenco corto.
( ) Sono equivalenti.
>>> esito
Le due dita percorrono tutto l'elenco lungo: circa dieci milioni di passi. Dimezzare costa $24$ confronti per ogni pagina rara: $24\,000$. Il metodo migliore dipende dal **rapporto** fra le lunghezze.
:::

::: laboratorio programma
{"scelte":[{"nome":"due dita","codice":["a = [2, 5, 8, 12, 19]","b = [3, 5, 12, 13, 19, 20]","i = 0","j = 0","comuni = []","while i < len(a) and j < len(b):","    if a[i] == b[j]:","        comuni.append(a[i])","        i = i + 1","        j = j + 1","    elif a[i] < b[j]:","        i = i + 1","    else:","        j = j + 1","print(comuni)"],"visite":true},{"nome":"costruire l'indice","codice":["pagine = [\"mare calmo\", \"vento e mare\", \"vento calmo\"]","indice = {}","for n in range(len(pagine)):","    for p in pagine[n].split():","        indice[p] = indice.get(p, []) + [n]","print(indice)"]}]}
---
Nel primo esempio quante volte si guarda la condizione del ciclo? È mai possibile perdere una pagina comune? Nel secondo, perché gli elenchi escono già in ordine senza ordinarli?
:::

Le pagine si leggono in ordine di numero, quindi ogni elenco cresce in ordine. È lavoro gratis, ed è ciò su cui si regge tutto il resto.

## Il formalismo {#formalismo}

::: definizione Indice inverso
Dati $N$ documenti numerati, l'**indice inverso** associa a ogni parola $w$ l'elenco ordinato $L_w$ dei documenti che la contengono. La sua lunghezza $n_w$ è la **frequenza** di $w$. Una domanda con più parole chiede l'intersezione dei loro elenchi.
:::

::: lettura Dalle parole alle pagine
{"w":384,"h":186,"items":[{"t":"poly","pts":[[16,40],[90,40],[90,74],[16,74]],"close":true,"c":"force2","w":2,"parte":"a"},{"t":"text","p":[53,62],"s":"mare","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[94,57,122,57],"c":"force2","w":2.2,"parte":"a"},{"t":"poly","pts":[[128,40],[168,40],[168,74],[128,74]],"close":true,"c":"force2","w":1.8,"parte":"a"},{"t":"text","p":[148.0,62.6],"s":"2","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[168,40],[208,40],[208,74],[168,74]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[188.0,62.6],"s":"5","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[208,40],[248,40],[248,74],[208,74]],"close":true,"c":"force2","w":1.8,"parte":"a"},{"t":"text","p":[228.0,62.6],"s":"8","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[248,40],[288,40],[288,74],[248,74]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[268.0,62.6],"s":"12","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[288,40],[328,40],[328,74],[288,74]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[308.0,62.6],"s":"19","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[16,130],[90,130],[90,164],[16,164]],"close":true,"c":"force4","w":2,"parte":"b"},{"t":"text","p":[53,152],"s":"vento","c":"force4","size":16,"parte":"b"},{"t":"arrow","p":[94,147,122,147],"c":"force4","w":2.2,"parte":"b"},{"t":"poly","pts":[[128,130],[168,130],[168,164],[128,164]],"close":true,"c":"force4","w":1.8,"parte":"b"},{"t":"text","p":[148.0,152.6],"s":"3","c":"force4","size":16,"parte":"b"},{"t":"poly","pts":[[168,130],[208,130],[208,164],[168,164]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[188.0,152.6],"s":"5","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[208,130],[248,130],[248,164],[208,164]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[228.0,152.6],"s":"12","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[248,130],[288,130],[288,164],[248,164]],"close":true,"c":"force4","w":1.8,"parte":"b"},{"t":"text","p":[268.0,152.6],"s":"13","c":"force4","size":16,"parte":"b"},{"t":"poly","pts":[[288,130],[328,130],[328,164],[288,164]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[308.0,152.6],"s":"19","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[328,130],[368,130],[368,164],[328,164]],"close":true,"c":"force4","w":1.8,"parte":"b"},{"t":"text","p":[348.0,152.6],"s":"20","c":"force4","size":16,"parte":"b"},{"t":"line","p":[188,78,188,126],"c":"force","w":2.2,"dash":true,"parte":"x"},{"t":"line","p":[268,78,228,126],"c":"force","w":2.2,"dash":true,"parte":"x"},{"t":"line","p":[308,78,308,126],"c":"force","w":2.2,"dash":true,"parte":"x"}]}
---
$$\parte{a}{L_{\text{mare}}}\cap\parte{b}{L_{\text{vento}}}=\parte{x}{\{5,12,19\}}$$

[a] $L$ : le pagine che contengono la prima parola, in ordine
[b] $L$ : quelle che contengono la seconda
[x] $\cap$ : le pagine presenti in entrambi: si trovano avanzando nei due elenchi insieme
:::

**Tre modi di intersecare**, con $m\le n$ le due lunghezze.

| Metodo | Passi | Conviene |
|---|---|---|
| due dita | al più $m+n-1$ | lunghezze simili |
| ricerca per metà | $m\log_2n$ | $m$ molto piccolo |
| a salti | circa $2m\log_2\tfrac nm$ | quasi sempre |

**A salti.** Dalla posizione raggiunta si prova $1$, $2$, $4$, $8$ posti più avanti, finché si supera il numero cercato; poi si dimezza nell'ultimo tratto. Per avanzare di $g$ posti bastano circa $2\log_2g$ confronti: poco se il prossimo è vicino, poco anche se è lontano.

::: definizione Peso di una parola e punteggio
Il **peso** di una parola è $p_w=\log_2\tfrac N{n_w}$. Il **punteggio** di un documento per una domanda è la somma dei pesi delle parole della domanda che contiene, corretta da altri segnali.
:::

Una parola presente in una pagina su due pesa $1$ bit, una presente in una su un milione ne pesa quasi venti: trovarla restringe molto di più. È la stessa misura della sorpresa di un evento.

**I dieci migliori.** Con un mucchio di dieci posti si scorrono i risultati una volta sola, senza ordinarli. Se le pagine sono divise fra mille macchine, ognuna trova i **propri** dieci, e i dieci veri sono fra quei diecimila.

::: approfondimento Concordanze di Roberto Busa
Nel Duecento un gruppo di frati domenicani di Parigi, guidati da Ugo di Saint-Cher, compilò a mano un elenco delle parole della Bibbia con i passi in cui compaiono: era un indice inverso, e servì a preparare prediche per secoli. Nel $1949$ un gesuita italiano, Roberto Busa, voleva fare lo stesso con le opere di Tommaso d'Aquino, circa undici milioni di parole. Andò a New York e convinse Thomas Watson, il capo della IBM, a prestargli macchine a schede. Il lavoro durò trent'anni: le parole passarono dalle schede ai nastri, e nel $1980$ si concluse la stampa di cinquantasei volumi. Molti fanno cominciare da lì lo studio dei testi con il calcolatore. Oggi lo stesso indice si costruisce in meno di un minuto su un telefono, e si può interrogare in rete.
:::

## Le dimostrazioni {#dimostrazione}

**Le due dita trovano tutto.** Invariante: le pagine comuni già trovate sono tutte quelle comuni che stanno prima dei due segni. Se $a_i=b_j$ si annota e si avanza da entrambe le parti. Se $a_i<b_j$, ogni elemento di $b$ da $j$ in poi è almeno $b_j>a_i$, e quelli prima di $j$ sono già stati esaminati: $a_i$ è estraneo a $b$, e scartarlo non perde nulla. L'altro caso è uguale. Ogni giro avanza almeno un segno: al più $m+n-1$ giri. $\square$

**I salti costano poco.** Cercando i $m$ elementi in fila si avanza nell'elenco lungo di $g_1,\dots,g_m$ posti, con $\sum g_i\le n$. Ogni avanzamento costa al più $2\log_2g_i+2$ confronti circa. Il logaritmo è concavo: a somma fissata, $\sum\log_2g_i$ è massima quando i salti sono tutti uguali, e vale $m\log_2\tfrac nm$. In tutto circa $2m\bigl(\log_2\tfrac nm+1\bigr)$. $\square$

## Esempi svolti {#esempi}

::: esempio Ordine di intersezione e peso dei termini
Si cercano pagine con «il», «vulcani», «Islanda», presenti in $9\cdot10^9$, $2\cdot10^7$ e $4\cdot10^7$ pagine su $10^{10}$. In che ordine conviene intersecare? Quali pesi hanno?

**I pesi.** «il»: $\log_2\tfrac{10}9\approx0{,}15$ bit. «vulcani»: $\log_2500\approx9$. «Islanda»: $\log_2250\approx8$.

**L'ordine.** Prima i due elenchi più corti. Il risultato avrà al più $2\cdot10^7$ pagine, quasi certamente molte meno, e contro quello si controlla «il».

**La scorciatoia.** «il» sposta il punteggio di un decimo di bit: spesso lo si ignora del tutto. L'ordine dei dieci migliori quasi mai cambia.
:::

::: esempio Compressione di un elenco di pagine
Un elenco di un milione di pagine su un miliardo usa $32$ bit per numero: quattro megabyte. Come si stringe?

**Le differenze.** L'elenco è ordinato: si conserva la distanza dalla pagina precedente, in media $1000$.

**I bit.** Un numero intorno a mille sta in circa $10$ bit, più qualcosa per dire dove finisce: $11$ o $12$ invece di $32$.

**Il guadagno doppio.** L'indice occupa un terzo, e leggerlo dal disco richiede un terzo del tempo. L'ordine serve anche a scrivere con meno bit.
:::

Il programma costruisce un indice, risponde a una domanda con i pesi, e conta i passi dei tre metodi su elenchi di mille e di un milione di numeri.

```python Un piccolo motore di ricerca
import heapq
import random
from collections import defaultdict
from math import log2

pagine = """il mare in inverno
vento freddo e mare mosso
il faro e il mare
ricette con il pesce di mare
il vento del nord
un faro nel vento sopra il mare""".splitlines()

indice = defaultdict(list)
for n, testo in enumerate(pagine):
    for p in set(testo.split()):
        indice[p].append(n)

def migliori(domanda, k=3):
    punti = defaultdict(float)
    for p in domanda.split():
        for n in indice.get(p, []):
            punti[n] += log2(len(pagine) / len(indice[p]))
    return heapq.nlargest(k, ((round(x, 2), n) for n, x in punti.items()))

for punteggio, n in migliori("il faro vento"):
    print(punteggio, pagine[n])

def dita(a, b):
    i = j = passi = 0
    while i < len(a) and j < len(b):
        x, y, passi = a[i], b[j], passi + 1
        i, j = i + (x <= y), j + (y <= x)
    return passi

def salti(a, b, da_capo):
    j = passi = 0
    for x in a:
        basso, alto = (0, len(b)) if da_capo else (j, j + 1)
        while not da_capo and alto <= len(b) and b[alto - 1] < x:
            basso, alto, passi = alto, 2 * alto - j, passi + 1
        alto = min(alto, len(b))
        while basso < alto:
            m, passi = (basso + alto) // 2, passi + 1
            basso, alto = (m + 1, alto) if b[m] < x else (basso, m)
        j = basso
    return passi

random.seed(1949)
b = sorted(random.sample(range(10**9), 10**6))
print("       m   due dita    a metà   a salti")
for m in (100, 10_000, 1_000_000):
    a = sorted(random.sample(range(10**9), m))
    print(f"{m:8}{dita(a, b):11}{salti(a, b, True):10}{salti(a, b, False):10}")
>>> uscita
2.85 un faro nel vento sopra il mare
1.85 il faro e il mare
1.26 il vento del nord
       m   due dita    a metà   a salti
     100     999672      1993      2511
   10000    1009712    199524    117631
 1000000    1998991  19951406   2120856
```

Con cento pagine rare i salti costano poche migliaia di confronti; con elenchi lunghi uguali tornano vicini alle due dita. Nella domanda, «il» conta quasi nulla e la pagina con «faro» e «vento» arriva prima.

## Gli errori tipici {#errori}

::: errore Scansione delle pagine a ogni richiesta
Va bene per cento file sul proprio disco. Quando le domande sono molte e i testi cambiano poco, si paga una volta la costruzione dell'indice e si risparmia sempre.
:::

::: errore Ordinamento completo dei risultati
Per i primi dieci basta un mucchio di dieci elementi: quasi tutti i candidati si scartano con **un** confronto.
:::

::: errore Presenza in un indice e affidabilità
Un indice dice dove compaiono le parole. Che la pagina sia affidabile è un'altra domanda, e il punteggio la sfiora appena, guardando per esempio chi la cita.
:::

## Esercizi {#esercizi}

::: esercizio Costruzione manuale di un indice [base]
Pagine: $1$ «gatto nero», $2$ «cane e gatto», $3$ «cane nero grande», $4$ «gatto grande». Scrivi gli elenchi di «gatto», «cane», «nero», «grande» e rispondi a «cane grande».
>>> soluzione
**Gli elenchi.** «gatto» $1,2,4$; «cane» $2,3$; «nero» $1,3$; «grande» $3,4$.
---
**La risposta.** $\{2,3\}\cap\{3,4\}=\{3\}$.
:::

::: esercizio Intersezione con due cursori [base]
Interseca $1,4,6,9,15$ e $2,4,5,9,10,11$ con le due dita. Scrivi le coppie confrontate. Quanti passi?
>>> soluzione
**Le coppie.** $(1,2)$, $(4,2)$, $(4,4)$ trovato, $(6,5)$, $(6,9)$, $(9,9)$ trovato, $(15,10)$, $(15,11)$.
---
**I passi.** Otto, sotto il massimo $5+6-1=10$: ogni coincidenza fa avanzare due dita insieme.
:::

::: esercizio Unione dei risultati di mille macchine [medio]
Le pagine sono divise fra mille macchine, e ognuna manda le proprie dieci migliori. Dimostra che le dieci migliori di tutte sono fra quelle ricevute. Basterebbero nove per macchina?
>>> soluzione
**La dimostrazione.** Se una pagina fra le dieci migliori mancasse, la sua macchina ne avrebbe mandate dieci migliori di lei. Allora in tutto ce ne sarebbero almeno dieci migliori: contraddizione.
---
**Nove.** Le dieci migliori potrebbero stare tutte sulla stessa macchina: la decima andrebbe persa.
---
**In pratica.** Con le pagine sparse a caso è quasi impossibile. Si può chiedere meno a ognuna, accettando un errore rarissimo, e risparmiare rete.
:::

::: esercizio Ricerca di una frase esatta [medio]
Si cerca la frase esatta «mare calmo». Perché gli elenchi di pagine sono insufficienti? Che cosa si aggiunge? Trova la frase con queste posizioni, a pagina $7$: «mare» in $3,18,40$; «calmo» in $12,19,33$.
>>> soluzione
**Che cosa manca.** La pagina «calmo il vento, mosso il mare» contiene entrambe le parole, lontane fra loro.
---
**Le posizioni.** Accanto a ogni pagina si conservano i posti della parola nel testo, in ordine.
---
**La ricerca.** Si interseca la prima lista, spostata di uno, con la seconda: $4,19,41$ e $12,19,33$ hanno in comune $19$. La frase comincia alla parola $18$. È lo stesso algoritmo, un piano più sotto.
:::

::: esercizio Scelta fra scansione e ricerca binaria [avanzato]
Due elenchi lunghi $m\le n$. Le due dita costano circa $m+n$, la ricerca per metà $m\log_2n$. Per $n=10^6$ trova il valore di $m$ in cui si equivalgono. Poi mostra che nessun metodo a confronti può fare meno di $\log_2\binom{m+n}m$ nel caso peggiore, e confronta quel numero con il costo a salti per $m=1000$.
>>> soluzione
**L'equilibrio.** $m+10^6=19{,}93\,m$, $m\approx52\,800$: circa un ventesimo di $n$.
---
**Il limite.** Se i due elenchi sono senza elementi comuni, il metodo deve averlo stabilito, e per farlo deve conoscere come si intercalano: due intercalazioni diverse con le stesse risposte lascerebbero due elementi vicini mai confrontati, che potrebbero essere uguali. Le intercalazioni sono $\binom{m+n}m$, e $p$ domande ne distinguono al più $2^p$. (Un confronto con tre esiti cambierebbe la base: con elenchi disgiunti l'esito «uguali» non capita mai.)
---
**Il confronto.** $\log_2\binom{1\,001\,000}{1000}\approx11\,400$. A salti: $2\cdot1000\cdot(\log_21000+1)\approx21\,900$. Meno del doppio del minimo assoluto, contro il milione delle due dita.
:::

## Hai capito? {#domande}

::: domanda Vantaggio degli elenchi ordinati
Che cosa si guadagna tenendo in ordine le pagine di ogni parola?
( ) Le pagine più importanti in cima. | L'ordine è per numero di pagina; l'importanza è un altro calcolo.
(x) Intersezioni in una passata, salti, e differenze che occupano pochi bit. | Tre vantaggi dalla stessa proprietà.
( ) Soltanto un aspetto più pulito. | L'ordine permette di scartare senza guardare.
:::

::: domanda Peso di un termine raro
In una domanda con «di», «gatto», «ornitorinco», quale parola pesa di più nel punteggio?
( ) «di», perché compare più spesso. | Compare quasi ovunque, quindi distingue pochissimo.
(x) «ornitorinco», perché è la più rara. | $\log_2\tfrac N{n_w}$ cresce quando $n_w$ cala.
( ) «gatto», perché è nel mezzo. | La posizione nella domanda è indifferente.
:::

::: domanda Avanzamento dei cursori
Le due dita sono su $30$ nel primo elenco e su $45$ nel secondo. Che cosa si può concludere?
( ) $45$ manca nel primo elenco. | Potrebbe comparire più avanti.
(x) $30$ manca nel secondo elenco. | Tutto ciò che resta nel secondo è almeno $45$.
( ) I due elenchi sono senza pagine comuni. | Le pagine seguenti sono ancora da esaminare.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'indice inverso porta da ogni parola alle sue pagine, in ordine.
- Due elenchi ordinati si intersecano in una passata, o a salti se hanno lunghezze molto diverse.
- Una parola pesa $\log_2\tfrac N{n_w}$ bit: le rare contano di più.
- Per i migliori $k$ basta un mucchio di $k$ posti.
:::

**Prima di questa lezione**: [Ordinamento rapido e ordinamento per conteggio](unit:ordinamento-e-ricerca-3), [Mucchi e strutture unisci e trova](unit:strutture-dati-4).

**Dopo questa lezione**: [Ordine di crescita](unit:costo-degli-algoritmi-1). Come si dà un voto a una pagina guardando chi la cita è in [Cammini minimi, reti, PageRank](unit:grafi-e-alberi-4).

**Per approfondire**: C. D. Manning, P. Raghavan e H. Schütze, *Introduction to Information Retrieval*, i primi capitoli; S. Brin e L. Page, *The Anatomy of a Large-Scale Hypertextual Web Search Engine*, 1998.
