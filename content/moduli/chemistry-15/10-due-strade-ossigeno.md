---
id: m10
titolo: Due strade per l'ossigeno
sottotitolo: Il caso che la miniera di {{pianeta}} discute da due anni: ricavare l'ossigeno riducendo l'ilmenite con idrogeno, come si fa oggi, oppure fondere il minerale ed elettrolizzarlo direttamente, con i bilanci di materia, le energie minime calcolate dalle entalpie e i sottoprodotti che pesano sulla decisione
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: bilanci di materia; resa complessiva delle sintesi a più passaggi; economia atomica e fattore E; conversione e selettività; ordini di grandezza
fonti: D. R. Sadoway, New opportunities for metals extraction and waste treatment by electrochemical processing in molten salts, Journal of Materials Research 10 (1995) 487-492; A. H. Sirk, D. R. Sadoway, L. Sibille, Direct electrolysis of molten lunar regolith for the production of oxygen and metals on the Moon, ECS Transactions 28 (2010) 367-373; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voci «Fe2O3» e «H2O»; Libro della galassia, capitolo «Resa e bilanci di materia», sezioni «I bilanci di materia» e «L'economia atomica»
c-oss: 2*286/0.032/3600
---
## La questione {#questione}

La miniera di {{pianeta}} scava ilmenite da quando la colonia esiste, e il forno a idrogeno che ne ricava l'acqua ha dato buoni risultati. Da due anni, però, nelle riunioni torna una proposta diversa: fondere il minerale a milleseicento gradi ed estrarre l'ossigeno direttamente con l'elettrolisi, come si fa sulla Terra per alcuni metalli. Ingrid Solbakken ha preparato il confronto, e lo discute con la classe di Elif Karaca davanti al fronte di scavo.

## La prima strada: la riduzione con idrogeno {#riduzione}

La strada attuale ha tre passaggi. Il forno riduce l'ilmenite,

$$\mathrm{FeTiO_3 + H_2 \longrightarrow Fe + TiO_2 + H_2O} ,$$

il condensatore raccoglie l'acqua, l'elettrolizzatore la scinde,

$$\mathrm{2\,H_2O \longrightarrow 2\,H_2 + O_2} ,$$

e l'idrogeno torna al forno. Il bilancio complessivo è semplice: l'idrogeno gira in circolo e non compare, e ciò che resta è l'ilmenite che diventa ferro, biossido di titanio e ossigeno. Per ogni mole d'ossigeno servono due moli d'ilmenite, cioè 303,4 grammi di minerale puro, e si ottengono 111,7 grammi di ferro e 159,8 di biossido di titanio.

L'energia minima la impone l'elettrolisi: scindere una mole d'acqua richiede almeno 286 kilojoule, e per una mole d'ossigeno ne servono due, cioè 572. Per un chilogrammo d'ossigeno, 31,25 moli, servono 62,5 moli d'acqua, e il minimo è {{oss|2}} kilowattora. Il forno, in più, va tenuto a novecento gradi, e l'impianto reale consuma dal doppio al triplo del minimo.

## La seconda strada: l'elettrolisi del fuso {#fuso}

La strada alternativa salta i passaggi intermedi. Il minerale viene fuso in un bagno a milleseicento gradi, e una corrente continua decompone gli ossidi direttamente: all'anodo si libera ossigeno gassoso, al catodo si raccoglie una lega di ferro e silicio fusa. Sulla Terra il metodo è stato sviluppato per l'acciaio e provato in laboratorio proprio pensando al suolo lunare; il problema più difficile è l'anodo, che a quella temperatura e immerso nell'ossigeno nascente si consuma in fretta, a meno di usare leghe speciali che formano uno strato protettivo.

L'energia minima si calcola dalle entalpie di formazione degli ossidi. Per l'ossido di ferro, $\mathrm{Fe_2O_3}$, la decomposizione richiede 824 kilojoule per mole, che liberano una mole e mezza d'ossigeno: 549 kilojoule per mole d'ossigeno, cioè 4,77 kilowattora per chilogrammo. Per la silice, più stabile, il minimo è più di una volta e mezza quello dell'ossido di ferro. Il bagno fuso, inoltre, va portato e tenuto a milleseicento gradi, e questa è la voce che decide.

## Il confronto {#confronto}

| Voce | Riduzione a idrogeno | Elettrolisi del fuso |
|---|---|---|
| passaggi | tre | uno |
| temperatura | 900 gradi | 1600 gradi |
| energia minima per kg d'ossigeno | 4,97 kWh | da 4,8 a 8 kWh |
| resa complessiva attuale | 30 per cento | ignota, stimata alta |
| minerale per kg d'ossigeno | 31 kg | da 4 a 10 kg |
| sottoprodotti | ferro e biossido di titanio puliti | lega di ferro e silicio |
| parti critiche | letto del forno, separatore | anodo |

Il dato che colpisce la classe è il minerale: la strada attuale ne consuma da tre a otto volte tanto, perché lavora solo sull'ilmenite, usa solo l'ossigeno che l'idrogeno riesce a strappare e ha una resa complessiva bassa. L'elettrolisi del fuso attacca tutti gli ossidi del minerale, compresa la silice, e in linea di principio può estrarre buona parte dell'ossigeno contenuto nella roccia, che è circa il 40 per cento della sua massa.

## Che cosa pesa davvero {#pesa}

Ingrid invita a diffidare della tabella. Le energie minime sono limiti termodinamici, e dicono poco sul consumo reale, che dipende dalle perdite di calore, dal rendimento degli elettrodi e dal tempo in cui l'impianto resta fermo. La colonna della resa complessiva, per la seconda strada, è vuota: nessuno ha mai fatto funzionare per un anno un bagno fuso su questo pianeta, e il primo anodo che si consuma in tre settimane cancella ogni vantaggio.

C'è poi la questione dei sottoprodotti, che la contabilità dell'ossigeno nasconde. La strada attuale consegna alla fonderia ferro metallico pulito e al laboratorio biossido di titanio, due materiali che la colonia usa. L'elettrolisi del fuso darebbe una lega di ferro e silicio, utile per le strutture, inadatta a molte altre cose e difficile da raffinare. Se il valore dei sottoprodotti entra nel conto, il minerale in più della prima strada risulta sprecato solo in parte, perché una parte diventa materiale per la colonia.

## La decisione {#decisione}

La miniera ha deciso, per ora, di tenere il forno a idrogeno e di costruire accanto una cella sperimentale piccola, da dieci chilogrammi d'ossigeno al mese, per provare gli anodi. La riunione ha fissato il criterio: la cella passerà a impianto quando avrà funzionato centottanta giorni senza cambiare l'anodo, perché è quello il numero che manca.

Elif ricava dalla discussione la lezione per la classe. Confrontare due processi richiede più che confrontare due equazioni. Le equazioni danno i bilanci di materia e i limiti energetici, necessari entrambi e insufficienti. Le rese reali, la durata delle parti critiche, il destino dei sottoprodotti e il tempo di fermo decidono quale delle due strade conviene, e sono numeri che si ottengono soltanto facendo funzionare l'impianto.

## Domande {#esercizi}

::: esercizio L'ossigeno della roccia [medio]
Se il minerale contiene il 40 per cento d'ossigeno in massa e un processo ne estrae la metà, quanti chilogrammi di roccia servono per un chilogrammo d'ossigeno?
>>> soluzione
Ogni chilogrammo di roccia dà 0,20 chilogrammi d'ossigeno: ne servono cinque.
:::

::: esercizio Il minimo per la silice [medio]
La decomposizione della silice, $\mathrm{SiO_2 \rightarrow Si + O_2}$, richiede 911 kilojoule per mole. Quanto vale il minimo per chilogrammo d'ossigeno?
>>> soluzione
Una mole di silice dà una mole d'ossigeno: $911/0{,}032 = 28\,470$ kilojoule per chilogrammo, cioè 7,9 kilowattora.
:::
