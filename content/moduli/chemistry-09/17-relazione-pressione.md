---
id: m17
titolo: L'acqua che bolle sotto pressione
sottotitolo: Relazione di laboratorio della classe di Tavita Leota, nella sala macchine di una miniera abbandonata di {{pianeta}}, sulla temperatura di ebollizione dell'acqua da uno a tre bar, con la stima dell'entalpia di vaporizzazione e la previsione per l'aria esterna
tipo: relazione
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: entalpia di vaporizzazione e regola di Trouton; legame a idrogeno; energia termica e confronto con RT; ordini di grandezza
fonti: W. Wagner, A. Pruss, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 4; NIST Chemistry WebBook, Standard Reference Database 69, voce «Water», pressione di vapore; Libro della galassia, capitolo «Forze intermolecolari», sezione «Ebollizione e vaporizzazione»
---
## Scopo {#scopo}

Misurare la temperatura di ebollizione dell'acqua a cinque pressioni fra uno e tre bar, ricavare l'entalpia di vaporizzazione con la relazione di Clausius e Clapeyron e prevedere la temperatura di ebollizione alla pressione dell'aria esterna di {{pianeta}}, circa {{pBar|1}} bar. L'esperimento si svolge nella sala macchine di una miniera abbandonata, dove la squadra di manutenzione ha lasciato un recipiente a pressione collaudato, con manometro e valvola di sicurezza.

## Materiali e sicurezza {#materiali}

Un recipiente d'acciaio da cinque litri con coperchio a tenuta, un manometro con fondo scala di cinque bar e una risoluzione di cinque centesimi di bar, una sonda di temperatura inserita in un pozzetto che pesca nell'acqua, una valvola regolabile per scaricare il vapore e una valvola di sicurezza tarata a quattro bar, una piastra elettrica. Il recipiente si riempie per metà d'acqua distillata. Tutti indossano occhiali e guanti; il vapore sotto pressione provoca ustioni gravi, e la valvola di scarico si apre soltanto con la leva lunga.

## Procedura {#procedura}

Si scalda l'acqua con la valvola di scarico aperta finché il vapore esce in modo continuo e l'aria è stata cacciata dal recipiente. Si chiude parzialmente la valvola fino a portare la pressione al valore voluto, e si regola il riscaldamento in modo che la pressione resti stabile per due minuti mentre il vapore esce piano. In queste condizioni l'acqua bolle alla pressione letta sul manometro, e la sonda ne misura la temperatura. Si ripete a 1,0, 1,5, 2,0, 2,5 e 3,0 bar.

## Dati {#dati}

| Pressione (bar) | Temperatura (°C) | $1/T$ (K⁻¹) | $\ln p$ |
|---|---|---|---|
| 1,0 | 99,8 | 0,002 681 | 0,000 |
| 1,5 | 111,0 | 0,002 603 | 0,405 |
| 2,0 | 120,5 | 0,002 540 | 0,693 |
| 2,5 | 127,0 | 0,002 499 | 0,916 |
| 3,0 | 133,8 | 0,002 457 | 1,099 |

## Calcoli {#calcoli}

La relazione di Clausius e Clapeyron prevede che il logaritmo della pressione di vapore sia una funzione lineare dell'inverso della temperatura assoluta, con pendenza $-\Delta_{\mathrm{vap}}H/R$:

$$\ln p = -\frac{\Delta_{\mathrm{vap}}H}{R}\,\frac{1}{T} + \text{costante} .$$

I cinque punti, riportati su un grafico con $1/T$ in ascissa e $\ln p$ in ordinata, stanno quasi esattamente su una retta. La retta che li approssima meglio ha una pendenza di circa $-4910$ kelvin, da cui

$$\Delta_{\mathrm{vap}}H \approx 4910 \times 8{,}314 \approx 40{,}8\ \text{kJ/mol} .$$

Il valore delle tabelle, nello stesso intervallo di temperature, è circa 40,9 kilojoule per mole; la differenza è inferiore all'uno per cento.

## Il confronto con i legami a idrogeno {#confronto}

L'entalpia di vaporizzazione misurata è circa cinque volte quella di un liquido apolare di massa molare simile, come il metano liquido, che ne ha circa 8. È l'energia necessaria per rompere la rete di legami a idrogeno del liquido: ogni molecola d'acqua, nel liquido, partecipa in media a poco meno di quattro legami, ciascuno condiviso con una vicina. Dividendo l'entalpia di vaporizzazione per due legami a molecola, si ottengono circa 20 kilojoule per legame, vicino all'energia di un legame a idrogeno misurata nel dimero dell'acqua.

## La previsione per l'esterno {#previsione}

Prolungando la retta fino alla pressione di {{pianeta}}, circa {{pBar|1}} bar, la classe prevede una temperatura di ebollizione di circa 188 gradi. Il valore delle tabelle del vapore a quella pressione è circa 190 gradi: il prolungamento, fino a una pressione quattro volte più alta di quelle misurate, sbaglia di un paio di gradi, perché l'entalpia di vaporizzazione diminuisce un poco quando la temperatura sale. La conclusione pratica è chiara: un motore raffreddato ad acqua in un circuito aperto all'aria di {{pianeta}} non farebbe mai bollire la sua acqua, e una pentola all'aperto cuoce come una pentola a pressione.

## Il confronto con la regola di Trouton {#trouton}

La classe confronta il risultato con la regola di Trouton. Divisa per la temperatura di ebollizione a un bar, 373 kelvin, l'entalpia misurata dà un rapporto di circa 109 joule per mole e per kelvin, lontano dagli 85-88 dei liquidi ordinari e vicino ai valori dell'etanolo e del metanolo. La misura nella sala macchine ritrova così, con un recipiente a pressione e un termometro, la firma dei legami a idrogeno che il modulo della stazione aveva letto in una tabella: un liquido più ordinato del normale, che guadagna più disordine diventando vapore.

## Incertezze {#incertezze}

La lettura del manometro ha un'incertezza di cinque centesimi di bar, che pesa il 5 per cento sul primo punto e meno del 2 sull'ultimo; la sonda di temperatura ha un'incertezza di due decimi di grado. Il punto a 1,0 bar risente di più dell'errore del manometro, e infatti è quello che si discosta di più dalla retta. Un'altra fonte di errore è l'aria rimasta nel recipiente, che aggiunge la sua pressione parziale a quella del vapore: per questo la procedura richiede di far uscire il vapore a lungo prima di chiudere la valvola.

## Una verifica con l'etanolo {#etanolo}

Un gruppo di studenti ha ripetuto le misure con l'etanolo, che a un bar bolle a 78 gradi. Fra uno e due bar la temperatura di ebollizione è salita di circa diciotto gradi, contro i venti dell'acqua, e la pendenza della retta ha dato un'entalpia di vaporizzazione di circa 39 kilojoule per mole, vicina ai valori delle tabelle per quell'intervallo di temperature. Anche l'etanolo, con i suoi legami a idrogeno, ha un'entalpia alta per una molecola così piccola.

::: figura libro-trouton
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[210,""],"sx":1.25,"sy":4.6,"xt":[[100,"100"],[200,"200"],[300,"300"],[400,"400"]],"yt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]]},{"t":"text","p":[40,30],"s":"entalpia di vaporizzazione (kJ/mol)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperatura di ebollizione (K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.25,"sy":4.6,"pts":[[0,0],[420,36.96]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[324.0,159.0],"s":"pendenza 88 J/(mol K)","c":"force3","size":11,"a":"end"},{"t":"circle","p":[219.6,212.3,4.5],"c":"force2"},{"t":"circle","p":[507.4,117.3,4.5],"c":"force2"},{"t":"circle","p":[521.5,108.7,4.5],"c":"force2"},{"t":"circle","p":[517.4,112.8,4.5],"c":"force2"},{"t":"text","p":[229.6,224.3],"s":"metano","c":"force2","size":12,"a":"start"},{"t":"text","p":[495.4,107.3],"s":"esano, CCl₄, benzene","c":"force2","size":12,"a":"end"},{"t":"circle","p":[519.2,72.6,5],"c":"force4"},{"t":"text","p":[509.2,66.6],"s":"etanolo","c":"force4","size":12,"a":"end"},{"t":"circle","p":[546.4,63.0,5],"c":"force4"},{"t":"text","p":[556.4,57.0],"s":"acqua","c":"force4","size":12,"a":"start"}]}
---
Entalpia di vaporizzazione alla temperatura di ebollizione in funzione della temperatura di ebollizione. La retta tratteggiata corrisponde alla regola di Trouton; l'acqua e l'etanolo, i cui liquidi sono ordinati dai legami a idrogeno, si trovano sopra la retta.
:::

## Conclusioni {#conclusioni}

Cinque misure di pressione e temperatura bastano a ricavare l'entalpia di vaporizzazione dell'acqua con un errore inferiore all'uno per cento, e a prevedere la temperatura di ebollizione sotto l'aria di {{pianeta}}. Il valore elevato dell'entalpia, rispetto a liquidi apolari di massa simile, è la misura diretta della rete di legami a idrogeno dell'acqua.

## Domande {#esercizi}

::: esercizio La pendenza [medio]
Calcola la pendenza della retta usando soltanto il primo e l'ultimo punto della tabella, e ricava l'entalpia di vaporizzazione.
>>> soluzione
Pendenza $= (1{,}099 - 0)/(0{,}002\,457 - 0{,}002\,681) \approx -4900$ kelvin; $\Delta_{\mathrm{vap}}H \approx 4900 \times 8{,}314 \approx 40{,}8$ kilojoule per mole.
:::

::: esercizio Bollire in alto [medio]
A quale temperatura bollirebbe l'acqua a mezzo bar, secondo la stessa relazione con 40,8 kilojoule per mole e 100 gradi a un bar?
>>> soluzione
$1/T = 1/373{,}15 - \ln 0{,}5 \times 8{,}314/40\,800 \approx 0{,}002\,680 + 0{,}000\,141 = 0{,}002\,821$, cioè $T \approx 354{,}5$ kelvin, circa 81 gradi.
:::
