---
id: m10
titolo: Tre modi di scaldare una galleria
sottotitolo: Il caso che la miniera di {{pianeta}} discute da un inverno: scaldare il fronte di scavo bruciando metano, con resistenze elettriche o con una pompa di calore, con i bilanci di energia dei tre impianti, il conto di quanta energia costa produrre il metano e la ragione per cui la risposta cambia con la stagione
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: potere calorifico dei combustibili; calore e lavoro; primo principio della termodinamica; entalpia e variazione di entalpia; ordini di grandezza
fonti: ASHRAE Handbook, HVAC Systems and Equipment, 2020, capitolo 9; Ullmann's Encyclopedia of Industrial Chemistry, voce «Methanation», Wiley-VCH; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voci «CH4» e «H2O»; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «I combustibili» e «Il primo principio della termodinamica»
c-giorno: 34*dayH*3.6
---
## La questione {#questione}

Il fronte di scavo della miniera di {{pianeta}} richiede 34 kilowatt di riscaldamento continuo, perché la roccia è fredda e l'aria che vi circola va mantenuta sopra lo zero. Fino a quest'anno il calore arrivava da una stufa a metano; la squadra ha proposto di sostituirla con resistenze elettriche alimentate dai pannelli, e Imani Okoro ha aggiunto una terza possibilità, una pompa di calore che prelevi calore dalla roccia profonda. Eleni Vasilakis ha chiesto a Kiran Mehta di preparare il confronto, e Tiago Ferreira ci porta la classe.

## Il fabbisogno {#fabbisogno}

Il punto di partenza è lo stesso per tutti e tre: 34 kilowatt per un giorno di {{pianeta}}, cioè {{dayH|0}} ore, fanno {{giorno|0}} megajoule, pari a 1506 kilowattora termici. È la quantità di energia che deve arrivare all'aria della galleria, qualunque sia la strada.

## Prima strada: la stufa a metano {#metano}

La stufa brucia metano e scarica i fumi nel pozzo di ventilazione, quindi vale il potere calorifico inferiore, 50,0 megajoule per chilogrammo, con un rendimento del 90 per cento: servono circa 120 chilogrammi di metano al giorno.

Il metano, però, la colonia lo produce, e il suo costo va misurato in energia elettrica. L'impianto lo ricava dall'anidride carbonica dell'aria e dall'idrogeno dell'elettrolisi, e la catena ha un rendimento complessivo che il registro dell'impianto fissa intorno al 55 per cento: per ogni megajoule di metano ne servono 1,8 di elettricità. I 1506 kilowattora termici richiedono quindi circa 3000 kilowattora elettrici, contando anche il rendimento della stufa.

## Seconda strada: le resistenze {#resistenze}

Una resistenza elettrica trasforma in calore tutta l'energia che riceve, con un rendimento del cento per cento che nessun accorgimento potrebbe migliorare, perché il calore è la forma in cui ogni altra energia finisce. Servono quindi 1506 kilowattora elettrici al giorno, la metà della strada precedente.

Gli studenti si sorprendono, perché la stufa sembrava la scelta naturale. Kiran spiega la ragione: il metano è un modo di immagazzinare elettricità sotto forma chimica, e ogni immagazzinamento costa. Scaldare bruciando metano prodotto con l'elettricità significa pagare due volte le perdite della catena.

## Terza strada: la pompa di calore {#pompa}

La pompa di calore sposta calore invece di produrlo. Preleva energia termica dalla roccia profonda, che resta a temperatura quasi costante, e la porta nell'aria della galleria usando un lavoro meccanico. Il rapporto fra il calore consegnato e il lavoro speso, chiamato coefficiente di prestazione, vale tipicamente da tre a quattro quando il salto di temperatura è moderato.

Con un coefficiente di tre servono 502 kilowattora elettrici al giorno, un terzo delle resistenze e un sesto della stufa. Il primo principio resta soddisfatto, perché i due terzi mancanti vengono dalla roccia: la pompa non crea energia, la raccoglie da un serbatoio freddo e la consegna a uno più caldo, e il lavoro è il prezzo di quel trasferimento.

## Il confronto {#confronto}

| Strada | Energia elettrica al giorno | Massa di combustibile | Parti critiche |
|---|---|---|---|
| stufa a metano | 3000 kWh | 120 kg | bruciatore, camino |
| resistenze | 1506 kWh | nessuna | nessuna |
| pompa di calore | 502 kWh | nessuna | compressore, sonde nella roccia |

## Perché la stufa esiste ancora {#ancora}

Letta così, la tabella sembra chiudere la discussione. Kiran invita a guardare le colonne mancanti.

La prima è la disponibilità nel tempo. I pannelli producono elettricità soltanto di giorno, e la notte di {{pianeta}} dura ventidue ore: scaldare con l'elettricità richiede di accumularla, in batterie pesanti o come calore in grandi masse d'acqua, mentre il metano è già un accumulo, denso e durevole. La stufa funziona alla fine della notte, quando le batterie sono scariche.

La seconda è il costo d'impianto. Le resistenze costano quasi nulla; la pompa di calore richiede un compressore, un circuito e sonde infilate nella roccia per decine di metri, e nella miniera quelle sonde vanno rifatte ogni volta che il fronte avanza.

La terza è il doppio uso. Il metano della colonia serve anche come propellente, e un impianto che lo produce lavora comunque: usarne una parte per scaldare non richiede nuove installazioni.

## La decisione {#decisione}

La riunione ha scelto una soluzione mista: pompa di calore per il fabbisogno di base, resistenze alimentate dai pannelli nelle ore di sole per i picchi, stufa a metano come riserva per la fine della notte e per i guasti. Il criterio scritto nel verbale è che nessuna delle tre strade copra da sola più dei due terzi del fabbisogno.

Tiago ne ricava la lezione per la classe. Il bilancio energetico dice quanta energia serve e quanta se ne spreca lungo ciascuna strada; non dice quando quell'energia sarà disponibile, quanto costa l'impianto che la converte, né quali altri usi abbia lo stesso vettore. Un confronto fra processi energetici fatto su una colonna sola è, quasi sempre, un confronto sbagliato.

## Il calore di scarto {#scarto}

C'è una quarta possibilità che la riunione ha esaminato per ultima, e che Imani considera la più interessante: usare il calore che gli impianti producono comunque. Il reattore che fabbrica il metano lavora a trecento gradi e la sua reazione è esotermica; l'elettrolizzatore scalda; i compressori scaldano; e tutto quel calore, oggi, viene disperso nei radiatori esterni.

Il conto è semplice e impressionante. La reazione che forma il metano libera circa 165 kilojoule per ogni mole prodotta, e l'impianto ne produce in media venti moli al minuto: sono 55 kilowatt termici, più del fabbisogno del fronte di scavo. Il problema è la distanza, perché l'impianto sta dall'altra parte della colonia, e la temperatura, perché un calore a trecento gradi va abbassato prima di immetterlo in un circuito ad acqua.

La riunione ha dato mandato di studiare un circuito dedicato. Kiran fa notare agli studenti il principio generale: in un sistema chiuso il calore di scarto di un processo è la fonte più economica che esista, perché il suo costo è già stato pagato. La difficoltà è sempre la stessa, cioè portarlo dove serve alla temperatura giusta, ed è la ragione per cui gli impianti nuovi della colonia si progettano vicini fra loro.

## Domande {#esercizi}

::: esercizio Il fabbisogno di un mese [medio]
Quanta elettricità consuma la pompa di calore con coefficiente 3,5 per trenta giorni terrestri di fabbisogno a 34 kilowatt?
>>> soluzione
L'energia termica è $34 \times 24 \times 30 = 24\,480$ kilowattora; divisi per 3,5 danno circa 6990 kilowattora elettrici.
:::

::: esercizio Il costo del metano [medio]
Se il rendimento della catena che produce il metano salisse dal 55 al 70 per cento, quanta elettricità richiederebbe la stufa per i 1506 kilowattora termici al giorno, con rendimento della stufa del 90 per cento?
>>> soluzione
$1506/(0{,}70 \times 0{,}90) \approx 2390$ kilowattora: ancora più delle resistenze.
:::
