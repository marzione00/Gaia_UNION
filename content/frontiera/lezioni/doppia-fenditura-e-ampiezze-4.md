---
unit: doppia-fenditura-e-ampiezze-4
titolo: Misura senza interazione
sottotitolo: Una bomba da provare, una traccia da cancellare, molecole che fanno frange
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Rivelazione di un oggetto senza assorbimento
In un magazzino ci sono detonatori così sensibili che un solo fotone li fa scoppiare. Alcuni sono difettosi: hanno perso il sensore, e i fotoni li attraversano senza conseguenze. Bisogna trovarne almeno uno buono, intero. Per sapere se un detonatore funziona l'unico modo sembra illuminarlo, e illuminarlo lo distrugge. C'è un altro modo?
:::

Fu proposto nel $1993$ da Avshalom Elitzur e Lev Vaidman, e da allora si fa davvero, con oggetti meno pericolosi. Basta ricordare il contatore muto della lezione precedente: un ostacolo su una strada cambia ciò che accade all'uscita anche quando il fotone è passato dall'altra.

## L'idea in parole {#idea}

::: idea Un silenzio che si rompe
Una stanza è costruita in modo che la sua eco si annulli in un punto. Finché la stanza è vuota, lì non si sente nulla. Se qualcuno sposta un mobile, in quel punto si torna a sentire l'eco. Chi ascolta scopre che c'è un mobile, e il suono che ha sentito può non averlo mai sfiorato.
:::

Il contatore $B$ è quel punto. Se scatta, qualcosa ha rotto l'equilibrio: un detonatore funzionante sta su una strada. E se il fotone è arrivato in $B$, il detonatore è ancora intero.

L'analogia ha due limiti.

- Il suono riempie la stanza e tocca sempre un poco il mobile. Un fotone arrivato in $B$ è uno solo, e ha lasciato il detonatore com'era.
- L'eco racconta tutto con certezza. Qui a volte il detonatore scoppia, e la bravura sta nel ridurre quei casi.

## L'esperimento guidato {#esperimento}

Prima versione: l'interferometro equilibrato, con il detonatore sulla strada bassa e un fotone solo.

::: previsione Efficienza di una prova singola
Con quale probabilità si scopre che il detonatore è buono senza farlo scoppiare?
( ) $0\%$
( ) $50\%$
(x) $25\%$
( ) $75\%$
>>> esito
Metà delle volte scoppia. Nell'altra metà il fotone ha percorso la strada alta, e al secondo specchio esce in $A$ o in $B$ con pari probabilità. Lo scatto di $B$, una volta su quattro, è la prova cercata. Lo scatto di $A$ non dice nulla, perché accade anche con un detonatore difettoso.
:::

Seconda versione, molto migliore: invece di un bivio alla pari, tanti giri in cui il fotone passa appena un poco verso il lato dell'oggetto.

::: laboratorio fenditure
{"vista":"bomba","giri":6}
---
Togli l'oggetto e metti i giri a $6$: dove finisce il fotone? Rimettilo e aumenta i giri: da quanti giri in poi lo trovi intatto almeno $9$ volte su $10$?
:::

Con $6$ giri l'oggetto si trova intatto nel $66\%$ dei casi, con $24$ nel $90\%$, con $60$ nel $96\%$. Più numerose sono le occasioni di toccarlo, meno spesso accade.

## Il formalismo {#formalismo}

**Un fotone, un giro.** Tutto sta in una tabella.

| | scoppio | $A$ | $B$ |
|---|---|---|---|
| difettoso | $0$ | $1$ | $0$ |
| buono | $\tfrac12$ | $\tfrac14$ | $\tfrac14$ |

Quando scatta $A$ il detonatore è intero e la questione è aperta: si manda un altro fotone. Alla lunga un detonatore buono viene trovato una volta su tre e scoppia le altre due.

**Molti giri.** Il fotone parte tutto dal lato libero, lo stato $\ket0$. A ogni giro uno specchio lo sposta di un angolo $\tfrac{90°}n$ verso il lato dell'oggetto, $\ket1$.

::: lettura Un passo avanti, e di nuovo al via
{"w":440,"h":196,"items":[{"t":"line","p":[34,158,34,40],"c":"muted","w":1.4},{"t":"line","p":[34,158,142,158],"c":"muted","w":1.4},{"t":"arrow","p":[34,158,34.0,54.0],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[80,184],"s":"parte","size":14,"c":"muted"},{"t":"arrow","p":[146,94,170,94],"c":"muted","w":2},{"t":"line","p":[180,158,180,40],"c":"muted","w":1.4},{"t":"line","p":[180,158,288,158],"c":"muted","w":1.4},{"t":"arrow","p":[180,158,206.9,57.5],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[226,184],"s":"gira di un passo","size":14,"c":"muted"},{"t":"poly","pts":[[180.0,96.0],[180.5,96.0],[181.1,96.0],[181.6,96.0],[182.2,96.0],[182.7,96.1],[183.2,96.1],[183.8,96.1],[184.3,96.2],[184.9,96.2],[185.4,96.2],[185.9,96.3],[186.5,96.3],[187.0,96.4],[187.6,96.5],[188.1,96.5],[188.6,96.6],[189.2,96.7],[189.7,96.8],[190.2,96.9],[190.8,96.9],[191.3,97.0],[191.8,97.1],[192.4,97.2],[192.9,97.4],[193.4,97.5],[193.9,97.6],[194.5,97.7],[195.0,97.8],[195.5,98.0],[196.0,98.1]],"c":"force2","w":2.2,"parte":"r"},{"t":"line","p":[206.9,57.5,206.9,158],"c":"accent","w":2,"dash":true,"parte":"o"},{"t":"line","p":[180,158,206.9,158],"c":"accent","w":4,"parte":"o"},{"t":"arrow","p":[292,94,316,94],"c":"muted","w":2},{"t":"line","p":[326,158,326,40],"c":"muted","w":1.4},{"t":"line","p":[326,158,434,158],"c":"muted","w":1.4},{"t":"arrow","p":[326,158,326.0,54.0],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[372,184],"s":"l’oggetto tace","size":14,"c":"muted"}]}
---
$$P_{\text{intatto}}=\Bigl(\parte{v}{\cos^2\parte{r}{\tfrac{90°}n}}\Bigr)^n,\qquad \parte{o}{\sin^2\tfrac{90°}n}\ \text{per giro}$$

[r] $\tfrac{90°}n$ : la rotazione di un giro, piccola se $n$ è grande
[o] verso l'oggetto : la componente che rischia di farlo scoppiare
[v] lo stato : se l'oggetto tace, il fotone è di nuovo tutto dal lato libero, e la rotazione è perduta
:::

Senza oggetto le rotazioni si sommano: dopo $n$ giri il fotone è passato dall'altra parte. Con l'oggetto ogni giro ricomincia da capo, e alla fine il fotone è ancora al suo posto. Basta guardare da che lato esce.

::: legge Effetto Zenone quantistico
Con $n$ giri l'oggetto viene trovato intatto con probabilità almeno $1-\tfrac{\pi^2}{4n}$. Il rischio diventa piccolo quanto si vuole. Il fenomeno si chiama **effetto Zenone quantistico**.
:::

**Cancellare una traccia.** Torniamo alle due strade con due segni perpendicolari $\ket{m_0}$ e $\ket{m_1}$: niente frange. Si può misurare il segno in due modi.

- **Leggerlo.** La risposta è $m_0$ o $m_1$, e dice la strada.
- **Cancellarlo.** Si misura lungo i due assi intermedi, $\tfrac{\ket{m_0}\pm\ket{m_1}}{\sqrt2}$. La risposta è «più» o «meno», e la strada resta ignota per sempre.

Nel secondo caso, fra i fotoni che hanno dato «più» le frange ricompaiono, $\tfrac{1+\cos\varphi}2$. Fra quelli che hanno dato «meno» ci sono le frange opposte, $\tfrac{1-\cos\varphi}2$. Insieme fanno $\tfrac12$ ovunque, come prima della cancellazione. Si parla di **gomma quantistica**.

**Quanto può essere grande ciò che interferisce?** Nessuna formula pone un limite. Elettroni, neutroni, atomi; nel $1999$ molecole di sessanta atomi di carbonio; nel $2019$ molecole di duemila atomi, pesanti $25\,000$ volte un atomo di idrogeno; nel $2026$ grani di sodio oltre i $170\,000$. Ogni volta la difficoltà è la stessa: impedire che gas, calore e luce portino via una traccia della strada.

::: approfondimento Applicazioni sperimentali
Nel $1995$ un gruppo di Innsbruck realizzò la prima versione con singoli fotoni, e nel $1999$ la versione a più giri arrivò al $73\%$ di oggetti trovati senza assorbire luce. L'idea interessa chi osserva campioni che la radiazione rovina, come le cellule sotto un microscopio elettronico. In un calcolatore quantistico lo stesso effetto, chiamato **Zeno quantistico**, serve a tenere fermo uno stato interrogandolo spesso.
:::

## Le dimostrazioni {#dimostrazione}

**Una volta su tre.** Un detonatore buono, a ogni fotone, viene trovato con probabilità $\tfrac14$, scoppia con $\tfrac12$, e con $\tfrac14$ si ricomincia. La probabilità $p$ di trovarlo prima o poi soddisfa $p=\tfrac14+\tfrac14p$, quindi $p=\tfrac13$. $\square$

**Il limite con molti giri.** A ogni giro il rischio è $\sin^2\tfrac\pi{2n}\le\tfrac{\pi^2}{4n^2}$, perché il seno di un angolo è minore dell'angolo. In $n$ giri il rischio totale è al più la somma dei rischi, $n\cdot\tfrac{\pi^2}{4n^2}=\tfrac{\pi^2}{4n}$. $\square$

**La gomma.** Lo stato all'uscita $A$ è il vettore $\tfrac12(\ket{m_0}+e^{i\varphi}\ket{m_1})$. La sua componente lungo $\tfrac{\ket{m_0}\pm\ket{m_1}}{\sqrt2}$ vale $\tfrac1{2\sqrt2}(1\pm e^{i\varphi})$, con quadrato $\tfrac{1\pm\cos\varphi}4$. Le due risposte sono ugualmente probabili, quindi fra i «più» la quota di $A$ è $\tfrac{1+\cos\varphi}2$ e fra i «meno» $\tfrac{1-\cos\varphi}2$. La media dei due gruppi è $\tfrac12$: chi guarda solo l'uscita non può sapere se la gomma è stata usata. $\square$

## Esempi svolti {#esempi}

::: esempio Bilancio atteso di sessanta prove
Si provano $60$ detonatori buoni con un interferometro equilibrato, un fotone ciascuno. Quanti ne restano di sicuramente buoni? E insistendo sugli incerti? E con la versione a $20$ giri?

**Un fotone.** $30$ scoppiano, $15$ sono riconosciuti, $15$ restano incerti.

**Insistendo.** Se ne salvano in media $60\cdot\tfrac13=20$.

**Venti giri.** $\left(\cos^24{,}5°\right)^{20}\approx0{,}884$: se ne salvano $53$.
:::

::: esempio Lunghezza d'onda di una molecola
Una molecola pesa $25\,000$ unità atomiche, cioè $4{,}15\cdot10^{-23}$ chili, e vola a $300$ metri al secondo. Quanto vale $\lambda$? Che distanza hanno le frange dietro un reticolo di passo $266$ nanometri, a un metro?

**L'onda.** $\lambda=\tfrac{6{,}63\cdot10^{-34}}{4{,}15\cdot10^{-23}\cdot300}\approx 5{,}3\cdot10^{-14}$ metri: centomila volte meno del diametro della molecola.

**Le frange.** $s=\tfrac{\lambda L}d=\tfrac{5{,}3\cdot10^{-14}\cdot1}{266\cdot10^{-9}}\approx 2\cdot10^{-7}$ metri, due decimi di micrometro.

**La lettura.** Si vedono, con reticoli e vibrazioni controllati al nanometro. Per dieci volte la massa servono dieci volte più precisione, o molecole dieci volte più lente.
:::

::: esempio Aggiornamento bayesiano dopo un conteggio in $A$
Metà dei detonatori del magazzino è difettosa. Se ne prova uno con un fotone e scatta $A$. Con quale probabilità è buono?

**Il conto.** Con Bayes: $\tfrac{\frac12\cdot\frac14}{\frac12\cdot\frac14+\frac12\cdot1}=\tfrac{1/8}{5/8}=\tfrac15$.

**La lettura.** Dal $50\%$ si scende al $20\%$: anche il contatore che «non dice nulla» sposta un poco il giudizio. Dopo due scatti di $A$ si scende a $\tfrac1{17}$.
:::

```python La gomma, contando i fotoni
from cmath import exp, pi
from random import Random

def prova(fase, quanti, r):
    # chiave: uscita e risposta della gomma
    quote = {}
    for uscita, s in (("A", 1), ("B", -1)):
        for gomma, g in (("+", 1), ("-", -1)):
            quote[uscita + gomma] = abs(1 + s * g * exp(1j * fase)) ** 2 / 8
    esiti = r.choices(list(quote), list(quote.values()), k=quanti)
    return {k: esiti.count(k) for k in quote}

r = Random(6)
print("fase   A su tutti   A fra i +   A fra i -")
for gradi in (0, 60, 120, 180):
    c = prova(gradi * pi / 180, 10000, r)
    tutti = (c["A+"] + c["A-"]) / 10000
    piu = c["A+"] / (c["A+"] + c["B+"])
    meno = c["A-"] / (c["A-"] + c["B-"])
    print(f"{gradi:4} {tutti:11.3f} {piu:11.3f} {meno:11.3f}")
>>> uscita
fase   A su tutti   A fra i +   A fra i -
   0       0.504       1.000       0.000
  60       0.501       0.752       0.257
 120       0.498       0.249       0.747
 180       0.508       0.000       1.000
```

La prima colonna resta attorno a un mezzo per qualunque fase: nessuna frangia. Dividendo gli stessi fotoni secondo la risposta della gomma, ne compaiono due serie, una il rovescio dell'altra.

## Gli errori tipici {#errori}

::: errore Assenza di assorbimento scambiata per assenza di effetto
Il detonatore buono ha un effetto anche quando tace: senza di lui le ampiezze sarebbero diverse. Il nome «misura senza interazione» descrive il risultato, cioè un oggetto intatto. Un apparato in cui l'oggetto non può influire su nulla darebbe sempre la stessa uscita.
:::

::: errore Retroazione nel tempo della gomma quantistica
Si può cancellare la traccia dopo che il fotone è già arrivato, e sembra che la scelta agisca all'indietro. Il totale degli arrivi, però, è sempre lo stesso. La gomma dà un'etichetta a ogni arrivo già avvenuto, e le frange si vedono soltanto dopo aver confrontato i due elenchi.
:::

::: errore Confine fra mondo quantistico e mondo classico
Finora ogni esperimento con oggetti più grandi ha dato ragione alle stesse regole. Una sedia non fa frange perché la sua lunghezza d'onda è minuscola e perché l'ambiente ne registra la posizione in ogni istante. Se esista una soglia vera, è una domanda che questi esperimenti stanno mettendo alla prova.
:::

## Esercizi {#esercizi}

::: esercizio Interrogazione ripetuta con quattro giri [base]
Con $n=4$ di quanto ruota il fotone a ogni giro? Con quale probabilità supera un giro senza scoppio, e con quale tutti e quattro? E senza oggetto dove esce?
>>> soluzione
**Un giro.** $\tfrac{90°}4=22{,}5°$ e $\cos^222{,}5°\approx 0{,}854$.
---
**Quattro giri.** $0{,}854^4\approx 0{,}53$: meglio del $25\%$ e del $33\%$ di prima.
---
**Senza oggetto** le rotazioni si sommano, $4\cdot22{,}5°=90°$: esce sempre dal lato opposto.
:::

::: esercizio Frange e antifrange complementari [base]
Con due segni perpendicolari e la gomma, a fase $60°$ arrivano $1000$ fotoni. Quanti ci si aspetta in $A$ fra i «più», quanti fra i «meno», quanti in tutto?
>>> soluzione
**I gruppi.** «Più» e «meno» sono circa $500$ ciascuno.
---
**In $A$.** $500\cdot0{,}75=375$ e $500\cdot0{,}25=125$, in tutto $500$, la metà.
:::

::: esercizio Numero di giri per un rischio assegnato [medio]
Usa la stima $\tfrac{\pi^2}{4n}$ per trovare quanti giri bastano ad avere un rischio sotto l'$1\%$. Se a ogni giro lo $0{,}1\%$ dei fotoni si perde per i difetti degli specchi, quanti fotoni arrivano in fondo? Che cosa consiglia questo sul numero di giri?
>>> soluzione
**I giri.** $\tfrac{\pi^2}{4n}<0{,}01$ dà $n>\tfrac{\pi^2}{0{,}04}\approx247$.
---
**Le perdite.** $0{,}999^{247}\approx 0{,}78$: più di un fotone su cinque sparisce.
---
**Il consiglio.** Oltre un certo numero i giri in più costano più di quanto rendono. Il massimo cercato è un compromesso.
:::

::: esercizio Lunghezza d'onda del fullerene [medio]
Una molecola di $60$ atomi di carbonio pesa $720$ unità, $1{,}2\cdot10^{-24}$ chili, e vola a $220$ metri al secondo. Quanto vale la lunghezza d'onda? Quante volte sta nel diametro della molecola, $0{,}7$ nanometri? A quale angolo cade la prima frangia dietro un reticolo di passo $100$ nanometri?
>>> soluzione
**L'onda.** $\tfrac{6{,}63\cdot10^{-34}}{1{,}2\cdot10^{-24}\cdot220}\approx 2{,}5\cdot10^{-12}$ metri, $2{,}5$ picometri.
---
**Il confronto.** $\tfrac{700}{2{,}5}=280$ volte.
---
**L'angolo.** $\tfrac{2{,}5\cdot10^{-12}}{10^{-7}}=2{,}5\cdot10^{-5}$ radianti: due centesimi e mezzo di millimetro dopo un metro.
:::

::: esercizio Interferometro con specchi sbilanciati [avanzato]
Il primo specchio manda verso il detonatore solo una quota $R$ dei fotoni, e il secondo è scelto in modo che $B$ taccia quando il detonatore è difettoso: chi arriva dalla strada libera esce in $B$ con probabilità $R$. Calcola le probabilità di scoppio e di trovarlo con un fotone. Quale quota di detonatori buoni si salva, insistendo? Quanto può valere al massimo?
>>> soluzione
**Un fotone.** Scoppio $R$; trovato $(1-R)R$.
---
**Insistendo** contano solo i casi decisivi: $\tfrac{(1-R)R}{(1-R)R+R}=\tfrac{1-R}{2-R}$.
---
**Il massimo.** Per $R=\tfrac12$ si ritrova $\tfrac13$. Per $R$ vicino a zero tende a $\tfrac12$, usando moltissimi fotoni. Per superare la metà serve la versione a più giri.
:::

## Hai capito? {#domande}

::: domanda Significato di un conteggio in $B$
In un interferometro equilibrato con un detonatore su una strada scatta $B$. Che cosa si può concludere?
(x) Che il detonatore è buono, e intero. | Con uno difettoso verso $B$ le ampiezze si annullano.
( ) Che il detonatore è probabilmente difettoso. | Con uno difettoso $B$ non scatta mai.
( ) Che il fotone ha sfiorato il detonatore. | Se lo avesse toccato, il detonatore sarebbe scoppiato.
:::

::: domanda Scelta ritardata e selezione dei dati
Il fotone è già arrivato e il suo segno viaggia verso un laboratorio lontano, dove si sceglie se leggerlo o cancellarlo. Chi ha l'elenco degli arrivi può scoprire, da solo, la scelta?
( ) Sì, se ricompaiono le frange. | Nell'elenco completo non ricompaiono mai.
(x) No: le frange compaiono solo mettendo insieme i due elenchi. | Da solo l'elenco è identico nei due casi.
( ) Sì, ma solo con molti fotoni. | Il numero non cambia la media dei due gruppi.
:::

::: domanda Rischio totale al crescere dei giri
Raddoppiando i giri si raddoppiano anche le occasioni di toccare l'oggetto. Perché il rischio totale cala?
( ) Perché il fotone perde energia. | L'energia del fotone resta la stessa.
( ) Perché l'oggetto si abitua. | L'oggetto è uguale a ogni giro.
(x) Perché il rischio di ogni giro diventa quattro volte più piccolo. | Va con il quadrato dell'angolo, che si dimezza.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un'uscita muta che si accende rivela un oggetto anche quando nessun fotone lo ha toccato.
- Con un interferometro equilibrato si salva un detonatore su tre; con molti giri il rischio scende sotto qualunque valore.
- Interrogare spesso uno stato che cambia piano lo tiene fermo: è l'effetto Zeno.
- Cancellare una traccia fa ritrovare le frange solo dividendo i fotoni in due gruppi.
- Finora nessuna dimensione ha fermato l'interferenza; la ferma l'ambiente.
:::

**Prima di questa lezione**: [Interferometro di Mach-Zehnder](unit:doppia-fenditura-e-ampiezze-3); [Classificazione bayesiana e soglie di decisione](unit:probabilita-e-teorema-di-bayes-4).

**Dopo questa lezione**: [La porta di misura](unit:misura-e-regola-di-born-1).

**Per approfondire**: A. Elitzur, L. Vaidman, «Quantum mechanical interaction-free measurements», 1993; P. Kwiat e altri, «High-efficiency quantum interrogation measurements via the quantum Zeno effect», 1999; Y. Fein e altri, «Quantum superposition of molecules beyond 25 kDa», 2019.
