---
unit: reti-3
titolo: Trasmissione affidabile
sottotitolo: Costruire un canale sicuro sopra uno che perde, con conferme, numeri e un po' di pazienza
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Affidabilità su una rete inaffidabile
La rete butta un pacchetto quando un nodo è pieno, senza avvisare nessuno. A volte ne consegna due nell'ordine sbagliato, a volte lo stesso due volte. Eppure un file da un gigabyte, settecentomila pacchetti, arriva intero, in ordine, senza un byte in più. Chi rimette insieme i pezzi, e come si accorge di ciò che **manca**?
:::

Lo fanno i due estremi, da soli, con tre strumenti da ufficio: numerare i fogli, chiedere una ricevuta, e rispedire se la ricevuta tarda. Il difficile è farlo **in fretta**, senza passare la giornata ad aspettare ricevute.

## L'idea in parole {#idea}

::: idea Dettare al telefono con la linea disturbata
Detti un numero lungo a un amico, e la linea gracchia. Il modo più sicuro è una cifra per volta: «sette», «sette», «quattro», «quattro». Lentissimo. Allora detti tre cifre di fila, lui le ripete, e intanto prosegui con le tre seguenti. Se una si perde torni a quella. Quante dettarne prima di fermarti dipende da quanto impiega la sua voce a tornare.
:::

La quantità di cifre «in volo», dette e ancora da ripetere, si chiama **finestra**. Con una finestra di una cifra si aspetta sempre. Con una finestra abbastanza larga la voce torna mentre stai ancora parlando, e puoi andare avanti senza pause.

L'analogia ha due limiti.

- L'amico che ripete sbagliato si sente. Nella rete anche la ricevuta può perdersi, e chi manda non distingue «il pacchetto è perso» da «la ricevuta è persa».
- Una conversazione ha un ritmo stabile. In rete il tempo di risposta cambia da un momento all'altro, e decidere quando smettere di aspettare è parte del problema.

## L'esperimento guidato {#esperimento}

::: previsione Tempo di invio con conferme
Un pacchetto impiega $3$ istanti ad arrivare, la conferma altri $3$. Se ne può spedire uno per istante. Aspettando ogni volta la conferma prima di spedire il seguente, quale parte del canale si usa?
( ) La metà.
( ) Un terzo.
(x) Un settimo.
( ) Tutto: il canale è sempre occupato da qualcosa.
>>> esito
Un ciclo comprende la spedizione, l'andata e il ritorno: $1+3+3=7$ istanti per un pacchetto solo. Spedendone sette di fila, la conferma del primo arriva giusto in tempo per l'ottavo, e il canale è sempre pieno. La finestra giusta misura quanto è lungo il viaggio.
:::

::: laboratorio rete
{"vista":"finestra","pacchetti":8,"ritardo":3,"scelte":[{"nome":"uno alla volta","finestra":1,"perde":[],"modo":"indietro"},{"nome":"quattro in volo","finestra":4,"perde":[],"modo":"indietro"},{"nome":"una perdita, si rimanda tutto","finestra":4,"perde":[2],"modo":"indietro"},{"nome":"una perdita, si rimanda il mancante","finestra":4,"perde":[2],"modo":"singolo"}]}
---
Allarga la finestra finché il canale resta sempre pieno: quale valore basta? Poi fai perdere un pacchetto toccandone la partenza, e conta le spedizioni con le due regole. Quanti pacchetti arrivano bene e vengono buttati lo stesso?
:::

Con «si rimanda tutto da lì» chi riceve accetta soltanto il pacchetto che aspetta: è semplicissimo, e una perdita costa un'intera finestra, qui quattro spedizioni in più. Con «si rimanda il mancante» ne costa una, e chi riceve deve conservare quelli arrivati fuori posto.

## Il formalismo {#formalismo}

**Scoprire gli errori.** Prima delle perdite vengono i guasti: un disturbo cambia qualche bit. Chi manda aggiunge un riassunto dei dati, chi riceve lo ricalcola. Internet usa una **somma di controllo**: si sommano le parole di $16$ bit, i riporti si aggiungono in fondo, e si ribalta il risultato. Un pacchetto con il riassunto sbagliato viene buttato, e da lì in poi è come se si fosse perso.

::: definizione Conferma, scadenza, numero di sequenza
Ogni pacchetto porta un **numero di sequenza**. Chi riceve risponde con una **conferma** che contiene un numero. Chi manda, se la conferma non arriva entro una **scadenza**, rispedisce.
:::

Il numero serve soprattutto a chi riceve. Se si perde una **conferma**, chi manda rispedisce un pacchetto già arrivato: senza numero, il destinatario lo scambierebbe per uno nuovo. Con il numero riconosce il doppione, lo butta e conferma di nuovo.

::: lettura La finestra scorre
{"w":420,"h":160,"items":[{"t":"poly","pts":[[12,70],[48,70],[48,110],[12,110]],"close":true,"c":"muted","w":1.8,"parte":"c"},{"t":"text","p":[30.0,95.95],"s":"0","c":"muted","size":17,"parte":"c"},{"t":"poly","pts":[[48,70],[84,70],[84,110],[48,110]],"close":true,"c":"muted","w":1.8,"parte":"c"},{"t":"text","p":[66.0,95.95],"s":"1","c":"muted","size":17,"parte":"c"},{"t":"poly","pts":[[84,70],[120,70],[120,110],[84,110]],"close":true,"c":"muted","w":1.8,"parte":"c"},{"t":"text","p":[102.0,95.95],"s":"2","c":"muted","size":17,"parte":"c"},{"t":"poly","pts":[[120,70],[156,70],[156,110],[120,110]],"close":true,"c":"force2","w":1.8,"parte":"v"},{"t":"text","p":[138.0,95.95],"s":"3","c":"force2","size":17,"parte":"v"},{"t":"poly","pts":[[156,70],[192,70],[192,110],[156,110]],"close":true,"c":"force2","w":1.8,"parte":"v"},{"t":"text","p":[174.0,95.95],"s":"4","c":"force2","size":17,"parte":"v"},{"t":"poly","pts":[[192,70],[228,70],[228,110],[192,110]],"close":true,"c":"force2","w":1.8,"parte":"v"},{"t":"text","p":[210.0,95.95],"s":"5","c":"force2","size":17,"parte":"v"},{"t":"poly","pts":[[228,70],[264,70],[264,110],[228,110]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[246.0,95.95],"s":"6","c":"force3","size":17,"parte":"p"},{"t":"poly","pts":[[264,70],[300,70],[300,110],[264,110]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[282.0,95.95],"s":"7","c":"force3","size":17,"parte":"p"},{"t":"poly","pts":[[300,70],[336,70],[336,110],[300,110]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[318.0,95.95],"s":"8","c":"muted","size":17,"parte":"b"},{"t":"poly","pts":[[336,70],[372,70],[372,110],[336,110]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[354.0,95.95],"s":"9","c":"muted","size":17,"parte":"b"},{"t":"poly","pts":[[372,70],[408,70],[408,110],[372,110]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[390.0,95.95],"s":"10","c":"muted","size":17,"parte":"b"},{"t":"poly","pts":[[116,60],[304,60],[304,120],[116,120]],"close":true,"c":"force","w":3,"parte":"f"},{"t":"arrow","p":[310,48,360,48],"c":"force","w":2.4,"parte":"f"},{"t":"text","p":[210.0,48],"s":"finestra W = 5","c":"force","size":16,"parte":"f"},{"t":"text","p":[66.0,144],"s":"confermati","c":"muted","size":14,"parte":"c"},{"t":"text","p":[174.0,144],"s":"in viaggio","c":"force2","size":14,"parte":"v"},{"t":"text","p":[264,144],"s":"pronti","c":"force3","size":14,"parte":"p"},{"t":"text","p":[354.0,144],"s":"fermi","c":"muted","size":14,"parte":"b"}]}
---
$$\parte{c}{0,1,2}\quad\parte{f}{[\;}\parte{v}{3,4,5}\;\;\parte{p}{6,7}\parte{f}{\;]}\quad\parte{b}{8,9,10}$$

[f] $W=5$ : la finestra: al più cinque pacchetti senza conferma
[c] $0,1,2$ : confermati: si possono dimenticare
[v] $3,4,5$ : spediti, in attesa di conferma: vanno conservati per rispedirli
[p] $6,7$ : si possono spedire subito
[b] $8,9,10$ : fermi finché arriva la conferma del $3$ e la finestra avanza
:::

::: legge Utilizzo del canale
Se trasmettere un pacchetto dura $1$ e il viaggio di andata e ritorno $R$, con finestra $W$ e senza perdite la quota di canale usata è $\min\!\Big(1,\;\dfrac W{1+R}\Big)$. La finestra che riempie il canale contiene i dati in volo: velocità della linea per tempo di andata e ritorno.
:::

**Dopo una perdita** ci sono due regole, quelle del laboratorio. In inglese si chiamano *go-back-N* e *selective repeat*. Il TCP di oggi le mescola. Le sue conferme dicono «ho tutto fino al byte $n$», e in più elencano i pezzi arrivati oltre un buco. Tre conferme uguali di seguito sono un indizio che un pacchetto è perso, e si rispedisce subito, senza aspettare la scadenza.

**La scadenza.** Troppo breve fa rispedire pacchetti sani, troppo lunga fa perdere tempo. TCP misura ogni andata e ritorno $r$, tiene una media mobile $m\leftarrow\tfrac78m+\tfrac18r$ e una dello scarto $s\leftarrow\tfrac34s+\tfrac14|r-m|$, e aspetta $m+4s$. Se scade, raddoppia l'attesa.

::: approfondimento Problema dei due generali
Due eserciti alleati stanno su due colline, e il nemico in mezzo. Vincono soltanto se attaccano insieme. Comunicano con messaggeri che possono essere catturati. Il primo generale manda «domani all'alba». Attaccherà? Soltanto se sa che il messaggio è arrivato. Il secondo risponde «ricevuto». Ma il secondo attaccherà soltanto se sa che la **sua** risposta è arrivata, e serve una conferma della conferma, e così via. Si dimostra che nessun protocollo, per quanto lungo, dà a entrambi la certezza. È il motivo per cui una chiusura perfetta di un collegamento è impossibile, e per cui un acquisto in rete porta un numero d'ordine: se la risposta si perde si può chiedere di nuovo, e il negozio riconosce che è lo stesso acquisto.
:::

## Le dimostrazioni {#dimostrazione}

**La quota di canale.** Il primo pacchetto della finestra parte a $0$, finisce a $1$, e la sua conferma torna a $1+R$. Se $W\ge1+R$, a quell'istante si sta ancora spedendo la finestra, che avanza senza fermarsi. Altrimenti si spediscono $W$ pacchetti e si aspetta fino a $1+R$: $W$ istanti utili su $1+R$, e poi si ricomincia. $\square$

**I due generali.** Supponiamo che esista un protocollo che porta entrambi ad attaccare, e se ne prenda uno con il minor numero possibile di messaggi consegnati, $k\ge1$. L'ultimo messaggio può essere catturato. Chi lo ha mandato non se ne accorge, quindi si comporta come prima e attacca. Il protocollo deve essere corretto, quindi attacca anche l'altro. Allora $k-1$ messaggi consegnati bastano, contro la scelta di $k$ minimo. E con zero messaggi il secondo generale ignora il piano. $\square$

## Esempi svolti {#esempi}

::: esempio Finestra per un collegamento intercontinentale
Fra Europa e Stati Uniti l'andata e ritorno dura $90$ ms, su una linea da $1$ Gbit/s. Quanti dati sono in volo? Che velocità si ottiene con una finestra da $64$ KiB, il limite del TCP originale?

**In volo.** $10^9\cdot0{,}09=9\cdot10^7$ bit, poco più di $11$ MB.

**Con $64$ KiB.** Una finestra per ogni andata e ritorno: $65\,536\cdot8/0{,}09\approx5{,}8$ Mbit/s. Lo $0{,}6\%$ della linea. Per questo il TCP ha aggiunto un fattore di scala, e oggi le finestre arrivano a un gigabyte.
:::

::: esempio Ambiguità dei numeri di sequenza
I numeri di sequenza hanno $2$ bit: $0,1,2,3,0,1,\dots$ Con «si rimanda il mancante» si usa una finestra di $3$. Si spediscono $0,1,2$; arrivano tutti e tre; si perdono tutte e tre le conferme. Che cosa succede?

**Chi riceve.** Ha avuto $0,1,2$ e aspetta $3,0,1$, dove $0$ e $1$ sono i pacchetti **nuovi**.

**Chi manda.** Scaduto il tempo rispedisce il vecchio $0$. Il destinatario lo prende per quello nuovo, e il file è rovinato senza che nessuno se ne accorga.

**La regola.** Con $N$ numeri diversi la finestra deve essere al più $N/2$: vecchi e nuovi restano distinguibili.
:::

Il programma calcola la somma di controllo, confronta le due regole su un canale che perde a caso, e verifica che tutto arrivi sempre in ordine.

```python Un canale che perde
import random

def controllo(dati):
    s = sum(dati[i] * 256 + dati[i + 1] for i in range(0, len(dati), 2))
    while s >> 16:
        s = (s & 0xFFFF) + (s >> 16)
    return 0xFFFF - s

print(hex(controllo(b"GAIA")), controllo(b"GAIA" + controllo(b"GAIA").to_bytes(2, "big")))

def spedisci(n, W, R, p, tutto):
    arrivati, consegnati, base, t, partenze = set(), [], 0, 0, 0
    while base < n:
        gruppo = [k for k in range(base, min(base + W, n)) if tutto or k not in arrivati]
        for k in gruppo:
            partenze += 1
            if random.random() >= p and (not tutto or k == len(consegnati)):
                arrivati.add(k)
                while len(consegnati) in arrivati:
                    consegnati.append(len(consegnati))
        base = len(consegnati)
        t += max(len(gruppo), 1 + R)
    assert consegnati == list(range(n))
    return partenze, t

for p in (0, 0.01, 0.1):
    random.seed(1)
    print(p, "tutto", spedisci(10000, 20, 19, p, True), "il mancante", spedisci(10000, 20, 19, p, False))
>>> uscita
0x6f7d 0
0 tutto (10000, 10000) il mancante (10000, 10000)
0.01 tutto (11223, 11240) il mancante (10113, 11040)
0.1 tutto (26231, 26300) il mancante (11112, 16940)
```

Il secondo numero della prima riga è zero: sommando i dati e il loro riassunto si ottiene sempre zero, ed è così che chi riceve fa il controllo. Nelle altre righe, a parità di perdite, rimandare tutto costa molte più spedizioni; la differenza si allarga quando la linea peggiora.

## Gli errori tipici {#errori}

::: errore Scadenza interpretata come perdita certa
Può essere in ritardo, può essersi persa la conferma. Chi manda rispedisce comunque, e chi riceve deve saper riconoscere i doppioni. Un'operazione come «addebita dieci euro» va resa ripetibile con un numero che la identifichi.
:::

::: errore Velocità aumentata con finestra invariata
Se la finestra è il limite, una linea dieci volte più veloce trasferisce il file nello stesso tempo. Prima si confronta la finestra con i dati in volo.
:::

::: errore Affidabilità richiesta a una telefonata
In una telefonata una parola arrivata con mezzo secondo di ritardo è peggio di una parola mancata. Voce, giochi e video in diretta usano spesso UDP, che spedisce e basta, e coprono i buchi in altro modo.
:::

## Esercizi {#esercizi}

::: esercizio Dimensione della finestra e uso della linea [base]
Un pacchetto da $1500$ byte su una linea da $100$ Mbit/s, con andata e ritorno di $24$ ms. Quale quota del canale si usa con un pacchetto alla volta? Quale finestra lo riempie?
>>> soluzione
**Il tempo di un pacchetto.** $12\,000/10^8=0{,}12$ ms. In queste unità $R=24/0{,}12=200$.
---
**Uno alla volta.** $1/201\approx0{,}5\%$.
---
**La finestra.** $201$ pacchetti, circa $300$ kB.
:::

::: esercizio Interpretazione delle conferme cumulative [base]
Chi riceve conferma «ho tutto fino a». Arrivano nell'ordine $0,1,3,4,2,5$. Quali conferme spedisce se conserva quelli fuori posto? E se li butta?
>>> soluzione
**Se li conserva.** $0,1,1,1,4,5$: con l'arrivo del $2$ il buco si chiude e la conferma salta a $4$.
---
**Se li butta.** $0,1,1,1,2,2$: $3$, $4$ e $5$ andranno rispediti.
:::

::: esercizio Numero medio di invii con perdite [medio]
Con un pacchetto alla volta ogni tentativo riesce con probabilità $q$, contando andata e ritorno, e dura $1+R$ se la scadenza è scelta bene. Quanti tentativi servono in media? Quale quota del canale si usa? Calcola per $R=6$ e una perdita del $10\%$ in ciascun verso.
>>> soluzione
**I tentativi.** È una legge geometrica: in media $\tfrac1q$.
---
**La quota.** Un pacchetto utile ogni $\tfrac{1+R}q$: la quota è $\tfrac q{1+R}$.
---
**I numeri.** $q=0{,}9\cdot0{,}9=0{,}81$, e $0{,}81/7\approx11{,}6\%$.
:::

::: esercizio Limiti della somma di controllo [medio]
La somma di controllo aggiunge parole di $16$ bit. Trova due guasti che lascia passare. Perché il controllo della busta di collegamento, calcolato con una divisione fra polinomi, è più severo? Perché si tengono entrambi?
>>> soluzione
**I guasti invisibili.** Scambiare due parole: la somma non dipende dall'ordine. Oppure aumentare di uno una parola e diminuire di uno un'altra.
---
**La divisione.** Il resto dipende dalla posizione di ogni bit, e scopre tutte le raffiche di errori più corte del controllo.
---
**Tutti e due.** Quello di collegamento protegge un tratto alla volta. Un dato rovinato **dentro** un router, fra un tratto e l'altro, lo scopre soltanto il controllo da un estremo all'altro.
:::

::: esercizio Finestra massima nella ripetizione selettiva [avanzato]
Con «si rimanda il mancante» e numeri di sequenza da $0$ a $N-1$, dimostra che la finestra $W\le N/2$ basta a evitare ogni confusione, e che $W=\lfloor N/2\rfloor+1$ può fallire.
>>> soluzione
**Chi può essere in volo.** Sia $b$ il primo pacchetto che il destinatario aspetta ancora. Ha confermato tutti i precedenti, e chi manda può ignorarlo: la sua finestra comincia fra $b-W$ e $b$. I pacchetti in volo stanno quindi fra $b-W$ e $b+W-1$.
---
**Basta.** Sono $2W$ numeri consecutivi. Se $2W\le N$ hanno resti tutti diversi modulo $N$, e il destinatario sa sempre se un pacchetto è vecchio o nuovo.
---
**Fallisce.** Se $2W>N$, i pacchetti $b-W$ e $b-W+N$ hanno lo stesso numero, e il secondo è al più $b+W-1$, quindi atteso. Perdendo tutte le conferme di una finestra, il vecchio viene rispedito e scambiato per quello nuovo, come nell'esempio. $\square$
:::

## Hai capito? {#domande}

::: domanda Riconoscimento dei duplicati
Un pacchetto arriva, la sua conferma si perde, la scadenza passa. Che cosa succede subito dopo?
( ) Nulla: chi manda sa che il pacchetto è arrivato. | Dal suo punto di vista le due perdite sono identiche.
( ) Chi riceve rispedisce la conferma da solo. | Risponde soltanto quando arriva qualcosa.
(x) Il pacchetto viene rispedito, e chi riceve riconosce dal numero che lo ha già. | Lo butta e conferma di nuovo.
:::

::: domanda Limite imposto dalla finestra
Una linea ha $10$ MB di dati in volo e la finestra è di $1$ MB. Che cosa limita la velocità?
( ) La linea, che è piena. | È occupata per un decimo.
( ) Le perdite. | Anche senza perdite si aspetterebbe nove decimi del tempo.
(x) L'attesa delle conferme. | Si spedisce una finestra e si resta fermi fino alla prima risposta.
:::

::: domanda Scelta della strategia di rinvio
Su una linea quasi priva di perdite conviene «si rimanda tutto da lì» o «si rimanda il mancante»?
(x) Sono quasi equivalenti, e il primo è più semplice. | Chi riceve può fare a meno di conservare i pezzi fuori posto.
( ) Il primo, perché usa finestre più grandi. | La grandezza della finestra si sceglie a parte.
( ) Il secondo, molto più veloce. | Senza perdite le due regole spediscono gli stessi pacchetti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Numeri, conferme e scadenze costruiscono un canale sicuro sopra uno che perde.
- La quota usata è $\min(1,\tfrac W{1+R})$: la finestra giusta contiene i dati in volo.
- Dopo una perdita si rimanda tutto da lì, oppure soltanto il mancante, con finestra al più $N/2$.
- La certezza reciproca è impossibile: si progettano operazioni che si possono ripetere.
:::

**Prima di questa lezione**: [Indirizzamento e instradamento](unit:reti-2).

**Dopo questa lezione**: [Controllo della congestione](unit:reti-4). La divisione fra polinomi, su cui si basano i controlli più severi, è in [Costruzione di un campo finito](unit:gruppi-anelli-e-campi-finiti-3).

**Per approfondire**: J. Kurose e K. Ross, *Reti di calcolatori e Internet*, il capitolo sullo strato di trasporto.
