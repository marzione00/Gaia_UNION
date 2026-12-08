---
id: m08
titolo: Il metallo che scotta
sottotitolo: Errore scoperto nel relitto di un trasporto, dove la maniglia d'acciaio e la panca di legno, alla stessa temperatura, sembrano una rovente e l'altra appena tiepida, sulla differenza fra temperatura e sensazione di calore, sulla temperatura di contatto e sui segni sbagliati che rendono impossibili i bilanci di calorimetria
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: calore e temperatura; conduzione termica; calorimetria e bilancio energetico; calore specifico e capacità termica
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafi «Capacità termica, calore specifico e cambiamenti di fase» e «Trasferimento di energia: conduzione, convezione e irraggiamento»
c-tw: (1100*34+310*Tc)/(1100+310)
c-ts: (1100*34+13600*Tc)/(1100+13600)
c-ta: (1100*34+24000*Tc)/(1100+24000)
---
## La maniglia e la panca {#relitto}

Il Naufragium Orane è un vecchio trasporto a ruote, abbandonato in una piana di ghiaia a qualche chilometro da {{colonia}} dopo che un guasto ai motori lo lasciò senza raffreddamento. Lukas Steiner vi entra con Wanjiru Kamau per recuperare una pompa ancora utilizzabile. Dentro, la cabina è alla temperatura dell'aria esterna, {{Tc|0}} gradi; i due indossano la tuta, ma hanno tolto i guanti spessi per lavorare con le mani, con guanti sottili da officina.

Lukas si appoggia alla panca di legno della cabina e la sente calda, sopportabile. Poi afferra la maniglia d'acciaio della porta e la lascia subito, con un grido: scotta. Il suo primo pensiero è che la maniglia sia più calda della panca, scaldata forse da un motore rimasto acceso. Wanjiru misura con il termometro a contatto: entrambe sono a {{Tc|0}} gradi.

## L'errore: la mano come termometro {#errore}

L'errore di Lukas è comune e antico: scambiare la sensazione di caldo con la temperatura. La mano non misura la temperatura di ciò che tocca. Misura, in un certo senso, la propria temperatura, quella della pelle nel punto di contatto, che dipende da quanto calore arriva alla pelle e da quanto in fretta arriva.

Quando si tocca un oggetto più caldo della pelle, il calore passa per conduzione dall'oggetto alla pelle. Un oggetto che conduce bene e ha una grande capacità termica per unità di volume rifornisce di calore la superficie di contatto più in fretta di quanto la pelle lo possa portare via con il sangue, e la pelle si porta vicina alla temperatura dell'oggetto. Un oggetto che conduce male, invece, si raffredda localmente nel punto di contatto, perché il calore che cede alla pelle non viene rimpiazzato dall'interno, e la pelle resta più fresca.

## La temperatura di contatto {#contatto}

La fisica della conduzione permette di rendere il ragionamento quantitativo. Quando due corpi a temperature diverse si toccano, la superficie di contatto si porta quasi subito a una temperatura intermedia, pesata da una proprietà di ciascun materiale detta effusività termica, $e = \sqrt{k\rho c}$, che combina la conducibilità, la densità e il calore specifico:

$$T_c = \frac{e_1 T_1 + e_2 T_2}{e_1 + e_2}.$$

La pelle ha un'effusività di circa 1100 nelle unità del sistema internazionale; il legno di circa 310, l'acciaio di circa 13 600, l'alluminio di circa 24 000. Trascurando il guanto sottile, con la pelle a 34 °C e gli oggetti a {{Tc|0}} °C la superficie di contatto si porta a circa {{tw|0}} °C con la panca di legno e a circa {{ts|0}} °C con la maniglia d'acciaio. Un contatto con una maniglia d'alluminio arriverebbe a circa {{ta|0}} °C.

La panca e la maniglia sono alla stessa temperatura; la pelle che le tocca, no. Il legno porta la pelle intorno alla soglia del dolore, sopportabile per qualche secondo; l'acciaio la porta quasi alla sua temperatura, e un contatto prolungato provocherebbe un'ustione.

## Lo stesso errore, al contrario {#contrario}

Sulla Terra lo stesso effetto si sente al contrario. In una mattina d'inverno una ringhiera di ferro sembra molto più fredda di una panchina di legno, anche se entrambe sono alla temperatura dell'aria. Il ferro sottrae calore alla pelle più in fretta, e la pelle si raffredda di più. Chi ne conclude che il ferro «è più freddo» commette l'errore di Lukas con il segno opposto.

L'effusività spiega anche perché il pavimento di piastrelle sembra freddo e il tappeto caldo, e perché nell'aria a cento gradi di una sauna si resiste qualche minuto, mentre l'acqua a cento gradi provoca ustioni gravissime in un istante. L'aria ha un'effusività bassissima, l'acqua molto alta.

## Le maniglie della colonia {#maniglie}

L'episodio del relitto ha una conseguenza pratica, che Wanjiru Kamau ricorda a Lukas. Fuori dai moduli, dove tutto è a {{Tc|0}} gradi, ogni superficie che si tocca con le mani dovrebbe avere un'effusività bassa. Per questo le maniglie dei rover, i corrimano delle passerelle e le impugnature degli attrezzi della colonia sono rivestiti di legno coltivato o di un composito di micelio, mentre l'acciaio nudo resta dove nessuno lo afferra.

Lo stesso principio guida la cucina di Arjun Pillai: i manici delle pentole sono di legno, e le presine sono imbottite di fibre che intrappolano molta aria. Una presina bagnata, invece, scotta: l'acqua che ne riempie i pori ha un'effusività molto più alta dell'aria, e il calore della pentola arriva alla mano in un attimo. Fra i cuochi della colonia è una regola imparata in fretta, quasi sempre a proprie spese.

## Un secondo errore: i segni {#segni}

Tornato nei moduli, Lukas racconta l'episodio ad Arjun Pillai, che gli mostra un altro errore frequente, questa volta sulla carta. Uno studente mescola un chilo d'acqua a 80 °C con un chilo d'acqua a 20 °C, e scrive il bilancio come uguaglianza fra due calori:

$$m c (80 - T_f) = m c (20 - T_f).$$

Risolvendo, ottiene un'equazione impossibile. Il problema è un segno. Se si scrive l'uguaglianza fra il calore ceduto e quello ricevuto, entrambi vanno presi positivi: il primo è $mc(80 - T_f)$, il secondo $mc(T_f - 20)$. Se invece si scrive che la somma dei calori è zero, con la convenzione che il calore ricevuto è positivo, ogni termine va scritto come temperatura finale meno temperatura iniziale. Mescolare le due scritture produce errori di segno.

Arjun suggerisce un controllo infallibile: in una miscela senza cambiamenti di fase, la temperatura finale deve stare fra la più bassa e la più alta delle temperature iniziali. Un risultato fuori da quell'intervallo, o un'equazione senza soluzione, segnala un segno sbagliato.

## Riassunto {#riassunto}

La sensazione di caldo o di freddo dipende dalla temperatura della pelle nel punto di contatto, e quindi da quanto in fretta il calore passa fra la pelle e l'oggetto. La temperatura di contatto è una media delle due temperature pesata dalle effusività, $e = \sqrt{k\rho c}$; i metalli hanno effusività molto alte, il legno e l'aria molto basse. Per questo un metallo alla stessa temperatura del legno sembra più caldo quando entrambi sono più caldi della pelle, e più freddo quando sono più freddi. Nei bilanci di calorimetria i segni vanno trattati con una sola convenzione, e la temperatura finale di una miscela deve stare fra le temperature iniziali.

## Domande di controllo {#controllo}

::: esercizio La ringhiera d'inverno [base]
Una ringhiera di ferro e una panchina di legno sono a 0 °C. Quale delle due ha la temperatura più bassa? Quale sembra più fredda, e perché?
>>> soluzione
Hanno la stessa temperatura. Il ferro sembra più freddo perché, con la sua effusività molto più alta, porta la pelle a una temperatura di contatto molto più vicina a 0 °C.
:::

::: esercizio La sauna e l'acqua [base]
Perché si può restare qualche minuto nell'aria di una sauna a 90 °C, mentre un getto d'acqua a 90 °C provoca un'ustione immediata?
>>> soluzione
L'aria ha un'effusività bassissima, e la pelle a contatto con essa resta molto più fresca dell'aria; l'acqua, con un'effusività vicina a quella della pelle, porta subito la pelle a una temperatura vicina alla sua.
:::

::: esercizio Il bilancio corretto [medio]
Risolvi correttamente il bilancio della miscela fra un chilo d'acqua a 80 °C e un chilo d'acqua a 20 °C.
>>> soluzione
$mc(80 - T_f) = mc(T_f - 20)$, da cui $T_f = 50$ °C, nell'intervallo fra 20 e 80 °C.
:::
