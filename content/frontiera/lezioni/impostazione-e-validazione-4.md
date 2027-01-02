---
unit: impostazione-e-validazione-4
titolo: Fuga di informazione e cambi di distribuzione
sottotitolo: Risposte che trapelano, mondi che cambiano
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Risultato incompatibile con la difficoltà
Un gruppo misura mille sostanze nel sangue di cinquanta persone, metà malate. Tiene le venti che distinguono meglio i due gruppi, poi giudica la regola con cinque parti a rotazione: indovina il $93\%$. In un altro ospedale la stessa regola indovina una volta su due. Dov'è l'errore?
:::

Le parti a rotazione erano corrette. L'errore è avvenuto prima: le venti sostanze sono state scelte guardando le risposte di tutte e cinquanta le persone, comprese quelle che poi avrebbero fatto da esaminatrici. Questa lezione raccoglie i modi in cui una risposta trapela, e quelli in cui un mondo cambia sotto una regola onesta.

## L'idea in parole {#idea}

::: idea Il foglietto nell'astuccio
Uno studente trova nell'astuccio un foglietto con alcune risposte dell'esame. Prende un ottimo voto senza sapere nulla, e nemmeno sa di aver copiato. Una macchina fa lo stesso ogni volta che, durante la preparazione, passa un'informazione che al momento dell'uso mancherà.
:::

La domanda da farsi è sempre la stessa: **al momento di rispondere, questa informazione l'avrei?**

L'analogia ha due limiti.

- Un insegnante può scoprire il foglietto con un'occhiata. In una tabella con mille colonne la risposta può essere nascosta in un numero di pratica o in una data.
- Chi copia lo fa apposta. Qui di solito nessuno se ne accorge, e il primo segnale è un risultato sorprendente.

## L'esperimento guidato {#esperimento}

::: previsione Selezione delle variabili su tutti i dati
Nel laboratorio le mille colonne sono numeri a caso e le etichette sono tirate a sorte: nessuna regola può fare meglio di una moneta. Si tengono le venti colonne che separano meglio i due gruppi, poi si fanno cinque parti a rotazione. Quale quota di risposte giuste risulta?
( ) Circa il $50\%$, perché le parti a rotazione smascherano il caso.
( ) Circa il $60\%$.
(x) Più del $90\%$.
( ) Meno del $50\%$.
>>> esito
Fra mille colonne a caso ce ne sono sempre venti che, su questi cinquanta casi, vanno d'accordo con le etichette. Sono state scelte per questo, anche grazie ai casi che poi giudicano.
:::

::: laboratorio validazione
{"vista":"fuga","n":50,"colonne":1000,"tenute":20,"k":5,"volte":8}
---
Confronta le due righe. Poi scendi da mille colonne a dieci: la fuga si vede ancora? E se tieni una colonna sola?
:::

Rifacendo la scelta delle colonne dentro ogni giro, senza guardare la parte esclusa, si torna vicino al $50\%$. Il calcolo in più è modesto, e il risultato passa da trionfale a onesto.

## Il formalismo {#formalismo}

Una **ricetta** è tutto ciò che, dai dati, porta alla regola: riempire i vuoti, portare le colonne alla stessa scala, sceglierle, girare le manopole, adattare. Ogni passo che guarda i dati ne fa parte.

::: definizione Fuga di informazione
C'è una fuga quando la ricetta usa, per i casi su cui verrà giudicata, un'informazione che dipende dalle loro risposte o che sarà assente al momento dell'uso.
:::

| Fuga | Esempio | Rimedio |
|---|---|---|
| scelta fatta su tutto | colonne scelte prima di dividere | la scelta entra nel giro |
| doppioni | la stessa foto in due parti | dividere per persona, luogo, documento |
| futuro nel passato | la media dell'anno usata a marzo | solo dati anteriori alla previsione |
| la risposta travestita | la colonna «reparto» quando si prevede il ricovero | togliere ciò che nasce dopo l'esito |

::: lettura Quanto è facile sbagliare
{"w":406,"h":224,"items":[{"t":"line","p":[48,105.0,392,105.0],"c":"muted","w":1},{"t":"line","p":[48,32,392,32],"c":"muted","w":1},{"t":"line","p":[48.0,178,391.4,178],"c":"muted","w":1.4},{"t":"line","p":[48.0,178,48.0,26.2],"c":"muted","w":1.4},{"t":"text","p":[40,183],"s":"0","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[40,110.0],"s":"50%","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[40,37],"s":"100%","size":13.5,"c":"muted","a":"end"},{"t":"line","p":[48.0,174,48.0,182],"c":"muted","w":1.4},{"t":"text","p":[48.0,198],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[116.0,174,116.0,182],"c":"muted","w":1.4},{"t":"text","p":[116.0,198],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[184.0,174,184.0,182],"c":"muted","w":1.4},{"t":"text","p":[184.0,198],"s":"40","size":13.5,"c":"muted"},{"t":"line","p":[252.0,174,252.0,182],"c":"muted","w":1.4},{"t":"text","p":[252.0,198],"s":"60","size":13.5,"c":"muted"},{"t":"line","p":[320.0,174,320.0,182],"c":"muted","w":1.4},{"t":"text","p":[320.0,198],"s":"80","size":13.5,"c":"muted"},{"t":"line","p":[388.0,174,388.0,182],"c":"muted","w":1.4},{"t":"text","p":[388.0,198],"s":"100","size":13.5,"c":"muted"},{"t":"line","p":[48.0,170.7,388.0,170.7],"c":"force","w":2.4,"dash":true,"parte":"u"},{"t":"poly","pts":[[48.0,178.0],[53.7,166.0],[59.3,155.1],[65.0,145.0],[70.7,135.7],[76.3,127.2],[82.0,119.4],[87.7,112.3],[93.3,105.7],[99.0,99.6],[104.7,94.1],[110.3,89.0],[116.0,84.3],[121.7,80.1],[127.3,76.1],[133.0,72.5],[138.7,69.2],[144.3,66.1],[150.0,63.3],[155.7,60.8],[161.3,58.4],[167.0,56.2],[172.7,54.3],[178.3,52.4],[184.0,50.8],[189.7,49.2],[195.3,47.8],[201.0,46.5],[206.7,45.3],[212.3,44.2],[218.0,43.2],[223.7,42.3],[229.3,41.5],[235.0,40.7],[240.7,40.0],[246.3,39.3],[252.0,38.7],[257.7,38.2],[263.3,37.7],[269.0,37.2],[274.7,36.8],[280.3,36.4],[286.0,36.0],[291.7,35.7],[297.3,35.4],[303.0,35.1],[308.7,34.9],[314.3,34.6],[320.0,34.4],[325.7,34.2],[331.3,34.0],[337.0,33.9],[342.7,33.7],[348.3,33.6],[354.0,33.4],[359.7,33.3],[365.3,33.2],[371.0,33.1],[376.7,33.0],[382.3,32.9],[388.0,32.9]],"c":"force2","w":3.4,"parte":"t"},{"t":"circle","p":[95.6,103.2,6],"c":"force2","parte":"t"},{"t":"text","p":[107.6,121.5],"s":"14 colonne","size":15.5,"c":"force2","a":"start","parte":"t"},{"t":"text","p":[388,160.7],"s":"una colonna sola: 5%","size":15,"c":"force","a":"end","parte":"u"},{"t":"text","p":[218,216],"s":"colonne di puro rumore provate","size":14,"c":"muted"}]}
---
Con $m$ colonne di rumore e una prova al livello $5\%$, ci si aspettano $0{,}05\,m$ colonne «significative». Se sono indipendenti, la probabilità di trovarne almeno una è

$$\parte{t}{P_m}=1-(1-\parte{u}{0{,}05})^m$$

[u] una colonna sola : inganna una volta su venti
[t] almeno una fra $m$ : con quattordici colonne si supera la metà, con cento il $99\%$
:::

**Il mondo cambia.** Una regola senza fughe vale per la popolazione da cui viene. Se quella d'uso è diversa, tre cose possono essere cambiate: la distribuzione delle $x$, la frequenza delle risposte, oppure il legame fra $x$ e $y$. Al secondo caso c'è un rimedio esatto.

::: legge Correzione per un cambio di frequenza
Se cambia la sola quota di casi positivi, da $\pi$ a $\pi'$, e la legge di $x$ dentro ogni gruppo resta uguale, allora le probabilità giuste si ottengono da quelle imparate moltiplicando le quote $\tfrac{p}{1-p}$ per $\tfrac{\pi'/(1-\pi')}{\pi/(1-\pi)}$.
:::

Negli altri due casi servono dati nuovi del posto nuovo. Vale la pena di metterne da parte alcuni fin dall'inizio, raccolti altrove o più tardi.

::: approfondimento Correlazione spuria con l'ospedale di origine
Nel $2018$ John Zech e altri addestrarono una rete neurale a riconoscere la polmonite in più di centocinquantamila radiografie del torace, raccolte in tre istituzioni americane. Dentro gli ospedali di provenienza andava bene, altrove peggio. Cercando perché, scoprirono che la rete sapeva dire quasi senza errori in quale ospedale era stata fatta la lastra, da dettagli estranei ai polmoni, come le targhette metalliche appoggiate dai tecnici. Dove la polmonite era più frequente, riconoscere l'ospedale aiutava a indovinare. Nessuna divisione dei dati di un solo gruppo di ospedali avrebbe rivelato il trucco.
:::

## Le dimostrazioni {#dimostrazione}

**La correzione delle quote.** Per il teorema di Bayes, $\tfrac{P(1\mid x)}{P(0\mid x)}=\tfrac{\pi}{1-\pi}\cdot\tfrac{p(x\mid 1)}{p(x\mid 0)}$. Il secondo fattore resta uguale per ipotesi. Dividendo la formula con $\pi'$ per quella con $\pi$, il secondo fattore si semplifica e resta il rapporto fra le quote iniziali. $\square$

**Perché la scelta anticipata inganna.** Con etichette indipendenti dalle colonne, qualunque regola costruita senza le risposte della parte $j$ le indovina con probabilità $\tfrac12$ ciascuna. Se invece le colonne sono scelte anche con le risposte della parte $j$, la regola dipende da quelle risposte e l'argomento cade: si tengono proprio le colonne in cui la parte $j$ va d'accordo con le altre. $\square$

## Esempi svolti {#esempi}

::: esempio Duplicati fra addestramento e prova
In una raccolta il $20\%$ delle foto d'esame compare anche fra quelle da cui si è imparato, e lì la macchina risponde sempre bene. L'errore misurato è il $12\%$. Quanto vale sulle foto davvero nuove?

**Il conto.** Sia $e$ l'errore sulle nuove. Allora $0{,}8\,e+0{,}2\cdot0=0{,}12$.

**Il risultato.** $e=15\%$.

**La lettura.** Un quarto in più di quanto dichiarato. Confrontando due macchine, i doppioni premiano quella che memorizza meglio.
:::

::: esempio Cambio della frequenza delle classi
Una regola è stata imparata con metà casi positivi e metà negativi. Nella vita i positivi sono $1$ su $100$. Per un caso la regola dichiara $p=0{,}90$. Qual è la probabilità giusta?

**Le quote dichiarate.** $\tfrac{0{,}90}{0{,}10}=9$.

**Il fattore.** $\tfrac{0{,}01/0{,}99}{1}=\tfrac1{99}$.

**Il risultato.** Quote $\tfrac9{99}=\tfrac1{11}$, cioè $p=\tfrac1{12}\approx 0{,}083$.

**La lettura.** La regola ordina ancora bene i casi, dal meno al più sospetto. I numeri che dichiara vanno tradotti.
:::

::: esempio Variabile successiva all'evento
Per prevedere chi disdirà un abbonamento, una regola indovina il $99\%$ e usa quasi soltanto la colonna «numero di telefonate all'ufficio disdette». Che cosa non va?

**Il tempo.** Le telefonate avvengono quando la decisione è già presa.

**L'uso.** Il servizio vuole sapere chi disdirà fra un mese, e per quei clienti la colonna vale zero.

**La lettura.** La colonna più importante di un modello troppo bravo è il primo posto in cui guardare.
:::

```python Una fuga, misurata
from random import Random

caso = Random(11)
n, m, k = 40, 400, 5
y = [i % 2 for i in range(n)]
caso.shuffle(y)
X = [[caso.gauss(0, 1) for _ in range(m)] for _ in range(n)]

def medie(chi, j):
    g = [[X[i][j] for i in chi if y[i] == c] for c in (0, 1)]
    return [sum(v) / len(v) for v in g]

def scegli(chi):
    d = {j: abs(medie(chi, j)[0] - medie(chi, j)[1]) for j in range(m)}
    return sorted(d, key=d.get)[-10:]

def voto(scelta):
    giuste = 0
    for p in range(k):
        dentro = [i for i in range(n) if i % k != p]
        c = {j: medie(dentro, j) for j in scelta(dentro)}
        for i in range(p, n, k):
            d = [sum((X[i][j] - c[j][g]) ** 2 for j in c) for g in (0, 1)]
            giuste += (d[1] < d[0]) == (y[i] == 1)
    return giuste / n

tutti = scegli(range(n))
print("scelta su tutti", voto(lambda _: tutti))
print("scelta nel giro", voto(scegli))
>>> uscita
scelta su tutti 0.825
scelta nel giro 0.4
```

Le due righe usano lo stesso classificatore e gli stessi numeri a caso. Cambia soltanto il momento in cui si scelgono le dieci colonne.

## Gli errori tipici {#errori}

::: errore Standardizzazione prima della suddivisione
Media e deviazione calcolate su tutti i dati contengono anche quelli d'esame. L'effetto di solito è piccolo, e l'abitudine è cattiva: con la scelta delle colonne lo stesso gesto rovina tutto.
:::

::: errore Risultato eccezionale accettato senza verifica
Un problema difficile risolto al $99\%$ da un pomeriggio di lavoro contiene quasi sempre una fuga. Prima di pubblicarlo si cerca la colonna che sa troppo.
:::

::: errore Modello mai riesaminato
Prezzi, malattie e modi di scrivere cambiano. Una regola in uso va misurata di nuovo a intervalli regolari, su casi recenti con risposta nota.
:::

## Esercizi {#esercizi}

::: esercizio Disponibilità delle variabili al momento della previsione [base]
Per prevedere, all'arrivo in pronto soccorso, chi verrà ricoverato, quali colonne puoi usare? (a) età; (b) ora d'arrivo; (c) letto assegnato; (d) temperatura misurata all'ingresso; (e) durata totale della visita.
>>> soluzione
**Si possono usare** (a), (b) e (d): esistono al momento della previsione.
---
**Tradiscono** (c), che si assegna a chi è ricoverato, ed (e), che si conosce solo alla fine.
:::

::: esercizio Variabili significative per caso [base]
Su mille colonne di puro rumore fai mille prove al livello $5\%$. Quante risultano significative in media? Se una vera scoperta ce ne fosse, dieci colonne utili tutte individuate, quale quota delle significative sarebbe falsa?
>>> soluzione
**Solo rumore.** $0{,}05\cdot1000=50$.
---
**Con dieci utili.** Le false sono $0{,}05\cdot990\approx 49{,}5$ su $59{,}5$: circa l'$83\%$.
:::

::: esercizio Correzione di una probabilità per frequenze diverse [medio]
Una regola imparata con il $30\%$ di positivi dichiara $p=0{,}60$. Nel nuovo posto i positivi sono il $10\%$. Quanto vale la probabilità corretta?
>>> soluzione
**Il fattore.** $\tfrac{0{,}1/0{,}9}{0{,}3/0{,}7}=\tfrac{0{,}1111}{0{,}4286}\approx 0{,}259$.
---
**Le quote.** $1{,}5\cdot0{,}259\approx 0{,}389$.
---
**La probabilità.** $\tfrac{0{,}389}{1{,}389}=0{,}28$.
:::

::: esercizio Suddivisione per soggetto [medio]
Hai mille foto di cento cani, dieci per cane, e vuoi riconoscere la razza. Dividendo a caso in cinque parti, qual è la probabilità che un cane d'esame abbia almeno una foto fra quelle da cui si impara? Come dividi?
>>> soluzione
**A caso.** Le altre nove foto restano tutte nella parte d'esame con probabilità circa $0{,}2^9$, mezzo milionesimo. Praticamente ogni cane è già noto.
---
**Per cane.** Venti cani per parte, con tutte le loro foto insieme, e le razze distribuite in modo simile.
:::

::: esercizio Pesi di importanza [avanzato]
Le $x$ d'uso hanno densità $q(x)$ al posto di $p(x)$, e il legame $P(y\mid x)$ è lo stesso. Mostra che il rischio nel mondo d'uso è la media, sui dati vecchi, delle perdite moltiplicate per $w(x)=\tfrac{q(x)}{p(x)}$. Quando questa correzione funziona male?
>>> soluzione
**Il conto.** $\int q(x)\,E[L\mid x]\,dx=\int p(x)\,\tfrac{q(x)}{p(x)}E[L\mid x]\,dx=E_p[w(x)L]$.
---
**Dove cede.** Se $p(x)=0$ dove $q(x)>0$, i dati vecchi tacciono su quella zona e nessun peso li fa parlare.
---
**Dove trema.** Se $p(x)$ è piccolissima, pochi casi ricevono pesi enormi, e la stima dipende da loro soltanto.
:::

## Hai capito? {#domande}

::: domanda Posizione della selezione nella procedura
Vuoi tenere le dieci colonne più legate alla risposta e poi giudicare con parti a rotazione. Quando scegli le colonne?
( ) Una volta sola, all'inizio, su tutti i dati. | Le parti che giudicano avrebbero già aiutato a scegliere.
( ) Alla fine, sulla parte esclusa. | Sarebbe la fuga più grande di tutte.
(x) A ogni giro, senza la parte esclusa. | Le dieci colonne possono cambiare da un giro all'altro, ed è normale.
:::

::: domanda Degrado di un modello nel tempo
Una regola contro la posta indesiderata funziona bene per un anno, poi peggiora. I dati erano divisi in modo impeccabile. Qual è la spiegazione più probabile?
(x) Il legame fra parole e intenzioni è cambiato, anche perché chi scrive si adatta alla regola. | Serve imparare di nuovo, da messaggi recenti.
( ) Il sovradattamento, che si manifesta con il tempo. | Un sovradattamento si vede subito sui casi nuovi.
( ) La sorte della divisione iniziale. | Peserebbe dal primo giorno.
:::

::: domanda Tipo di cambio di distribuzione
La frequenza dei positivi scende da metà a un decimo, e il resto è uguale. Che cosa resta valido della vecchia regola?
(x) L'ordine dei casi, dal meno al più probabile. | La correzione moltiplica tutte le quote per lo stesso numero, e l'ordine resta.
( ) Nulla: bisogna rifare tutto. | Il rapporto fra le leggi dei due gruppi è lo stesso, e la correzione è esatta.
( ) Le probabilità dichiarate. | Sono tutte troppo alte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni passo che guarda le risposte fa parte della ricetta, e va rifatto dentro ogni giro.
- La prova di una colonna: al momento di rispondere, l'avrei?
- Se cambia soltanto la frequenza dei casi, una moltiplicazione corregge le quote.
- Un risultato troppo bello è un invito a cercare la fuga.
:::

**Prima di questa lezione**: [Validazione incrociata](unit:impostazione-e-validazione-3); [Confronti multipli](unit:test-di-ipotesi-4).

**Dopo questa lezione**: [Regola di Bayes e vicini più prossimi](unit:classificazione-1).

**Per approfondire**: S. Kapoor, A. Narayanan, «Leakage and the Reproducibility Crisis in Machine-Learning-Based Science», *Patterns*, 2023; J. R. Zech e altri, «Variable Generalization Performance of a Deep Learning Model to Detect Pneumonia in Chest Radiographs», *PLOS Medicine*, 2018.
