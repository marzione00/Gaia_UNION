---
id: m12
titolo: Otto galassie e una retta
sottotitolo: Lavoro sui dati presso la sonda scesa con il paracadute, la cui discesa fu seguita dalla colonia con l'effetto Doppler, per ricavare la costante di Hubble da una tabella di otto galassie e capire perché la media dei rapporti e la retta dei minimi quadrati danno risultati diversi
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: espansione e legge di Hubble-Lemaître; spostamento verso il rosso cosmologico
fonti: Libro della galassia, capitolo «Particelle, espansione e Big Bang», paragrafo «L'espansione dell'universo»; per una misura storica con le cefeidi, W. L. Freedman e collaboratori, Astrophysical Journal 553, 47, 2001; la tabella delle galassie è illustrativa, costruita per l'esercizio
c-dp: 8/2.998e8*2.3e9
c-hf: (3.5*380+7*420+10.5*820+16*1050+25*1890+40*2700+70*4960+100*6950)/(3.5^2+7^2+10.5^2+16^2+25^2+40^2+70^2+100^2)
c-hm: (380/3.5+420/7+820/10.5+1050/16+1890/25+2700/40+4960/70+6950/100)/8
c-th: 977.8/hf
c-lp: 100*3.2616*365.25/year
---
## La discesa seguita da lontano {#discesa}

La Bolis Verora fu lanciata da {{colonia}} per studiare l'atmosfera. Ventitré anni fa perse il contatto e scese con il paracadute, misurando pressione e temperatura fino al suolo, dove registrò {{pBar|2}} bar e 19 °C. Teodolinda Sanseverino vi porta Mirko Bellotti e Kesaru con due fogli. Il primo è un estratto del registro della discesa. La colonia seguiva la sonda ascoltando la sua portante radio, e la frequenza ricevuta era leggermente più bassa di quella trasmessa, perché la sonda si allontanava dall'antenna mentre scendeva. Con una portante di 2,3 gigahertz e una velocità di allontanamento lungo la linea di vista di 8 metri al secondo, lo spostamento è di circa {{dp|0}} hertz: misurandolo si conosceva la velocità di discesa.

Il secondo foglio contiene una tabella di galassie. Teodolinda spiega che la stessa idea, applicata alla luce, dà la velocità con cui una galassia si allontana. Per la sonda serviva una sola misura; per l'universo occorre combinare molte galassie, ciascuna con il suo errore.

## I dati {#tabella}

La tabella è illustrativa: i valori sono costruiti per l'esercizio, con distanze e velocità simili a quelle di galassie reali. Le distanze vengono dalle cefeidi o da altri indicatori, con un'incertezza di circa il dieci per cento; le velocità vengono dallo spostamento verso il rosso, con un errore di misura piccolo.

| Galassia | Distanza (Mpc) | Velocità (km/s) | Rapporto $v/d$ |
|---|---|---|---|
| A | 3,5 | 380 | 108,6 |
| B | 7,0 | 420 | 60,0 |
| C | 10,5 | 820 | 78,1 |
| D | 16 | 1050 | 65,6 |
| E | 25 | 1890 | 75,6 |
| F | 40 | 2700 | 67,5 |
| G | 70 | 4960 | 70,9 |
| H | 100 | 6950 | 69,5 |

## Primo tentativo: la media dei rapporti {#media}

Mirko calcola il rapporto fra velocità e distanza per ogni galassia, e ne fa la media: circa {{hm|1}} chilometri al secondo per megaparsec. Teodolinda gli chiede di guardare la colonna dei rapporti. Le prime quattro galassie danno valori sparsi fra 60 e 109; le ultime quattro restano fra 67 e 76. La galassia A, la più vicina, pesa nella media quanto la galassia H, cento megaparsec più lontana, eppure il suo rapporto è il meno affidabile.

La ragione è il moto proprio. Ogni galassia, oltre a seguire l'espansione, si muove sotto l'attrazione delle vicine con velocità di qualche centinaio di chilometri al secondo. Per la galassia A, a 3,5 megaparsec, l'espansione vale circa 245 chilometri al secondo, e un moto proprio di 135 chilometri al secondo ne sposta il rapporto di più del cinquanta per cento. Per la galassia H lo stesso moto proprio sposterebbe il rapporto di meno del due per cento.

## Secondo tentativo: la retta per l'origine {#retta}

La legge di Hubble-Lemaître dice $v=H_0d$: una retta che passa per l'origine. Il metodo dei minimi quadrati sceglie la pendenza che rende minima la somma dei quadrati degli scarti fra le velocità misurate e quelle previste:
$$S(H)=\sum_i\left(v_i-Hd_i\right)^2 .$$
Derivando rispetto a $H$ e ponendo la derivata uguale a zero si ottiene
$$H_0=\frac{\sum_i v_id_i}{\sum_i d_i^2}.$$
In questa formula ogni galassia conta in proporzione al quadrato della sua distanza, e le galassie lontane, dove il moto proprio pesa poco, decidono il risultato. Con i dati della tabella si ottiene {{hf|1}} chilometri al secondo per megaparsec.

Kesaru nota che le due stime differiscono di quasi cinque unità, e chiede quale sia giusta. Teodolinda risponde che la seconda tratta meglio un errore che ha sempre la stessa grandezza in velocità; la prima darebbe un risultato equivalente soltanto se tutte le galassie avessero lo stesso errore relativo. Scegliere il metodo significa dichiarare che cosa si sa degli errori.

## Gli scarti {#scarti}

Gli scarti $v_i-H_0d_i$ dicono se il modello regge. Con {{hf|1}} km/s/Mpc gli scarti valgono, nell'ordine, circa +135, −69, +86, −69, +142, −96, +66 e −41 chilometri al secondo. Sono positivi e negativi senza un ordine evidente, e la loro grandezza tipica, un centinaio di chilometri al secondo, è quella attesa per i moti propri. Se gli scarti crescessero sistematicamente con la distanza, la retta sarebbe il modello sbagliato: a distanze molto maggiori, di migliaia di megaparsec, la relazione fra distanza e spostamento verso il rosso si curva, e la sua forma dipende dalla storia dell'espansione.

Un altro errore riguarda le distanze. Se la scala delle cefeidi fosse tarata male del dieci per cento, tutte le distanze sarebbero sbagliate nello stesso verso, e la costante di Hubble cambierebbe del dieci per cento senza che gli scarti lo rivelino. Nessun numero di galassie in più corregge un errore di questo tipo. È lo stesso genere di errore che negli anni Cinquanta portò a correggere di un fattore grande le prime stime, e che oggi si cerca nella tensione fra le misure locali e quelle della radiazione di fondo.

## Da dove vengono le distanze {#scala}

Kesaru chiede come si conoscano le distanze della tabella. Teodolinda descrive una scala a più gradini. Il primo è la parallasse: osservando una stella vicina da due punti opposti dell'orbita del pianeta, la sua posizione apparente sul fondo del cielo cambia, e dall'angolo si ricava la distanza con la sola geometria. Il satellite Gaia ha misurato così le distanze di più di un miliardo di stelle della nostra galassia.

Il secondo gradino sono le cefeidi, stelle che pulsano con un periodo legato alla loro luminosità. Henrietta Leavitt scoprì la relazione nel 1912, studiando le cefeidi della Piccola Nube di Magellano; tarata con le parallassi delle cefeidi vicine, permette di ricavare la luminosità di una cefeide lontana dal suo periodo, e dalla luminosità apparente la distanza. Il terzo gradino sono le supernove di tipo Ia, abbastanza luminose da essere viste a centinaia di megaparsec, la cui luminosità si tara nelle galassie dove sono state misurate anche le cefeidi. Ogni gradino eredita gli errori dei precedenti, e per questo un errore di taratura nel primo gradino si propaga a tutta la tabella.

## Che cosa si ricava {#tempo}

L'inverso della costante di Hubble ha le dimensioni di un tempo. Con {{hf|1}} km/s/Mpc vale circa {{th|1}} miliardi di anni: è il tempo che le galassie avrebbero impiegato a raggiungere le distanze attuali se si fossero sempre allontanate alla velocità di oggi. L'età dell'universo calcolata con il modello cosmologico completo, che tiene conto del rallentamento dovuto alla materia e dell'accelerazione dovuta all'energia oscura, è di circa 13,8 miliardi di anni, molto vicina per una coincidenza della storia cosmica.

La luce della galassia H, a cento megaparsec, è partita circa 326 milioni di anni fa, cioè circa {{lp|0}} milioni di anni del pianeta. Mirko osserva che la sonda e le galassie raccontano la stessa cosa con scale diverse: una frequenza spostata misura una velocità, e la velocità, combinata con una distanza, misura una storia.

## Domande di controllo {#controllo}

::: esercizio La portante della sonda [base]
La sonda trasmetteva a 2,3 gigahertz e scendeva allontanandosi dall'antenna a 8 metri al secondo. Di quanto era spostata la frequenza ricevuta? Usa $\Delta f=f\,v/c$.
>>> soluzione
$\Delta f=2{,}3\times10^{9}\times8/(3{,}0\times10^{8})\approx{{dp|0}}$ hertz, verso le frequenze più basse.
:::

::: esercizio Il peso della galassia A [medio]
Ripeti la media dei rapporti escludendo la galassia A. Che cosa cambia, e perché?
>>> soluzione
La media dei sette rapporti restanti è circa 69,6 km/s/Mpc, molto vicina al risultato dei minimi quadrati. La galassia A è la più vicina, e il suo moto proprio altera il rapporto più di ogni altra.
:::

::: esercizio Il tempo di Hubble [medio]
Un megaparsec vale $3{,}086\times10^{19}$ chilometri. Calcola $1/H_0$ in anni per $H_0={{hf|1}}$ km/s/Mpc.
>>> soluzione
$1/H_0=3{,}086\times10^{19}/{{hf|1}}$ secondi, cioè circa $4{,}4\times10^{17}$ secondi, pari a circa {{th|1}} miliardi di anni.
:::
