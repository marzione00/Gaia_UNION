---
id: m10
titolo: Una perdita sotto la cupola
sottotitolo: Come trovare dove l'acqua dei serbatoi si disperde nel regolito, scegliendo fra un colorante, l'acqua pesante e un isotopo radioattivo
tipo: caso
livello: applica
minuti: 40
luogo: sito:serre
concetti: isotopi come traccianti; isotopi; frazionamento isotopico; radioattività e decadimenti; tempo di dimezzamento; spettrometria di massa
fonti: International Atomic Energy Agency, Guidebook on Radioisotope Tracers in Industry, Technical Reports Series 316, IAEA, Vienna, 1990; I. D. Clark, P. Fritz, Environmental Isotopes in Hydrogeology, CRC Press, 1997, capitoli sul deuterio e sul trizio; Libro della galassia, capitolo «Atomi, isotopi e massa media»
c-vt: 40000
c-d0: 156
c-dd: 10
c-md: vt*111*dd*1e-6*2.014
c-mdo: md*20.03/4.028
c-th: 12.32
c-f1: exp(-ln(2)/th*1)*100
---
## Il problema {#problema}

Il bilancio idrico delle serre di {{colonia}} non torna. Ogni settimana i serbatoi sotto la cupola perdono circa il due per cento dell'acqua in più di quanto spiegano l'evaporazione, la traspirazione delle piante e il consumo. Su un pianeta senz'aria e senza piogge ogni litro conta, perché l'acqua va estratta dal ghiaccio del sottosuolo a caro prezzo energetico. Il responsabile delle serre sospetta una perdita in una delle tubature interrate che collegano i quattro serbatoi alle vasche di coltura, ma la rete è lunga oltre un chilometro e scavare a caso costerebbe settimane di lavoro.

Il gruppo di lavoro, con Ingrid Solheim e Lucía Ferraro, propone di marcare l'acqua di uno dei serbatoi con un tracciante e di cercarne la presenza nel regolito in alcuni punti lungo le tubature, con piccoli carotaggi. L'acqua che fuoriesce dalla perdita porterà con sé il tracciante, e i punti in cui lo si ritrova indicheranno la zona da scavare. Restano da scegliere il tracciante e il modo di cercarlo.

## Le opzioni {#opzioni}

La prima opzione è un colorante fluorescente, come quelli usati sulla Terra per seguire le acque sotterranee. È economico, si rivela a concentrazioni molto basse con un fluorimetro ed è privo di rischi radiologici. Ha però un difetto serio nel regolito di {{pianeta}}: molti coloranti si fissano sulle superfici dei granelli fini e si degradano alla luce, e una parte del tracciante potrebbe restare intrappolata vicino alla perdita senza raggiungere i punti di campionamento. Inoltre il colorante resta nelle vasche di coltura, dove va eliminato prima che raggiunga le piante.

La seconda opzione è l'acqua pesante, cioè acqua arricchita in deuterio. Il deuterio è un isotopo stabile dell'idrogeno: un'acqua con un po' più di deuterio del normale è chimicamente quasi identica all'acqua del serbatoio, si muove con essa senza fissarsi ai granelli e non è radioattiva. Lo spettrometro della colonia misura il rapporto fra deuterio e prozio con grande precisione. Il limite è la sensibilità: il deuterio è già presente nell'acqua naturale, circa {{d0|0}} parti per milione rispetto al prozio, e il tracciante deve aumentare questo valore abbastanza da distinguerlo dalle variazioni naturali, che nei serbatoi della colonia sono di qualche parte per milione a causa del frazionamento nell'elettrolisi e nell'evaporazione.

La terza opzione è il trizio, l'isotopo radioattivo dell'idrogeno, con un tempo di dimezzamento di circa {{th|1}} anni. Si rivela in quantità minime misurandone i decadimenti, e un'acqua triziata si comporta come l'acqua normale. Ha però due problemi. Il trizio emette radiazione beta di bassa energia, poco pericolosa all'esterno del corpo ma da evitare nell'acqua che finirà nelle colture e nei coloni. E con un tempo di dimezzamento di dodici anni resterebbe nell'acqua della colonia per decenni: dopo un anno ne resterebbe ancora il {{f1|0}}%.

## Il dimensionamento dell'acqua pesante {#dimensionamento}

Ingrid propone di usare l'acqua pesante e fa un conto. Il serbatoio da marcare contiene circa {{vt|0}} litri. Per un segnale ben distinguibile dalle variazioni naturali, l'acqua del serbatoio deve contenere {{dd|0}} parti per milione di deuterio in più rispetto al livello naturale. Un litro d'acqua contiene circa 111 moli di atomi di idrogeno; aggiungere dieci parti per milione di deuterio significa aggiungere circa un millesimo di mole di deuterio per litro, cioè circa due milligrammi. Per l'intero serbatoio servono circa {{md|0}} grammi di deuterio, contenuti in circa {{mdo|0}} grammi di acqua pesante pura. La colonia ne ha in magazzino, prodotta come sottoprodotto dell'elettrolisi a lungo termine.

La quantità è modesta e il costo trascurabile. Ingrid fa notare un vantaggio ulteriore: alla fine della prova non c'è nulla da rimuovere. Dieci parti per milione di deuterio in più non hanno alcun effetto sulle piante o sulle persone; l'acqua marcata può essere usata normalmente e, mescolandosi con quella degli altri serbatoi, tornerà in pochi mesi vicino ai valori di partenza.

## La prova {#prova}

Il piano finale prevede di marcare il serbatoio, di attendere tre giorni perché l'acqua marcata raggiunga tutte le tubature, e poi di prelevare carote di regolito umido in venti punti lungo la rete. L'acqua estratta da ogni carota viene distillata e analizzata. I punti lontani dalla perdita danno valori naturali; quelli vicini, valori più alti. Per controllare che il frazionamento nella distillazione non introduca errori, ogni campione viene distillato completamente, in modo che tutta l'acqua passi nel distillato con la sua composizione isotopica.

Nelle carote prelevate fra il secondo e il terzo serbatoio i valori risultano più alti di circa otto parti per milione rispetto ai valori naturali, mentre altrove restano entro due parti per milione. La perdita è in quel tratto, lungo una sessantina di metri. Lo scavo trova un giunto incrinato, probabilmente dalle escursioni termiche fra il giorno e la notte, che su un pianeta senz'aria sono molto ampie anche sotto una cupola.

## Il confronto finale {#confronto}

| Criterio | Colorante | Acqua pesante | Trizio |
|---|---|---|---|
| Rischio per le persone | trascurabile | nullo | basso, da controllare |
| Si muove come l'acqua | no, si fissa ai granelli | sì | sì |
| Fondo naturale | assente | 156 ppm, variabile di poco | quasi assente |
| Strumento | fluorimetro | spettrometro di massa | contatore di decadimenti |
| Persistenza dopo la prova | va rimosso | si diluisce, innocuo | dura decenni |

La scelta dell'acqua pesante non è l'unica ragionevole. Una colonia senza spettrometro di massa avrebbe scelto il colorante, accettando le sue perdite nel regolito; una colonia con grandi volumi d'acqua da seguire per anni, come in un sistema idrogeologico naturale, avrebbe potuto preferire il trizio, che sulla Terra è stato usato proprio per datare e seguire le acque sotterranee.

## Domande di controllo {#controllo}

::: esercizio Un segnale troppo debole [medio]
Se il serbatoio fosse stato marcato con due parti per milione di deuterio in più invece di dieci, il metodo avrebbe funzionato? Ragiona sul fondo naturale.
>>> soluzione
Probabilmente no. Le variazioni naturali nei serbatoi sono di qualche parte per milione, quindi un aumento di due parti per milione si confonderebbe con esse. A un tracciante si chiede un segnale molto più grande della variabilità del fondo; la sola rilevabilità strumentale è insufficiente.
:::

::: esercizio Il frazionamento della distillazione [avanzato]
Perché la distillazione dei campioni deve essere completa? Che cosa succederebbe distillando soltanto la prima metà dell'acqua?
>>> soluzione
Le molecole con il prozio evaporano un po' più facilmente di quelle con il deuterio. La prima metà del distillato sarebbe impoverita di deuterio rispetto al campione, e il residuo arricchito. Distillando tutto, la composizione del distillato coincide con quella del campione e il frazionamento si annulla.
:::
