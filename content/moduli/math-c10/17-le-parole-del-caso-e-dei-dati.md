---
id: m17
titolo: Le parole del caso e dei dati
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dal principio del prodotto alla deviazione standard, con la definizione di ciascun termine, un esempio breve e lo sbaglio più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: principio del prodotto; disposizioni; permutazioni; permutazioni con ripetizione; combinazioni; combinazioni con ripetizione; binomio e triangolo di Tartaglia; spazio campionario ed eventi; probabilità classica; unione e complemento; probabilità condizionata; indipendenza; formula di Bayes; distribuzione binomiale; frequenza relativa e legge dei grandi numeri; distribuzioni di frequenza e istogrammi; media, mediana e moda; varianza e deviazione standard; conclusioni proporzionate ai dati
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi da «Conteggio di esiti e configurazioni» a «Ripasso e collegamenti»; unità «Combinatoria, probabilità e statistica» del percorso guidato
---
Per la scuola di {{colonia}} Annunziata Varchi ha raccolto in trenta voci le parole che Ippolito Gualandi segnava a margine durante l'anno, dai codici della sala radio ai filtri della miniera, dalle letture dell'asta di marea al sorteggio degli orti. Ogni voce dà una definizione, un esempio tratto dai moduli e, dove la classe ha sbagliato spesso, l'errore da evitare.

## Come sono ordinate le voci {#ordine}

Le voci seguono il percorso del capitolo, dal conteggio alla lettura dei dati. Il primo gruppo raccoglie i modi di contare, il secondo il binomio e il linguaggio degli eventi, il terzo il condizionamento. Il quarto gruppo riguarda le prove ripetute e il legame fra probabilità e frequenza, il quinto il riassunto dei dati e la loro interpretazione. Ciascun gruppo contiene sei voci.

## Contare {#contare}

**Principio del prodotto.** Se una scelta si compone di passi successivi, con $n_1$ possibilità per il primo, $n_2$ per il secondo e così via, le scelte complessive sono $n_1n_2\cdots$. I codici di tre cifre della sala radio sono $10\cdot10\cdot10=1000$. Vale quando il numero di possibilità di ogni passo è sempre lo stesso, qualunque sia la scelta fatta prima.

**Disposizioni.** Le sequenze ordinate di $k$ elementi distinti scelti fra $n$, in numero $n(n-1)\cdots(n-k+1)$. I codici di tre cifre tutte diverse sono $10\cdot9\cdot8=720$. Con la ripetizione ammessa diventano $n^k$.

**Permutazioni.** I modi di ordinare $n$ oggetti distinti, in numero $n!$. Cinque messaggi si possono mettere in coda in $5!=120$ modi. Per convenzione $0!=1$, e la convenzione rende coerenti le formule.

**Permutazioni con ripetizione.** I modi di ordinare $n$ oggetti fra cui alcuni uguali, ottenuti dividendo $n!$ per i fattoriali delle molteplicità. Gli anagrammi di ALLARME sono $7!/(2!\,2!)=1260$. Dimenticare la divisione conta più volte la stessa parola.

**Combinazioni.** I sottoinsiemi di $k$ elementi scelti fra $n$, senza ordine, in numero $\binom nk=\dfrac{n!}{k!\,(n-k)!}$. Le squadre di tre ricercatori fra nove sono 84. L'errore tipico è contare le terne ordinate, sei volte di più.

**Combinazioni con ripetizione.** I modi di scegliere $k$ elementi fra $n$ tipi, con ripetizione ammessa e senza ordine, in numero $\binom{n+k-1}{k}$; si contano con il metodo delle stelle e delle barre. Distribuire tre turni uguali fra quattro operatori si può fare in $\binom63=20$ modi.

## Il binomio e gli eventi {#eventi}

**Coefficiente binomiale.** Il numero $\binom nk$, che conta le combinazioni e compare nello sviluppo di $(a+b)^n$ come coefficiente di $a^{n-k}b^k$. Vale la simmetria $\binom nk=\binom n{n-k}$: scegliere chi entra equivale a scegliere chi resta fuori.

**Triangolo di Tartaglia.** La tabella dei coefficienti binomiali, in cui ogni numero interno è la somma dei due che gli stanno sopra, $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$. La riga $n$ ha somma $2^n$, il numero dei sottoinsiemi di un insieme di $n$ elementi, e conta i percorsi di un cammino a caso.

**Spazio campionario.** L'insieme di tutti gli esiti possibili di un esperimento; un evento è un suo sottoinsieme. Per due dadi distinguibili lo spazio ha 36 coppie ordinate, e l'evento «somma 7» ne contiene sei. Scegliere esiti che non sono equiprobabili, come le undici somme, porta a probabilità sbagliate.

**Evento complementare.** L'evento formato dagli esiti che non appartengono all'evento dato, con probabilità $P(\bar A)=1-P(A)$. Per «almeno uno» conviene quasi sempre passare dal complemento «nessuno»: almeno un sei in quattro lanci ha probabilità $1-(5/6)^4\approx0{,}518$.

**Eventi incompatibili.** Eventi che non possono verificarsi insieme, cioè con intersezione vuota; per essi $P(A\cup B)=P(A)+P(B)$. In generale $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Due eventi incompatibili con probabilità positive sono sempre dipendenti.

**Probabilità classica.** Il rapporto fra casi favorevoli e casi possibili, valido quando gli esiti sono equiprobabili. Dodici orti fra quaranta famiglie danno a ciascuna probabilità $12/40$. La formula perde significato quando l'equiprobabilità manca, come in un'urna mal mescolata.

## Condizionamento {#condizionamento}

**Probabilità condizionata.** La probabilità di $A$ sapendo che si è verificato $B$, $P(A\mid B)=P(A\cap B)/P(B)$, con $P(B)>0$. Restringe il gruppo di riferimento agli esiti di $B$. Scambiare $P(A\mid B)$ con $P(B\mid A)$ è l'errore più frequente: nove mareggiate su dieci seguono un calo di pressione, e soltanto nove cali su quaranta portano una mareggiata.

**Indipendenza.** Due eventi sono indipendenti se $P(A\cap B)=P(A)\,P(B)$, cioè se sapere che uno si è verificato lascia invariata la probabilità dell'altro. Due stazioni d'allarme indipendenti, con probabilità 0,9 e 0,8 di segnalare una tempesta, la mancano entrambe con probabilità $0{,}1\cdot0{,}2=0{,}02$. L'indipendenza è un'ipotesi da giustificare, e cade quando i guasti hanno una causa comune.

**Probabilità totale.** La probabilità di un evento ottenuta sommando i contributi di casi incompatibili che coprono tutte le possibilità, $P(A)=\sum_iP(A\mid B_i)P(B_i)$. Nella miniera la probabilità che un filtro sia difettoso combina le due linee di produzione con le loro quote.

**Formula di Bayes.** La regola che inverte il condizionamento, $P(B\mid A)=P(A\mid B)P(B)/P(A)$. Aggiorna una probabilità iniziale alla luce di un'osservazione: nella laguna, ogni giorno di sonar senza esito abbassa la probabilità del settore esplorato e alza quella degli altri.

**Probabilità a priori.** La probabilità assegnata prima dell'osservazione, detta anche tasso di base quando riguarda la frequenza di una condizione in una popolazione. Ignorarla è l'errore del collaudo: un test accurato su difetti rari produce molti allarmi falsi.

**Falso positivo.** Un risultato che segnala una condizione assente, come un allarme di tempesta con il mare calmo. La sua frequenza dipende dall'accuratezza del test e dal tasso di base, e va distinta dalla probabilità che un allarme sia vero.

## Prove ripetute e frequenze {#frequenze}

**Distribuzione binomiale.** La distribuzione del numero di successi in $n$ prove indipendenti con la stessa probabilità $p$, $P(X=k)=\binom nkp^k(1-p)^{n-k}$. Descrive i bit sbagliati in una parola di otto bit. Richiede indipendenza e probabilità costante, ipotesi che cadono con gli errori a raffica.

**Valore atteso.** La media dei valori possibili pesati con le loro probabilità; per la binomiale vale $np$. Christiaan Huygens lo usò per misurare l'equità di un gioco. Il valore atteso può essere un numero che non si osserva mai, come 0,6 filtri difettosi in una scatola.

**Frequenza relativa.** Il rapporto fra il numero di volte in cui un evento si è verificato e il numero di prove. Due fallimenti su dieci bancali danno frequenza 0,2. Su pochi casi la frequenza può essere molto lontana dalla probabilità.

**Legge dei grandi numeri.** Il risultato, dimostrato da Jacob Bernoulli, per cui la frequenza relativa di un evento si avvicina alla sua probabilità quando le prove indipendenti diventano molte. Riguarda le frequenze su molte prove e lascia invariata la probabilità della prova successiva.

**Fallacia del giocatore.** L'idea sbagliata che dopo una serie di esiti uguali l'esito opposto diventi più probabile, per «recuperare la media». Con prove indipendenti la probabilità resta la stessa dopo qualsiasi serie.

**Cammino a caso.** Una successione di passi in direzioni scelte a caso; in una dimensione, dopo $n$ passi di lunghezza $\ell$ lo spostamento medio è zero e la distanza tipica è $\sqrt n\,\ell$. Modella la diffusione del gas nelle vasche di travertino.

## Dati e conclusioni {#dati}

**Istogramma.** Il grafico di una distribuzione di frequenza raggruppata in classi, con rettangoli affiancati. Con classi di ampiezza diversa l'altezza deve essere la densità, frequenza divisa per ampiezza, perché l'area rappresenti la frequenza.

**Media.** La somma dei valori divisa per il loro numero. È sensibile ai valori estremi: una sola mareggiata sposta di sette centimetri la media di undici letture.

**Mediana.** Il valore centrale dei dati ordinati, o la media dei due centrali se i dati sono in numero pari. Dipende soltanto dall'ordine, e resiste ai valori estremi; quando si allontana molto dalla media segnala una distribuzione asimmetrica.

**Moda.** Il valore, o la classe, che compare più spesso. È l'unica misura di posizione adatta a dati non numerici, e manca di significato quando i valori sono tutti diversi.

**Deviazione standard.** La radice della varianza, che è la media dei quadrati degli scarti dalla media; si misura nelle stesse unità dei dati. Elevando al quadrato gli scarti, dà molto peso ai valori lontani: due bancali falliti moltiplicano per più di quattro la deviazione standard dei raccolti.

**Campione distorto.** Un campione scelto in modo che alcuni casi abbiano più probabilità di entrarvi di altri, per esempio le letture fatte soltanto nei giorni calmi o i massi rimasti in piedi. Le conclusioni tratte da un campione distorto vanno limitate ai casi che esso rappresenta.

## Per verificare le voci {#verifica}

::: esercizio Contare con le voci [base]
Quanti anagrammi ha la parola MAREA? Quante squadre di due persone si formano fra sei?
>>> soluzione
MAREA ha cinque lettere con la A ripetuta due volte: $5!/2!=60$ anagrammi. Le squadre sono $\binom62=15$.
:::

::: esercizio Media, mediana e moda [base]
Calcola media, mediana e moda dei valori 3, 5, 5, 6, 11.
>>> soluzione
Media $30/5=6$, mediana 5, moda 5. Il valore 11 alza la media sopra la mediana.
:::
