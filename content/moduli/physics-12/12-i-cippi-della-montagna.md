---
id: m12
titolo: I cippi della montagna
sottotitolo: Le misure di gravità prese ai cippi che segnano il sentiero dal molo alla cima dell'isola, lette per separare la diminuzione dovuta alla quota da quella dovuta alla roccia, ricavare la densità della montagna e scoprire una massa nascosta vicino alla miniera
tipo: dati
livello: applica
minuti: 40
luogo: minore:cippo
concetti: variazione del campo con la quota; campo gravitazionale; sovrapposizione dei campi; teorema dei gusci; gravità superficiale; legge di gravitazione universale
fonti: Libro della galassia, capitolo «Gravitazione», paragrafo «Corpi sferici e gravità vicino alla superficie»; W. Lowrie, Fundamentals of Geophysics (Cambridge University Press, 2007), sulle correzioni di quota e di Bouguer; le misure sono di fantasia, costruite per l'esercizio
c-fa: 2*g/(R*1000)*1e5
c-fh: 2*g/(R*1000)*1e5*1200
---
## Il sentiero dei cippi {#sentiero}

Il sentiero che sale dal molo di {{colonia}} alla cima dell'isola maggiore è segnato da cippi di pietra, uno ogni duecento metri di dislivello, posati dai primi coloni come capisaldi per le mappe. Su ciascuno è inciso un numero e la quota, misurata con precisione di pochi centimetri. Lucía Ferreyra li usa come stazioni per il suo gravimetro: in una giornata sale dal molo alla cima fermandosi a ogni cippo, e torna giù ripetendo le misure per correggere la deriva dello strumento. Mateus Ribeiro porta il registro e, la sera, analizza i dati.

## La tabella {#tabella}

Le differenze di campo sono riferite al molo, in milligal, già corrette per la deriva dello strumento e per la marea.

| cippo | quota (m) | differenza di campo rispetto al molo (mGal) |
|---:|---:|---:|
| 0 | 0 | 0,0 |
| 1 | 200 | −38,8 |
| 2 | 400 | −78,1 |
| 3 | 600 | −113,9 |
| 4 | 800 | −155,9 |
| 5 | 1000 | −194,5 |
| 6 | 1200 | −233,8 |

## La prima lettura {#prima}

Il campo diminuisce salendo, come previsto. Mateus calcola la pendenza fra il molo e la cima: −233,8 milligal in 1200 m, circa −0,195 milligal per metro. Poi la confronta con la diminuzione dovuta soltanto all'allontanamento dal centro del pianeta, il gradiente in aria libera $2g/R$, che per il pianeta vale circa {{fa|3}} milligal per metro: salendo di 1200 m nel vuoto, il campo calerebbe di circa {{fh|0}} milligal. La diminuzione misurata è più piccola di circa un terzo.

## La roccia sotto i piedi {#roccia}

La differenza ha una causa semplice. Salendo sulla montagna, Lucía si allontana dal centro del pianeta e insieme si porta sopra uno strato di roccia, la montagna stessa, che si trova sotto di lei e la attrae verso il basso. Per il principio di sovrapposizione, l'attrazione della montagna si somma a quella del pianeta e compensa in parte la diminuzione dovuta alla quota. In prima approssimazione, si può trattare la roccia sotto la stazione come una lastra orizzontale molto estesa, di spessore pari alla quota e densità $\rho$; una lastra così attrae con un campo $2\pi G \rho h$, che dipende dallo spessore e dalla densità ma non dalla distanza. Per ogni metro di quota la lastra aggiunge $2\pi G \rho$.

Se la sola differenza fra il gradiente misurato e quello in aria libera è dovuta alla lastra, si può ricavare la densità della roccia:

$$ 2\pi G \rho = 0{,}308 - 0{,}195 \approx 0{,}113\ \text{mGal/m} \quad\Longrightarrow\quad \rho \approx 2{,}7\ \text{g/cm}^3 , $$

il valore tipico dei basalti dell'isola, che Lucía conferma pesando un campione. È un metodo con cui i geofisici stimano la densità delle montagne senza perforarle.

## Il cippo fuori riga {#anomalia}

Mateus controlla poi i dati riga per riga, calcolando per ogni cippo la differenza prevista con la pendenza media, −0,195 milligal per metro, e confrontandola con quella misurata. Cinque cippi su sei cadono sulla retta entro mezzo milligal. Il cippo 3, a 600 m, è fuori riga: la previsione è −116,8 milligal, la misura −113,9. Il campo è più alto di circa tre milligal.

L'incertezza delle misure di Lucía è di qualche centesimo di milligal, e l'errore sulla quota, pochi centimetri, conta ancora meno: tre milligal sono un segnale vero. Il cippo 3 si trova a poche centinaia di metri dalla galleria più alta della miniera, scavata in una vena di minerale di ferro più densa del basalto. Un eccesso di massa nascosto sotto il versante aggiunge al campo un contributo che le altre stazioni, più lontane, sentono appena. Lucía annota il cippo come punto di partenza per una mappa più fitta della zona, con stazioni ogni cinquanta metri attorno alla galleria.

## Un confronto con la Terra {#terra}

Mateus si chiede se lo stesso sentiero, sulla Terra, darebbe numeri diversi. Il gradiente in aria libera terrestre vale circa 0,309 milligal per metro, quasi uguale a quello del pianeta: la Terra ha una gravità più alta, ma anche un raggio più grande, e il rapporto $2g/R$ risulta quasi lo stesso. L'attrazione della lastra di roccia, invece, dipende soltanto dalla costante di gravitazione e dalla densità, ed è identica su qualsiasi pianeta. Lo stesso sentiero, sulla stessa roccia, darebbe quindi sulla Terra quasi la stessa tabella. Lucía gli mostra che la somiglianza ha una ragione precisa. Per un pianeta sferico, $g = \tfrac43 \pi G \bar\rho R$, e il gradiente in aria libera vale $2g/R = \tfrac83 \pi G \bar\rho$: dipende soltanto dalla densità media del pianeta, che per il pianeta della colonia è quasi uguale a quella della Terra. Su un pianeta meno denso, ricco di ghiaccio, il gradiente sarebbe più piccolo, mentre il contributo della roccia della montagna resterebbe lo stesso.

## Che cosa ne fa la colonia {#uso}

La tabella dei cippi diventa la prima riga di un progetto più grande. Lucía vuole costruire la carta gravimetrica dell'arcipelago, con una stazione ogni chilometro sulle isole e misure in barca sopra gli stretti, dove l'acqua sostituisce la roccia e il campo cala. Ogni stazione verrà corretta per la quota, per la roccia sotto i piedi, per la marea e per la latitudine, e la differenza residua, l'anomalia, sarà riportata sulla carta con un colore. I massimi indicheranno dove cercare minerali densi, i minimi dove la crosta è più leggera o più sottile. La carta servirà anche a un'altra cosa, imprevista per Mateus: a capire come è fatto l'interno delle isole, che sono vulcani spenti, e se sotto di esse resta una camera di magma, meno densa della roccia solida.

## Le cautele {#cautele}

Mateus scrive accanto ai risultati tre cautele. La montagna è ben diversa da una lastra infinita: i suoi fianchi scendono, e una stazione in cima ha meno roccia attorno di quanta ne supponga il modello; i geofisici correggono anche per la forma del rilievo, con carte topografiche. La densità della roccia può cambiare con la profondità e da un versante all'altro. Infine, le correzioni per la deriva e per la marea, già applicate, hanno una loro incertezza, di qualche centesimo di milligal: piccola rispetto all'anomalia del cippo 3, ma non trascurabile in rilievi più fini.

## Domande di controllo {#controllo}

::: esercizio La previsione per il cippo 2 [base]
Con la pendenza media, quale differenza di campo ci si aspetta al cippo 2? Lo scarto con la misura è significativo?
>>> soluzione
$-0{,}195 \times 400 = -78{,}0$ mGal, contro −78,1 misurati: lo scarto, un decimo di milligal, rientra nelle fluttuazioni.
:::

::: esercizio Una montagna più densa [medio]
Se la roccia avesse una densità di 3,0 g/cm³, quale pendenza si misurerebbe salendo?
>>> soluzione
La lastra aggiungerebbe $2\pi G \rho \approx 0{,}126$ mGal/m, e la pendenza netta sarebbe circa $-0{,}308 + 0{,}126 = -0{,}182$ mGal/m.
:::

::: esercizio La massa nascosta [avanzato]
Se l'anomalia di 3 milligal al cippo 3 fosse prodotta da un corpo sferico con un eccesso di densità di 1 g/cm³ e il centro a 200 m sotto la stazione, quale raggio dovrebbe avere?
>>> soluzione
L'anomalia vale $G\,\Delta M/z^2$, con $\Delta M = \tfrac43\pi r^3 \Delta\rho$. Ne segue $r^3 = 3\,\Delta g\, z^2/(4\pi G \Delta\rho)$, cioè $r$ di circa 160 m, un corpo grande, coerente con una vena estesa.
:::
