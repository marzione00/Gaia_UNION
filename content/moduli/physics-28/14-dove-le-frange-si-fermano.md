---
id: m14
titolo: Dove le frange si fermano
sottotitolo: Limiti discussi nelle gallerie abbandonate della miniera di Marsol, dove i primi coloni provarono un interferometro lungo cento metri per misurare le deformazioni della roccia, per capire quando le frange spariscono, quale rumore resta anche in un interferometro perfetto, perché una frangia sola non dice quanto è lunga una distanza e che cosa cambia lavorando nel vuoto
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: coerenza; sovrapposizione e fase; interferometro di Michelson; misure di lunghezza con la luce; onde gravitazionali
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «Fase, cammino e coerenza», «L'interferometro di Michelson» e «Onde gravitazionali: LIGO e Virgo»
c-nph: 1*1.064e-6/(6.626e-34*3e8)*1e-3/1e15
c-dphi: 1/sqrt(nph*1e15)*1e9
c-dx: 1/sqrt(nph*1e15)*1.064e-6/(4*pi)*1e15
---
## Le gallerie di Marsol {#gallerie}

La miniera di Marsol fu chiusa quando il filone si esaurì, e le sue gallerie profonde, scavate nella roccia compatta, sono il luogo più silenzioso intorno a {{colonia}}. I primi coloni vi installarono un interferometro con un braccio di cento metri, per misurare le deformazioni della roccia prodotte dalle maree della stella e della luna. Lo strumento funzionò, ma i suoi registri sono anche un catalogo dei modi in cui un interferometro smette di funzionare. Questo modulo li ripercorre, perché i limiti delle frange spiegano molto delle scelte fatte negli strumenti più grandi.

## Il primo limite: la coerenza {#coerenza}

Le frange si vedono soltanto se le due onde che si sovrappongono hanno una relazione di fase stabile, e questo accade se la differenza di cammino è minore della lunghezza di coerenza della sorgente. Una sorgente che emette un intervallo di lunghezze d'onda $\Delta\lambda$ intorno a $\lambda$ ha una lunghezza di coerenza dell'ordine di

$$\ell_c \approx \frac{\lambda^2}{\Delta\lambda}.$$

Per la luce bianca, con $\lambda \approx 550$ nm e $\Delta\lambda \approx 300$ nm, la lunghezza di coerenza è di circa un micrometro, e le frange colorate compaiono soltanto attorno alla differenza di cammino nulla. Un diodo luminoso rosso, con una banda di una ventina di nanometri, arriva a una ventina di micrometri. Un laser a elio e neon ordinario arriva a qualche decina di centimetri, e un laser stabilizzato su una sola frequenza a decine o centinaia di chilometri. I primi coloni di Marsol usavano un laser del primo tipo: con un braccio di cento metri e l'altro di pochi centimetri, le frange sparivano, e dovettero rendere i due bracci quasi uguali.

La coerenza ha anche una faccia spaziale. Una sorgente estesa, come una lampada larga o una stella vista da vicino, manda luce da punti diversi, e ciascun punto produce frange spostate: se la sorgente è troppo larga, le frange si cancellano. È lo stesso limite che gli interferometri stellari trasformano in una misura del diametro delle stelle.

Il limite della coerenza diventa a volte uno strumento. Proprio perché la luce bianca dà frange soltanto entro un micrometro dalla differenza di cammino nulla, la si usa per trovare quel punto con precisione: si spostano lentamente gli specchi finché compaiono le poche frange colorate, e la frangia centrale, l'unica senza colori, segna i cammini uguali. Gli interferometri stellari cercano così le frange della stella, e i profilometri a luce bianca misurano la forma di una superficie al nanometro, cercando punto per punto la posizione in cui le frange sono più nitide. Lo stesso principio guida la tomografia ottica a coerenza, con cui i medici osservano gli strati della retina: un fascio di luce a banda larga riceve echi dalle varie profondità del tessuto, e ciascun eco interferisce con il fascio di riferimento soltanto se i due cammini coincidono entro la lunghezza di coerenza.

## Il secondo limite: la polarizzazione {#polarizzazione}

Due fasci con polarizzazioni perpendicolari si sommano senza dare frange, perché i loro campi oscillano in direzioni diverse e la somma delle intensità è uniforme. Lo trovarono Fresnel e Arago all'inizio dell'Ottocento, e fu una delle prove che la luce è un'onda trasversale. In un interferometro reale gli specchi e i divisori cambiano un poco la polarizzazione dei fasci, e il contrasto delle frange si riduce: per questo negli strumenti di precisione si usano laser polarizzati e componenti scelti per non alterarla.

## Il terzo limite: una frangia non ha numero {#ambiguita}

Un interferometro misura la fase a meno di un giro intero. Due posizioni dello specchio che differiscono di mezza lunghezza d'onda danno lo stesso segnale, e una frangia singola dice di quanto la distanza supera un multiplo di mezza lunghezza d'onda, senza dire quale multiplo. Per seguire una distanza che cambia bisogna contare le frange senza perderne nessuna, come insegna il registro della prima spedizione con il suo impatto. Per misurare una distanza assoluta si usano due lunghezze d'onda vicine, $\lambda_1$ e $\lambda_2$, che insieme si comportano come un'onda molto più lunga, di lunghezza

$$\Lambda = \frac{\lambda_1\lambda_2}{|\lambda_1-\lambda_2|},$$

e permettono di stabilire il multiplo giusto.

## Il quarto limite: il rumore della luce {#rumore}

Anche in un interferometro perfetto, con specchi immobili e luce perfettamente coerente, la fase misurata oscilla. La luce arriva al rivelatore in fotoni, e il loro numero in un intervallo di tempo fluttua: se in media ne arrivano $N$, la fluttuazione è di circa $\sqrt N$, e la fase si misura con un'incertezza dell'ordine di $1/\sqrt N$ radianti. È il rumore granulare, o rumore di conteggio dei fotoni.

Con un watt di luce infrarossa a 1064 nanometri arrivano circa {{nph|1}} milioni di miliardi di fotoni al millisecondo, e la fase si misura in un millisecondo con un'incertezza di circa {{dphi|0}} miliardesimi di radiante. Lo spostamento dello specchio corrispondente vale circa {{dx|1}} femtometri, pari a due terzi circa del diametro di un protone. Per fare meglio bisogna aumentare la potenza, e i rivelatori di onde gravitazionali fanno circolare nei bracci centinaia di chilowatt; oppure bisogna intervenire sulle fluttuazioni stesse della luce, e dal 2019 i rivelatori LIGO e Virgo iniettano nell'interferometro luce «compressa», preparata in modo da ridurre le fluttuazioni della fase.

## Il quinto limite: tutto si muove {#movimento}

Gli specchi sono fatti di atomi in agitazione termica, e le loro superfici tremano di quantità minuscole: nei grandi rivelatori il rumore termico dei rivestimenti degli specchi è uno dei limiti principali alle frequenze intermedie. Il suolo vibra di continuo, e alle frequenze più basse di una decina di hertz il rumore sismico sommerge il segnale nonostante le sospensioni. Nelle gallerie di Marsol il rumore più forte veniva dagli impatti dei meteoriti e dalle esplosioni della miniera vicina, e i registri mostrano lunghe ore inservibili.

## Il vantaggio del vuoto {#vuoto}

Sulla Terra la luce viaggia nell'aria, il cui indice di rifrazione vale circa 1,00027 e cambia con la temperatura e la pressione: un grado di temperatura cambia la lunghezza ottica di circa una parte per milione, e una variazione di circa quattro ettopascal fa altrettanto. Per misurare un metro al micrometro all'aria aperta bisogna conoscere temperatura e pressione lungo tutto il cammino. Per questo i grandi interferometri terrestri tengono i fasci in tubi a vuoto. Su {{pianeta}} il vuoto è gratuito, e la luce viaggia ovunque con indice esattamente uguale a uno. Resta però la dilatazione termica degli strumenti, che fra la notte e il giorno è enorme: il problema si sposta dall'aria al metallo.

## Riassunto {#riassunto}

Le frange esistono soltanto entro la lunghezza di coerenza, circa $\lambda^2/\Delta\lambda$, e soltanto se la sorgente è abbastanza piccola e i fasci hanno polarizzazioni compatibili. Un interferometro misura la fase a meno di un giro, e per le distanze assolute servono due lunghezze d'onda. Il conteggio dei fotoni impone un'incertezza di fase di circa $1/\sqrt N$: con un watt e un millisecondo, circa un femtometro. Il moto termico degli specchi e le vibrazioni del suolo aggiungono altro rumore. Nel vuoto del pianeta l'indice dell'aria scompare dai conti, e resta la dilatazione degli strumenti.

## Domande di controllo {#controllo}

::: esercizio La coerenza del diodo [base]
Quanto vale la lunghezza di coerenza di un diodo luminoso verde, con $\lambda = 530$ nm e $\Delta\lambda = 30$ nm?
>>> soluzione
$\ell_c \approx 530^2/30 \approx 9400$ nm, circa 9 micrometri.
:::

::: esercizio L'onda sintetica [medio]
Quale lunghezza d'onda sintetica danno due laser a 1064,0 nm e a 1065,0 nm?
>>> soluzione
$\Lambda = 1064 \times 1065/1{,}0 \approx 1{,}13 \times 10^{6}$ nm, circa 1,13 mm.
:::

::: esercizio Cento volte più luce [avanzato]
Di quanto si riduce l'incertezza sullo spostamento dello specchio se la potenza passa da 1 W a 100 W, a parità di tempo di misura? Quale altro rimedio dà lo stesso guadagno senza aumentare la potenza?
>>> soluzione
L'incertezza va come $1/\sqrt N$, quindi cento volte più fotoni la riducono di dieci volte. Lo stesso guadagno si ottiene misurando per un tempo cento volte più lungo, se il segnale cambia abbastanza lentamente, oppure riducendo le fluttuazioni della luce con la luce compressa.
:::
