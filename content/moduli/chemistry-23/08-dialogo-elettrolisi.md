---
id: m08
titolo: Dimensionare una cella elettrolitica
sottotitolo: Un dialogo su corrente, tensione e rese
tipo: dialogo
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: elettrolisi; leggi di Faraday; costante di Faraday; sovratensione; forza elettromotrice; anodo; catodo
fonti: F. A. Lowenheim, Electroplating, McGraw-Hill, 1978, capitoli 1 e 5; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2ª edizione, Wiley, 2001, capitolo 1; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 20-8; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «L’elettrolisi»
---

## La richiesta {#richiesta}

**Beatrix.** L'officina chiede una linea di zincatura per i pezzi di ricambio. Vogliono trattare duecento pezzi al mese, con uno spessore di venticinque micrometri. Chiedono quanta corrente serve e quanto costa.

**Studente.** Si parte dalla massa?

**Beatrix.** Si parte sempre dalla massa. Quanta ne depositiamo?

**Studente.** Mi servono la superficie dei pezzi e la densità dello zinco.

**Beatrix.** Superficie media 0,18 metri quadrati per pezzo, densità 7,14 grammi per centimetro cubo.

**Studente.** Allora il volume per pezzo è $0{,}18 \times 25\times10^{-6} = 4{,}5\times10^{-6}$ metri cubi, cioè 4,5 centimetri cubi, che per 7,14 fa 32,1 grammi.

**Beatrix.** Per duecento pezzi?

**Studente.** 6,43 chilogrammi al mese.

## Dalla massa alla corrente {#corrente}

**Beatrix.** Adesso Faraday. Quanta carica?

**Studente.** Lo zinco si deposita come $\mathrm{Zn^{2+}} + 2\,\mathrm{e^-} \rightarrow \mathrm{Zn}$, quindi due elettroni, e la massa molare è 65,38. La carica è $Q = mnF/M = 6430 \times 2 \times 96\,485/65{,}38 = 1{,}90\times10^{7}$ coulomb.

**Beatrix.** In quanto tempo?

**Studente.** Se lavoriamo otto ore al giorno per venti giorni al mese, sono 576 000 secondi. La corrente è $1{,}90\times10^{7}/576\,000 = 33$ ampere.

**Beatrix.** Non basta. Qual è la resa di corrente della zincatura?

**Studente.** Non lo so.

**Beatrix.** In bagno acido, attorno al novantacinque per cento; in bagno alcalino al cianuro, che qui non usiamo, scende al settanta. Prendi novantacinque, quindi 35 ampere.

## La tensione {#tensione}

**Beatrix.** La corrente non basta per il costo. Serve la tensione.

**Studente.** La tensione minima è quella termodinamica, cioè la differenza fra i potenziali dei due elettrodi.

**Beatrix.** Che sono?

**Studente.** Al catodo si deposita lo zinco, meno 0,76 volt. All'anodo, se usiamo zinco solubile, si scioglie zinco, quindi la stessa semireazione: la tensione termodinamica è zero.

**Beatrix.** E allora la tensione reale?

**Studente.** Solo perdite.

**Beatrix.** Tre contributi. La caduta ohmica nell'elettrolita, che per la nostra geometria vale 0,9 volt a 35 ampere. Le sovratensioni ai due elettrodi, circa 0,25 volt ciascuna per lo zinco. La caduta sui contatti, 0,1 volt. In tutto 1,5 volt.

**Studente.** Quindi l'energia è $1{,}5 \times 35 \times 576\,000 = 3{,}0\times10^{7}$ joule al mese, cioè 8,4 kilowattora.

**Beatrix.** Per 6,43 chilogrammi di zinco. Fa 1,3 kilowattora per chilogrammo.

## Il confronto {#confronto}

**Studente.** È tanto o poco?

**Beatrix.** L'estrazione dello zinco dal minerale, per via elettrolitica, costa 3,3 kilowattora per chilogrammo, perché lì la tensione di cella vale 3,6 volt invece di 1,5: la reazione complessiva è una vera riduzione, con sviluppo di ossigeno all'anodo.

**Studente.** Quindi la zincatura costa meno dell'estrazione.

**Beatrix.** In energia sì. In materiale no, perché lo zinco che depositiamo è zinco estratto, quindi il costo complessivo è la somma. La zincatura aggiunge il 40 per cento al costo energetico dello zinco che consuma.

**Studente.** E il bagno? Si consuma?

**Beatrix.** Con anodo solubile, lo zinco che si deposita al catodo viene dall'anodo, quindi la concentrazione del bagno resta costante. Si consuma l'anodo, che è zinco, e si consumano gli additivi.

## Gli additivi {#additivi}

**Studente.** Quali additivi?

**Beatrix.** Due famiglie. I brillantanti, che modificano la crescita del deposito e lo rendono liscio invece che spugnoso. E i tamponi, perché al catodo si sviluppa un po' di idrogeno e il pH locale sale.

**Studente.** Tamponi, come nel pianeta precedente.

**Beatrix.** Gli stessi. Un bagno acido di zincatura lavora a pH 5,0 e usa acido borico come tampone, a 25 grammi al litro. Senza, il pH alla superficie del catodo sale a 7 o più e lo zinco precipita come idrossido, dando un deposito scuro e poroso.

**Studente.** Quindi la capacità tamponante serve localmente, allo strato sulla superficie, più che all'intero bagno.

**Beatrix.** Esatto. A pH 5 l'acido borico è lontano dal suo pKa, e nel bagno tampona poco; entra in funzione nello strato di poche decine di micrometri alla superficie, dove l'agitazione non arriva e il pH sale. Per questo la concentrazione è così alta.

## La decisione {#decisione}

**Beatrix.** Riassumi.

**Studente.** 35 ampere, 1,5 volt, 8,4 kilowattora al mese. Un raddrizzatore da 50 ampere e 5 volt basta con margine. Il bagno è solfato di zinco con acido borico a pH 5, anodi di zinco solubili, brillantanti.

**Beatrix.** E che cosa manca?

**Studente.** Il controllo. Lo spessore va misurato.

**Beatrix.** Con che cosa?

**Studente.** Pesata, se i pezzi sono semplici. Altrimenti a induzione magnetica, che misura lo spessore di un rivestimento non magnetico su base magnetica.

**Beatrix.** Giusto. Scrivi la richiesta di acquisto per il raddrizzatore e lo spessimetro, e aggiungi una riga: il collaudo include la verifica del segno dei collegamenti.

## Domande {#esercizi}

::: esercizio Dalla massa alla carica [medio]
Quanta carica serve per depositare 6,43 chilogrammi di zinco, con $n = 2$ e massa molare 65,38?
>>> soluzione
$Q = mnF/M = 6430 \times 2 \times 96\,485/65{,}38 = 1{,}90\times10^{7}$ coulomb.
:::

::: esercizio La tensione termodinamica nulla [medio]
Perché la zincatura con anodo di zinco solubile ha tensione termodinamica zero?
>>> soluzione
Perché la stessa semireazione avviene nei due versi ai due elettrodi: lo zinco si scioglie all'anodo e si deposita al catodo. La reazione complessiva è un trasporto di metallo, e la sua energia di Gibbs è nulla.
:::

::: esercizio Il tampone locale [avanzato]
Perché un bagno di zincatura richiede un tampone a concentrazione elevata, 25 grammi al litro di acido borico?
>>> soluzione
Perché il consumo di ioni idrogeno è concentrato nello strato di diffusione alla superficie del catodo, spesso poche decine di micrometri, dove l'agitazione non rinnova la soluzione. Il tampone deve sostenere lì un carico locale molto maggiore di quello medio del bagno.
:::

::: esercizio Il confronto energetico [avanzato]
Perché la zincatura costa 1,3 kilowattora per chilogrammo e l'estrazione 3,3?
>>> soluzione
Perché nella zincatura la reazione complessiva è un trasporto di zinco fra due elettrodi, con tensione termodinamica nulla e 1,5 volt di sole perdite; nell'estrazione è una riduzione vera, con sviluppo di ossigeno all'anodo, e la tensione di cella vale 3,6 volt.
:::
