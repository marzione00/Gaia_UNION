---
unit: entropia-e-informazione-4
titolo: Password, modelli, canali di trasmissione
sottotitolo: La stessa unità di misura per chi difende un segreto, chi addestra una rete e chi parla nel rumore
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Robustezza di due password
La prima è una parola comune con la maiuscola, due lettere sostituite da cifre, l'anno e un punto esclamativo: tredici caratteri di ogni tipo. La seconda è fatta di cinque parole estratte a dadi da un elenco. Quale resiste di più a chi conosce tutti i trucchi?
:::

Contare i caratteri porta fuori strada. Conta quante scelte equiprobabili ha fatto chi l'ha creata, cioè i bit. Con la stessa misura si giudica un modello che riconosce immagini o prevede parole: i bit dicono quanto resta sorpreso dalla risposta giusta. E con la stessa misura si progetta una linea disturbata: i bit dicono quanto si può trasmettere senza errori. Questa lezione percorre i tre casi.

## L'idea in parole {#idea}

::: idea Un tentativo, una sorpresa, un disturbo
Per chi attacca un segreto, ogni bit di entropia raddoppia i tentativi. Per un modello, ogni bit di entropia incrociata è un dimezzamento della probabilità data alla risposta giusta. Per un canale, l'entropia del rumore è la parte di ogni bit che si perde per strada. Un solo numero, tre letture.
:::

Parlare in una stanza rumorosa insegna il terzo caso. Si ripete, si scandisce, si fa lo spelling: si aggiungono parole prive di novità, perché l'altro possa correggere quelle perdute. Più rumore c'è, più ridondanza serve, e il discorso procede più lentamente.

L'analogia ha due limiti.

- Ripetere tutto tre volte è il modo più ingenuo. I codici veri mescolano i bit fra loro, e ottengono la stessa protezione a un costo molto minore.
- Nella stanza si può chiedere «come?». Molti canali vanno in un solo verso, per esempio una sonda che trasmette dal bordo del sistema solare.

## L'esperimento guidato {#esperimento}

::: previsione Capacità di un canale con errore dell'$11\%$
Una linea rovescia l'$11\%$ dei bit, a caso. Quanti bit utili si possono far passare, con errori rari quanto si vuole, ogni cento bit trasmessi?
( ) Ottantanove.
(x) Cinquanta.
( ) Undici.
( ) Nessuno: qualche errore resterà sempre.
>>> esito
Oltre ai bit perduti va pagata l'informazione su quali siano sbagliati. L'entropia del rumore è $h(0{,}11)\approx 0{,}5$, e resta l'altra metà. Prima di Shannon si credeva che per ridurre gli errori verso zero bisognasse ridurre verso zero anche la velocità.
:::

::: laboratorio entropia
{"p":[7,2,1],"q":[5,3,2]}
---
In alto le frequenze vere di tre categorie, in basso quelle previste da un modello. L'entropia incrociata è la quantità che si riduce durante l'addestramento. Abbassala finché puoi: a quale valore si ferma, e perché?
:::

Si parte da $1{,}280$ bit e si può scendere fino a $1{,}157$, l'entropia vera: sotto quel livello c'è l'incertezza propria del fenomeno, e nessun modello la elimina. Per abbassarla servono dati diversi, cioè nuove variabili che dicano qualcosa sulla categoria.

## Il formalismo {#formalismo}

::: definizione Segretezza, perplessità, capacità
- **Segreto.** Una scelta uniforme fra $N$ possibilità, ripetuta $n$ volte, ha $n\log_2N$ bit, e si trova in media dopo metà delle $N^n$ prove.
- **Modello.** Su $m$ esempi, dove il modello assegna probabilità $q_k$ alla risposta giusta, la perdita è $\dfrac1m\sum_k\log_2\dfrac1{q_k}$.
- **Canale.** La **capacità** è il massimo di $I(X;Y)$ al variare della legge di $X$: quanti bit utili porta al più ogni uso.
:::

::: lettura Quanto passa in una linea che rovescia i bit
{"w":400,"h":240,"items":[{"t":"arrow","p":[92,56,306,56],"c":"force3","parte":"u"},{"t":"arrow","p":[92,176,306,176],"c":"force3","parte":"u"},{"t":"arrow","p":[90,66,308,164],"c":"force4","w":2.4,"parte":"r"},{"t":"arrow","p":[90,166,308,68],"c":"force4","w":2.4,"parte":"r"},{"t":"text","p":[200,44],"s":"1 − p","size":17,"c":"force3","parte":"u"},{"t":"text","p":[200,200],"s":"1 − p","size":17,"c":"force3","parte":"u"},{"t":"text","p":[160,86],"s":"p","size":18,"i":true,"c":"force4","parte":"r"},{"t":"text","p":[160,158],"s":"p","size":18,"i":true,"c":"force4","parte":"r"},{"t":"circle","p":[70,56,18],"c":"ax","vuoto":true},{"t":"text","p":[70,63],"s":"0","size":19,"c":"ax"},{"t":"circle","p":[70,176,18],"c":"ax","vuoto":true},{"t":"text","p":[70,183],"s":"1","size":19,"c":"ax"},{"t":"circle","p":[330,56,18],"c":"ax","vuoto":true},{"t":"text","p":[330,63],"s":"0","size":19,"c":"ax"},{"t":"circle","p":[330,176,18],"c":"ax","vuoto":true},{"t":"text","p":[330,183],"s":"1","size":19,"c":"ax"},{"t":"text","p":[70,226],"s":"spedito","size":14.5,"c":"muted"},{"t":"text","p":[330,226],"s":"ricevuto","size":14.5,"c":"muted"}]}
---
$$\parte{c}{C}=\parte{u}{1}-\parte{r}{h(p)}$$

[c] $C$ : i bit utili per ogni bit trasmesso
[u] $1$ : quanto porterebbe la linea senza disturbi
[r] $h(p)$ : l'incertezza su quali bit siano stati rovesciati
:::

::: legge Secondo teorema di Shannon
Per ogni velocità minore di $C$ esistono codici con probabilità di errore piccola quanto si vuole, purché i blocchi siano abbastanza lunghi. Per velocità maggiori di $C$ è impossibile.
:::

| Errore $p$ | $0$ | $0{,}01$ | $0{,}05$ | $0{,}11$ | $0{,}5$ |
|---|---|---|---|---|---|
| Capacità | $1$ | $0{,}919$ | $0{,}714$ | $0{,}500$ | $0$ |

Le reti neurali usano di solito il logaritmo naturale: la perdita si misura in **nat**, e un bit vale $\ln 2\approx 0{,}693$ nat. Cambia l'unità, resta la classifica fra modelli.

::: approfondimento Segretezza perfetta
Un messaggio $M$ di $n$ bit viene sommato, cifra per cifra e senza riporti, a una chiave $K$ di $n$ bit estratti a caso. Il testo cifrato $Z$ è uniforme qualunque sia il messaggio, quindi $I(M;Z)=0$: chi intercetta non impara niente, anche con un calcolatore di potenza illimitata. Shannon dimostrò anche il rovescio: la segretezza perfetta richiede $H(K)\ge H(M)$, una chiave lunga quanto tutto ciò che si vuole proteggere, usata una volta sola. Riusandola, la somma di due testi cifrati fa sparire la chiave e lascia la somma dei due messaggi. I cifrari di ogni giorno accettano chiavi di $128$ o $256$ bit e una garanzia diversa, fondata sulla fatica del calcolo.
:::

## Le dimostrazioni {#dimostrazione}

**La capacità della linea.** $I(X;Y)=H(Y)-H(Y\mid X)$. Fissato $X$, l'uscita è una moneta con probabilità di errore $p$, quindi $H(Y\mid X)=h(p)$ per qualunque legge di $X$. Il primo termine è al più $1$, e lo raggiunge con $X$ uniforme. Il massimo è $1-h(p)$. $\square$

**Verosimiglianza ed entropia incrociata.** La probabilità che un modello dà a $m$ osservazioni indipendenti è $\prod_kq_k$. Il suo $\log_2$, cambiato di segno e diviso per $m$, è la perdita. Raggruppando i valori uguali, con $\hat p$ le frequenze osservate, la perdita è $H(\hat p,q)=H(\hat p)+D(\hat p\,\|\,q)$. Il primo addendo è fisso: rendere massima la verosimiglianza, ridurre la perdita e ridurre la divergenza dai dati sono la stessa operazione. $\square$

**Perché il secondo teorema è credibile.** In $n$ usi il rumore produce circa $2^{nh(p)}$ configurazioni tipiche. Ogni parola spedita può quindi arrivare in $2^{nh(p)}$ modi, e le parole ricevibili sono $2^n$. Senza sovrapposizioni ci stanno al più $2^{n-nh(p)}=2^{nC}$ parole. Shannon mostrò che, scegliendole a caso, le sovrapposizioni diventano trascurabili appena si sta sotto quel numero.

## Esempi svolti {#esempi}

::: esempio Tempo di ricerca di tre segreti
Confrontare tre segreti contro un avversario che fa dieci miliardi di prove al secondo: $8$ lettere minuscole a caso, $8$ caratteri a caso fra $94$, $5$ parole a caso da un elenco di $7776$.

**I bit.** $37{,}6$; $52{,}4$; $64{,}6$.

**Il tempo medio.** Dieci secondi; tre giorni e mezzo; quarantacinque anni.

**La parola travestita.** Una parola fra le $10\,000$ più usate, una ventina di sostituzioni comuni, cinquanta anni possibili, dieci segni finali: $10^8$ combinazioni, meno di $27$ bit. Cade in un centesimo di secondo. Il calcolo riguarda il modo di sceglierla, qualunque aspetto abbia.
:::

::: esempio Perdita logaritmica di tre previsioni
Un modello dà alla risposta giusta probabilità $0{,}9$, $0{,}7$ e $0{,}05$ su tre immagini. Quanto vale la perdita?

**Le sorprese.** $0{,}152$, $0{,}515$, $4{,}322$ bit.

**La media.** $1{,}663$ bit, cioè $1{,}153$ nat. L'errore commesso con sicurezza pesa più delle due risposte buone messe insieme.

**Una traduzione.** $2^{1{,}663}\approx 3{,}2$: in media il modello esita come chi deve scegliere fra poco più di tre alternative uguali. Questo numero si chiama **perplessità** e si usa per i modelli del linguaggio.
:::

::: esempio Scelta di un nodo in un albero di decisione
Su $16$ messaggi, $8$ sono indesiderati. Sette contengono un collegamento sospetto, e $6$ di questi sono indesiderati. Otto arrivano di notte, e $5$ di questi sono indesiderati. Quale indizio conviene guardare per primo?

**Prima di guardare.** $h\!\left(\tfrac12\right)=1$ bit.

**Il collegamento.** $1-\tfrac7{16}h\!\left(\tfrac67\right)-\tfrac9{16}h\!\left(\tfrac29\right)\approx 0{,}311$ bit.

**L'ora.** $1-h\!\left(\tfrac58\right)\approx 0{,}046$ bit. Il primo indizio vale quasi sette volte il secondo. Gli **alberi di decisione** scelgono così ogni bivio.
:::

Il programma misura quanto rende la ripetizione su una linea che sbaglia una volta su dieci.

```python Ripetere conviene?
from math import comb, log2

p = 0.1
capacità = 1 - p * log2(1 / p) - (1 - p) * log2(1 / (1 - p))
print(f"capacità {capacità:.3f}")
for k in (1, 3, 5, 7, 9):
    errore = sum(comb(k, j) * p ** j * (1 - p) ** (k - j)
                 for j in range(k // 2 + 1, k + 1))
    print(f"{k} copie  velocità {1 / k:.3f}  errore {errore:.5f}")
>>> uscita
capacità 0.531
1 copie  velocità 1.000  errore 0.10000
3 copie  velocità 0.333  errore 0.02800
5 copie  velocità 0.200  errore 0.00856
7 copie  velocità 0.143  errore 0.00273
9 copie  velocità 0.111  errore 0.00089
```

Con nove copie l'errore è circa uno su mille e la velocità è scesa a $0{,}111$. Il teorema promette errori ancora più rari a velocità $0{,}5$. I codici che ci arrivano vicino, scoperti negli anni Sessanta e riscoperti negli anni Novanta, lavorano oggi in ogni telefono.

## Gli errori tipici {#errori}

::: errore Entropia stimata dall'aspetto
La formula $n\log_2N$ vale per caratteri scelti a caso. Le persone scelgono date, nomi e schemi della tastiera, e gli avversari provano quelli per primi. Un gestore di password o i dadi fanno la scelta al posto nostro.
:::

::: errore Perdita nulla come obiettivo
Sui dati di addestramento si può ottenere, imparando a memoria. Sui dati nuovi la perdita resta sopra l'entropia vera, e un valore più basso indica quasi sempre che le risposte sono trapelate nei dati di prova.
:::

::: errore Errore del cinquanta per cento
È il caso peggiore. Una linea che sbaglia sempre ha capacità $1$: basta rovesciare tutto ciò che arriva.
:::

## Esercizi {#esercizi}

::: esercizio Entropia di un codice numerico [base]
Quanti bit ha un codice casuale di $4$ cifre? E di $6$? Perché ne bastano così pochi per sbloccare un telefono?
>>> soluzione
**I bit.** $4\log_210\approx 13{,}3$ e $6\log_210\approx 19{,}9$.
---
**La ragione.** Il telefono limita le prove. Con dieci tentativi la probabilità di indovinare sei cifre è $10^{-5}$. Se qualcuno copiasse la memoria e provasse altrove, un milione di casi finirebbe in un istante.
:::

::: esercizio Capacità di tre linee [base]
Quanti bit utili al secondo portano al più tre linee da un milione di bit al secondo, con errore $0{,}01$, $0{,}5$ e $1$?
>>> soluzione
**La prima.** $1-h(0{,}01)\approx 0{,}919$: circa $919\,000$ bit al secondo.
---
**Le altre.** Zero la seconda, un milione la terza.
:::

::: esercizio Confronto fra due classificatori [medio]
Il modello A dà $0{,}99$ alla risposta giusta nel $95\%$ dei casi e $0{,}001$ negli altri. Il modello B dà $0{,}9$ nel $93\%$ dei casi e $0{,}3$ negli altri. Calcola le perdite. Chi ha più risposte esatte? Chi sceglieresti per una diagnosi?
>>> soluzione
**A.** $0{,}95\cdot 0{,}0145+0{,}05\cdot 9{,}97\approx 0{,}512$ bit.
---
**B.** $0{,}93\cdot 0{,}152+0{,}07\cdot 1{,}737\approx 0{,}263$ bit.
---
**La scelta.** A sbaglia meno spesso, e quando sbaglia è sicurissimo. B segnala i casi dubbi, e un medico può ricontrollarli. Accuratezza e perdita misurano qualità diverse.
:::

::: esercizio Lunghezza di una frase segreta [medio]
Quante parole a caso da un elenco di $7776$ servono per almeno $77$ bit? E se una persona sceglie quattro parole «a caso» fra le cento che le vengono in mente?
>>> soluzione
**A dadi.** Ogni parola vale $\log_27776\approx 12{,}92$ bit, cinque lanci di dado: $\tfrac{77}{12{,}92}\approx 5{,}96$, quindi $6$ parole.
---
**A mente.** Al più $4\log_2100\approx 26{,}6$ bit: poco più di due parole estratte davvero a caso.
:::

::: esercizio Canale con cancellazione [avanzato]
Una rete perde ogni pacchetto con probabilità $e$, e chi riceve sa quali mancano. Calcola la capacità per bit. Confronta $e=0{,}1$ con una linea che rovescia il $10\%$ dei bit di nascosto.
>>> soluzione
**L'incertezza dopo l'arrivo.** Se il bit è arrivato, zero. Se manca, tutta $H(X)$. Quindi $H(X\mid Y)=e\,H(X)$.
---
**La capacità.** $I(X;Y)=(1-e)\,H(X)$, massima con bit equi: $C=1-e$.
---
**Il confronto.** $0{,}9$ contro $1-h(0{,}1)=0{,}531$. Sapere dove si trova il danno vale $0{,}37$ bit per ogni bit trasmesso. Per questo i protocolli aggiungono controlli che trasformano gli errori nascosti in pacchetti scartati.
:::

## Hai capito? {#domande}

::: domanda Lunghezza e alfabeto di una password
Una password casuale di $12$ lettere minuscole viene confrontata con una casuale di $8$ caratteri fra $94$. Quale ha più bit?
(x) Quella di $12$ lettere. | $12\log_226\approx 56{,}4$ contro $8\log_294\approx 52{,}4$: la lunghezza moltiplica, la varietà entra in un logaritmo.
( ) Quella di $8$ caratteri, che usa simboli e cifre. | L'alfabeto più ricco vale circa due bit in più per carattere, e mancano quattro caratteri.
( ) Sono uguali. | La differenza è di quattro bit, cioè un fattore sedici.
:::

::: domanda Interpretazione di una perdita in bit
La perdita di un modello sui dati nuovi scende da $2$ a $1$ bit. Che cosa è cambiato?
( ) Risponde giusto il doppio delle volte. | La perdita guarda la probabilità assegnata; le risposte esatte seguono altre regole.
( ) Ha dimezzato i parametri. | La grandezza del modello è estranea al conto.
(x) La probabilità data in media alla risposta giusta è raddoppiata. | Si parla di media geometrica: un bit in meno per esempio è un fattore due.
:::

::: domanda Trasmissione oltre la capacità
Una linea ha capacità $0{,}5$. Un ingegnere vuole trasmettere a velocità $0{,}6$ con errori rarissimi, usando blocchi enormi. È possibile?
( ) Sì, se i blocchi sono abbastanza lunghi. | I blocchi lunghi aiutano sotto la capacità; sopra peggiorano la situazione.
(x) No: sopra la capacità gli errori restano. | È la seconda metà del teorema, e vale per ogni codice, anche futuro.
( ) Dipende dalla potenza del calcolatore. | Il limite riguarda l'informazione arrivata, e nessun calcolo la ricostruisce.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I bit di un segreto dipendono dal modo di sceglierlo: $n\log_2N$ se la scelta è casuale.
- La perdita di un modello è la sorpresa media davanti alla risposta giusta.
- Una linea che rovescia i bit con probabilità $p$ porta al più $1-h(p)$ bit utili.
- Sotto la capacità gli errori si possono rendere rari quanto si vuole.
:::

**Prima di questa lezione**: [Codifica senza perdite](unit:entropia-e-informazione-3).

**Per approfondire**: D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, i capitoli 1, 9 e 10; T. M. Cover e J. A. Thomas, *Elements of Information Theory*, il capitolo 7.
