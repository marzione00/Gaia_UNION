---
id: m04
titolo: Costruire e tarare un polarimetro
sottotitolo: Due filtri, un tubo e una lampada al sodio nelle serre di {{colonia}}
tipo: esperimento
livello: applica
minuti: 50
luogo: sito:serre
concetti: luce polarizzata; attività ottica; polarimetro; rotazione specifica
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., cap. 12; D. C. Harris, Quantitative Chemical Analysis, 10ª ed., cap. 18; Libro della galassia, capitolo «Chiralità e omochiralità», sezione L'attività ottica
c-gr: g/9.81
---

Le serre di {{pianeta}} ospitano l'unica lampada al sodio della colonia, installata lì perché le coltivazioni ne usano la luce e perché la stanza ha alimentazione stabilizzata.

Tomás Ferreira ha costruito attorno a quella lampada un polarimetro da banco, per insegnare la misura prima di lasciare che qualcuno tocchi lo strumento buono.

## Che cosa serve {#materiale}

| Componente | Specifica | Funzione |
|---|---|---|
| lampada al sodio | riga a 589 nm | luce quasi monocromatica |
| polarizzatore | film polarizzante su montatura girevole | definisce il piano iniziale |
| tubo portacampione | 10,0 cm, finestre di vetro | contiene la soluzione |
| analizzatore | film polarizzante su goniometro, divisione 0,1° | misura la rotazione |
| rivelatore | fotodiodo con amplificatore | sostituisce l'occhio |
| termostato | bagno ad acqua a 20,0 °C | la rotazione dipende dalla temperatura |

Il tubo è lungo esattamente un decimetro, e questa scelta rende la rotazione specifica numericamente uguale alla rotazione divisa per la concentrazione in grammi per millilitro.

## La taratura {#taratura}

Il primo passo è lo zero.

Si riempie il tubo con il solvente puro, si ruota l'analizzatore fino al minimo di trasmissione, e si legge l'angolo. Quella lettura è lo zero dello strumento, e va sottratta da ogni misura successiva.

Ferreira impone tre letture indipendenti dello zero, con rimozione e reinserimento del tubo fra l'una e l'altra, perché un tubo rimesso storto sposta lo zero di qualche decimo di grado.

| Lettura | Angolo (gradi) |
|---|---|
| prima | 179,8 |
| seconda | 180,1 |
| terza | 179,9 |
| media | 179,93 |
| scarto tipo | 0,15 |

Lo scarto tipo delle tre letture dà l'incertezza dello zero, e da lì l'incertezza di ogni rotazione misurata.

## La verifica con uno standard {#standard}

Il secondo passo è una sostanza di rotazione nota.

Si prepara una soluzione di saccarosio con dieci grammi in cento millilitri, cioè $c = 0{,}100$ grammi per millilitro, si misura, e si confronta con il valore atteso:

$$\alpha_{\text{atteso}} = [\alpha] \, l \, c = 66{,}5 \times 1{,}00 \times 0{,}100 = 6{,}65^\circ .$$

La misura del gruppo di Ferreira ha dato 186,4 gradi, da cui

$$\alpha = 186{,}4 - 179{,}93 = 6{,}47^\circ ,$$

cioè una rotazione specifica di 64,7 gradi invece di 66,5, uno scarto del 2,7 per cento.

Lo scarto si spiega quasi tutto con l'incertezza dello zero: 0,15 gradi su 6,47 valgono il 2,3 per cento. La concentrazione pesa meno: dieci grammi pesati con una bilancia a 0,05 grammi di sensibilità danno lo 0,5 per cento, e il volume di cento millilitri misurato con un matraccio di classe A ne aggiunge lo 0,1. La temperatura conta ancora meno, perché la rotazione del saccarosio cambia di circa lo 0,02 per cento per grado.

## La misura di un campione {#campione}

Il terzo passo è la sostanza sconosciuta.

Il gruppo ha misurato una soluzione di L-alanina a 0,0500 grammi per millilitro in acido cloridrico diluito, ottenendo in media 180,66 gradi.

$$\alpha = 180{,}66 - 179{,}93 = 0{,}73^\circ$$

$$[\alpha] = \frac{0{,}73}{1{,}00 \times 0{,}0500} = 14{,}6^\circ$$

Il valore di riferimento per la L-alanina in acido cloridrico vale più 14,5 gradi, quindi l'accordo è entro lo 0,7 per cento.

Il segno positivo dice che la sostanza è destrogira pur portando la lettera L, e il modulo ricorda che i due fatti sono indipendenti: il nome viene dal confronto con la gliceraldeide, il segno dalla misura.

## Che cosa lo strumento da banco non può fare {#limite}

L'incertezza dello zero, 0,15 gradi, fissa il limite.

Per una sostanza con rotazione specifica di 15 gradi e concentrazione di 0,05 grammi per millilitro, la rotazione della forma pura vale 0,75 gradi, quindi l'eccesso minimo misurabile è

$$ee_{\min} = \frac{0{,}15}{0{,}75} = 0{,}20 = 20 \ \% .$$

Un eccesso del venti per cento è il minimo che questo strumento distingua, e gli eccessi interessanti stanno sotto.

Ferreira usa questo conto per chiudere l'esercitazione, perché spiega perché il laboratorio spenda in cromatografia invece di comprare un polarimetro migliore: la sensibilità della polarimetria cresce come la radice del numero di letture, quindi guadagnare due ordini di grandezza richiederebbe diecimila letture per punto.

## Il controllo che tutti saltano {#controllo}

C'è un errore che l'esercitazione è costruita per far commettere.

Molti gruppi misurano lo zero una volta sola, all'inizio della sessione, e proseguono per due ore.

La lampada al sodio si scalda, il bagno termostatico oscilla, il tubo viene tolto e rimesso: lo zero si sposta.

Il gruppo di quest'anno ha misurato lo zero a intervalli di venti minuti per due ore.

| Minuti dall'accensione | Zero (gradi) |
|---|---|
| 0 | 179,9 |
| 20 | 180,2 |
| 40 | 180,4 |
| 60 | 180,5 |
| 80 | 180,5 |
| 100 | 180,6 |
| 120 | 180,5 |

Lo zero si sposta di 0,6 gradi nella prima ora e poi si stabilizza, quindi una misura fatta al minuto venti usando lo zero del minuto zero sbaglia di 0,3 gradi, il doppio dell'incertezza statistica.

La regola che ne è uscita, e che vale per lo strumento buono quanto per quello da banco, impone di accendere la lampada un'ora prima e di rimisurare lo zero ogni cinque campioni.

## La dipendenza dalla temperatura {#temperatura}

La rotazione specifica cambia con la temperatura, e il bagno termostatico serve a tenerla ferma.

Per il saccarosio il coefficiente vale circa meno 0,02 per cento per grado, quindi uno scostamento di cinque gradi produce un errore dello 0,1 per cento, trascurabile.

Per altre sostanze il coefficiente è molto maggiore.

| Sostanza | Variazione per grado (%) | Errore per 5 °C (%) |
|---|---|---|
| saccarosio | −0,02 | 0,1 |
| acido tartarico | −0,25 | 1,3 |
| canfora | −0,09 | 0,5 |
| nicotina | −0,13 | 0,7 |

La seconda riga spiega perché le misure di Pasteur sull'acido tartarico richiedessero cura: un errore di dieci gradi avrebbe prodotto il due e mezzo per cento di scarto.

La ragione fisica della dipendenza sta nelle conformazioni: al crescere della temperatura la molecola popola conformazioni diverse, con contributi diversi alla rotazione, quindi il valore medio cambia.

Nelle sostanze rigide, come la canfora, la dipendenza è minore; in quelle flessibili, come l'acido tartarico con i suoi due gruppi idrossilici liberi di ruotare, è maggiore.

## L'esercitazione con il campione incognito {#incognito}

La parte finale dell'esercitazione consegna a ciascun gruppo un campione senza etichetta, da identificare fra quattro possibilità.

| Candidato | [α] atteso (gradi) | Massa molare (g/mol) |
|---|---|---|
| saccarosio | +66,5 | 342,3 |
| D-glucosio | +52,7 | 180,2 |
| D-alanina | −14,5 | 89,1 |
| acido L-tartarico | +12,0 | 150,1 |

La procedura richiede tre passaggi.

**Primo passaggio.** Si pesa una quantità nota, si scioglie in un volume noto, si misura la rotazione e si ricava la rotazione specifica.

**Secondo passaggio.** Si confronta il valore con i quattro candidati, tenendo conto dell'incertezza. Il segno separa subito la D-alanina dagli altri tre.

**Terzo passaggio.** Se due candidati restano compatibili, si ripete la misura a una concentrazione diversa, perché un errore di concentrazione sposta il valore e una ripetizione indipendente lo rivela.

Il gruppo della settima stagione ha ottenuto più 51,9 gradi, compatibile con il D-glucosio entro l'1,5 per cento e incompatibile con le altre tre sostanze.

Il controllo finale, suggerito da Ferreira, è la mutarotazione: una soluzione fresca di D-glucosio mostra una rotazione che cambia nel tempo, da più 112 gradi iniziali al valore di equilibrio di più 52,7, perché le due forme ad anello si interconvertono. Nessuno degli altri tre candidati mostra questo comportamento, quindi la verifica è decisiva.

## Domande {#esercizi}

::: esercizio Rotazione specifica dal dato [base]
Un campione dà una lettura di 183,4 gradi con zero a 179,9, in un tubo da 1 decimetro con concentrazione 0,0800 grammi per millilitro. Quanto vale la rotazione specifica?
>>> soluzione
$\alpha = 183{,}4 - 179{,}9 = 3{,}5$ gradi, quindi $[\alpha] = 3{,}5/(1{,}00 \times 0{,}0800) = 43{,}8$ gradi.
:::

::: esercizio Lo zero che scivola [medio]
Un gruppo misura lo zero all'accensione e poi otto campioni nell'ora seguente. Usando i dati della tabella, quale errore sistematico medio introduce sulla rotazione?
>>> soluzione
Lo zero cresce da 179,9 a 180,5 nell'ora, quindi lo scostamento medio nel periodo vale circa 0,35 gradi. Tutte le rotazioni risultano sistematicamente maggiori di quella quantità, un errore che non si riduce ripetendo le letture, perché è sistematico invece che casuale.
:::

::: esercizio Il peso della concentrazione [avanzato]
Nel confronto con lo standard, lo scarto osservato è del 2,7 per cento. Verificare se l'incertezza sulla concentrazione lo giustifica, assumendo 0,05 grammi di incertezza sulla pesata di 10 grammi e 0,10 millilitri su 100.
>>> soluzione
L'incertezza relativa sulla massa vale $0{,}05/10 = 0{,}5$ per cento, quella sul volume $0{,}10/100 = 0{,}1$ per cento. Sommate in quadratura danno 0,51 per cento sulla concentrazione, quindi 0,51 per cento sulla rotazione specifica. Lo scarto del 2,7 per cento va perciò attribuito quasi tutto allo zero, la cui incertezza di 0,15 gradi su 6,47 vale il 2,3 per cento.
:::
