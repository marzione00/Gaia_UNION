---
unit: logica-digitale-4
titolo: Macchine a stati finiti
sottotitolo: Porte e registri insieme fanno un semaforo, un contatore, una memoria, e il cuore di un processore
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Semaforo pedonale a chiamata
Davanti a una scuola le auto hanno il verde. Quando qualcuno preme il pulsante viene il giallo, poi il rosso con il via ai pedoni, poi di nuovo il verde. Con quante memorie e quante porte si costruisce? E che cosa succede se un disturbo elettrico porta le memorie in una combinazione che nessuno aveva previsto?
:::

Un semaforo deve sapere due cose: dov'è adesso e che cosa viene dopo. La prima la tengono i registri, la seconda la calcolano le porte. Ogni circuito che agisce nel tempo, dal contatore di un ascensore al processore di un telefono, ha questa stessa forma.

## L'idea in parole {#idea}

::: idea Una casella e una regola per la mossa
Pensa a un gioco da tavolo con poche caselle. La pedina sta su una casella, e un foglio dice per ogni casella dove si va, secondo il dado. La casella è lo **stato**, il foglio è una tavola di verità, il dado è l'ingresso. A ogni colpo di orologio la pedina si muove di una mossa.
:::

Per costruirlo si danno numeri alle caselle, si scrivono in base due, e ogni cifra finisce in una memoria. Il foglio delle regole diventa una rete di porte con il metodo della lezione [Tavole di verità e sintesi dei circuiti](unit:logica-digitale-2). Il gioco è pronto.

L'analogia ha due limiti.

- In un gioco la pedina sta sempre su una casella disegnata. Con due memorie le combinazioni sono quattro, e se le caselle sono tre ne avanza una, che va prevista.
- Un giocatore può aspettare il suo turno. Il circuito muove a ogni colpo, anche quando la mossa è «resta dove sei».

## L'esperimento guidato {#esperimento}

::: previsione Contatore con abilitazione
Un contatore a tre memorie avanza di uno a ogni colpo quando l'ingresso `on` è acceso, e resta fermo quando è spento. Parte da $0$ e riceve $1,1,0,1,1,1,1,1,1$. Quale numero mostra dopo questi nove colpi?
( ) $9$, uno per colpo.
( ) $8$, uno per ogni ingresso acceso.
(x) $0$
( ) $7$, il massimo che sa scrivere.
>>> esito
Gli ingressi accesi sono otto. Con tre memorie si scrivono i numeri da $0$ a $7$, e dopo il sette si torna a zero: $8$ diventa $0$. Nessuno ha programmato il ritorno, che viene dal riporto finale caduto nel vuoto.
:::

::: laboratorio porte
{"vista":"onda","rete":"contatore","segnali":{"on":"1101111110"}}
---
Avanza un colpo alla volta e leggi le tre righe come un numero in base due. Ogni quanti colpi cambia la riga più in basso? E quella sopra? Tocca la prima riga per fermare e far ripartire il contatore: che cosa succede ai valori quando `on` è spento?
:::

La cifra delle unità si ribalta a ogni colpo, quella dei due ogni due colpi, quella dei quattro ogni quattro. Una cifra cambia quando tutte quelle alla sua destra sono accese, ed è esattamente la regola che le porte del contatore calcolano.

## Il formalismo {#formalismo}

::: definizione Macchina a stati
Una **macchina a stati** è formata da un insieme finito di stati, uno dei quali iniziale, da una funzione che a stato e ingresso associa lo stato successivo, e da una funzione che a ogni stato associa le uscite. Con $n$ memorie gli stati possibili sono al più $2^n$.
:::

È lo stesso oggetto degli [automi](unit:automi-2), che lì servono a riconoscere parole. Qui interessa costruirlo.

::: lettura Il presente genera il futuro
{"w":420,"h":250,"items":[{"t":"poly","pts":[[120,26],[300,26],[300,98],[120,98]],"close":true,"c":"force","w":2.4,"parte":"l"},{"t":"text","p":[210,58],"s":"porte","c":"force","size":18,"parte":"l"},{"t":"text","p":[210,80],"s":"che cosa viene dopo","c":"force","size":13,"parte":"l"},{"t":"poly","pts":[[150,146],[270,146],[270,192],[150,192]],"close":true,"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[210,175],"s":"memoria","c":"force2","size":18,"parte":"m"},{"t":"arrow","p":[22,46,118,46],"c":"force3","w":2.4,"parte":"i"},{"t":"text","p":[66,36],"s":"ingressi","c":"force3","size":15,"parte":"i"},{"t":"arrow","p":[302,46,400,46],"c":"force4","w":2.4,"parte":"u"},{"t":"text","p":[352,36],"s":"uscite","c":"force4","size":15,"parte":"u"},{"t":"poly","pts":[[300,80],[350,80],[350,169],[276,169]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[290,169,272,169],"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[384,130],"s":"futuro","c":"force2","size":15,"parte":"m"},{"t":"poly","pts":[[148,169],[70,169],[70,80],[112,80]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[104,80,118,80],"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[36,130],"s":"presente","c":"force2","size":15,"parte":"m"},{"t":"poly","pts":[[196,192],[210,178],[224,192]],"c":"ax","w":0.1},{"t":"arrow","p":[210,222,210,194],"c":"ax","w":2,"parte":"k"},{"t":"text","p":[210,240],"s":"orologio","c":"ax","size":15,"parte":"k"}]}
---
$$\parte{m}{q_{t+1}}=\parte{l}{\delta}\big(\parte{m}{q_t},\parte{i}{x_t}\big)\qquad\parte{u}{y_t}=\lambda(q_t)\qquad\parte{k}{t\to t+1}$$

[m] $q$ : il registro: conserva lo stato presente finché l'orologio batte
[l] $\delta$ : la rete di porte che calcola lo stato successivo
[i] $x$ : gli ingressi del momento, per esempio il pulsante
[u] $y$ : le uscite, per esempio le lampade
[k] $t\to t+1$ : l'orologio trasforma il futuro calcolato nel nuovo presente
:::

::: legge Procedimento di progetto
- Si elencano gli stati, chiedendosi che cosa il circuito deve **ricordare**.
- Si scrive la tavola: stato, ingressi, stato successivo.
- Si danno numeri in base due agli stati, con almeno $\lceil\log_2(\text{stati})\rceil$ memorie.
- Da ogni cifra dello stato successivo si ricava una formula, e così dalle uscite.
- Si controlla che cosa fanno le combinazioni avanzate, e si decide come entrare nello stato iniziale.
:::

**La memoria.** Per conservare molti numeri si mettono i registri in colonna. Un **indirizzo** di $k$ bit entra in un decodificatore, che accende una riga su $2^k$: quella riga si collega ai fili dei dati, e si può leggere o scrivere. È la struttura della memoria principale, con celle ancora più semplici di un chiavistello: un condensatore minuscolo e un transistor.

**L'unità di calcolo.** Un solo blocco riceve due numeri e un codice $o$ di pochi bit che dice che cosa farne.

| $o$ | $00$ | $01$ | $10$ | $11$ |
|---|---|---|---|---|
| risultato | $a+b$ | $a-b$ | $a\land b$ | $a\lor b$ |

Dentro, i quattro risultati si calcolano tutti insieme e una scelta a quattro ingressi, comandata da $o$, ne lascia passare uno. Sembra uno spreco, e fa risparmiare tempo: nessuno deve aspettare di sapere quale servirà.

Mettendo insieme un registro, un'unità di calcolo e una memoria che contiene i codici $o$, si ottiene una macchina che esegue un elenco di operazioni. Un contatore dice a quale riga si è arrivati. Quell'elenco è un **programma**.

::: approfondimento Evoluzione dei processori integrati
Nel 1971 la Intel mise in vendita il 4004, un processore intero su un solo pezzo di silicio, con circa $2300$ transistor e numeri di quattro bit. Sei anni prima Gordon Moore, che della Intel sarebbe stato fra i fondatori, aveva osservato che il numero di componenti per circuito raddoppiava ogni anno; nel 1975 corresse la previsione a ogni due. In mezzo secolo i raddoppi sono stati circa venticinque, e $2300\cdot2^{25}\approx7{,}7\cdot10^{10}$: i circuiti più grandi di oggi passano i cento miliardi. La «legge» di Moore è un'osservazione economica, diventata un obiettivo comune dell'industria. Dal 2005 circa la frequenza degli orologi ha quasi smesso di crescere, perché il calore era troppo, e i transistor in più servono a mettere più processori sullo stesso pezzo.
:::

## Le dimostrazioni {#dimostrazione}

**La regola del contatore.** Aggiungere uno a $q_{n-1}\dots q_0$ è una somma con riporto iniziale $1$ e secondo addendo nullo. Il riporto che entra nella colonna $i$ è $r_i=q_{i-1}\land\dots\land q_0$, perché una colonna con $b=0$ trasmette il riporto soltanto se la sua cifra è accesa. La cifra nuova è $q_i\oplus r_i$. Con l'ingresso `on` al posto del primo riporto, a contatore fermo ogni $r_i$ vale $0$ e le cifre restano. $\square$

**Senza ingressi si finisce in un giro.** Una macchina con $n$ memorie e senza ingressi passa per gli stati $q_0,q_1,q_2,\dots$ Fra i primi $2^n+1$ due sono uguali, per il principio dei cassetti. Da lì in poi la storia si ripete identica, perché lo stato decide tutto il seguito. Quindi ogni circuito chiuso prima o poi è periodico, con periodo al più $2^n$. $\square$

## Esempi svolti {#esempi}

::: esempio Sintesi del controllo di un semaforo
Costruisci il circuito del problema, con il pulsante $p$ come ingresso.

**Gli stati.** Verde $00$, giallo $01$, rosso $10$: tre stati, due memorie $q_1q_0$.

**La tavola.** Da $00$ con $p=0$ si resta in $00$, con $p=1$ si va in $01$. Da $01$ si va in $10$, da $10$ in $00$, qualunque sia $p$.

**Le formule.** La prima cifra nuova è accesa soltanto dopo il giallo: $d_1=q_0$, con $q_1=0$ che si può trascurare. La seconda soltanto dal verde con il pulsante: $d_0=\overline{q_1\lor q_0}\land p$. Due porte in tutto.

**La combinazione avanzata.** Da $11$ le formule danno $d_1=1$, $d_0=0$: rosso, poi verde. Un disturbo si ripara da solo in due colpi, passando per il rosso.
:::

::: esempio Organizzazione di una memoria da $1024$ byte
Una memoria conserva $1024$ byte. Quanti fili di indirizzo ha? Quante uscite ha il decodificatore? Come si riducono?

**In colonna.** $1024=2^{10}$: dieci fili di indirizzo, un decodificatore con $1024$ uscite, $8$ celle per riga.

**In quadrato.** Le $8192$ celle si dispongono in $64$ righe da $128$. Sei bit scelgono la riga con un decodificatore da $64$ uscite. Gli altri quattro scelgono, con otto scelte a sedici ingressi, il byte dentro la riga. I fili lunghi si accorciano, e leggere byte vicini diventa rapido, perché la riga è già aperta.
:::

Il programma simula il semaforo con le sue due formule, poi una macchina con un registro, un'unità di calcolo e un programma in memoria.

```python Un semaforo e una macchina che esegue
colori = {0b00: "verde", 0b01: "giallo", 0b10: "rosso", 0b11: "?"}

def prossimo(q, p):
    q1, q0 = q >> 1, q & 1
    return q0 << 1 | (int(not (q1 or q0)) & p)

q = 0
for p in (0, 1, 0, 0, 0):
    q = prossimo(q, p)
    print(colori[q], end=" ")
print("| da 11:", colori[prossimo(0b11, 0)])

def calcola(o, a, b):
    return [a + b, a - b, a & b, a | b][o] % 256

programma = [(0b00, 7), (0b00, 5), (0b01, 3), (0b10, 0b1100), (0b11, 0b0001)]
a = 0
for riga, (o, b) in enumerate(programma):
    a = calcola(o, a, b)
    print(riga, format(o, "02b"), b, "->", a)
>>> uscita
verde giallo rosso verde verde | da 11: rosso
0 00 7 -> 7
1 00 5 -> 12
2 01 3 -> 9
3 10 12 -> 8
4 11 1 -> 9
```

Il primo giro parte dal verde, aspetta il pulsante e fa il giro. Nella seconda parte il significato di ogni riga è tutto nei due bit del codice: cambiando l'elenco la stessa macchina calcola altro. È l'idea da cui comincia la stazione [Dal programma alle istruzioni](unit:istruzioni-e-assembly-1).

## Gli errori tipici {#errori}

::: errore Stato confuso con uscita
Due stati possono accendere le stesse lampade e avere futuri diversi: il rosso «appena scattato» e il rosso «che sta per finire». Lo stato è ciò che serve a decidere il seguito, e un'uscita uguale può nasconderne molti.
:::

::: errore Codici di stato non utilizzati
Con cinque stati e tre memorie avanzano tre combinazioni. Se due di loro si rimandano a vicenda, un disturbo può intrappolare il circuito per sempre. Il controllo richiede pochi minuti, e va fatto prima di costruire.
:::

::: errore Rimbalzo dei contatti
Il contatto di un pulsante rimbalza per qualche millesimo di secondo, e un contatore veloce conta decine di pressioni. Inoltre il segnale arriva senza rispetto per l'orologio. Lo si fa passare per due memorie, poi si accetta il valore soltanto se resta uguale per qualche millesimo.
:::

## Esercizi {#esercizi}

::: esercizio Numero di memorie per gli stati [base]
Quante memorie servono per una macchina con $5$ stati? E per un contatore che arriva a $59$? Quante combinazioni avanzano in ciascun caso?
>>> soluzione
**Cinque stati.** $2^2<5\le2^3$: tre memorie, tre combinazioni in più.
---
**Fino a $59$.** I valori sono $60$, e $2^5<60\le2^6$: sei memorie, quattro in più.
:::

::: esercizio Esecuzione di una tavola degli stati [base]
Il semaforo dell'esempio parte dal verde e riceve $p=1,1,1,1,1,1$. Quali colori si susseguono? Quanto dura al minimo il verde fra due chiamate?
>>> soluzione
**I colori.** Giallo, rosso, verde, giallo, rosso, verde.
---
**Il verde.** Un colpo solo: con il pulsante bloccato le auto passerebbero pochissimo. In un semaforo vero il verde ha una durata minima, e servono altri stati per contarla.
:::

::: esercizio Riconoscitore di una sequenza [medio]
Una macchina riceve un bit per colpo e accende l'uscita quando gli ultimi tre sono stati $1,1,0$. Trova gli stati e la tavola.
>>> soluzione
**Che cosa ricordare.** Quanto della parola è già arrivato: $N$, nulla; $A$, un $1$; $B$, due o più $1$ di seguito; $T$, trovata.
---
**La tavola.** Con $1$: $N\to A$, $A\to B$, $B\to B$, $T\to A$. Con $0$: $N\to N$, $A\to N$, $B\to T$, $T\to N$. L'uscita è accesa in $T$.
---
**Una prova.** $1,1,1,0,1,1,0$: gli stati sono $A,B,B,T,A,B,T$. Due ritrovamenti, corretti.
:::

::: esercizio Contatore modulo sei [medio]
Un contatore a tre cifre $q_2q_1q_0$ deve fare $0,1,2,3,4,5$ e tornare a $0$. Trova la formula che riconosce l'ultimo valore, e di' come usarla per ricominciare. Che cosa accade se all'accensione il contatore si trova in $6$ o in $7$?
>>> soluzione
**Riconoscere cinque.** $101$: $f=q_2\land q_0$, perché $q_1$ è superfluo fra i valori usati.
---
**Ricominciare.** Ogni ingresso diventa $d_i\land\bar f$: quando $f$ è acceso entra $000$ al posto del successivo.
---
**Le combinazioni avanzate.** Da $6=110$ si ha $f=0$ e si passa a $7$. Da $7=111$ si ha $f=1$ e si torna a $0$. In due colpi al più il contatore rientra nel giro.
:::

::: esercizio Limite di una macchina a stati finiti [avanzato]
Una macchina con $n$ memorie legge parentesi aperte e chiuse, una per colpo, e alla fine deve accendere l'uscita se sono bilanciate. Dimostra che sbaglia su qualche ingresso, per quanto grande sia $n$. Perché allora un computer vero controlla le parentesi di un programma senza difficoltà?
>>> soluzione
**Due inizi confusi.** Si considerino gli ingressi fatti di $0,1,\dots,2^n$ parentesi aperte. Sono $2^n+1$ e gli stati $2^n$: due inizi diversi, con $i<j$ aperte, portano allo stesso stato.
---
**Lo stesso seguito.** Si aggiungano $i$ parentesi chiuse a entrambi. Lo stato finale è uguale, quindi anche la risposta. Il primo ingresso è bilanciato e il secondo no: in un caso la macchina sbaglia. $\square$
---
**Il computer vero.** Anche lui ha un numero finito di stati, enorme: con un gigabyte di memoria sono $2^{8\cdot10^9}$. Il limite esiste, e nessun programma scritto da persone ha tante parentesi da raggiungerlo.
:::

## Hai capito? {#domande}

::: domanda Stati di un distributore automatico
Un distributore vende bibite da un euro e accetta monete da $20$ e $50$ centesimi. Che cosa deve contenere il suo stato?
( ) Il numero di monete. | Due da $20$ e due da $50$ si confonderebbero.
( ) L'elenco delle monete nell'ordine in cui sono entrate. | Funziona, e ricorda più del necessario.
(x) La somma inserita finora. | Basta a decidere il seguito, comunque ci si sia arrivati.
:::

::: domanda Selezione dell'operazione
In un'unità di calcolo il codice dell'operazione arriva a una scelta. Che cosa fa la scelta?
(x) Lascia passare uno dei risultati già calcolati. | I bit del codice sono i suoi comandi.
( ) Ordina le operazioni una dopo l'altra. | L'ordine lo decide il programma, riga per riga.
( ) Accende i circuiti dell'operazione voluta e spegne gli altri. | Nel disegno semplice tutti calcolano sempre.
:::

::: domanda Capacità e fili di indirizzo
A una memoria si aggiunge un filo di indirizzo. Che cosa cambia?
( ) Si aggiunge una riga. | Ogni indirizzo di prima ne genera due.
( ) Ogni cella contiene un bit in più. | La larghezza di una riga dipende dai fili dei dati.
(x) Le celle raggiungibili raddoppiano. | Con $k+1$ bit gli indirizzi sono $2^{k+1}$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Registro per il presente, porte per il futuro: è la forma di ogni macchina a stati.
- Stati, tavola, codifica, formule, combinazioni avanzate: cinque passi per progettare.
- Una memoria è un decodificatore davanti a righe di celle.
- Un codice sceglie l'operazione: da qui nasce l'idea di programma.
:::

**Prima di questa lezione**: [Memorie sincrone e segnale di orologio](unit:logica-digitale-3), [Automi finiti deterministici](unit:automi-1).

**Dopo questa lezione**: [Dal programma alle istruzioni](unit:istruzioni-e-assembly-1).

**Per approfondire**: N. Nisan e S. Schocken, *The Elements of Computing Systems*, capitoli 2, 3 e 5.
