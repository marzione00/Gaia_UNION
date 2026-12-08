---
id: m13
titolo: Il registratore del relitto Oraten
sottotitolo: Il registratore di volo di un rimorchiatore precipitato giace in uno dei quattro settori della laguna; ogni giorno di ricerca senza esito aggiorna le probabilità con la formula di Bayes, il settore da esplorare è quello con il prodotto più alto fra probabilità e capacità di rivelazione, e cercare sempre nel settore più probabile lascia la ricerca bloccata al quaranta per cento
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:relitto
concetti: formula di Bayes; probabilità condizionata; unione e complemento; indipendenza; conclusioni proporzionate ai dati
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Condizionamento e indipendenza» e «Scegliere una conclusione proporzionata ai dati»; Lawrence D. Stone, Colleen M. Keller, Thomas M. Kratzke e Johan P. Strumpfer, Search for the wreckage of Air France flight AF 447, Statistical Science, volume 29, 2014; le probabilità della laguna sono di fantasia
---
## Il rimorchiatore e la domanda {#relitto}

Il Naufragium Oraten è un rimorchiatore minerario della stessa classe di quello che oggi serve il sistema. Ventisei anni fa, durante la discesa verso {{colonia}}, i motori di frenata si guastarono; l'atmosfera densa rallentò la caduta, e lo scafo arrivò al suolo spezzato in due sulla riva della laguna. Il registratore di volo era montato vicino alla linea di rottura, e da allora nessuno lo ha ritrovato. Oggi gli ingegneri che curano i rimorchiatori della stessa classe vogliono leggerlo, perché i dati dei motori di frenata potrebbero chiarire un guasto che si è ripresentato in forma lieve.

Il segnalatore acustico del registratore si è spento poche settimane dopo l'incidente. Resta la ricerca con il sonar trainato da una barca, che in un giorno copre un settore della laguna. Fiorenza Malatesta conosce i fondali e guida la barca; Leopoldo Cicognani prepara i calcoli; la classe di Annunziata Varchi segue la ricerca dalla sala radio.

## La mappa iniziale {#mappa}

La laguna è divisa in quattro settori. La ricostruzione della traiettoria e della rottura dello scafo assegna a ciascuno una probabilità iniziale che il registratore vi si trovi:

| Settore | Fondale | Probabilità iniziale | Rivelazione in un giorno |
|---|---|---|---|
| A, canale vicino al relitto | fango profondo | 0,40 | 0,5 |
| B, secca sabbiosa | sabbia | 0,30 | 0,8 |
| C, piana della scogliera | roccia e sabbia | 0,20 | 0,8 |
| D, margine esterno | sabbia compatta | 0,10 | 0,9 |

L'ultima colonna è la probabilità che un giorno di sonar trovi il registratore, sapendo che si trova in quel settore. Nel fango del canale un oggetto mezzo sepolto sfugge al sonar una volta su due; sulla sabbia compatta quasi mai.

## Dove cercare il primo giorno {#primo}

La probabilità di trovare il registratore cercando nel settore $i$ è il prodotto della probabilità che sia lì per la probabilità di rivelarlo se c'è: $p_i\,d_i$. I quattro prodotti valgono 0,20 per A, 0,24 per B, 0,16 per C e 0,09 per D. Il settore più probabile è A, ma il primo giorno conviene cercare in B, perché la sabbia rende la ricerca più efficace.

## L'aggiornamento dopo un giorno vuoto {#bayes}

Il primo giorno in B finisce senza risultato. L'evento osservato, chiamiamolo $N$, ha probabilità $1-0{,}24=0{,}76$. Per la formula di Bayes la nuova probabilità di B è

$$P(B\mid N)=\frac{P(N\mid B)\,P(B)}{P(N)}=\frac{0{,}2\cdot0{,}30}{0{,}76}\approx0{,}079.$$

Una ricerca in B era incapace di trovare il registratore negli altri settori, quindi $P(N\mid A)=1$, e lo stesso vale per C e D. La probabilità di A diventa $0{,}40/0{,}76\approx0{,}526$, quella di C $0{,}20/0{,}76\approx0{,}263$, quella di D $0{,}10/0{,}76\approx0{,}132$. La somma resta 1. Il giorno vuoto ha tolto probabilità a B e l'ha ridistribuita sugli altri settori, in proporzione alle loro probabilità precedenti.

## I giorni successivi {#giorni}

Il secondo giorno i prodotti sono 0,263 per A, 0,063 per B, 0,211 per C e 0,118 per D: si cerca in A. Senza esito, A scende a 0,357 e C sale allo stesso valore. Il terzo giorno si cerca in C, che con la sua rivelazione alta dà il prodotto maggiore, 0,286. Dopo un terzo giorno vuoto le probabilità sono esattamente 0,50 per A, 0,15 per B, 0,10 per C e 0,25 per D. Il quarto giorno si torna in A, e dopo un altro giorno vuoto A e D arrivano a pari probabilità, un terzo ciascuno.

Il quinto giorno il prodotto più alto è quello di D, 0,30, il settore che all'inizio valeva soltanto 0,10. La barca di Fiorenza lo percorre, e nel pomeriggio il sonar mostra un oggetto delle dimensioni giuste sotto pochi centimetri di sabbia. Il registratore era nel settore meno probabile della mappa iniziale.

## Il confronto con la strategia ingenua {#confronto}

Leopoldo mostra alla classe che cosa sarebbe successo cercando ogni giorno nel settore inizialmente più probabile. Se il registratore è in A, la probabilità di non trovarlo dopo $n$ giorni è $0{,}5^n$; se è altrove, la ricerca in A non lo troverà mai. La probabilità di successo dopo $n$ giorni vale dunque

$$0{,}40\,(1-0{,}5^n),$$

che non supera mai il 40%, comunque si prolunghi la ricerca. Con la regola dei prodotti, la probabilità di aver trovato il registratore entro cinque giorni era invece circa del 79%, ed entro otto giorni avrebbe raggiunto il 92%. Anche esplorare i quattro settori a turno, due volte ciascuno, avrebbe dato circa l'88% in otto giorni: la regola dei prodotti fa meglio di entrambe le strategie, perché usa ogni giorno vuoto per correggere la mappa.

## Che cosa può andare storto {#rischi}

Il metodo dipende dai numeri della tabella. Se la rivelazione nel fango fosse 0,3 invece di 0,5, ogni giorno vuoto in A toglierebbe meno probabilità al canale, e la ricerca ci tornerebbe più spesso. Sopravvalutare la capacità di rivelazione è l'errore più pericoloso: un settore esplorato male sembra escluso, e la probabilità viene spostata altrove. Anche l'indipendenza conta: il calcolo tratta ogni giorno di sonar in un settore come una prova nuova, ma se il registratore fosse sepolto troppo in profondità per qualsiasi passaggio, le ripetizioni non aggiungerebbero nulla.

La ricerca del volo AF 447, precipitato nell'Atlantico nel giugno 2009, mostra il peso di queste scelte. Dopo più di un anno di ricerche senza esito, l'ente francese per le indagini affidò a un gruppo di analisti una mappa costruita con il metodo bayesiano, che teneva conto di tutte le ricerche precedenti e della possibilità che i segnalatori acustici dei registratori non avessero funzionato. La ricerca guidata da quella mappa, nel 2011, trovò il relitto in una settimana di esplorazione del fondale.

## Che cosa resta {#bilancio}

Una ricerca senza esito è un'informazione: la formula di Bayes abbassa la probabilità del settore esplorato, in misura tanto maggiore quanto più la ricerca era efficace, e alza quelle degli altri. Il settore da esplorare è quello che massimizza il prodotto fra probabilità e rivelazione, e cambia di giorno in giorno. Insistere sul settore più probabile lascia la probabilità di successo bloccata alla sua probabilità iniziale. I numeri della mappa vanno dichiarati e discussi, perché una rivelazione sopravvalutata sposta la ricerca nel posto sbagliato. Il registratore è ora alla sala radio, e Leopoldo ha già chiesto agli ingegneri di lasciargli copiare il registro della discesa.

## Domande di controllo {#controllo}

::: esercizio Il secondo aggiornamento [avanzato]
Partendo dalle probabilità dopo il primo giorno, 0,526, 0,079, 0,263 e 0,132, verifica le probabilità dopo un secondo giorno vuoto nel settore A.
>>> soluzione
La probabilità di non trovare nulla in A è $1-0{,}526\cdot0{,}5=0{,}737$. Le nuove probabilità sono $0{,}263/0{,}737\approx0{,}357$ per A, $0{,}079/0{,}737\approx0{,}107$ per B, $0{,}263/0{,}737\approx0{,}357$ per C e $0{,}132/0{,}737\approx0{,}179$ per D.
:::

::: esercizio Tre giorni in A [avanzato]
Con la strategia ingenua, qual è la probabilità di aver trovato il registratore entro tre giorni? E qual è, dopo tre giorni vuoti in A, la probabilità che il registratore si trovi in A?
>>> soluzione
Successo entro tre giorni: $0{,}40\,(1-0{,}5^3)=0{,}35$. Dopo tre giorni vuoti: $P(A\mid N)=\dfrac{0{,}40\cdot0{,}125}{0{,}40\cdot0{,}125+0{,}60}=\dfrac{0{,}05}{0{,}65}\approx0{,}077$.
:::

::: esercizio Una rivelazione sopravvalutata [avanzato]
Gli analisti assumono $d_A=0{,}5$, ma nel fango la rivelazione vera è 0,2. Dopo un giorno vuoto in A con le probabilità iniziali, quale probabilità attribuiscono ad A, e quale sarebbe quella corretta?
>>> soluzione
Con $d_A=0{,}5$: $\dfrac{0{,}20}{1-0{,}20}=0{,}25$. Con $d_A=0{,}2$: $\dfrac{0{,}40\cdot0{,}8}{1-0{,}08}=\dfrac{0{,}32}{0{,}92}\approx0{,}348$. Gli analisti sottovalutano A di circa il 28%, e la ricerca se ne allontana troppo presto.
:::
