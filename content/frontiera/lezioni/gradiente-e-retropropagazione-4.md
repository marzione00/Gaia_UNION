---
unit: gradiente-e-retropropagazione-4
titolo: Reti profonde e stabilità del gradiente
sottotitolo: Perché trenta strati smettono di imparare, e tre rimedi che hanno cambiato tutto
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Degrado delle reti molto profonde
Prendi una rete di $20$ strati che riconosce bene le immagini, e aggiungine altri $36$. La rete più profonda può fare tutto ciò che faceva la prima: basta che gli strati nuovi copino il loro ingresso. Eppure nel $2015$, a parità di metodo, la rete di $56$ strati sbagliava di più, anche sulle immagini **già viste**. Com'è possibile?
:::

Se sbaglia sui dati visti, il guaio sta nell'addestramento: i pesi giusti esistono e la discesa manca il bersaglio. Bisogna guardare che cosa succede al segnale mentre attraversa gli strati, e al gradiente mentre torna.

## L'idea in parole {#idea}

::: idea Il telefono senza fili
Trenta persone in fila si passano una frase a voce. Se ognuna parla appena più piano di chi l'ha preceduta, l'ultima sente il silenzio. Se ognuna parla appena più forte, l'ultima sente urla incomprensibili. Per arrivare in fondo ogni passaggio deve conservare il volume quasi esattamente. Oppure serve un foglietto che passa di mano in mano con la frase originale, a cui ognuno aggiunge una parola.
:::

Il volume si conserva scegliendo bene i pesi di partenza e correggendolo a ogni strato. Il foglietto è la **scorciatoia**: l'ingresso di ogni strato passa accanto allo strato e si somma alla sua uscita.

L'analogia ha due limiti.

- Nella rete il messaggio corre in due versi. Il volume deve conservarsi all'andata e anche al ritorno, dove viaggiano le derivate.
- Le persone storpiano a caso. Gli strati trasformano il segnale con uno scopo, e i pesi cambiano mentre la rete impara.

## L'esperimento guidato {#esperimento}

::: previsione Scala iniziale dei pesi e profondità
Trenta strati con $\tanh$ ricevono pesi iniziali della larghezza giusta, e al primo strato arriva un gradiente di ampiezza $0{,}16$. Si ricomincia con pesi più stretti del $20\%$. Quanto vale ora il gradiente al primo strato?
( ) Circa $0{,}13$, il $20\%$ in meno.
( ) Circa $0{,}08$, la metà.
(x) Meno di un centesimo di prima.
( ) Lo stesso: la $\tanh$ corregge da sola.
>>> esito
Scende a $0{,}0007$, più di duecento volte meno. Il $20\%$ si perde a **ogni** strato, e $0{,}8^{30}\approx 0{,}001$. Con pesi dimezzati si arriva a $8\cdot10^{-10}$: il primo strato resta fermo per sempre.
:::

::: laboratorio neuroni
{"vista":"profonda","scelte":[{"nome":"tangente iperbolica","attivazione":"tanh","scala":1},{"nome":"rampa","attivazione":"relu","scala":1.4},{"nome":"logistica","attivazione":"sigmoide","scala":1}]}
---
Per ogni attivazione cerca la larghezza che tiene le due curve nella fascia chiara. Poi accendi le scorciatoie e ripeti con una larghezza sbagliata.
:::

Con la logistica nessuna larghezza ragionevole salva il gradiente: al primo strato arriva $10^{-19}$. Con le scorciatoie tutte e tre le attivazioni funzionano, anche con pesi stretti.

## Il formalismo {#formalismo}

**Il prodotto che decide.** Il gradiente al primo strato è un prodotto con un fattore per strato: pesi e pendenze dell'attivazione. Se i fattori valgono in media $\rho$, dopo $L$ strati si ha $\rho^L$. Con $\rho<1$ il gradiente **svanisce**, con $\rho>1$ **esplode**.

**La partenza giusta.** Uno strato riceve $n$ ingressi con pesi casuali indipendenti, di media zero e varianza $\sigma^2$. Allora

$$\mathbb E[z^2]=n\sigma^2\,\mathbb E[a^2].$$

Per attivazioni che vicino a zero sono quasi la retta $a=z$, come $\tanh$, si sceglie $\sigma^2=\tfrac1n$. Per la rampa, che spegne metà dei valori, $\sigma^2=\tfrac2n$.

::: lettura La scorciatoia
{"w":432,"h":162,"items":[{"t":"text","p":[24,124],"s":"a","size":20,"c":"ax","i":true},{"t":"arrow","p":[36,118,92,118],"c":"ax","w":2.4},{"t":"rect","p":[94,92,182,52],"c":"force","r":6,"vuoto":true,"parte":"f"},{"t":"text","p":[185,116],"s":"due strati con pesi","size":15,"c":"force","parte":"f"},{"t":"text","p":[185,135],"s":"F(a)","size":16,"c":"force","i":true,"parte":"f"},{"t":"arrow","p":[277,118,318,118],"c":"force","w":2.4,"parte":"f"},{"t":"circle","p":[334,118,15],"c":"accent","vuoto":true,"w":2.4,"parte":"s"},{"t":"text","p":[334,125],"s":"+","size":22,"c":"accent","parte":"s"},{"t":"arrow","p":[350,118,404,118],"c":"accent","w":2.6,"parte":"s"},{"t":"text","p":[382,106],"s":"a + F(a)","size":16,"c":"accent","i":true,"parte":"s"},{"t":"poly","pts":[[60,118],[60,40],[334,40],[334,94]],"c":"force2","w":2.6,"parte":"i"},{"t":"arrow","p":[334,76,334,101],"c":"force2","w":2.6,"parte":"i"},{"t":"text","p":[197,30],"s":"l’ingresso, così com’è","size":15,"c":"force2","parte":"i"}]}
---
Un blocco calcola una **correzione** e la somma al suo ingresso.

$$\parte{s}{a^{(k+1)}}=\parte{i}{a^{(k)}}+\parte{f}{F_k\big(a^{(k)}\big)}$$

[i] ingresso : passa intatto; per questa strada il gradiente torna moltiplicato per $1$
[f] correzione : ciò che il blocco ha imparato ad aggiungere; se vale zero il blocco copia
[s] uscita : ha le stesse misure dell'ingresso, e può entrare nel blocco seguente
:::

Derivando si trova $\tfrac{\partial a^{(k+1)}}{\partial a^{(k)}}=I+F_k'$: anche se $F_k'$ è piccolissima, il fattore resta vicino a $1$. Copiare l'ingresso, che per uno strato normale è un compito difficile, diventa il punto di partenza.

**La normalizzazione.** Si può correggere il volume a ogni strato mentre la rete impara. La **normalizzazione di strato** prende i valori $z_1,\dots,z_n$ di uno strato per **un** esempio, toglie la media $\mu$, divide per la deviazione $s$, e poi lascia che la rete scelga scala e quota:

$$\hat z_i=\gamma_i\,\frac{z_i-\mu}{s}+\beta_i.$$

La **normalizzazione di lotto** fa lo stesso conto per ogni neurone, sugli esempi del lotto. Funziona molto bene con le immagini; dipende però da chi capita nello stesso lotto.

**Spegnere a caso.** Una rete grande può ricordare a memoria. Il **dropout** spegne ogni neurone con probabilità $p$ a ogni passo di addestramento, e divide gli altri per $1-p$. Nessun neurone può contare sulla presenza di un altro. Nell'uso normale restano tutti accesi.

| rimedio | che cosa conserva | quando agisce |
|---|---|---|
| pesi di partenza | il volume, all'inizio | una volta |
| rampa | la pendenza, che vale $1$ da un lato | sempre |
| normalizzazione | il volume, strato per strato | a ogni passo |
| scorciatoia | una strada diretta per segnale e gradiente | sempre |

::: approfondimento Reti residuali, 2015
La rete di $56$ strati peggiore di quella da $20$ apre l'articolo di Kaiming He, Xiangyu Zhang, Shaoqing Ren e Jian Sun che introdusse le scorciatoie. Con loro la profondità tornò a essere un vantaggio: una rete di $152$ strati vinse quell'anno la gara di riconoscimento ImageNet, con un errore del $3{,}57\%$ sulle prime cinque risposte. La normalizzazione di lotto è dello stesso anno, di Sergey Ioffe e Christian Szegedy. La stessa somma di ingresso e correzione si ritrova oggi in ogni rete che scrive testi.
:::

## Le dimostrazioni {#dimostrazione}

**Il volume di uno strato.** Sia $z=\sum_iw_ia_i$, con pesi indipendenti fra loro e dagli ingressi, di media zero. Nel quadrato i termini misti $w_iw_ja_ia_j$ hanno media zero. Restano $\sum_i\mathbb E[w_i^2]\,\mathbb E[a_i^2]=n\sigma^2\,\mathbb E[a^2]$. $\square$

**Il due della rampa.** La distribuzione di $z$ è simmetrica, perché lo è quella dei pesi. Quindi metà del quadrato medio viene dai valori positivi: $\mathbb E[\max(0,z)^2]=\tfrac12\mathbb E[z^2]$. Passando da uno strato al seguente il quadrato medio si moltiplica per $\tfrac{n\sigma^2}2$, che vale $1$ se $\sigma^2=\tfrac2n$. $\square$

**La logistica perde sempre.** $\sigma'(z)=p(1-p)\le\tfrac14$, con uguaglianza per $p=\tfrac12$. Con pesi di volume $1$ ogni strato toglie almeno tre quarti dell'ampiezza: dopo trenta strati resta al massimo $4^{-30}\approx 9\cdot10^{-19}$. $\square$

**Le strade di una rete con scorciatoie.** In una dimensione, con $f_k=F_k'$,

$$\prod_{k=1}^L(1+f_k)=1+\sum_kf_k+\sum_{j<k}f_jf_k+\dots$$

Sono $2^L$ termini, uno per ogni scelta di blocchi attraversati. Il primo vale $1$ comunque: è la strada che salta tutto. Se le $f_k$ sono indipendenti con media zero e varianza $s^2$, il quadrato medio del prodotto è $(1+s^2)^L$. Senza scorciatoie sarebbe $s^{2L}$. $\square$

**Spegnere senza spostare la media.** Con probabilità $1-p$ il neurone trasmette $\tfrac a{1-p}$, altrimenti $0$: in media $(1-p)\tfrac a{1-p}=a$. $\square$

## Esempi svolti {#esempi}

::: esempio Deviazione iniziale per la rampa
Uno strato ha $256$ ingressi e la rampa. Con quale deviazione si estraggono i pesi? Che cosa succede dopo $20$ strati se si usa invece $\tfrac1{16}$?

**La scelta giusta.** $\sqrt{\tfrac2{256}}\approx 0{,}088$.

**Con $\tfrac1{16}$** si ha $n\sigma^2=\tfrac{256}{256}=1$: il quadrato medio si dimezza a ogni strato, e dopo venti è $2^{-20}$. L'ampiezza è $2^{-10}\approx 0{,}001$.

**La lettura.** Fra $0{,}088$ e $0{,}0625$ c'è una differenza che a occhio sembra innocua. Moltiplicata per venti strati vale un fattore mille.
:::

::: esempio Normalizzazione di quattro valori
Uno strato produce $2$, $4$, $6$, $8$. Che cosa ne fa la normalizzazione di strato, con $\gamma=1$ e $\beta=0$? E se tutti i valori fossero dieci volte più grandi?

**Media e deviazione.** $\mu=5$, $s=\sqrt{\tfrac{9+1+1+9}4}=\sqrt5\approx 2{,}236$.

**I valori nuovi.** $-1{,}342$, $-0{,}447$, $0{,}447$, $1{,}342$.

**Dieci volte tanto.** Media e deviazione crescono di dieci volte e il risultato è identico: il volume dell'ingresso è cancellato.
:::

::: esempio Cammini di una rete residuale
Una rete con scorciatoie ha $10$ blocchi. Quante strade ha dall'ingresso all'uscita? Quante ne restano se, a rete addestrata, si toglie un blocco? E in una rete senza scorciatoie?

**Le strade.** Ogni blocco si attraversa oppure si salta: $2^{10}=1024$.

**Senza un blocco** restano le strade che lo saltavano, $2^9=512$. Senza scorciatoie la strada è una, e interrompendola si perde tutto.

**La lettura.** Una rete con scorciatoie somiglia a un gruppo di molte reti di profondità diverse, che votano insieme.
:::

```python Il volume, strato dopo strato
from math import sqrt, tanh
from random import Random

def attraversa(f, scala, scorciatoia=False, n=60, L=40):
    r = Random(5)
    a = [r.gauss(0, 1) for _ in range(n)]
    storia = []
    for k in range(1, L + 1):
        s = scala / sqrt(n)
        z = [f(sum(r.gauss(0, s) * v for v in a)) for _ in range(n)]
        a = [u + v / sqrt(L) for u, v in zip(a, z)] if scorciatoia else z
        if k % 10 == 0:
            storia.append(sqrt(sum(v * v for v in a) / n))
    return " ".join(f"{v:8.1e}" for v in storia)

def rampa(z):
    return max(0.0, z)

print(attraversa(tanh, 0.7))
print(attraversa(tanh, 1.0))
print(attraversa(rampa, 1.0))
print(attraversa(rampa, sqrt(2)))
print(attraversa(tanh, 0.7, True))
>>> uscita
 1.5e-02  3.7e-04  1.2e-05  4.0e-07
 2.3e-01  1.5e-01  1.4e-01  1.4e-01
 3.5e-02  5.5e-04  3.7e-05  1.0e-06
 1.1e+00  5.6e-01  1.2e+00  1.0e+00
 1.1e+00  1.2e+00  1.2e+00  1.2e+00
```

Ogni riga dà l'ampiezza del segnale dopo $10$, $20$, $30$ e $40$ strati. La prima e la terza si spengono, la seconda e la quarta reggono, l'ultima usa la stessa larghezza della prima e le scorciatoie la tengono in vita.

## Gli errori tipici {#errori}

::: errore Gradiente nullo scambiato per minimo
Una perdita ferma può voler dire che i primi strati ricevono un gradiente di $10^{-15}$. Si guarda l'ampiezza del gradiente **strato per strato**, prima di concludere che la rete ha imparato tutto.
:::

::: errore Dropout attivo in previsione
Lo spegnimento casuale serve a imparare. Se resta acceso dopo, la stessa domanda riceve ogni volta una risposta diversa. Vale anche per la normalizzazione di lotto, che nell'uso si serve di medie già fissate.
:::

::: errore Somma di dimensioni incompatibili
La scorciatoia somma ingresso e uscita del blocco: devono avere la stessa forma. Quando un blocco cambia il numero dei valori, anche la scorciatoia ha bisogno di una piccola matrice che la adatti.
:::

## Esercizi {#esercizi}

::: esercizio Attenuazione del gradiente [base]
Ogni strato moltiplica il gradiente per $0{,}9$. Quanto resta dopo $50$ strati? E se il fattore è $1{,}1$?
>>> soluzione
**Con $0{,}9$.** $0{,}9^{50}\approx 0{,}0052$.
---
**Con $1{,}1$.** $1{,}1^{50}\approx 117$. Fra i due casi c'è un rapporto di oltre ventimila.
:::

::: esercizio Calcolo del dropout [base]
Uno strato trasmette $(2,4,6)$ e si usa il dropout con $p=0{,}5$. Che cosa esce se si spegne soltanto il secondo? Quanto vale in media la somma delle tre uscite?
>>> soluzione
**Le uscite.** Chi resta si divide per $0{,}5$: $(4,0,12)$.
---
**In media** ogni uscita conserva il suo valore, quindi la somma vale $12$, come senza spegnere nulla.
:::

::: esercizio Attenuazione con inizializzazione inadatta [medio]
Con la rampa e $\sigma^2=\tfrac1n$, dopo quanti strati l'ampiezza si riduce di mille volte? E con la logistica, contando un quarto per strato?
>>> soluzione
**La rampa.** Il quadrato medio si dimezza, quindi l'ampiezza si divide per $\sqrt2$: servono $\tfrac{\ln1000}{\ln\sqrt2}\approx 20$ strati.
---
**La logistica.** $\tfrac{\ln1000}{\ln4}\approx 5$ strati. Ecco perché le reti profonde l'hanno abbandonata negli strati nascosti.
:::

::: esercizio Invarianza della normalizzazione di strato [medio]
Mostra che la normalizzazione di strato dà lo stesso risultato per $z$ e per $cz+d$, con $c>0$. Che cosa significa per i pesi dello strato che precede? E perché allora si aggiungono $\gamma$ e $\beta$?
>>> soluzione
**Il conto.** La media diventa $c\mu+d$ e la deviazione $cs$: $\tfrac{cz_i+d-c\mu-d}{cs}=\tfrac{z_i-\mu}s$.
---
**I pesi.** Moltiplicare per $c$ tutti i pesi e le soglie dello strato lascia uguale l'uscita: conta la direzione, la lunghezza è libera.
---
**Scala e quota.** Senza di loro ogni strato avrebbe per forza media $0$ e deviazione $1$. Così la rete può ritrovare la scala che le serve, con due numeri per neurone facili da imparare.
:::

::: esercizio Scala dei blocchi residuali [avanzato]
In una rete con $L$ blocchi a scorciatoia ogni correzione viene moltiplicata per $\tfrac1{\sqrt L}$ prima della somma. Se le derivate delle correzioni hanno media zero e varianza $1$, quanto può crescere l'ampiezza del gradiente, qualunque sia $L$? E senza quella dose?
>>> soluzione
**Con la dose** la varianza di ogni fattore è $\tfrac1L$, e il quadrato medio è $\big(1+\tfrac1L\big)^L$.
---
**Il limite.** Quella successione cresce verso $e$: l'ampiezza resta sotto $\sqrt e\approx 1{,}65$ con qualunque profondità.
---
**Senza la dose** il quadrato medio è $2^L$. Con trenta blocchi l'ampiezza cresce di $2^{15}\approx 33\,000$ volte: per questo le scorciatoie si accompagnano sempre a una normalizzazione o a una dose piccola.
:::

## Hai capito? {#domande}

::: domanda Errore di addestramento e profondità
Aggiungi venti strati e l'errore cresce **sui dati di addestramento**. Qual è la diagnosi giusta?
(x) La discesa trova con fatica i pesi buoni. | Una soluzione buona almeno quanto la precedente esiste: basta che gli strati nuovi copino.
( ) Servono più dati. | Più dati aiutano sui casi nuovi, qui il problema è già sui visti.
( ) La rete ricorda a memoria. | In quel caso l'errore sui dati visti scenderebbe.
:::

::: domanda Funzione della connessione residuale
Che cosa garantisce la somma $a+F(a)$ quando i pesi di $F$ sono quasi nulli?
( ) Il blocco smette di imparare. | Il gradiente arriva, e i pesi di $F$ possono crescere se serve.
( ) Il blocco produce zero. | Produce il suo ingresso: copiare è diverso da tacere.
(x) Segnale e gradiente passano quasi intatti. | Il fattore del ritorno è $1+F'$, vicino a uno.
:::

::: domanda Scala dei pesi e larghezza degli strati
Raddoppi il numero di neuroni di ogni strato e lasci uguale la deviazione dei pesi iniziali. Che cosa succede al segnale, con molti strati?
( ) Nulla: ogni neurone lavora per conto suo. | Ogni neurone somma tutti quelli dello strato prima, e ora sono il doppio.
(x) Cresce a ogni strato, fino a esplodere o a saturare. | Il quadrato medio si moltiplica per $n\sigma^2$, che è raddoppiato: la deviazione va ridotta di $\sqrt2$.
( ) Si spegne. | La somma ha più termini, quindi il volume sale.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Attraversando molti strati segnale e gradiente si moltiplicano per un fattore a ogni passaggio, e un fattore appena diverso da uno basta a cancellarli o a farli esplodere.
- I pesi di partenza hanno varianza $\tfrac1n$ con la $\tanh$ e $\tfrac2n$ con la rampa.
- La normalizzazione rimette il volume a posto a ogni strato; la scorciatoia lascia passare l'ingresso accanto al blocco.
- Se l'errore cresce sui dati visti, il problema è l'addestramento.
:::

**Prima di questa lezione**: [Algoritmi di addestramento](unit:gradiente-e-retropropagazione-3).

**Dopo questa lezione**: [Convoluzione discreta](unit:reti-convoluzionali-1); [Architettura a blocchi](unit:transformer-3); [Ansatz e regola dello spostamento](unit:metodi-variazionali-vqe-e-qaoa-2).

**Per approfondire**: K. He, X. Zhang, S. Ren, J. Sun, «Deep Residual Learning for Image Recognition», 2015; X. Glorot, Y. Bengio, «Understanding the difficulty of training deep feedforward neural networks», 2010; N. Srivastava e altri, «Dropout», *JMLR*, 2014.
