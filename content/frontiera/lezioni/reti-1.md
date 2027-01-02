---
unit: reti-1
titolo: Protocolli a strati e commutazione di pacchetto
sottotitolo: Un messaggio si spezza, si avvolge quattro volte e viaggia insieme a quelli di milioni di sconosciuti
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Commutazione di pacchetto
Mille persone vogliono parlare, scrivere e guardare film attraverso lo stesso cavo. La vecchia telefonia dava a ciascuno un filo tutto suo per la durata della chiamata, anche nei silenzi. Con mille persone e un cavo solo novecentonovantanove resterebbero fuori. Come può un cavo servire tutti, e come fa ogni parola ad arrivare alla persona giusta?
:::

La risposta degli anni Sessanta fu di smettere di prestare il cavo e cominciare a prestare **istanti**. Ogni messaggio si taglia in pezzi piccoli, ogni pezzo porta scritto dove va, e i pezzi di tutti si mettono in fila uno dietro l'altro.

## L'idea in parole {#idea}

::: idea Una lettera in quattro buste
Scrivi una lettera a un'amica che lavora in un ufficio di un'altra città. Metti il foglio in una busta con scritto «per l'ufficio vendite, pagina 3 di 7». Quella busta va in una più grande, con la via e la città. Il corriere la infila in un sacco con l'etichetta della tappa di stanotte. A ogni tappa il sacco cambia, la busta con la città resta la stessa, e la lettera nessuno la apre.
:::

Ogni busta è compito di qualcuno, e ciascuno legge soltanto la propria. Chi trasporta i sacchi ignora che cosa siano le vendite. Chi scrive la lettera ignora per quali città passerà. Questo dividersi i compiti si chiama **stratificazione**, ed è la ragione per cui la rete ha potuto cambiare i cavi, le radio e i programmi senza mai ricominciare da capo.

L'analogia ha due limiti.

- Una lettera è un foglio intero. Qui il messaggio si taglia, e i pezzi possono prendere strade diverse, arrivare in disordine o perdersi.
- Le poste conservano le buste di carta. Le buste della rete sono byte in più davanti al messaggio, e occupano la linea quanto il resto.

## L'esperimento guidato {#esperimento}

::: previsione Costo delle intestazioni
Le buste aggiungono in tutto $58$ byte. Un programma spedisce ogni lettera appena la digiti: un byte per volta, ciascuno nelle sue buste. Quale parte della linea trasporta davvero lettere?
( ) Circa il $98\%$
( ) La metà
(x) Meno del $2\%$
( ) Il $58\%$
>>> esito
$1/(1+58)\approx1{,}7\%$. Con un pezzo pieno da $1460$ byte la quota sale al $96\%$. Le buste costano sempre uguale, quindi conviene riempirle; e se si aspetta di riempirle le lettere arrivano in ritardo. È uno dei tanti compromessi della rete.
:::

::: laboratorio rete
{"vista":"buste","massimo":1500,"passo":0,"scelte":[{"nome":"mille byte","byte":1000},{"nome":"un byte","byte":1},{"nome":"un messaggio lungo","byte":5000}]}
---
Avvolgi il messaggio uno strato alla volta. Che cosa aggiunge ciascuno, e perché proprio quello? Poi muovi la lunghezza: a quale valore compare la seconda trama, e che cosa succede in quel punto alla quota utile?
:::

Il salto è a $1461$ byte: un solo byte in più costa una trama intera, cinquantotto byte di buste. Un messaggio da un milione di byte parte in $685$ trame, e le buste ne aggiungono quasi quarantamila: il $4\%$.

## Il formalismo {#formalismo}

::: definizione Pacchetto, commutazione di pacchetto
Un **pacchetto** è un pezzo di messaggio con un'intestazione che ne dice mittente e destinatario. In una rete a **commutazione di pacchetto** i nodi intermedi ricevono ogni pacchetto per intero, ne leggono l'intestazione, e lo rimandano verso la meta quando la linea giusta è libera.
:::

Le buste di Internet sono organizzate così.

| Strato | Che cosa garantisce | Che cosa scrive sulla busta |
|---|---|---|
| **applicazione** | che i due programmi si capiscano | il messaggio: una pagina, una lettera |
| **trasporto**, TCP o UDP | la consegna al **programma** giusto, in ordine | le **porte** e il numero di sequenza |
| **rete**, IP | il viaggio fino al **computer** giusto | gli indirizzi dei due estremi |
| **collegamento**, Ethernet o Wi-Fi | il passaggio al **vicino** | gli indirizzi delle due schede e un controllo |

Ogni strato usa quello di sotto senza sapere come funziona, e offre un servizio a quello di sopra. L'aggiunta di un'intestazione a ogni passaggio si chiama **incapsulamento**. Una pagina web viaggia uguale su una fibra e su una radio, perché cambia soltanto l'ultima busta.

::: lettura Quattro buste
{"w":420,"h":228,"items":[{"t":"poly","pts":[[10,26],[410,26],[410,176],[10,176]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[36.0,106],"s":"14","c":"force4","size":17,"parte":"c"},{"t":"text","p":[388,106],"s":"4","c":"force4","size":17,"parte":"c"},{"t":"text","p":[36,196],"s":"trama","c":"force4","size":14,"parte":"c"},{"t":"poly","pts":[[62,42],[362,42],[362,160],[62,160]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[93.0,106],"s":"20","c":"force3","size":17,"parte":"r"},{"t":"text","p":[93,214],"s":"pacchetto","c":"force3","size":14,"parte":"r"},{"t":"poly","pts":[[124,58],[354,58],[354,144],[124,144]],"close":true,"c":"force2","w":2.2,"parte":"t"},{"t":"text","p":[155.0,106],"s":"20","c":"force2","size":17,"parte":"t"},{"t":"text","p":[155,196],"s":"segmento","c":"force2","size":14,"parte":"t"},{"t":"poly","pts":[[186,74],[346,74],[346,128],[186,128]],"close":true,"c":"force","w":2.2,"parte":"m"},{"t":"text","p":[266.0,106],"s":"1000","c":"force","size":17,"parte":"m"},{"t":"text","p":[266,214],"s":"messaggio","c":"force","size":14,"parte":"m"}]}
---
$$\parte{c}{14}+\parte{r}{20}+\parte{t}{20}+\parte{m}{1000}+\parte{c}{4}=1058\;\text{byte}$$

[m] $1000$ : il messaggio, che nessuno lungo la strada ha bisogno di leggere
[t] $20$ : trasporto: porta di partenza e di arrivo, numero di sequenza, conferma
[r] $20$ : rete: indirizzi di chi manda e di chi riceve, uguali per tutto il viaggio
[c] $14+4$ : collegamento: indirizzi delle due schede vicine davanti e un controllo in coda, rifatti a ogni tratto
:::

**Quanto dura un viaggio.** Su ogni tratto un pacchetto paga due tempi diversi. Il tempo di **trasmissione**, $L/R$, serve a spingere gli $L$ bit sulla linea che ne porta $R$ al secondo. Il tempo di **propagazione**, $d/v$, serve al primo bit per percorrere la distanza $d$ alla velocità $v$, che nella fibra è circa $200\,000$ km al secondo. A questi si aggiungono le code nei nodi affollati.

::: legge Tempo di consegna su più tratti
Un messaggio diviso in $k$ pacchetti da $L$ bit attraversa $n$ tratti uguali, ciascuno con velocità $R$, ritardo $p$ e nessuna coda, in un tempo

$$T=(n+k-1)\,\frac LR+n\,p.$$
:::

::: approfondimento Primo messaggio su ARPANET
La sera del 29 ottobre 1969, all'università della California a Los Angeles, uno studente di nome Charley Kline provò a collegarsi a un computer di Stanford, a cinquecento chilometri. Doveva scrivere «login». Al telefono confermarono la «l», poi la «o», e alla «g» il computer lontano si bloccò. Il primo messaggio di quella che sarebbe diventata Internet fu «lo». Un'ora dopo funzionò. L'idea di tagliare i messaggi era stata trovata indipendentemente da Paul Baran, che cercava una rete capace di sopravvivere alla distruzione di molti nodi, e da Donald Davies, nel laboratorio di fisica inglese, che cercava di far usare lo stesso computer a tante persone. Fu Davies a chiamare i pezzi «pacchetti», una parola scelta perché facile da tradurre.
:::

## Le dimostrazioni {#dimostrazione}

**Il tempo su più tratti.** Il primo pacchetto deve essere ricevuto per intero prima di ripartire, quindi su ogni tratto paga $\tfrac LR+p$: arriva a $n\big(\tfrac LR+p\big)$. Gli altri lo seguono a distanza. Tutte le linee hanno la stessa velocità, e quando un pacchetto è pronto a ripartire il precedente ha appena liberato la linea: all'arrivo escono uno ogni $\tfrac LR$. L'ultimo arriva $(k-1)\tfrac LR$ dopo il primo. $\square$

**Perché tagliare conviene.** Un messaggio di $M$ bit in un pezzo solo richiede $n\tfrac MR+np$. Diviso in $k$ pezzi, con $L=\tfrac Mk$, richiede $\big(1+\tfrac{n-1}k\big)\tfrac MR+np$. Al crescere di $k$ il primo termine scende verso $\tfrac MR$, come se i nodi intermedi fossero scomparsi: tutti i tratti lavorano insieme. $\square$

## Esempi svolti {#esempi}

::: esempio Ritardo di trasmissione e di propagazione
Un cavo di $6500$ km unisce le due città, a $100$ Mbit/s per chi lo usa. Quanto impiega un pacchetto di $1500$ byte? E un file da $10$ MB? Che cosa cambia con una linea dieci volte più veloce?

**Un pacchetto.** Trasmissione: $12\,000/10^8=0{,}12$ ms. Propagazione: $6500/200\,000=32{,}5$ ms. Quasi tutto è distanza.

**Il file.** $8\cdot10^7/10^8=0{,}8$ s, più $32{,}5$ ms. Quasi tutto è trasmissione.

**Dieci volte più veloce.** Il file scende a $0{,}11$ s, il pacchetto resta a $32{,}5$ ms. La velocità della luce è l'unico limite che nessun contratto migliora.
:::

::: esempio Condivisione statistica di una linea
Su una linea da $10$ Mbit/s ogni utente, quando è attivo, chiede $1$ Mbit/s, ed è attivo il $10\%$ del tempo. Con fili riservati se ne servono dieci. Quanti con i pacchetti?

**Con $35$ utenti.** La linea si riempie soltanto se ne sono attivi insieme più di dieci. Con attività indipendenti è una legge binomiale, e la probabilità è circa $0{,}0004$: quattro volte su diecimila.

**Il guadagno.** Tre volte e mezzo più utenti sulla stessa linea, in cambio di rare attese. Quando la linea si riempie i pacchetti si mettono in coda, e nessuno viene cacciato.
:::

Il programma avvolge e svolge davvero un messaggio, controlla che un errore venga scoperto, poi verifica i conti dei due esempi.

```python Avvolgere, svolgere, contare
import struct
import zlib
from math import comb

def avvolgi(messaggio, porte, indirizzi, schede, n):
    segmento = struct.pack(">HHI12x", *porte, n) + messaggio
    pacchetto = struct.pack(">12x4s4s", *indirizzi) + segmento
    trama = struct.pack(">6s6s2x", *schede) + pacchetto
    return trama + struct.pack(">I", zlib.crc32(trama))

def svolgi(trama):
    if zlib.crc32(trama[:-4]) != struct.unpack(">I", trama[-4:])[0]:
        return "rovinata"
    pacchetto = trama[14:-4]
    segmento = pacchetto[20:]
    porta = struct.unpack(">H", segmento[2:4])[0]
    return ".".join(map(str, pacchetto[16:20])), porta, segmento[20:].decode()

t = avvolgi("ciao".encode(), (50000, 80), (bytes([10, 0, 0, 7]), bytes([203, 0, 113, 34])), (b"\1" * 6, b"\2" * 6), 1)
print(len(t), svolgi(t))
print(svolgi(t[:40] + bytes([t[40] ^ 1]) + t[41:]))

T = lambda n, k, M, R, p: (n + k - 1) * M / k / R + n * p
print([round(T(4, k, 8e6, 1e8, 0.005), 3) for k in (1, 10, 100, 1000)])
print(round(sum(comb(35, i) * 0.1**i * 0.9 ** (35 - i) for i in range(11, 36)), 5))
>>> uscita
62 ('203.0.113.34', 80, 'ciao')
rovinata
[0.34, 0.124, 0.102, 0.1]
0.00042
```

La seconda riga mostra a che cosa serve la coda: basta un bit cambiato e la trama viene scartata. La terza segue un megabyte attraverso quattro tratti: tagliandolo in mille pezzi il tempo cala da un terzo di secondo a un decimo.

## Gli errori tipici {#errori}

::: errore Velocità confusa con ritardo
Una linea «veloce» porta molti bit al secondo. Il ritardo dice quanto impiega il primo ad arrivare. Un camion pieno di dischi ha una velocità enorme e un ritardo di giorni; per una telefonata servono pochi bit e un ritardo piccolissimo.
:::

::: errore Bit al secondo confusi con byte al secondo
Le linee si vendono in megabit, i programmi mostrano megabyte. Cento megabit al secondo sono al più dodici megabyte e mezzo, buste comprese.
:::

::: errore Consegna garantita attribuita alla rete
Lo strato di rete fa del suo meglio: se un nodo è pieno butta il pacchetto, in silenzio. Chi vuole la certezza la costruisce agli estremi, con conferme e ripetizioni: è il tema della terza lezione.
:::

## Esercizi {#esercizi}

::: esercizio Numero di trame ed efficienza [base]
Con buste per $58$ byte e al più $1460$ byte di messaggio per trama, quante trame servono per $5000$ byte? Quanti byte passano sul filo? Quale quota è utile?
>>> soluzione
**Le trame.** $5000/1460\approx3{,}4$: quattro, l'ultima con $5000-3\cdot1460=620$ byte.
---
**Il filo.** $5000+4\cdot58=5232$ byte, e $5000/5232\approx95{,}6\%$.
:::

::: esercizio Ritardi di un satellite geostazionario [base]
Un satellite geostazionario sta a $36\,000$ km, e il segnale viaggia a $300\,000$ km/s. Quanto impiega un pacchetto a salire e scendere? E una domanda con risposta? Una linea più veloce aiuterebbe in una telefonata?
>>> soluzione
**Su e giù.** $72\,000/300\,000=0{,}24$ s.
---
**Domanda e risposta.** $0{,}48$ s.
---
**La linea.** Una voce occupa poche decine di kilobit al secondo: il ritardo è tutto distanza, e la velocità non lo tocca. I satelliti a $550$ km lo riducono di sessantacinque volte.
:::

::: esercizio Dimensione ottimale del pacchetto [medio]
Un messaggio di $10^6$ bit attraversa $5$ tratti da $10^7$ bit/s, senza ritardi. Quanto dura intero? E in $100$ pezzi? Con $k$ pezzi, ognuno con $400$ bit di buste, scrivi il tempo e trova il $k$ migliore.
>>> soluzione
**Intero e in cento.** $5\cdot0{,}1=0{,}5$ s. $(5+99)\cdot0{,}001=0{,}104$ s.
---
**Con le buste.** $T(k)=(k+4)\dfrac{10^6/k+400}{10^7}$. Sviluppando, il numeratore è $10^6+1600+400k+\dfrac{4\cdot10^6}k$.
---
**Il migliore.** Il minimo è dove $400=4\cdot10^6/k^2$, cioè $k=100$. Con pezzi troppo piccoli vincono le buste, con pezzi troppo grandi l'attesa nei nodi.
:::

::: esercizio Intestazioni lette dai router [medio]
Un messaggio va dal tuo computer a un server attraverso due router. Quante volte viene rifatta la busta di collegamento? Quante quella di rete e quella di trasporto? Che cosa succede se un router vuole sapere a quale programma è diretto il messaggio?
>>> soluzione
**Collegamento.** Tre tratti: tre buste diverse.
---
**Rete e trasporto.** Una sola ciascuna, preparata dal tuo computer e letta fino in fondo dal server. I router ritoccano soltanto un contatore nella busta di rete, che scende di uno a ogni tratto.
---
**Il curioso.** Può aprire una busta che spetta ad altri: lo fanno i filtri di sicurezza e i router di casa. Funziona finché il formato della busta interna resta quello previsto, e per questo rende la rete più rigida.
:::

::: esercizio Collo di bottiglia su più tratti [avanzato]
Un messaggio di $k$ pacchetti attraversa tratti con velocità diverse $R_1,\dots,R_n$, senza ritardi di propagazione. Dimostra che il tempo totale è $\sum_i\tfrac L{R_i}+(k-1)\tfrac L{R_{\min}}$. Che cosa conviene migliorare per un file lungo?
>>> soluzione
**Il primo.** Trova sempre la via libera, e impiega $\sum_i\tfrac L{R_i}$.
---
**L'uscita dal tratto più lento.** Sia $m$ il primo tratto con la velocità minima. Prima di lui i pacchetti arrivano più fitti di quanto riesca a smaltirli, e quindi li trasmette uno dopo l'altro, uno ogni $\tfrac L{R_{\min}}$.
---
**Dopo.** I tratti seguenti sono almeno altrettanto veloci: ogni pacchetto trova la linea libera, e la distanza fra i pacchetti resta $\tfrac L{R_{\min}}$ fino all'arrivo. L'ultimo segue il primo di $(k-1)\tfrac L{R_{\min}}$. $\square$
---
**Che cosa migliorare.** Con $k$ grande conta soltanto il tratto più lento, il **collo di bottiglia**. Accelerare gli altri è inutile.
:::

## Hai capito? {#domande}

::: domanda Funzione del numero di porta
Sullo stesso computer girano un server web e uno di posta. Chi decide a quale dei due va un pacchetto in arrivo?
( ) L'indirizzo di rete. | È lo stesso per tutti i programmi di quel computer.
(x) Il numero di porta nella busta di trasporto. | L'indirizzo trova il computer, la porta il programma.
( ) L'indirizzo della scheda. | Serve per il passaggio fra due vicini.
:::

::: domanda Effetto di una velocità maggiore
Si raddoppia la velocità di una linea fra due città lontane. Che cosa resta uguale?
( ) Il numero di pacchetti al secondo. | Raddoppia.
( ) Il tempo per spedire un film. | È quasi tutto trasmissione, e si dimezza.
(x) Il tempo impiegato dal primo bit ad arrivare. | Dipende dalla distanza e dalla velocità del segnale.
:::

::: domanda Indipendenza fra gli strati
Una rete sostituisce i cavi con una radio. Quali programmi vanno riscritti?
( ) Tutti, perché i dati viaggiano in modo diverso. | Il viaggio è nascosto dagli strati inferiori.
(x) Nessuno: cambia lo strato di collegamento. | Quelli di sopra continuano a chiedergli lo stesso servizio.
( ) Soltanto quelli che usano molta banda. | Anche loro vedono lo stesso strato di trasporto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I messaggi si tagliano in pacchetti, e i pacchetti di tutti si dividono le stesse linee.
- Quattro strati, quattro buste: programma, computer, vicino, e in mezzo il messaggio.
- Trasmissione $L/R$ e propagazione $d/v$ sono due tempi diversi.
- Per un file lungo conta il tratto più lento.
:::

**Prima di questa lezione**: [Numerazione binaria](unit:rappresentazione-dellinformazione-1), [Creazione dei processi e scrittura sicura dei file](unit:sistemi-operativi-4).

**Dopo questa lezione**: [Indirizzamento e instradamento](unit:reti-2).

**Per approfondire**: J. Kurose e K. Ross, *Reti di calcolatori e Internet*, capitolo 1.
