---
id: m11
titolo: Che cosa dice il rapporto
sottotitolo: Dialogo davanti al relitto di un corriere precipitato durante la discesa, sul rapporto d'inchiesta che ne spiega la caduta, per separare l'implicazione dalla sua inversa, la condizione necessaria da quella sufficiente e una regola di sicurezza da una promessa
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: implicazione e doppia implicazione; inversa e contronominale; condizioni necessarie e sufficienti; quantificatori; negazione con quantificatori
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Una conclusione deve seguire dalle ipotesi» e «Quantificatori, negazioni e controesempi»; il dialogo è di fantasia
c-ek: (vesc*1000)^2/2/1e6
---
## La scena {#scena}

Il Naufragium Semo è ciò che resta di un corriere precipitato tredici anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. Con un'aria di appena {{pBar|2}} bar l'atmosfera frenò poco la caduta, ma abbastanza perché lo scafo arrivasse al suolo spezzato in due e ancora riconoscibile. Recuperarlo richiederebbe di riportarlo oltre la velocità di fuga del pianeta, {{vesc|1}} km/s, e nessuno lo ha mai fatto. Ginevra Altobelli, Tobia Venturelli e Dario Pescarolo sono seduti su una lamiera, con la copia del rapporto d'inchiesta che Dario ha trovato nell'archivio della sala radio.

## Il dialogo {#dialogo}

**Dario.** Il rapporto finisce con una frase sola: «Il guasto dei motori di frenata ha causato la caduta del corriere». Allora la regola è semplice: se i motori si guastano, il corriere cade.

**Ginevra.** Il rapporto parla di questo corriere, in questa discesa. Tu ne hai ricavato una frase universale: per ogni discesa, se i motori si guastano, il corriere cade. Sono due affermazioni diverse.

**Dario.** Però sembra ragionevole. Con un'aria così sottile, senza motori non si frena.

**Tobia.** Sembra ragionevole a questa quota e con questo carico. Nell'archivio c'è il caso di un corriere più leggero che perse un motore su tre e atterrò con i due restanti. Per la tua frase universale quel caso è un controesempio, se intendi «si guasta almeno un motore».

**Dario.** Allora correggo: se si guastano tutti i motori di frenata, il corriere cade.

**Ginevra.** Questa versione resiste meglio. Adesso guarda che cosa ne puoi dedurre. Se è vera, quale frase è vera di sicuro?

**Dario.** Che se un corriere non cade, allora almeno un motore funzionava.

**Ginevra.** Esatto: è la contronominale, e dice la stessa cosa della regola. La negazione di «tutti i motori si guastano» è «almeno un motore funziona»; la frase «nessun motore si guasta» è un'altra cosa. Molti la sbagliano proprio qui.

**Tobia.** E l'altra direzione? Se tutti i motori funzionano, il corriere atterra sano?

**Dario.** Direi di sì.

**Tobia.** È l'inversa, e la regola tace su di essa. Un corriere può cadere con i motori perfetti per un errore di navigazione, per una raffica, per un carico sbilanciato. I motori funzionanti sono una condizione necessaria per un atterraggio sano, e insufficiente da sola.

**Dario.** Necessaria perché, se mancano, il corriere cade?

**Tobia.** Perché senza di loro l'atterraggio sano è impossibile, cioè perché vale «se atterra sano, allora i motori funzionavano». Necessario e sufficiente si scambiano quando si legge l'implicazione da destra a sinistra: in «$P$ implica $Q$», $P$ è sufficiente per $Q$ e $Q$ è necessaria per $P$.

**Ginevra.** Dopo l'incidente il consiglio della colonia approvò una regola nuova. Te la leggo: «Un corriere inizia la discesa solo se almeno due motori di frenata su tre risultano funzionanti al controllo in orbita».

**Dario.** Quindi se due motori funzionano, il corriere scende.

**Ginevra.** No. «Solo se» introduce una condizione necessaria. La regola vieta la discesa quando i motori funzionanti sono meno di due, e lascia libera la scelta quando sono due o tre. Il pilota può rinviarla per il vento, per un sensore dubbio, per una qualsiasi ragione.

**Dario.** E se volessimo una regola che la ordina?

**Ginevra.** Dovresti scrivere «se e solo se», e diventerebbe un obbligo nei due versi. Nessun pilota la accetterebbe, perché toglierebbe ogni margine di giudizio. Le regole di sicurezza sono quasi sempre condizioni necessarie.

**Tobia.** C'è un'altra frase del rapporto che mi ha sempre incuriosito: «Per ogni discesa, esiste una procedura di emergenza adatta».

**Dario.** Mi pare rassicurante.

**Tobia.** Confrontala con questa: «Esiste una procedura di emergenza adatta a ogni discesa». Nella prima la procedura può cambiare da una discesa all'altra; nella seconda una sola procedura deve andare bene per tutte. La seconda è molto più forte, ed è falsa: la procedura per un guasto ai motori è diversa da quella per un incendio a bordo.

**Dario.** E la negazione della prima?

**Tobia.** Esiste una discesa per la quale nessuna procedura di emergenza è adatta. Se un'inchiesta trovasse una discesa così, la frase del rapporto cadrebbe, e il consiglio dovrebbe scrivere una procedura nuova.

**Dario.** Mi resta un dubbio. Il rapporto dice che il guasto ha causato la caduta. Come facevano a saperlo, se l'implicazione non permette di risalire dalla caduta alla causa?

**Ginevra.** Infatti ci sono arrivati per un'altra strada. Gli ingegneri hanno letto le registrazioni di bordo, hanno trovato il momento del guasto e hanno escluso una per una le altre cause possibili. Una conclusione sulla causa richiede prove dirette, oppure un elenco di alternative eliminate con controesempi. La logica dice che cosa segue da che cosa; le prove dicono che cosa è accaduto.

**Dario.** Allora scrivo nella relazione la regola corretta, la sua contronominale, e la nota che l'inversa è falsa, con il caso dei motori perfetti.

**Tobia.** E metti il dominio: corrieri di questa classe, con questo carico, su questo pianeta. Su un pianeta con un'aria dieci volte più densa, un paracadute potrebbe bastare, e la regola cambierebbe.

## Che cosa resta {#bilancio}

Il dialogo separa quattro operazioni che il linguaggio quotidiano mescola. Generalizzare un caso singolo produce una frase universale da controllare, e un controesempio può smentirla. Da una regola vera seguono la regola stessa e la sua contronominale, e nient'altro: l'inversa e la contraria richiedono prove separate. Le espressioni «solo se» e «se» indicano rispettivamente condizioni necessarie e sufficienti. L'ordine dei quantificatori distingue una procedura adatta a ciascun caso da una procedura adatta a tutti. Prima di ripartire, Dario fotografa la targhetta con il numero di serie del corriere, l'unico dato del relitto che il rapporto non riportava.

## Una regola per i rapporti futuri {#regola}

Dopo la visita, Ginevra propone al consiglio una regola di scrittura per i rapporti d'inchiesta della colonia. Ogni conclusione deve indicare se riguarda il caso esaminato o una classe di casi; ogni regola generale deve dichiarare il dominio, cioè la classe di veicoli, il carico e le condizioni a cui si applica; ogni affermazione causale deve elencare le prove dirette e le alternative escluse. Il consiglio la approva con una modifica di Tobia: accanto a ogni regola di sicurezza scritta con «solo se», il rapporto deve riportare in una nota anche la sua contronominale, perché è la forma che serve a chi, durante un controllo, deve decidere che cosa vietare.

## Domande di controllo {#controllo}

::: esercizio La regola del consiglio [medio]
La regola dice: «Un corriere scende solo se almeno due motori su tre funzionano». Un corriere ha i tre motori funzionanti e resta in orbita. La regola è stata violata? E se scendesse con un solo motore funzionante?
>>> soluzione
Nel primo caso no: «solo se» impone una condizione necessaria, e restare in orbita è sempre compatibile con la regola. Nel secondo caso sì: la discesa avviene senza la condizione necessaria, che è l'unico modo di violare l'implicazione «se scende, allora almeno due motori funzionano».
:::

::: esercizio Negare la procedura [avanzato]
Scrivi in simboli «per ogni discesa $d$ esiste una procedura $p$ adatta a $d$» e la sua negazione.
>>> soluzione
$\forall d\ \exists p:\ A(p,d)$, con $A(p,d)$ che significa «$p$ è adatta a $d$». La negazione è $\exists d\ \forall p:\ \neg A(p,d)$: esiste una discesa per la quale ogni procedura è inadatta. Scambiare soltanto i quantificatori senza negare $A$ produrrebbe una frase diversa, e in generale falsa.
:::
