---
unit: probabilita-e-teorema-di-bayes-3
titolo: Alberi, tabelle, rapporti di verosimiglianza
sottotitolo: Tre modi di scrivere lo stesso conto, e uno che si fa a mente
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Problema di Monty Hall
In un gioco a premi ci sono tre porte: dietro una c'è un'automobile, dietro le altre una capra. Il concorrente ne sceglie una. Il conduttore, che sa dov'è l'automobile, apre una delle altre due e mostra una capra; poi offre la possibilità di cambiare porta. Conviene accettare?
:::

Quando il quesito uscì su una rivista americana, nel 1990, arrivarono migliaia di lettere di protesta contro la risposta corretta, alcune firmate da matematici. Il ragionamento a parole scivola con facilità. Un metodo ordinato lo rende sicuro: si elencano le ipotesi, si scrive quanto ciascuna rende probabile ciò che è accaduto, si moltiplica, si confronta. La lezione propone tre forme di questo metodo e indica quando usare ognuna.

## L'idea in parole {#idea}

::: idea Un indizio è un moltiplicatore
Invece di chiederci quanto è probabile un'ipotesi, chiediamoci quanto è più probabile di un'altra. Un indizio cambia questo rapporto in un modo semplicissimo: lo moltiplica. Se un fatto è dieci volte più atteso quando l'ipotesi è vera che quando è falsa, il rapporto cresce di dieci volte, da qualunque valore parta.
:::

Una bilancia a due piatti funziona così. Ogni indizio aggiunge un peso da una parte o dall'altra, e il suo peso è lo stesso con i piatti vuoti o già carichi. Alla fine si guarda da quale parte pende e di quanto.

L'analogia ha due limiti.

- Sulla bilancia i pesi si sommano, e i rapporti si moltiplicano. Con i logaritmi le due operazioni diventano la stessa.
- Due pesi uguali valgono il doppio di uno. Due indizi che nascono dalla stessa causa valgono poco più di uno solo, e la regola del prodotto richiede che siano indipendenti in ciascuna ipotesi.

## L'esperimento guidato {#esperimento}

::: previsione Vantaggio del cambio di porta
Il concorrente ha scelto la porta 1, il conduttore ha aperto la 3. Con quale probabilità l'automobile è dietro la porta 2?
( ) $\tfrac12$: restano due porte.
( ) $\tfrac13$, come all'inizio.
(x) $\tfrac23$.
( ) Dipende da quanti concorrenti hanno già giocato.
>>> esito
Se l'automobile è dietro la 1, il conduttore può aprire la 2 o la 3, e apre la 3 metà delle volte. Se è dietro la 2, è costretto ad aprire la 3. Il fatto osservato è due volte più atteso nella seconda ipotesi, quindi la porta 2 è due volte più probabile della 1: $\tfrac23$ contro $\tfrac13$.
:::

::: laboratorio bayes
{"storia":"allarme","prima":2,"vero":98,"falso":3}
---
Un impianto ha un guasto in due giorni su cento. L'allarme suona in novantotto guasti su cento e in tre giorni normali su cento. Prima di leggere la risposta, calcola a mente: il rapporto di partenza è $2:98$, l'indizio moltiplica per $\tfrac{98}{3}$.
:::

Il rapporto finale è $2\cdot 98:98\cdot 3$, cioè $2:3$, e la probabilità $\tfrac{2}{2+3}=40\%$. Il laboratorio conferma. Un secondo allarme indipendente moltiplicherebbe ancora per $\tfrac{98}{3}$: $196:9$, circa il $95{,}6\%$. Con i rapporti ogni passo è una moltiplicazione, e il ritorno alla probabilità si fa una volta sola, alla fine.

## Il formalismo {#formalismo}

::: definizione Quota e rapporto di verosimiglianza
La **quota** di un'ipotesi $H$ è $\dfrac{P(H)}{P(H^c)}$. Il **rapporto di verosimiglianza** di un fatto $E$ è $\Lambda=\dfrac{P(E\mid H)}{P(E\mid H^c)}$.
:::

Dalla quota $q$ si torna alla probabilità con $\tfrac{q}{1+q}$: a $3:1$ corrisponde $\tfrac34$, a $1:4$ corrisponde $\tfrac15$.

::: legge Teorema di Bayes in forma di quote
$\dfrac{P(H\mid E)}{P(H^c\mid E)}=\dfrac{P(H)}{P(H^c)}\cdot\dfrac{P(E\mid H)}{P(E\mid H^c)}$. Se $E_1,\dots,E_n$ sono indipendenti sia dato $H$ sia dato $H^c$, i loro rapporti si moltiplicano.
:::

::: lettura L'albero delle tre porte
{"w":440,"h":242,"items":[{"t":"line","p":[46,132,150,44],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[206,49],"s":"auto dietro 1","size":14.5,"c":"ax"},{"t":"line","p":[46,132,150,132],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[206,137],"s":"auto dietro 2","size":14.5,"c":"ax"},{"t":"line","p":[46,132,150,220],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[206,225],"s":"auto dietro 3","size":14.5,"c":"ax"},{"t":"text","p":[92,74],"s":"1/3","size":14,"c":"force","parte":"p"},{"t":"text","p":[92,124],"s":"1/3","size":14,"c":"force","parte":"p"},{"t":"text","p":[92,198],"s":"1/3","size":14,"c":"force","parte":"p"},{"t":"circle","p":[46,132,5],"c":"ax"},{"t":"line","p":[262,44,352,16],"c":"muted","w":1.8},{"t":"text","p":[308,23.0],"s":"1/2","size":14,"c":"muted"},{"t":"text","p":[362,21],"s":"apre 2","size":14.5,"c":"muted","a":"start"},{"t":"line","p":[262,44,352,72],"c":"accent","w":2.6,"parte":"m"},{"t":"text","p":[308,76.0],"s":"1/2","size":14,"c":"accent","parte":"m"},{"t":"text","p":[362,77],"s":"apre 3","size":14.5,"c":"accent","a":"start","parte":"m"},{"t":"line","p":[262,132,352,132],"c":"force3","w":2.6,"parte":"v"},{"t":"text","p":[308,125.0],"s":"1","size":14,"c":"force3","parte":"v"},{"t":"text","p":[362,137],"s":"apre 3","size":14.5,"c":"force3","a":"start","parte":"v"},{"t":"line","p":[262,220,352,220],"c":"muted","w":1.8},{"t":"text","p":[308,213.0],"s":"1","size":14,"c":"muted"},{"t":"text","p":[362,225],"s":"apre 2","size":14.5,"c":"muted","a":"start"}]}
---
$$P(2\mid \text{apre\ 3})=\frac{\parte{p}{\frac13}\cdot\parte{v}{1}}{\parte{p}{\frac13}\cdot\parte{m}{\frac12}+\parte{p}{\frac13}\cdot\parte{v}{1}+\frac13\cdot 0}=\frac23$$

[p] $\tfrac13$ : la fiducia in ogni porta prima che il conduttore si muova
[m] $\tfrac12$ : l'automobile è dietro la porta scelta, e il conduttore apre a caso una delle altre
[v] $1$ : l'automobile è dietro la 2, e la 3 è la sola porta che può aprire
:::

| Forma | Quando conviene | Come si legge il risultato |
|---|---|---|
| tabella di mille casi | per spiegare a qualcuno | una colonna, quota di casi giusti |
| albero | esperimenti a tappe, più ipotesi | un ramo diviso la somma dei rami compatibili |
| quote | due ipotesi, molti indizi | un prodotto, poi $\tfrac{q}{1+q}$ |

Il procedimento è sempre lo stesso.

1. Elencare ipotesi disgiunte che coprano tutti i casi.
2. Assegnare a ciascuna la fiducia di partenza.
3. Scrivere quanto ognuna rende probabile esattamente il fatto osservato.
4. Moltiplicare, e dividere per la somma.

::: approfondimento Alan Turing e il peso dell'evidenza
Durante la seconda guerra mondiale, a Bletchley Park, Alan Turing e I. J. Good dovevano decidere quali ipotesi sulla macchina cifrante meritassero ore di calcolo. Misuravano ogni indizio con il logaritmo in base dieci del rapporto di verosimiglianza e chiamavano *ban* l'unità; un decimo di ban era circa il più piccolo peso che la mente avverte. Gli indizi diventavano punti da sommare su un foglio, e l'ipotesi si dava per buona superata una soglia fissata in anticipo. Lo stesso schema, con altri nomi, guida oggi le prove cliniche che si possono interrompere prima del termine e il controllo di qualità nelle fabbriche.
:::

## Le dimostrazioni {#dimostrazione}

**La formula.** Per il teorema di Bayes $P(H\mid E)=\tfrac{P(E\mid H)P(H)}{P(E)}$ e $P(H^c\mid E)=\tfrac{P(E\mid H^c)P(H^c)}{P(E)}$. Dividendo la prima per la seconda $P(E)$ si semplifica: è questo il vantaggio delle quote. $\square$

**Più indizi.** Se $E_1$ ed $E_2$ sono indipendenti dato $H$, $P(E_1\cap E_2\mid H)=P(E_1\mid H)P(E_2\mid H)$, e lo stesso vale dato $H^c$. Il rapporto dei prodotti è il prodotto dei rapporti. $\square$

**L'ordine è indifferente.** Aggiornare con $E_1$ e poi con $E_2$, oppure con tutti e due insieme, porta alla stessa quota, perché il prodotto è commutativo. Chi arriva tardi e legge gli indizi in un altro ordine giunge alla stessa conclusione. $\square$

## Esempi svolti {#esempi}

::: esempio Variante con conduttore disinformato
Nella variante il conduttore ha dimenticato dov'è l'automobile e apre a caso una delle altre due porte. Appare una capra. Conviene cambiare?

**Il fatto osservato.** «Ha aperto la 3 e c'era una capra.» Se l'automobile è dietro la 1: apre la 3 con probabilità $\tfrac12$, e trova una capra. Se è dietro la 2: ancora $\tfrac12$. Se è dietro la 3: impossibile.

**Il confronto.** Le porte 1 e 2 rendono il fatto ugualmente probabile: $\tfrac12$ e $\tfrac12$. Cambiare è indifferente.

**La lezione.** La stessa capra dietro la stessa porta porta informazioni diverse secondo la regola che l'ha mostrata. Al terzo passo del metodo va scritto il fatto completo, compreso il modo in cui è stato ottenuto.
:::

::: esempio Aggiornamento su tre monete possibili
Una moneta è equa con probabilità $0{,}9$, a due teste con probabilità $0{,}05$, truccata in modo da dare testa otto volte su dieci con probabilità $0{,}05$. Tre lanci danno tre teste. Quanto vale ora ogni ipotesi?

**I prodotti.** Equa: $0{,}9\cdot 0{,}125=0{,}1125$. Due teste: $0{,}05\cdot 1=0{,}05$. Truccata: $0{,}05\cdot 0{,}512=0{,}0256$.

**La somma.** $0{,}1881$. Le probabilità diventano circa $0{,}598$, $0{,}266$, $0{,}136$.

**La lettura.** Tre teste bastano a portare i sospetti dal $10\%$ al $40\%$, e lasciano la moneta equa in testa.
:::

::: esempio Aggiornamento dopo una ricerca fallita
Un guasto si può trovare nel modulo A con probabilità $0{,}6$, nel modulo B con probabilità $0{,}4$. Un controllo di A lo scopre, se c'è, otto volte su dieci. Il controllo dà esito negativo. Dove conviene cercare adesso?

**Le quote.** Partenza $6:4$. L'esito negativo ha probabilità $0{,}2$ se il guasto è in A e $1$ se è in B: il rapporto è $0{,}2$.

**Il prodotto.** $6\cdot 0{,}2:4=1{,}2:4=3:10$, cioè $\tfrac{3}{13}\approx 23\%$ per A e $77\%$ per B.

**La lettura.** Anche il silenzio è un indizio. Con lo stesso metodo si sono cercati relitti sul fondo del mare: ogni zona esplorata a vuoto perde fiducia in proporzione alla qualità della ricerca.
:::

Il programma applica i quattro passi alle tre monete, un lancio alla volta.

```python Aggiornare tre ipotesi
ipotesi = {"equa": 0.5, "due teste": 1.0, "truccata": 0.8}
fiducia = {"equa": 0.9, "due teste": 0.05, "truccata": 0.05}

for lancio in "TTTTTC":
    for h, p in ipotesi.items():                  # quanto h rende probabile il lancio
        fiducia[h] *= p if lancio == "T" else 1 - p
    totale = sum(fiducia.values())
    for h in fiducia:
        fiducia[h] /= totale
    print(lancio, "  ".join(f"{h} {v:.3f}" for h, v in fiducia.items()))
>>> uscita
T equa 0.833  due teste 0.093  truccata 0.074
T equa 0.733  due teste 0.163  truccata 0.104
T equa 0.598  due teste 0.266  truccata 0.136
T equa 0.444  due teste 0.395  truccata 0.162
T equa 0.298  due teste 0.529  truccata 0.173
C equa 0.811  due teste 0.000  truccata 0.189
```

Dopo cinque teste la moneta a due teste è la più probabile. Una sola croce la esclude per sempre: la sua verosimiglianza è zero, e nessun lancio successivo può ridarle fiducia.

## Gli errori tipici {#errori}

::: errore Evento descritto in modo incompleto
«Dietro la 3 c'è una capra» e «il conduttore, sapendo tutto, ha aperto la 3» sono fatti diversi, con verosimiglianze diverse. Il metodo restituisce la risposta alla domanda che gli si è scritta.
:::

::: errore Probabilità iniziali uguali a zero o a uno
Una fiducia iniziale pari a zero resta zero qualunque cosa accada, e una pari a uno resta uno. Chi vuole imparare dai dati lascia sempre un piccolo margine alle ipotesi scomode.
:::

::: errore Somma delle quote
Due indizi da $10$ e da $5$ danno un fattore $50$. A sommarsi sono i logaritmi dei rapporti, oppure i ban di Turing.
:::

## Esercizi {#esercizi}

::: esercizio Conversione fra quote e probabilità [base]
Scrivi come quote le probabilità $0{,}2$ e $0{,}9$. Scrivi come probabilità le quote $3:1$ e $1:99$.
>>> soluzione
**In quote.** $0{,}2:0{,}8=1:4$ e $0{,}9:0{,}1=9:1$.
---
**In probabilità.** $\tfrac34=0{,}75$ e $\tfrac1{100}=0{,}01$.
:::

::: esercizio Indizio con rapporto dieci [base]
Un'ipotesi ha probabilità $1\%$. Arriva un indizio dieci volte più atteso se è vera. Quanto vale dopo? E se fosse partita dal $50\%$?
>>> soluzione
**Da uno su cento.** $1:99$ diventa $10:99$, cioè $\tfrac{10}{109}\approx 9{,}2\%$.
---
**Da un mezzo.** $1:1$ diventa $10:1$, cioè $\tfrac{10}{11}\approx 90{,}9\%$.
---
**Il confronto.** Lo stesso indizio, la stessa moltiplicazione, conclusioni opposte.
:::

::: esercizio Rapporti di verosimiglianza di un esame [medio]
Un esame riconosce $95$ malati su cento e dà esito negativo in $90$ sani su cento. Calcola il rapporto di verosimiglianza del positivo e del negativo, e usali per una persona con probabilità iniziale $30\%$.
>>> soluzione
**I rapporti.** Positivo: $\tfrac{0{,}95}{0{,}10}=9{,}5$. Negativo: $\tfrac{0{,}05}{0{,}90}\approx 0{,}056$.
---
**Dopo un positivo.** $3\cdot 9{,}5:7=28{,}5:7$, cioè $\tfrac{28{,}5}{35{,}5}\approx 80\%$.
---
**Dopo un negativo.** $\tfrac{3}{18}:7=1:42$, cioè $\tfrac1{43}\approx 2{,}3\%$.
:::

::: esercizio Problema di Monty Hall con quattro porte [medio]
Le porte sono quattro. Il concorrente sceglie la 1, il conduttore informato apre una capra fra le altre tre. Con quale probabilità vince chi resta, e chi passa a una delle due porte ancora chiuse?
>>> soluzione
**Il fatto.** Il conduttore apre la 4. Se l'automobile è dietro la 1 sceglie fra tre porte: $\tfrac13$. Se è dietro la 2 sceglie fra due, la 3 e la 4: $\tfrac12$. Lo stesso per la 3.
---
**I pesi.** $\tfrac13:\tfrac12:\tfrac12=2:3:3$.
---
**La risposta.** Restare: $\tfrac28=\tfrac14$. Cambiare, scegliendo una delle due: $\tfrac38$.
:::

::: esercizio Numero di indizi per una certezza assegnata [avanzato]
Un'ipotesi parte da una quota di $1:1000$. Ogni indizio, indipendente dagli altri, vale $5$ se è favorevole. Quanti ne servono, tutti favorevoli, per superare $100:1$? Quanti decimi di ban porta ciascuno?
>>> soluzione
**La condizione.** $\tfrac{5^n}{1000}>100$, cioè $5^n>10^5$.
---
**Il numero.** $n>\tfrac{5}{\log_{10}5}\approx\tfrac{5}{0{,}699}\approx 7{,}15$: ne servono $8$.
---
**In ban.** Ogni indizio porta circa $7$ decimi di ban, e la distanza da coprire è di $5$ ban, cioè $50$ decimi.
---
**Il controllo.** $5^7=78\,125$ si ferma sotto $100\,000$; $5^8=390\,625$ lo supera.
:::

## Hai capito? {#domande}

::: domanda Rapporto di verosimiglianza unitario
Un fatto ha rapporto di verosimiglianza $1$. Che cosa accade alla fiducia nell'ipotesi?
( ) Diventa $50\%$. | Una quota moltiplicata per uno resta la stessa, qualunque fosse.
(x) Resta com'era. | Il fatto è ugualmente atteso nei due casi e tace sulla differenza.
( ) Diventa certa. | Per la certezza servirebbe un fatto impossibile se l'ipotesi è falsa, con rapporto infinito.
:::

::: domanda Rapporto elevato e probabilità finale
Una prova è mille volte più attesa se l'imputato è colpevole. Prima della prova la quota di colpevolezza era $1:10\,000$. Ora vale:
(x) $1:10$, circa il $9\%$. | $\tfrac{1000}{10\,000}=\tfrac1{10}$: la prova è forte e la partenza lontanissima.
( ) $1000:1$, il $99{,}9\%$. | Questo sarebbe il risultato partendo da $1:1$.
( ) $1:1000$. | La quota va moltiplicata per mille, e qui è stata moltiplicata soltanto per dieci.
:::

::: domanda Indipendenza di due testimonianze
Due testimoni raccontano la stessa versione. Quando è lecito moltiplicare i loro rapporti di verosimiglianza?
( ) Sempre, perché sono due persone. | Se si sono parlati, il secondo racconto ripete il primo.
( ) Quando dicono la stessa cosa parola per parola. | L'identità perfetta fa sospettare un accordo, cioè una dipendenza.
(x) Quando, vera o falsa che sia l'ipotesi, i due racconti sono indipendenti. | È la condizione della legge, da verificare in entrambi i casi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Quota finale uguale quota iniziale per rapporto di verosimiglianza.
- Il rapporto dice quanto un fatto è più atteso in un'ipotesi che nell'altra.
- Il fatto va scritto per intero, con la regola che lo ha prodotto.
- Indizi indipendenti in ciascuna ipotesi si moltiplicano, in qualunque ordine.
- Una fiducia iniziale di zero è una porta chiusa per sempre.
:::

**Prima di questa lezione**: [Eventi, regole, indipendenza](unit:probabilita-e-teorema-di-bayes-2).

**Dopo questa lezione**: [Classificazione bayesiana e soglie di decisione](unit:probabilita-e-teorema-di-bayes-4).

**Per approfondire**: S. B. McGrayne, *The Theory That Would Not Die*, la storia del teorema; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, il capitolo 3.
