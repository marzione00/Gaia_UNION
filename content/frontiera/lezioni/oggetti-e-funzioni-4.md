---
unit: oggetti-e-funzioni-4
titolo: Estensibilità dei programmi
sottotitolo: Perché una scelta fatta il primo giorno rende facili certe novità e faticose altre
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Estensione per tipi e per operazioni
Due squadre partono dallo stesso programma di disegno, tre figure e tre operazioni. La prima scrive una classe per figura; la seconda un file per operazione. Dopo un anno la prima aggiunge figure in un pomeriggio, e per aggiungere «esporta in PDF» ha dovuto riaprire diciotto classi. Alla seconda succede l'esatto contrario. Nessuna delle due ha programmato male. Che cosa hanno scelto, il primo giorno, senza saperlo?
:::

## L'idea in parole {#idea}

::: idea Un archivio, due schedari
Uno studio conserva, per ogni cliente, contratti, fatture e lettere. Si può tenere **un faldone per cliente**, con dentro i suoi tre fascicoli, oppure **un faldone per tipo di documento**, con dentro tutti i clienti. Arriva un cliente nuovo: nel primo caso si compra un faldone, nel secondo se ne aprono tre. Arriva un documento nuovo, le ricevute: nel primo caso si aprono tutti i faldoni, nel secondo se ne compra uno. I fogli sono gli stessi. Cambia da quale parte li si è tagliati.
:::

L'analogia ha due limiti.

- Aprire un faldone costa un minuto. Riaprire un file di codice che funziona vuol dire rileggerlo, riprovarlo, forse chiedere il permesso a chi lo cura, e magari il file è di un'altra ditta.
- I fogli di uno studio sono indipendenti. Nel codice certe caselle si somigliano, e conviene scriverle una volta sola, in un posto comune.

## L'esperimento guidato {#esperimento}

::: previsione Costo di un'operazione aggiuntiva
Un programma ha $4$ tipi e $3$ operazioni, con una classe per tipo. Si aggiunge un'operazione. Quanti file già esistenti vanno riaperti?
( ) Nessuno, si scrive un file nuovo.
( ) Uno.
( ) Tre, uno per operazione.
(x) Quattro, uno per tipo.
>>> esito
Ogni classe deve imparare la risposta nuova, e le classi sono quattro. Aggiungendo invece un tipo si scrive un file solo, con tre pezzi dentro, e gli altri restano chiusi.
:::

::: laboratorio oggetti
{"vista":"cresce","scelte":[{"nome":"partenza piccola","partenza":[2,2],"stile":"classi"},{"nome":"molti tipi","partenza":[5,2],"stile":"classi"},{"nome":"molte operazioni","partenza":[2,5],"stile":"funzioni"}]}
---
Aggiungi due tipi e due operazioni, nell'ordine che vuoi, con ciascuno dei due stili. Quale ordine riapre meno file con le classi? E con le funzioni?
:::

## Il formalismo {#formalismo}

Metti i tipi sulle righe e le operazioni sulle colonne di una tabella. Ogni casella è un pezzo di codice: l'area del cerchio, il disegno del quadrato. Un programma con $T$ tipi e $O$ operazioni ha $T\cdot O$ caselle, comunque lo si organizzi. Un file è un modo di **raccogliere caselle vicine**, per righe o per colonne.

::: lettura Una riga nuova, una colonna nuova
{"w":456,"h":198,"items":[{"t":"text","p":[148,26],"s":"area","c":"ax","size":16},{"t":"text","p":[232,26],"s":"disegna","c":"ax","size":16},{"t":"text","p":[316,26],"s":"salva","c":"ax","size":16},{"t":"text","p":[96,60],"s":"cerchio","c":"ax","size":16,"a":"end"},{"t":"poly","pts":[[110,40],[188,40],[188,72],[110,72]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[194,40],[272,40],[272,72],[194,72]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[278,40],[356,40],[356,72],[278,72]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[96,98],"s":"quadrato","c":"ax","size":16,"a":"end"},{"t":"poly","pts":[[110,78],[188,78],[188,110],[110,110]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[194,78],[272,78],[272,110],[194,110]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[278,78],[356,78],[356,110],[278,110]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[96,136],"s":"rombo","c":"ax","size":16,"a":"end"},{"t":"poly","pts":[[110,116],[188,116],[188,148],[110,148]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[194,116],[272,116],[272,148],[194,148]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[278,116],[356,116],[356,148],[278,148]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[96,174],"s":"nuovo","c":"force","size":16,"a":"end","parte":"t"},{"t":"poly","pts":[[110,154],[188,154],[188,186],[110,186]],"close":true,"c":"force","w":2.6,"parte":"t"},{"t":"poly","pts":[[194,154],[272,154],[272,186],[194,186]],"close":true,"c":"force","w":2.6,"parte":"t"},{"t":"poly","pts":[[278,154],[356,154],[356,186],[278,186]],"close":true,"c":"force","w":2.6,"parte":"t"},{"t":"text","p":[400,26],"s":"nuova","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[362,40],[440,40],[440,72],[362,72]],"close":true,"c":"force2","w":2.6,"parte":"o"},{"t":"poly","pts":[[362,78],[440,78],[440,110],[362,110]],"close":true,"c":"force2","w":2.6,"parte":"o"},{"t":"poly","pts":[[362,116],[440,116],[440,148],[362,148]],"close":true,"c":"force2","w":2.6,"parte":"o"}]}
---
$$\parte{t}{T\to T+1}:\;O\text{ caselle}\qquad\qquad\parte{o}{O\to O+1}:\;T\text{ caselle}$$

[t] $T+1$ : un **tipo** in più è una riga; chi ha tagliato per righe scrive un file, chi per colonne li riapre tutti
[o] $O+1$ : un'**operazione** in più è una colonna, e le parti si scambiano
:::

::: legge Costo di un'estensione
| Si aggiunge | una classe per tipo | una funzione per operazione |
|---|---|---|
| un tipo | $1$ nuovo, $0$ riaperti | $0$ nuovi, $O$ riaperti |
| un'operazione | $0$ nuovi, $T$ riaperti | $1$ nuovo, $0$ riaperti |
:::

La domanda utile è una previsione: **che cosa arriverà più spesso?** In un gioco arrivano personaggi, e le azioni sono sempre quelle: classi. In un compilatore i tipi di istruzione cambiano di rado, e ogni mese c'è un'analisi nuova: funzioni.

**Ricette con un nome.** Certe soluzioni tornano così spesso da avere un nome. Tre si capiscono con una riga ciascuna:

- **strategia**: la parte che varia si riceve come [funzione](unit:oggetti-e-funzioni-3), per esempio il criterio con cui ordinare;
- **osservatore**: chi cambia tiene un elenco di funzioni da chiamare, e ignora chi le ha messe;
- **involucro**: un oggetto con la stessa interfaccia di quello che contiene, come [Riprova](unit:oggetti-e-funzioni-2), che aggiunge un comportamento attorno.

**Gli effetti ai bordi.** Un programma deve pur leggere, scrivere, chiedere l'ora. Conviene che lo faccia in uno strato sottile all'esterno, e che il cuore sia di funzioni pure: ricevono dati, restituiscono decisioni. Il cuore si prova con una riga, senza schermo e senza rete.

::: approfondimento Problema dell'espressione
John Reynolds descrisse i due tagli nel $1975$, e William Cook li confrontò di nuovo nel $1990$. Il nome usato oggi, «problema dell'espressione», viene da un messaggio che Philip Wadler spedì nel $1998$ a una lista di discussione: trovare un linguaggio in cui si aggiungano sia tipi sia operazioni, senza riaprire i file esistenti e senza rinunciare al controllo dei tipi. Le soluzioni esistono. I multimetodi scelgono la casella guardando la riga e la colonna insieme; le classi di tipi di Haskell e i tratti di Rust permettono di scrivere una casella in un file a parte. Costano un po' di complicazione, e il conto della tabella resta utile per decidere quando pagarla. Le ricette con un nome furono raccolte in un libro del $1994$ da quattro autori, Gamma, Helm, Johnson e Vlissides.
:::

## Le dimostrazioni {#dimostrazione}

**L'ordine delle novità conta.** Si parte da $T$ tipi e $O$ operazioni, con una classe per tipo, e in un certo ordine arrivano $p$ tipi e $q$ operazioni. Un tipo non riapre niente. Un'operazione riapre tante classi quante ce ne sono in quel momento, fra $T$ e $T+p$. Il totale $R$ dei file riaperti soddisfa quindi

$$q\,T\;\le\;R\;\le\;q\,(T+p).$$

Il minimo si ha quando tutte le operazioni arrivano prima dei tipi, il massimo quando arrivano dopo. $\square$

**Una versione nuova che costa poco.** Se i dati sono immutabili, «cambiare» vuol dire costruire una versione nuova lasciando intatta la vecchia. In un albero binario, per cambiare un nodo a profondità $h$ si rifanno quel nodo e i suoi antenati, perché ciascuno deve indicare il figlio nuovo: $h+1$ nodi in tutto. Ogni altro sottoalbero è appeso, identico, a tutte e due le versioni. In un [albero bilanciato](unit:strutture-dati-3) di $n$ nodi sono circa $\log_2n$ nodi nuovi, e la versione di ieri resta leggibile. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra due organizzazioni del codice
Si parte da $T=3$ tipi e $O=4$ operazioni. In un anno arrivano, nell'ordine: un tipo, un tipo, un'operazione, un tipo.

**Una classe per tipo.** I due tipi: niente da riaprire. L'operazione trova $5$ classi: $5$ file riaperti. L'ultimo tipo: niente. Totale $5$.

**Una funzione per operazione.** Il primo tipo riapre $4$ file, il secondo altri $4$. L'operazione è un file nuovo. L'ultimo tipo trova $5$ operazioni: $5$ file riaperti. Totale $13$.

**In tutti e due i casi** le caselle scritte sono le stesse: da $3\cdot4=12$ a $6\cdot5=30$, cioè $18$. La differenza sta in quante porte già chiuse si sono dovute riaprire.
:::

Il programma costruisce un albero immutabile di mille nomi, ne ricava una seconda versione con un nome in più e conta quanti nodi le due hanno in comune.

```python Due versioni che condividono quasi tutto
import random

def aggiungi(nodo, x):
    """Un nodo è (sinistra, chiave, destra), e nessuno lo cambia."""
    if nodo is None:
        return (None, x, None)
    sinistra, chiave, destra = nodo
    if x < chiave:
        return (aggiungi(sinistra, x), chiave, destra)
    return (sinistra, chiave, aggiungi(destra, x))

def nodi(nodo):
    if nodo is None:
        return []
    return nodi(nodo[0]) + [nodo] + nodi(nodo[2])

random.seed(12)
chiavi = random.sample(range(10_000), 1000)
ieri = None
for x in chiavi:
    ieri = aggiungi(ieri, x)
oggi = aggiungi(ieri, 10_001)

vecchi = {id(n) for n in nodi(ieri)}
comuni = sum(id(n) in vecchi for n in nodi(oggi))
print(len(nodi(ieri)), len(nodi(oggi)))
print("in comune:", comuni, "nuovi:", len(nodi(oggi)) - comuni)
print("ieri intatto:", [n[1] for n in nodi(ieri)] == sorted(chiavi))
>>> uscita
1000 1001
in comune: 994 nuovi: 7
ieri intatto: True
```

La versione di oggi ha mille e un nodo, e quasi tutti sono gli stessi oggetti di ieri: due nomi per la stessa cosa, che qui è innocuo perché nessuno può cambiarla. Annullare una modifica vuol dire riprendere il nome vecchio. Così funzionano il tasto «annulla» di molti programmi e, lo vedremo, la [storia di un progetto](unit:test-versioni-e-progettazione-3).

## Gli errori tipici {#errori}

::: errore Ricerca di uno stile sempre migliore
I due tagli sono simmetrici: ciò che uno rende facile, l'altro lo rende faticoso. La domanda giusta riguarda il progetto, e si può sbagliare la previsione: in quel caso conviene trasporre la tabella presto, quando è ancora piccola.
:::

::: errore Schema di progettazione superfluo
Una strategia scritta con un'interfaccia, tre classi e una fabbrica per passare un criterio di ordinamento è una riga: `sorted(nomi, key=len)`. Molte ricette nacquero in linguaggi in cui era scomodo consegnare una funzione.
:::

::: errore Generalità prematura
Un programma pronto a crescere in ogni direzione paga la complicazione subito, e spesso la novità che arriva è un'altra. Ci si prepara a ciò che è già arrivato due volte.
:::

## Esercizi {#esercizi}

::: esercizio File modificati da un'estensione [base]
Un programma ha $6$ tipi e $2$ operazioni. Quanti file si riaprono aggiungendo tre operazioni, (a) con una classe per tipo, (b) con una funzione per operazione? E quante caselle si scrivono?
>>> soluzione
**(a)** Ogni operazione riapre $6$ classi: $18$. **(b)** Nessuno: tre file nuovi.
---
**Le caselle.** $3\cdot6=18$ in tutti e due i casi.
:::

::: esercizio Scelta dell'organizzazione del codice [base]
Tipi o operazioni? Di' che cosa crescerà e come taglieresti: (a) un lettore musicale che apre sempre più formati di file, e ne fa sempre le stesse tre cose; (b) un programma che analizza partite di scacchi, con sei pezzi fissi e statistiche sempre nuove; (c) una calcolatrice con quattro operazioni aritmetiche, che si vuole anche derivare, semplificare, disegnare.
>>> soluzione
**(a)** Crescono i formati, che sono i tipi: una classe per formato.
---
**(b)** I pezzi sono fissi dal Rinascimento, le analisi crescono: una funzione per analisi.
---
**(c)** I tipi di nodo dell'espressione sono pochi e stabili, le cose da farne aumentano: una funzione per ciascuna. È l'esempio da cui il problema prende il nome.
:::

::: esercizio Separazione fra calcolo ed effetti [medio]
Una funzione legge l'ora dall'orologio, decide fra «Buongiorno» (prima delle $13$), «Buon pomeriggio» (prima delle $18$) e «Buonasera», aggiunge il nome dell'utente letto da un file e stampa. Dividila in un cuore puro e un bordo. Quante prove bastano per il cuore, e quali valori conviene scegliere?
>>> soluzione
**Il cuore.** `saluto(ora, nome)` restituisce il testo: niente orologio, niente file, niente schermo.
---
**Il bordo.** Una riga legge l'ora, una il nome, una stampa ciò che il cuore ha deciso. Non contiene scelte.
---
**Le prove.** I confini: $12$, $13$, $17$, $18$. Quattro prove distinguono anche chi avesse scritto `<=` al posto di `<`. Con la funzione di partenza, per provare le $18$ bisognava aspettare le $18$.
:::

::: esercizio Ordine ottimale delle modifiche [medio]
Si parte da $3$ tipi e $2$ operazioni, e devono arrivare $2$ tipi e $2$ operazioni. Con una classe per tipo, quanti file si riaprono nel caso migliore e nel peggiore? E con una funzione per operazione? C'è un ordine che sia il migliore per tutti e due gli stili?
>>> soluzione
**Classi.** Migliore: prima le operazioni, $2\cdot3=6$. Peggiore: dopo i tipi, $2\cdot5=10$.
---
**Funzioni.** Migliore: prima i tipi, $2\cdot2=4$. Peggiore: dopo le operazioni, $2\cdot4=8$.
---
**No.** Le classi vogliono prima le operazioni, le funzioni prima i tipi: ogni stile preferisce sbrigare presto ciò che gli costa, quando la tabella è piccola.
:::

::: esercizio Strutture persistenti e condivisione [avanzato]
Un albero bilanciato immutabile contiene $n=2^{20}-1$ chiavi, quindi ha $20$ livelli. Si fanno $1000$ modifiche, una alla volta, e si vogliono tenere tutte le versioni. (a) Quanti nodi si creano al più? (b) Quanti ne servirebbero copiando tutto ogni volta? (c) Con una lista concatenata immutabile di $n$ elementi, quanto costa cambiare il primo elemento, e quanto l'ultimo?
>>> soluzione
**(a)** Una modifica rifà al più un nodo per livello, $20$. In tutto $1000\cdot20=20\,000$, circa il due per cento dell'albero.
---
**(b)** $1000\,(2^{20}-1)=1\,048\,575\,000$: più di un miliardo di nodi, cinquantamila volte tanto.
---
**(c)** Il primo: un nodo nuovo che indica lo stesso resto. L'ultimo: ogni nodo prima di lui deve indicare quello nuovo, quindi tutti gli $n$. La condivisione dipende da quanto è lunga la strada dalla radice: per questo le strutture immutabili sono quasi sempre alberi.
:::

## Hai capito? {#domande}

::: domanda Numero di moduli nei due stili
Un programma con $5$ tipi e $4$ operazioni viene riscritto passando da classi a funzioni. Che cosa resta uguale?
( ) La fatica per aggiungere un tipo. | È proprio ciò che si scambia.
(x) Il numero dei pezzi di codice da scrivere. | Sono le venti caselle della tabella.
( ) Il numero dei file. | Erano $5$, diventano $4$.
:::

::: domanda Nucleo puro e bordo con effetti
Perché conviene spingere letture e scritture verso il bordo di un programma?
( ) Perché leggere un file è lento. | Il tempo resta lo stesso, ovunque si legga.
(x) Perché le decisioni si possano provare dando valori e guardando il risultato. | Senza orologio, senza file, senza rete.
( ) Perché le funzioni pure sono vietate altrove. | Si possono usare ovunque.
:::

::: domanda Sicurezza della condivisione di nodi
Due versioni di un albero immutabile hanno quasi tutti i nodi in comune. Perché la cosa è senza pericolo?
(x) Perché nessuno può cambiare un nodo già costruito. | Il rischio dei nomi doppi nasce soltanto dalle modifiche.
( ) Perché la seconda versione è una copia completa. | Se lo fosse, i nodi in comune sarebbero zero.
( ) Perché i nodi in comune vengono bloccati durante la lettura. | Per leggere ciò che resta fermo non serve bloccare niente.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un programma è una tabella di tipi e operazioni, e i file la tagliano per righe o per colonne.
- Le classi rendono facile aggiungere un tipo, le funzioni aggiungere un'operazione.
- Si sceglie prevedendo che cosa arriverà più spesso, e si cambia taglio finché la tabella è piccola.
- Con dati immutabili una versione nuova costa pochi nodi e la vecchia resta intatta.
:::

**Prima di questa lezione**: [Chiusure e funzioni pure](unit:oggetti-e-funzioni-3), [Alberi di ricerca bilanciati](unit:strutture-dati-3).

**Dopo questa lezione**: [Corse critiche](unit:concorrenza-1).

**Per approfondire**: E. Gamma, R. Helm, R. Johnson, J. Vlissides, *Design Patterns*, 1994; C. Okasaki, *Purely Functional Data Structures*, 1998.
