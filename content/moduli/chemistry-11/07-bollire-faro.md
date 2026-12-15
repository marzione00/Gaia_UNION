---
id: m07
titolo: Bollire non vuol dire cento gradi
sottotitolo: Un errore annotato nel registro del faro di {{pianeta}}, dove la cabina è tenuta a mezzo bar: gli strumenti bolliti per dieci minuti a 81 gradi, la fiamma alzata per scaldare di più l'acqua che bolle, e come si corregge un'idea che sembra ovvia
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: ebollizione e pressione esterna; equazione di Clausius e Clapeyron; calore latente; curve di riscaldamento e di raffreddamento
fonti: Centers for Disease Control and Prevention, Making Water Safe in an Emergency, raccomandazioni sulla bollitura in quota; W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; Libro della galassia, capitolo «Stati della materia e transizioni», sezioni «L'ebollizione» ed «Errori frequenti»
---
## L'annotazione {#annotazione}

Il faro che segnala la pista di atterraggio di {{colonia}} è una torre con una piccola cabina abitabile in cima, dove a turno vive un custode. Per alleggerire la struttura, la cabina è tenuta a mezzo bar, con un'aria arricchita di ossigeno, al quaranta per cento, così che la pressione parziale dell'ossigeno resti quella terrestre, circa due decimi di bar. Una sera il custode, che si è tagliato a una mano, decide di sterilizzare le pinzette e un paio di forbici prima di medicarsi. Mette gli strumenti in una pentola d'acqua, aspetta che bolla e li lascia bollire per dieci minuti, come ha imparato sulla Terra. Poi annota nel registro: «Strumenti bolliti dieci minuti a cento gradi.»

## Dove sta l'errore {#errore}

L'acqua della pentola bolliva davvero, però a una temperatura ben più bassa di cento gradi. Un liquido bolle quando la sua tensione di vapore eguaglia la pressione esterna, e cento gradi è la temperatura alla quale la tensione di vapore dell'acqua vale un'atmosfera. A mezzo bar, la tensione di vapore dell'acqua raggiunge la pressione della cabina molto prima, a circa 81 gradi. Il custode ha confuso un fenomeno, l'ebollizione, con una temperatura, quella a cui l'ebollizione avviene sulla Terra al livello del mare.

Il calcolo si fa con l'equazione di Clausius e Clapeyron, partendo dalla temperatura normale di ebollizione:

$$\frac{1}{T} = \frac{1}{373{,}15} - \frac{8{,}314}{40\,700}\,\ln\frac{0{,}50}{1{,}013} \approx 0{,}002824\ \text{K}^{-1} ,$$

cioè $T \approx 354$ kelvin, circa 81 gradi. Le tabelle dell'acqua danno 81,3.

## Che cosa cambia {#conseguenze}

Diciannove gradi in meno non sono un dettaglio. La rapidità con cui il calore uccide i batteri cresce moltissimo con la temperatura, e a 81 gradi alcuni microrganismi resistenti sopravvivono molto più a lungo che a cento. Anche sulla Terra le autorità sanitarie tengono conto della quota: per rendere potabile l'acqua, raccomandano di farla bollire per un minuto al livello del mare e per tre minuti sopra i duemila metri, dove l'acqua bolle a circa 93 gradi. Per gli strumenti chirurgici, poi, la bollitura è insufficiente anche al livello del mare, e negli ospedali si usano autoclavi, in cui il vapore a circa due bar raggiunge 121 gradi.

Il custode ha corso un rischio piccolo, perché la ferita era superficiale. La sua annotazione, però, era sbagliata, e chi l'avesse letta avrebbe creduto a una temperatura che la pentola non aveva mai raggiunto.

## Il secondo errore {#fiamma}

Nella stessa pagina il custode aveva annotato un'altra idea: la volta successiva, per scaldare di più l'acqua, avrebbe alzato al massimo il fornello. Ma una volta che l'acqua bolle, la sua temperatura resta ferma alla temperatura di ebollizione, qualunque sia la potenza del fornello. Il calore in più serve soltanto a vaporizzare l'acqua più in fretta: la pentola si svuota prima, e la temperatura resta a 81 gradi. Per scaldare l'acqua oltre la temperatura di ebollizione bisogna aumentare la pressione, come fa una pentola a pressione, che tiene il vapore chiuso dentro finché la pressione sale e con essa la temperatura di ebollizione.

## Un controllo di buon senso {#buonsenso}

Kaito Shimizu usa l'annotazione del faro in classe, e chiede come il custode avrebbe potuto accorgersi da solo dell'errore. La risposta più semplice è un termometro, che il custode aveva nella cassetta del pronto soccorso. Ma anche senza strumenti c'erano indizi: la pasta cucinata nel faro resta al dente molto più a lungo che nella colonia, e il tè preparato con l'acqua appena bollita si può bere quasi subito. Chi conosce la montagna lo sa: i rifugi d'alta quota usano pentole a pressione proprio perché a quattromila metri l'acqua bolle a circa 87 gradi, e i cibi cuociono con lentezza.

## Lo stesso errore all'aperto {#aperto}

Su {{pianeta}}, all'aperto, l'errore diventerebbe estremo. Con una pressione esterna di circa ventidue millibar, l'acqua bolle a circa 19 gradi. Una pentola d'acqua portata fuori, se non gelasse subito, bollirebbe a una temperatura alla quale si può immergere la mano. In queste condizioni l'ebollizione smette di garantire il calore, la sterilità e la cottura.

## La correzione nel registro {#correzione}

Sotto l'annotazione del custode, la responsabile della sicurezza ha aggiunto tre righe. La temperatura di ebollizione dipende dalla pressione: nella cabina del faro è circa 81 gradi, nella colonia, a un bar, circa cento. Una fiamma più alta fa evaporare l'acqua più in fretta, senza scaldarla di più. Per sterilizzare gli strumenti si usa l'autoclave portatile della cassetta di emergenza, che raggiunge 121 gradi anche nel faro.

## Perché la cabina è a mezzo bar {#cabina}

Kaito spiega anche perché nel faro si vive a mezzo bar. Una cabina a pressione più bassa spinge meno sulle pareti, e la torre può essere più leggera; inoltre, uscendo con una tuta a pressione ridotta, il passaggio dalla cabina alla tuta è più breve, perché il corpo ha meno azoto disciolto da smaltire. Il prezzo è un'aria più ricca di ossigeno, che rende i materiali più infiammabili. Gli ingegneri spaziali lo sanno dal 1967, quando un incendio, durante una prova a terra in una capsula Apollo piena di ossigeno puro a una pressione superiore a quella esterna, uccise tre astronauti. Da allora le cabine a ossigeno arricchito usano materiali scelti con cura e frazioni di ossigeno moderate, come il quaranta per cento del faro. Per questo il fornello del faro è elettrico, e la cassetta di emergenza contiene un'autoclave a resistenza invece di un bruciatore.

## Domande {#esercizi}

::: esercizio La cabina a 0,7 bar [base]
Un'altra cabina è tenuta a 0,70 bar. Con l'equazione di Clausius e Clapeyron e un'entalpia di vaporizzazione di 40,7 kilojoule per mole, a che temperatura bolle l'acqua?
>>> soluzione
$1/T = 1/373{,}15 - (8{,}314/40\,700)\ln(0{,}70/1{,}013) \approx 0{,}0026799 + 0{,}0000755 = 0{,}0027554$, cioè $T \approx 362{,}9$ kelvin, circa 90 gradi.
:::

::: esercizio Il fornello al massimo [base]
In una pentola d'acqua che bolle nel faro il fornello passa da 500 a 1000 watt. Che cosa succede alla temperatura dell'acqua e alla velocità con cui evapora?
>>> soluzione
La temperatura resta circa 81 gradi; l'acqua evapora due volte più in fretta, perché il doppio del calore va tutto nella vaporizzazione.
:::
