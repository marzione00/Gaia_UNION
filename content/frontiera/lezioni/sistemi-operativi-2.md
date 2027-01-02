---
unit: sistemi-operativi-2
titolo: Memoria virtuale
sottotitolo: Gli indirizzi che un programma usa sono finti, e una tabella li trasforma in quelli veri: così nessuno può entrare in casa d'altri
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Indirizzi virtuali e indirizzi fisici
Si avvia due volte lo stesso programma. Ognuna delle due copie scrive un numero all'indirizzo $4\,210\,688$, il proprio, e poi lo rilegge. La prima trova $1$, la seconda trova $2$, per tutto il tempo che si vuole. In un computer c'è una memoria sola. Come possono due valori diversi stare allo stesso indirizzo?
:::

Quell'indirizzo è un'illusione, preparata con cura. Ogni programma crede di avere tutta la memoria per sé, in fila, a partire da zero. Il processore, a ogni lettura e a ogni scrittura, traduce l'indirizzo finto in uno vero, con una tabella diversa per ciascun processo.

## L'idea in parole {#idea}

::: idea Le camere di un albergo
In un gruppo turistico ogni ospite ha un foglio personale: «camera 1, camera 2, camera 3». Alla reception un registro dice che la camera $1$ di Ada è la $407$ vera, e la camera $1$ di Bruno la $112$. Ada dice «vado in camera $1$» e finisce sempre nella sua. Il numero $112$ sul suo foglio manca, quindi non può nemmeno nominarla.
:::

Tradurre ogni singolo indirizzo richiederebbe un registro grande quanto la memoria. Si traduce a pezzi, di solito da $4096$ byte, chiamati **pagine**. Dentro una pagina l'ordine si conserva, e basta sapere dove comincia.

L'analogia ha due limiti.

- Un ospite chiede alla reception una volta. Un programma chiede una traduzione per ogni accesso alla memoria, miliardi al secondo, e il registro va consultato in una frazione di nanosecondo.
- In albergo ogni camera appartiene a uno. Qui la stessa pagina vera può comparire nei registri di molti, per esempio quella con il codice di una libreria comune, purché nessuno la modifichi.

## L'esperimento guidato {#esperimento}

::: previsione Traduzione di un indirizzo
Le pagine sono da $16$ byte. La tabella di un programma dice: pagina $0$ nel quadro $5$, pagina $1$ nel quadro $2$. Dove si trova nella memoria vera l'indirizzo $27$ del programma?
( ) A $27$
( ) A $59$
(x) A $43$
( ) A $32$
>>> esito
$27=1\cdot16+11$: è il posto $11$ della pagina $1$. La pagina $1$ sta nel quadro $2$, che comincia a $32$. Quindi $32+11=43$. Il numero della pagina cambia, il posto dentro la pagina resta.
:::

::: laboratorio sistema
{"vista":"traduzione","tabella":[5,2,null,7,0,null,3,null],"scarto":4,"quadri":8,"scelte":[{"nome":"una pagina presente","indirizzo":27},{"nome":"una pagina assente","indirizzo":37},{"nome":"l'ultima pagina presente","indirizzo":100}]}
---
Cambia i bit dell'indirizzo uno alla volta. Quali di loro passano nell'indirizzo vero senza cambiare? Che cosa succede quando la riga della tabella è vuota? Trova due indirizzi vicini per il programma e lontani nella memoria vera.
:::

Gli ultimi quattro bit passano intatti, i primi tre si usano come numero di riga. Gli indirizzi $15$ e $16$ sono vicini per il programma, e nella memoria vera diventano $95$ e $32$. Una riga vuota ferma tutto: il processore chiama il sistema operativo.

## Il formalismo {#formalismo}

::: definizione Indirizzi virtuali, pagine, quadri
L'**indirizzo virtuale** è quello usato dal programma, l'**indirizzo fisico** quello della memoria vera. La memoria virtuale è divisa in **pagine** da $2^p$ byte, quella fisica in **quadri** della stessa grandezza. La **tabella delle pagine** di un processo associa a ogni pagina il suo quadro, con alcuni bit di permesso.
:::

L'indirizzo $x$ sta nella pagina $\lfloor x/2^p\rfloor$, al posto $x\bmod2^p$. Se la pagina è nel quadro $f$, l'indirizzo fisico è $f\cdot2^p+(x\bmod2^p)$. Come per la cache, dividere per una potenza di due è tagliare la fila di bit.

Ogni riga della tabella porta anche i **permessi**: si può leggere, si può scrivere, si può eseguire, è riservata al sistema. Il processore li controlla a ogni accesso. Se la pagina manca o il permesso è negato si ferma e chiama il sistema, con quella che si dice **eccezione di pagina**.

::: lettura Due case, una memoria
{"w":420,"h":226,"items":[{"t":"text","p":[74,22],"s":"programma 1","c":"force","size":15,"parte":"u"},{"t":"poly","pts":[[44,34],[104,34],[104,64],[44,64]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[74,54],"s":"0","c":"force","size":15,"parte":"u"},{"t":"arrow","p":[106,49,176,169],"c":"force","w":1.8,"parte":"u"},{"t":"poly","pts":[[44,64],[104,64],[104,94],[44,94]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[74,84],"s":"1","c":"force","size":15,"parte":"u"},{"t":"arrow","p":[106,79,176,79],"c":"force","w":1.8,"parte":"u"},{"t":"poly","pts":[[44,94],[104,94],[104,124],[44,124]],"close":true,"c":"muted","w":1,"parte":"u"},{"t":"text","p":[74,114],"s":"·","c":"muted","size":15,"parte":"u"},{"t":"poly","pts":[[44,124],[104,124],[104,154],[44,154]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[74,144],"s":"3","c":"force","size":15,"parte":"u"},{"t":"arrow","p":[106,139,176,109],"c":"force3","w":1.8,"parte":"c"},{"t":"poly","pts":[[44,154],[104,154],[104,184],[44,184]],"close":true,"c":"muted","w":1,"parte":"u"},{"t":"text","p":[74,174],"s":"·","c":"muted","size":15,"parte":"u"},{"t":"text","p":[346,22],"s":"programma 2","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[316,34],[376,34],[376,64],[316,64]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[346,54],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"arrow","p":[314,49,244,49],"c":"force2","w":1.8,"parte":"d"},{"t":"poly","pts":[[316,64],[376,64],[376,94],[316,94]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[346,84],"s":"1","c":"force2","size":15,"parte":"d"},{"t":"arrow","p":[314,79,244,199],"c":"force2","w":1.8,"parte":"d"},{"t":"poly","pts":[[316,94],[376,94],[376,124],[316,124]],"close":true,"c":"muted","w":1,"parte":"d"},{"t":"text","p":[346,114],"s":"·","c":"muted","size":15,"parte":"d"},{"t":"poly","pts":[[316,124],[376,124],[376,154],[316,154]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[346,144],"s":"3","c":"force2","size":15,"parte":"d"},{"t":"arrow","p":[314,139,244,109],"c":"force3","w":1.8,"parte":"c"},{"t":"poly","pts":[[316,154],[376,154],[376,184],[316,184]],"close":true,"c":"muted","w":1,"parte":"d"},{"t":"text","p":[346,174],"s":"·","c":"muted","size":15,"parte":"d"},{"t":"text","p":[210,22],"s":"memoria","c":"ax","size":15},{"t":"poly","pts":[[180,34],[240,34],[240,64],[180,64]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[210,54],"s":"0","c":"force2","size":15,"parte":"d"},{"t":"poly","pts":[[180,64],[240,64],[240,94],[180,94]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[210,84],"s":"1","c":"force","size":15,"parte":"u"},{"t":"poly","pts":[[180,94],[240,94],[240,124],[180,124]],"close":true,"c":"force3","w":2,"parte":"c"},{"t":"text","p":[210,114],"s":"2","c":"force3","size":15,"parte":"c"},{"t":"poly","pts":[[180,124],[240,124],[240,154],[180,154]],"close":true,"c":"muted","w":1},{"t":"text","p":[210,144],"s":"3","c":"muted","size":15},{"t":"poly","pts":[[180,154],[240,154],[240,184],[180,184]],"close":true,"c":"force","w":2,"parte":"u"},{"t":"text","p":[210,174],"s":"4","c":"force","size":15,"parte":"u"},{"t":"poly","pts":[[180,184],[240,184],[240,214],[180,214]],"close":true,"c":"force2","w":2,"parte":"d"},{"t":"text","p":[210,204],"s":"5","c":"force2","size":15,"parte":"d"}]}
---
$$\parte{u}{0\mapsto4,\;1\mapsto1}\qquad\parte{d}{0\mapsto0,\;1\mapsto5}\qquad\parte{c}{3\mapsto2,\;3\mapsto2}$$

[u] $0\mapsto4$ : la tabella del primo programma: la sua pagina $0$ è il quadro $4$
[d] $0\mapsto0$ : quella del secondo: stesso numero di pagina, quadro diverso
[c] $3\mapsto2$ : una pagina condivisa, per esempio una libreria in sola lettura: una copia sola per tutti e due
:::

**La tabella è troppo grande.** Su x86-64 gli indirizzi virtuali hanno $48$ bit e le pagine $2^{12}$ byte: le pagine possibili sono $2^{36}$. Con $8$ byte per riga la tabella ne occuperebbe $2^{39}$, cioè $512$ GiB per ogni processo. Quasi tutte le righe sarebbero vuote, perché un programma usa pochi pezzi del suo spazio.

Si usa una tabella di tabelle. I $36$ bit si dividono in quattro gruppi da $9$. Il primo sceglie una riga della tabella più alta, che dice dov'è la tabella del secondo livello, e così via. Le tabelle di cui nessuna riga serve non si costruiscono affatto. Ogni tabella ha $512$ righe da $8$ byte: esattamente una pagina.

::: legge Costo della traduzione degli indirizzi
Con quattro livelli ogni accesso ne richiederebbe altri quattro per la traduzione. Il processore conserva le traduzioni recenti in una piccola cache apposita, il **TLB**. Se copre una parte $h$ degli accessi, il tempo medio è $t_m+(1-h)\cdot4\,t_m$, dove $t_m$ è il tempo di un accesso alla memoria.
:::

Con $h=0{,}99$ la traduzione costa in media il $4\%$ in più. Funziona per la solita ragione: un programma resta a lungo sulle stesse pagine.

::: approfondimento Copia alla scrittura
Per avviare un programma i sistemi Unix creano una copia del processo che lo chiede. Copiare un gigabyte di memoria per ogni avvio sarebbe assurdo, e infatti si copia soltanto la **tabella**. Padre e figlio puntano agli stessi quadri, tutti segnati «sola lettura». Finché leggono, la copia unica basta a entrambi. Quando uno dei due scrive, il processore nega il permesso e chiama il sistema. Il sistema riconosce il caso, copia quella pagina soltanto, aggiorna la tabella di chi scriveva e lo fa ripartire. Il programma non si accorge di nulla. Lo stesso meccanismo permette di aprire un file enorme come se fosse già in memoria: le sue pagine arrivano dal disco una per una, quando qualcuno le tocca.
:::

## Le dimostrazioni {#dimostrazione}

**L'isolamento.** Siano $T_1$ e $T_2$ le tabelle di due processi. Tutti gli indirizzi fisici che il primo può raggiungere stanno nei quadri scritti in $T_1$, perché il processore passa sempre dalla tabella. Se nessun quadro compare in entrambe con il permesso di scrittura, ciò che scrive uno resta invisibile all'altro. E nessuno dei due può cambiare la propria tabella, perché le pagine che la contengono sono riservate al sistema. $\square$

**Quanto occupano le tabelle di tabelle.** Un programma usa $P$ pagine consecutive. Al livello più basso servono al più $\lceil P/512\rceil+1$ tabelle, e a ogni livello superiore al più un cinquecentododicesimo del precedente, più due. Con $P=2^{18}$, un gigabyte, sono circa $512+2+2+1$ tabelle da $4$ KiB, due megabyte: un cinquecentesimo della memoria descritta. $\square$

## Esempi svolti {#esempi}

::: esempio Traduzione manuale con pagine da $4096$ byte
Con pagine da $4096$ byte, la pagina `0x403` è nel quadro `0x1F2`. Traduci l'indirizzo `0x403A2C`.

**Il taglio.** $4096=2^{12}$: dodici bit, cioè le ultime tre cifre esadecimali, sono il posto nella pagina. La pagina è `0x403`, il posto `0xA2C`.

**La traduzione.** Si cambia la parte sinistra: `0x1F2A2C`. In esadecimale è una sostituzione di cifre, e per questo gli indirizzi si scrivono così.
:::

::: esempio Memoria coperta dal TLB
Un TLB ha $1536$ traduzioni. Quanta memoria copre con pagine da $4$ KiB? E con pagine da $2$ MiB?

**Pagine piccole.** $1536\cdot4$ KiB $=6$ MiB. Un programma che salta a caso in dieci gigabyte manca quasi sempre anche qui, oltre che nella cache.

**Pagine grandi.** $1536\cdot2$ MiB $=3$ GiB. Le basi di dati le chiedono apposta. In cambio si spreca di più, perché una pagina è occupata per intero anche se ne serve un pezzetto.
:::

Il programma costruisce una tabella a due livelli per due processi, traduce, controlla i permessi e realizza la copia rimandata.

```python Due processi, una memoria
PAGINA = 16
memoria = bytearray(8 * PAGINA)
liberi = [6, 5, 4]

class Processo:
    def __init__(self, tabella):
        self.tabella = tabella

    def traduci(self, x, scrivi=False):
        alto, basso, posto = x >> 6, x >> 4 & 3, x % PAGINA
        riga = self.tabella.get(alto, {}).get(basso)
        if riga is None:
            return None
        if scrivi and riga["copia"]:
            vecchio, nuovo = riga["quadro"] * PAGINA, liberi.pop()
            memoria[nuovo * PAGINA : (nuovo + 1) * PAGINA] = memoria[vecchio : vecchio + PAGINA]
            self.tabella[alto][basso] = {"quadro": nuovo, "copia": False}
            return nuovo * PAGINA + posto
        return riga["quadro"] * PAGINA + posto

nuova = lambda: {0: {1: {"quadro": 2, "copia": True}}, 3: {0: {"quadro": 7, "copia": True}}}
a, b = Processo(nuova()), Processo(nuova())
print(a.traduci(27), b.traduci(27), a.traduci(37))

memoria[a.traduci(27, scrivi=True)] = 1
memoria[b.traduci(27, scrivi=True)] = 2
print(a.traduci(27), memoria[a.traduci(27)])
print(b.traduci(27), memoria[b.traduci(27)])
print("ancora in comune:", a.traduci(200) == b.traduci(200))
>>> uscita
43 43 None
75 1
91 2
ancora in comune: True
```

All'inizio i due processi condividono il quadro $2$. Alla prima scrittura ciascuno riceve una copia propria: stesso indirizzo $27$, due posti diversi, due valori. La pagina che nessuno ha modificato resta una sola.

## Gli errori tipici {#errori}

::: errore Memoria virtuale identificata con il disco
Spesso si chiama così lo spazio su disco usato quando la memoria è piena. La memoria virtuale è la traduzione degli indirizzi, e c'è sempre, anche su una macchina con memoria abbondante. Tenere alcune pagine su disco è uno dei suoi usi.
:::

::: errore Puntatore trasferito a un altro processo
Un puntatore ha senso soltanto dentro il processo che lo ha creato. In un altro lo stesso numero indica un'altra pagina, o nessuna. Fra processi si passano i dati, oppure si chiede al sistema una zona condivisa.
:::

::: errore Scostamento modificato dalla traduzione
La tabella cambia soltanto il numero di pagina. Se una traduzione fatta a mano dà un indirizzo le cui ultime cifre sono diverse da quelle di partenza, c'è uno sbaglio.
:::

## Esercizi {#esercizi}

::: esercizio Traduzione con pagine da mille byte [base]
Pagine da $1000$ byte, per fare i conti a mente. La tabella dice $0\to3$, $1\to7$, $2$ assente, $3\to0$. Traduci $1234$, $3999$ e $2500$.
>>> soluzione
**Il primo.** Pagina $1$, posto $234$: $7234$.
---
**Il secondo.** Pagina $3$, posto $999$: $999$.
---
**Il terzo.** Pagina $2$, assente: eccezione di pagina, interviene il sistema.
:::

::: esercizio Numero di pagine e bit di scostamento [base]
Un indirizzo virtuale ha $32$ bit e le pagine sono da $4$ KiB. Quante pagine ci sono? Quanto occupa una tabella a un livello solo, con $4$ byte per riga? E per cento processi?
>>> soluzione
**Le pagine.** $2^{32-12}=2^{20}$, un milione abbondante.
---
**La tabella.** $4$ MiB.
---
**Cento processi.** $400$ MiB, quasi tutti di righe vuote. Anche qui conviene una tabella di tabelle.
:::

::: esercizio Tempo medio di accesso con il TLB [medio]
La memoria risponde in $100$ ns e la tabella ha quattro livelli. Quanto dura in media un accesso con il TLB che copre il $99{,}5\%$ delle richieste? E con il $90\%$? Quale copertura tiene il rallentamento sotto il $10\%$?
>>> soluzione
**Le medie.** $100+0{,}005\cdot400=102$ ns. Con il $90\%$: $100+40=140$ ns.
---
**La soglia.** $4(1-h)\le0{,}1$ dà $h\ge0{,}975$.
:::

::: esercizio Costo effettivo di una copia di processo [medio]
Un processo usa $1$ GiB in pagine da $4$ KiB e crea una copia di sé con la copia rimandata. La copia modifica $100$ pagine e termina. Quanta memoria si è copiata, tabelle a parte? E se tutti e due modificassero le stesse $100$ pagine? E se il processo avesse pagine da $2$ MiB?
>>> soluzione
**Una sola parte scrive.** $100$ pagine: $400$ KiB, meno di un duemillesimo del totale.
---
**Tutte e due.** Basta ancora una copia per pagina: chi scrive per primo ne riceve una nuova, l'altro resta l'unico proprietario della vecchia e può scriverci.
---
**Pagine grandi.** Con $100$ scritture sparse si copiano fino a $200$ MiB. La copia rimandata preferisce pagine piccole.
:::

::: esercizio Numero di livelli della tabella [avanzato]
Pagine da $2^p$ byte, righe da $8$ byte, indirizzi da $n$ bit. Ogni tabella deve stare in una pagina sola. Quanti livelli servono? Calcola per $n=48$ e $n=57$ con $p=12$, e per $n=48$ con $p=14$. Che cosa si guadagna e che cosa si perde con pagine più grandi?
>>> soluzione
**In generale.** Una pagina contiene $2^{p-3}$ righe, cioè $p-3$ bit per livello. I bit da tradurre sono $n-p$: servono $\Big\lceil\dfrac{n-p}{p-3}\Big\rceil$ livelli.
---
**I casi.** $\tfrac{36}9=4$; $\tfrac{45}9=5$; $\big\lceil\tfrac{34}{11}\big\rceil=4$.
---
**Il bilancio.** Con pagine più grandi il TLB copre di più e le tabelle calano, e in media si spreca mezza pagina per ogni zona di memoria usata. Pagine da $16$ KiB sono la scelta di alcuni processori ARM. $\square$
:::

## Hai capito? {#domande}

::: domanda Protezione fra processi
Un programma difettoso scrive a un indirizzo a caso. Perché gli altri programmi restano intatti?
( ) Perché il compilatore controlla ogni indirizzo. | Molti indirizzi si conoscono soltanto mentre il programma gira.
(x) Perché nella sua tabella i quadri degli altri non compaiono. | Qualunque numero scriva, la traduzione porta a casa sua o a un'eccezione.
( ) Perché ogni programma ha una scheda di memoria separata. | La memoria fisica è una sola.
:::

::: domanda Invarianza delle ultime cifre
Con pagine da $4096$ byte, quale coppia può essere un indirizzo virtuale e la sua traduzione?
(x) `0x12345` e `0x98345` | Cambia la pagina, le ultime tre cifre restano.
( ) `0x12345` e `0x12000` | Il posto nella pagina è andato perduto.
( ) `0x12345` e `0x98346` | Il posto nella pagina è cambiato, da `345` a `346`.
:::

::: domanda Vantaggio di una tabella a più livelli
Perché la tabella delle pagine è divisa in livelli?
(x) Per evitare di costruire le parti che descrivono memoria mai usata. | Una riga vuota in alto risparmia intere tabelle in basso.
( ) Per dare a ogni processo un livello. | Ogni processo ha una tabella completa, con tutti i livelli.
( ) Per tradurre più in fretta. | Ogni livello aggiunge un accesso: a dare velocità è il TLB.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il programma usa indirizzi virtuali; una tabella per processo li traduce, pagina per pagina.
- Il posto dentro la pagina resta uguale.
- L'isolamento viene dal fatto che ogni accesso passa dalla tabella, e la tabella è del sistema.
- I livelli risparmiano spazio, il TLB risparmia tempo.
:::

**Prima di questa lezione**: [Processi e cambio di contesto](unit:sistemi-operativi-1), [Blocchi, insiemi, etichette](unit:memoria-e-cache-2).

**Dopo questa lezione**: [Regole di sostituzione delle pagine](unit:sistemi-operativi-3).

**Per approfondire**: R. Arpaci-Dusseau e A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, i capitoli sulla memoria virtuale.
