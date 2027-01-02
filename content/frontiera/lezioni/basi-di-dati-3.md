---
unit: basi-di-dati-3
titolo: Indici e piani di esecuzione
sottotitolo: Come si trova una riga fra un miliardo con quattro letture, e come la macchina sceglie fra strade che danno la stessa risposta
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca in cento milioni di righe
Una tabella ha cento milioni di ordini. La domanda «gli ordini del cliente $4\,711$» impiega dieci secondi. Qualcuno scrive una riga, `CREATE INDEX`, aspetta qualche minuto, e la stessa domanda risponde in dieci millisecondi. La tabella è identica, la domanda è identica. Che cosa è stato costruito? E perché allora non farlo per ogni colonna?
:::

È stata costruita una seconda struttura, che contiene i clienti **in ordine** e per ciascuno dice dove sono le sue righe. Trovare un numero in un elenco ordinato è facile. Il difficile è tenerlo ordinato mentre arrivano mille ordini al secondo, senza riscriverlo ogni volta.

## L'idea in parole {#idea}

::: idea Un archivio che cresce verso l'alto
In un archivio ogni cassetto contiene al massimo cento schede in ordine. Sul primo cassetto di ogni gruppo un cartello dice da quale nome comincia. Quando un cassetto è pieno lo si divide in due mezzi vuoti, e si aggiunge un cartello. Quando la bacheca dei cartelli è piena si divide anche lei, e sopra nasce una bacheca di bacheche. Gli altri cassetti restano fermi.
:::

Il risultato è un albero basso e larghissimo. Ogni inserimento tocca una sola strada dalla cima al fondo, e l'altezza cresce soltanto quando si divide la cima: per questo tutti i cassetti restano alla **stessa** profondità.

L'analogia ha due limiti.

- Un archivista vede i cassetti in fila. Qui i nodi sono sparsi sul disco, e ciascuno contiene l'indirizzo dei suoi figli.
- Un archivio serve un ordine solo. Una tabella può avere più indici, uno per cliente e uno per data, e ogni ordine nuovo va aggiunto a tutti.

## L'esperimento guidato {#esperimento}

::: previsione Divisione di un nodo
Un albero ha al più tre chiavi per nodo, ed è vuoto. Si inseriscono $10$, $20$, $30$, $40$. Che cosa succede al quarto inserimento?
( ) Nasce una seconda radice.
(x) Il nodo si divide in due, e sopra ne nasce uno nuovo con un cartello.
( ) $40$ va in un nodo figlio di $30$.
( ) Il nodo si allarga a quattro chiavi.
>>> esito
$10,20$ restano a sinistra, $30,40$ vanno a destra, e un nodo nuovo porta il cartello $30$: «da qui in su, a destra». L'albero è cresciuto di un piano verso l'alto, e le due foglie sono alla stessa profondità.
:::

::: laboratorio tabelle
{"vista":"albero","scelte":[{"nome":"chiavi sparse","chiavi":[5,12,20,8,15,30,25,3,18,40,33,28,22],"massimo":3,"cerca":28},{"nome":"chiavi in ordine","chiavi":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],"massimo":3,"cerca":11},{"nome":"nodi più grandi","chiavi":[5,12,20,8,15,30,25,3,18,40,33,28,22],"massimo":6,"cerca":28}]}
---
Inserisci le chiavi una alla volta e aspetta che un nodo si divida. Quale chiave sale? Nell'ultimo passo del primo esempio si dividono due nodi: perché? Poi confronta con nodi da sei chiavi: quanti piani restano?
:::

Inserire $22$ riempie una foglia, la foglia si divide e manda su un cartello, la radice è piena e si divide anche lei: l'albero passa a tre piani. Con sei chiavi per nodo gli stessi dati stanno in due piani. Nodi veri, con qualche centinaio di chiavi, tengono miliardi di righe in quattro.

## Il formalismo {#formalismo}

::: definizione Albero B+
Un **albero B+** di ordine $m$ è un albero in cui ogni nodo ha al più $m$ chiavi in ordine, e ogni nodo tranne la radice ne ha almeno circa $\tfrac m2$. Un nodo interno con chiavi $k_1<\dots<k_r$ ha $r+1$ figli: quello di posto $i$ contiene le chiavi da $k_i$, compresa, a $k_{i+1}$, esclusa. Tutte le chiavi stanno nelle **foglie**, tutte alla stessa profondità e collegate in fila.
:::

::: lettura Cercare ventotto
{"w":420,"h":198,"items":[{"t":"poly","pts":[[165,34],[195,34],[195,64],[165,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[180.0,54],"s":"12","c":"force","size":15,"parte":"r"},{"t":"poly","pts":[[195,34],[225,34],[225,64],[195,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[210.0,54],"s":"20","c":"force","size":15,"parte":"r"},{"t":"poly","pts":[[225,34],[255,34],[255,64],[225,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[240.0,54],"s":"30","c":"force","size":15,"parte":"r"},{"t":"text","p":[210,24],"s":"radice: cartelli","c":"force","size":14,"parte":"r"},{"t":"arrow","p":[165,66,55,124],"c":"muted","w":1.4,"parte":"f"},{"t":"poly","pts":[[10,128],[40,128],[40,158],[10,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[25.0,148],"s":"3","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[40,128],[70,128],[70,158],[40,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[55.0,148],"s":"5","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[70,128],[100,128],[100,158],[70,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[85.0,148],"s":"8","c":"muted","size":15,"parte":"f"},{"t":"arrow","p":[101,143,113,143],"c":"force3","w":2,"parte":"l"},{"t":"arrow","p":[195,66,159,124],"c":"muted","w":1.4,"parte":"f"},{"t":"poly","pts":[[114,128],[144,128],[144,158],[114,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[129.0,148],"s":"12","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[144,128],[174,128],[174,158],[144,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[159.0,148],"s":"15","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[174,128],[204,128],[204,158],[174,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[189.0,148],"s":"18","c":"muted","size":15,"parte":"f"},{"t":"arrow","p":[205,143,217,143],"c":"force3","w":2,"parte":"l"},{"t":"arrow","p":[225,66,263,124],"c":"force2","w":2.6,"parte":"v"},{"t":"poly","pts":[[218,128],[248,128],[248,158],[218,158]],"close":true,"c":"force2","w":2,"parte":"v"},{"t":"text","p":[233.0,148],"s":"20","c":"force2","size":15,"parte":"v"},{"t":"poly","pts":[[248,128],[278,128],[278,158],[248,158]],"close":true,"c":"force2","w":2,"parte":"v"},{"t":"text","p":[263.0,148],"s":"25","c":"force2","size":15,"parte":"v"},{"t":"poly","pts":[[278,128],[308,128],[308,158],[278,158]],"close":true,"c":"force2","w":2,"parte":"v"},{"t":"text","p":[293.0,148],"s":"28","c":"force2","size":15,"parte":"v"},{"t":"arrow","p":[309,143,321,143],"c":"force3","w":2,"parte":"l"},{"t":"arrow","p":[255,66,367,124],"c":"muted","w":1.4,"parte":"f"},{"t":"poly","pts":[[322,128],[352,128],[352,158],[322,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[337.0,148],"s":"30","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[352,128],[382,128],[382,158],[352,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[367.0,148],"s":"33","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[382,128],[412,128],[412,158],[382,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[397.0,148],"s":"40","c":"muted","size":15,"parte":"f"},{"t":"text","p":[210,186],"s":"foglie: tutte le chiavi, in fila","c":"force3","size":14,"parte":"l"},{"t":"text","p":[270,54],"s":"20 ≤ 28 < 30","c":"force2","size":15,"a":"start","parte":"v"}]}
---
$$\parte{r}{[12,20,30]}\;\to\;\parte{v}{20\le28<30}\;\to\;\parte{v}{[20,25,\mathbf{28}]}\qquad\parte{l}{\text{foglia}\to\text{foglia}}$$

[r] $[12,20,30]$ : la radice contiene cartelli, copie di chiavi che stanno anche sotto
[v] $20\le28<30$ : si sceglie un figlio solo: un nodo letto per piano
[f] altre foglie : i dati che la ricerca può ignorare
[l] $\to$ : i collegamenti fra foglie: per «da $12$ a $28$» si scende una volta e poi si prosegue in fila
:::

::: legge Altezza dell'albero
Se ogni nodo interno ha almeno $b$ figli, un albero con $h$ piani e $N$ chiavi soddisfa $h\le1+\log_b\!\big(\tfrac N2\big)$ circa. Con $b=200$, quattro piani bastano per oltre un miliardo di chiavi.
:::

**Quando un indice conviene.** Trovare le righe è economico, andarle a prendere no: sono sparse nella tabella, e ognuna può costare un viaggio. Se la domanda ne riguarda poche l'indice vince. Se ne riguarda il $10\%$, leggere tutta la tabella in fila è più rapido, come si è visto in [Memoria e limiti di prestazione](unit:memoria-e-cache-4). La frazione di righe scelte si chiama **selettività**. E ogni indice rallenta gli inserimenti, perché va aggiornato.

**Unire due tabelle.** La giunzione è l'operazione più costosa, e ha tre realizzazioni classiche. Con $R$ e $S$ righe nelle due tabelle:

| Metodo | Come funziona | Confronti |
|---|---|---|
| cicli annidati | per ogni riga di una, si guarda tutta l'altra | $R\cdot S$ |
| cicli con indice | per ogni riga di una, si cerca nell'indice dell'altra | $R\cdot h$ |
| a dizionario | si mette la più piccola in un dizionario, si scorre l'altra | $R+S$ |

La macchina stima quante righe restano dopo ogni passo, con statistiche raccolte sulle colonne, calcola il costo dei piani possibili e sceglie il minore. `EXPLAIN` davanti alla domanda mostra il piano scelto.

::: approfondimento Origine dell'albero B
Nel 1970 Rudolf Bayer ed Edward McCreight lavoravano ai laboratori di ricerca della Boeing, e dovevano tenere ordinati file troppo grandi per la memoria. Il loro articolo, pubblicato nel 1972, chiama la struttura «albero B» e non spiega la lettera. Bilanciato, basso, Boeing, Bayer: le ipotesi sono molte. McCreight, molti anni dopo, rispose che più ci si pensa e meglio si capiscono gli alberi B. L'idea di farli crescere dalla radice, al posto delle foglie, è così efficace che da allora quasi ogni base di dati e quasi ogni disco del mondo ne contengono uno. Una variante recente fa l'opposto: raccoglie le scritture in memoria, le riversa ordinate in file che non si toccano più, e ogni tanto li fonde. Scrive molto più in fretta e legge un po' più piano, e serve dove arrivano fiumi di dati.
:::

## Le dimostrazioni {#dimostrazione}

**Le foglie restano alla stessa profondità.** All'inizio c'è un nodo solo. Un inserimento aggiunge una chiave a una foglia esistente, oppure divide un nodo in due **affiancati**, allo stesso piano. L'unico modo di aggiungere un piano è dividere la radice, e in quel caso ogni foglia scende di uno. Se le profondità erano uguali prima, lo sono dopo. $\square$

**Altezza dell'albero.** La radice ha almeno $2$ figli, ogni altro nodo interno almeno $b$. Al piano $h$, quello delle foglie, i nodi sono almeno $2b^{h-2}$, e ogni foglia ha almeno $b$ chiavi se $b\approx\tfrac m2$. Quindi $N\ge2b^{h-1}$, da cui $h\le1+\log_b\tfrac N2$. $\square$

**La giunzione a dizionario è corretta.** Due righe si uniscono se hanno lo stesso valore $v$ nella colonna comune. La riga della tabella piccola è nel dizionario sotto $v$, e quando si arriva alla riga della grande con lo stesso $v$ la si trova. Ogni coppia compare una volta, quando si scorre la sua seconda metà. Il metodo richiede un'**uguaglianza**: per una condizione come $a<b$ il dizionario è inutile. $\square$

## Esempi svolti {#esempi}

::: esempio Costruzione di un albero B+
Con al più tre chiavi per nodo si inseriscono $10,20,30,40,50,60,70$. Disegna l'albero finale. Che cosa cambia rispetto a un inserimento in ordine sparso?

**Le divisioni.** A $40$: foglie $[10,20]$ e $[30,40]$, radice $[30]$. A $60$: la foglia $[30,40,50,60]$ si divide, e la radice diventa $[30,50]$. $70$ trova posto.

**Il risultato.** $[30,50]$ sopra $[10,20]$, $[30,40]$, $[50,60,70]$.

**In ordine.** Le foglie divise restano piene a metà, perché nessuna chiave torna indietro. Per questo, quando si caricano molti dati già ordinati, conviene costruire l'indice alla fine, riempiendo le foglie da sinistra a destra.
:::

::: esempio Confronto fra tre piani di esecuzione
«Nomi dei clienti di Lecce con un ordine sopra i mille euro.» I clienti sono $10^6$, di cui $1000$ a Lecce; gli ordini $10^8$, cento per cliente. C'è un indice sugli ordini per cliente e uno sui clienti per città. Quante righe si toccano?

**Dizionario su tutto.** $10^6+10^8$, circa cento milioni.

**Prima la città, poi gli ordini.** L'indice dà $1000$ clienti; per ciascuno, l'altro indice dà $100$ ordini: centomila righe, mille volte meno.

**Se la città fosse Roma.** Con $50\,000$ clienti sarebbero cinque milioni di righe **sparse**, e leggere tutto in fila potrebbe vincere. Il piano migliore dipende dal valore cercato.
:::

Il programma costruisce un albero B+ con centomila chiavi, conta i nodi letti, e confronta i tre modi di unire due tabelle.

```python Un indice e tre giunzioni
import random
from bisect import bisect_right, insort

class Albero:
    def __init__(self, m):
        self.m, self.radice = m, [[], None]

    def strada(self, k):
        n, via = self.radice, []
        while n:
            via.append(n)
            n = n[1][bisect_right(n[0], k)] if n[1] else None
        return via

    def inserisci(self, k):
        via = self.strada(k)
        insort(via[-1][0], k)
        while len(via[-1][0]) > self.m:
            n = via.pop()
            h = (len(n[0]) + 1) // 2
            destra = [n[0][h:], None]
            if n[1]:
                sale = n[0][h - 1]
                n[0], destra[1], n[1] = n[0][: h - 1], n[1][h:], n[1][:h]
            else:
                sale, n[0] = destra[0][0], n[0][:h]
            if not via:
                self.radice = [[], [n]]
                via.append(self.radice)
            i = bisect_right(via[-1][0], sale)
            via[-1][0].insert(i, sale)
            via[-1][1].insert(i + 1, destra)

random.seed(1)
chiavi = random.sample(range(10**6), 100_000)
for m in (3, 20, 200):
    A = Albero(m)
    for k in chiavi:
        A.inserisci(k)
    via = A.strada(chiavi[500])
    print(m, "nodi letti:", len(via), "trovata:", chiavi[500] in via[-1][0])

R = [(random.randrange(500), i) for i in range(2000)]
S = [(c, f"c{c}") for c in range(500)]
annidati = sorted((r, s) for r in R for s in S if r[0] == s[0])
dizionario = {s[0]: s for s in S}
rapidi = sorted((r, dizionario[r[0]]) for r in R if r[0] in dizionario)
print(annidati == rapidi, len(R) * len(S), len(R) + len(S))
>>> uscita
3 nodi letti: 11 trovata: True
20 nodi letti: 5 trovata: True
200 nodi letti: 3 trovata: True
True 1000000 2500
```

Con tre chiavi per nodo servono molte letture, con duecento soltanto tre: la stessa struttura, nodi più larghi. I due modi di unire danno lo stesso risultato, uno con un milione di confronti e l'altro con duemilacinquecento passi.

## Gli errori tipici {#errori}

::: errore Indici su ogni colonna
Ogni indice occupa posto e va aggiornato a ogni scrittura: dieci indici, undici scritture per riga. Si creano per le domande che si fanno davvero, guardando i piani.
:::

::: errore Colonna racchiusa in una funzione
`WHERE anno(data) = 2026` costringe a calcolare l'anno di ogni riga, e l'indice sulla data resta inutilizzato. Scritta come `data >= '2026-01-01' AND data < '2027-01-01'` la stessa condizione è un intervallo, e l'indice lo trova.
:::

::: errore Ordine delle colonne in un indice composto
Un indice su (cognome, nome) è un elenco telefonico: trova subito tutti i Rossi, e i Rossi di nome Ada. Per trovare tutte le Ada bisogna sfogliarlo per intero.
:::

## Esercizi {#esercizi}

::: esercizio Ricerca e intervallo in un albero B+ [base]
Nell'albero della figura, quali nodi si leggono per cercare $15$? E per trovare tutte le chiavi da $15$ a $33$?
>>> soluzione
**Quindici.** La radice, dove $12\le15<20$, poi la foglia $[12,15,18]$: due nodi.
---
**L'intervallo.** Si scende alla foglia del $15$ e si prosegue in fila: $[20,25,28]$, $[30,33,40]$. Quattro nodi in tutto, e la discesa si fa una volta.
:::

::: esercizio Altezza di un albero B+ [base]
Ogni nodo occupa un blocco da $8$ kB, e ogni chiave con il suo indirizzo $20$ byte. Quante chiavi stanno in un nodo pieno? Quante righe raggiunge un albero di tre piani pieni? E di quattro?
>>> soluzione
**Per nodo.** $8000/20=400$.
---
**Tre piani.** $400^3=64$ milioni. **Quattro:** $25{,}6$ miliardi. Un piano in più moltiplica per quattrocento.
:::

::: esercizio Scelta dell'algoritmo di giunzione [medio]
$A$ ha $1000$ righe, $B$ ne ha $10^7$ e un indice di altezza $4$ sulla colonna comune. Confronta cicli annidati, cicli con indice e dizionario. E se le righe di $A$ fossero $5\cdot10^6$?
>>> soluzione
**Mille righe.** Annidati $10^{10}$; con indice $4000$ letture, più le righe trovate; dizionario $10^7$. Vince l'indice.
---
**Cinque milioni.** Con indice $2\cdot10^7$ letture sparse; dizionario $1{,}5\cdot10^7$ passi in fila, molto più economici. Vince il dizionario.
:::

::: esercizio Errore di stima per colonne correlate [medio]
La macchina stima che il $10\%$ dei clienti sia di Milano e il $10\%$ abbia prefisso $02$, che è quello di Milano. Quante righe si aspetta su un milione per «Milano e prefisso $02$»? Quante sono davvero? Che danno può fare l'errore?
>>> soluzione
**La stima.** Supponendo indipendenti le due condizioni, $0{,}1\cdot0{,}1=1\%$: diecimila.
---
**La realtà.** Sono quasi la stessa condizione: quasi centomila.
---
**Il danno.** Aspettandosi poche righe sceglie cicli con indice, e fa dieci volte il lavoro previsto. Su più giunzioni gli errori si moltiplicano. I sistemi permettono di raccogliere statistiche su coppie di colonne.
:::

::: esercizio Costo ammortizzato degli inserimenti [avanzato]
Dimostra che in un albero B+ con al più $m$ chiavi per nodo, costruito con $N$ inserimenti, le divisioni sono in tutto al più circa $\tfrac{2N}m\cdot\tfrac{1}{1-2/m}$. Che cosa se ne conclude per $m=200$?
>>> soluzione
**Le foglie.** Ogni divisione di una foglia ne crea una, e ogni foglia ha almeno $\tfrac m2$ chiavi: le foglie sono al più $\tfrac{2N}m$, e così le divisioni di foglie.
---
**I piani superiori.** I nodi del piano sopra hanno almeno $\tfrac m2$ figli, quindi sono al più $\tfrac{2N}m\cdot\tfrac2m$; e così via. Una serie geometrica di ragione $\tfrac2m$.
---
**La somma.** $\tfrac{2N}m\big(1+\tfrac2m+\tfrac4{m^2}+\dots\big)=\tfrac{2N}m\cdot\tfrac1{1-2/m}$.
---
**Con duecento.** Circa una divisione ogni cento inserimenti: quasi sempre basta riscrivere una foglia sola. $\square$
:::

## Hai capito? {#domande}

::: domanda Collegamenti fra le foglie
A che cosa servono i collegamenti da una foglia alla successiva?
( ) A tenere bilanciato l'albero. | L'equilibrio viene dalle divisioni.
( ) A trovare più in fretta una chiave sola. | Per una chiave basta la discesa dalla radice.
(x) A leggere un intervallo di chiavi senza risalire. | Si scende una volta e si prosegue di lato.
:::

::: domanda Indice poco selettivo
C'è un indice sulla colonna `sesso`, e la macchina legge tutta la tabella lo stesso. Perché?
( ) Perché l'indice è rotto. | La scelta è ragionevole.
(x) Perché ogni valore riguarda circa metà delle righe. | Andarle a prendere una per una costerebbe più che leggere tutto.
( ) Perché gli indici funzionano soltanto sui numeri. | Funzionano su qualunque valore che si possa ordinare.
:::

::: domanda Equivalenza e piani diversi
Due domande equivalenti impiegano tempi molto diversi. Che cosa conviene guardare per primo?
( ) La versione del linguaggio. | La domanda è accettata in entrambe le forme.
( ) La lunghezza del testo. | Il testo si legge in un istante.
(x) Il piano di esecuzione, con `EXPLAIN`. | Dice quali indici si usano e quante righe si toccano.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un albero B+ cresce dalla radice, e le foglie restano tutte alla stessa profondità.
- Con centinaia di chiavi per nodo, quattro letture trovano una riga fra miliardi.
- Un indice conviene quando le righe volute sono poche, e costa a ogni scrittura.
- La macchina stima, confronta piani equivalenti e sceglie; `EXPLAIN` lo mostra.
:::

**Prima di questa lezione**: [Dipendenze funzionali e forme normali](unit:basi-di-dati-2), [Memoria e limiti di prestazione](unit:memoria-e-cache-4).

**Dopo questa lezione**: [Transazioni](unit:basi-di-dati-4).

**Per approfondire**: R. Bayer ed E. McCreight, *Organization and Maintenance of Large Ordered Indexes*, 1972; M. Winand, *SQL Performance Explained*.
