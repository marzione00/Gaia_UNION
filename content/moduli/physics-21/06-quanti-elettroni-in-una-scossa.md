---
id: m06
titolo: Quanti elettroni in una scossa
sottotitolo: Stima nella miniera, dove un nastro trasportatore di gomma si carica strofinando i rulli e un minatore prende la scossa toccando il telaio, della carica massima che una superficie può portare nell'aria del pianeta, degli elettroni coinvolti in una scossa, della frazione minuscola che rappresentano e della forza immane che produrrebbe uno squilibrio di appena l'uno per cento
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: carica elettrica e sua conservazione; quantizzazione della carica; legge di Coulomb; conduttori in equilibrio e schermatura; elettrizzazione per strofinio e per induzione
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafo «Carica elettrica, forza e campo»; R. P. Feynman, R. B. Leighton e M. Sands, «The Feynman Lectures on Physics», volume II, capitolo 1 (1964)
c-eb: 3*(pPa/101325)*(293/T)
c-sm: 8.854e-12*3e6*(pPa/101325)*(293/T)*1e6
c-ib: 8.854e-12*3e6*(pPa/101325)*(293/T)*1*2*1e6
c-ne: 1.5e-6/1.602e-19/1e12
c-nb: 70/(2*1.67e-27)/1e28
c-fr: 1.5e-6/(70/(2*1.67e-27)*1.602e-19)/1e-16
c-f1: 8.99e9*(0.01*70/(2*1.67e-27)*1.602e-19)^2/0.5^2/1e25
c-wp: M*g/1e25
c-we: 5.97e24*9.81/1e25
---
## Il nastro della miniera {#nastro}

La Fodina Solsol estrae un minerale di rame da una collina a monte del fiordo, a qualche chilometro da {{colonia}}. Il minerale frantumato scende verso la riva su un lungo nastro trasportatore di gomma, che scorre a due metri al secondo su rulli metallici. Un giorno un minatore, sfiorando il telaio del nastro, prende una scossa così forte da fargli cadere la torcia, e chiede ad Akosua Boateng di capire che cosa succede.

Akosua scende con Nicola Barbieri, e gli propone di fare una stima prima di toccare qualunque cosa. Il nastro di gomma, strofinando contro i rulli, si carica come una bacchetta strofinata con la lana; ma il nastro non si ferma mai, e la carica viene trasportata di continuo verso il basso. È lo stesso principio del generatore che Robert Van de Graaff costruì nel 1929 per produrre tensioni di milioni di volt.

## Quanta carica può portare il nastro {#massima}

La carica che una superficie può portare nell'aria ha un limite. Il campo appena fuori da una superficie carica vale circa $\sigma/\varepsilon_0$, e se supera una certa soglia strappa elettroni alle molecole dell'aria e la rende conduttrice: la carica in eccesso se ne va con scariche e scintille. Nell'aria terrestre a pressione atmosferica la soglia è di circa 3 milioni di volt per metro. Nell'aria del pianeta, più rarefatta, è più bassa; scalandola in proporzione alla densità del gas, Akosua stima circa {{eb|1}} milioni di volt per metro.

La densità di carica massima è allora $\sigma_\text{max} \approx \varepsilon_0 E_\text{max}$, circa {{sm|0}} microcoulomb per metro quadrato. Un nastro largo un metro, che scorre a due metri al secondo, può trasportare al massimo circa {{ib|0}} microcoulomb ogni secondo, una corrente di qualche decina di microampere. È poco come corrente, ma basta a caricare un telaio isolato fino a tensioni pericolose in pochi secondi.

## La scossa del minatore {#scossa}

Il minatore, con gli stivali isolanti, si è caricato per induzione stando vicino al nastro, o toccando parti cariche. Un corpo umano isolato da terra, carico al punto da far scoccare una scintilla di qualche millimetro, porta tipicamente una carica dell'ordine di un microcoulomb o poco più. Akosua prende 1,5 microcoulomb come valore di riferimento: sono circa {{ne|1}} × 10¹² elettroni che sono passati dalla mano al telaio in un istante.

Un numero grande, che però va confrontato con gli elettroni di un corpo umano. Un corpo di 70 chili è fatto per lo più d'acqua e di composti del carbonio, in cui c'è circa un elettrone per ogni due nucleoni. Il corpo contiene quindi circa {{nb|1}} × 10²⁸ elettroni. La scossa ne ha spostata una frazione di circa {{fr|1}} × 10⁻¹⁶. La materia è neutra con una precisione straordinaria, anche quando prende la scossa.

## L'uno per cento {#feynman}

Nicola chiede che cosa accadrebbe se lo squilibrio fosse più grande. Akosua gli racconta un esempio che il fisico Richard Feynman amava proporre ai suoi studenti. Immaginiamo due persone a mezzo metro l'una dall'altra, ognuna con l'uno per cento di elettroni in più rispetto ai protoni.

L'uno per cento degli elettroni di un corpo è una carica di circa $0{,}01 \times {{nb|1}} \times 10^{28} \times 1{,}6 \times 10^{-19} \approx 3 \times 10^{7}$ coulomb. Con la legge di Coulomb, la forza fra le due persone vale circa {{f1|1}} × 10²⁵ newton. È paragonabile al peso che avrebbe sulla superficie del pianeta un oggetto massiccio quanto l'intero pianeta, circa {{wp|1}} × 10²⁵ newton, e al peso della Terra intera sulla sua superficie, circa {{we|1}} × 10²⁵ newton.

L'esempio è assurdo, perché nessun corpo potrebbe mai portare una carica del genere: si disintegrerebbe molto prima. Ma mostra quanto sia potente la forza elettrica, e perché la materia resta neutra. Le cariche positive e negative si attraggono con una forza così grande che qualunque squilibrio apprezzabile si annulla all'istante, richiamando o espellendo elettroni.

## La macchina di Van de Graaff {#vandegraaff}

Nicola chiede ad Akosua come funzioni la macchina che porta il nome di Van de Graaff, se il nastro della miniera ne è una versione involontaria. Akosua la descrive. Un nastro di gomma corre fra due rulli, uno in basso e uno in alto, dentro una colonna isolante; in cima alla colonna c'è una grande sfera metallica cava. In basso, una fila di punte collegate a un generatore spruzza carica sul nastro, che la porta in alto; lì un'altra fila di punte, collegata all'interno della sfera, la raccoglie.

Il punto decisivo è che la carica viene consegnata all'interno della sfera. Per la legge di Gauss, la carica di un conduttore cavo si sposta tutta sulla superficie esterna, e l'interno resta privo di campo: il nastro può continuare a portare carica dentro la sfera anche quando questa è già fortemente carica, senza essere respinto. La carica cresce finché il campo sulla superficie esterna non raggiunge la rottura dell'aria, e allora la sfera comincia a perdere carica con scariche e bagliori.

Una sfera più grande sopporta più carica prima di raggiungere quel limite, perché a parità di carica il suo campo superficiale è più debole. Le grandi macchine di Van de Graaff degli anni Trenta, alte come un edificio, raggiungevano tensioni di qualche milione di volt e servirono per i primi esperimenti di fisica nucleare.

## Il rimedio {#rimedio}

Tornata al nastro, Akosua decide i rimedi. Il telaio del nastro va collegato a terra con un cavo di rame, in modo che la carica che riceve si scarichi subito invece di accumularsi. Sopra il nastro, dove esce dai rulli, va montata una fila di spazzole metalliche sottili collegate a terra: vicino alle loro punte il campo si concentra, l'aria diventa conduttrice in un volume minuscolo e la carica del nastro si disperde senza scintille. I minatori devono avere stivali leggermente conduttori, che li tengano collegati al suolo.

Nella miniera c'è un motivo in più per evitare le scintille: la polvere fine del minerale, sospesa nell'aria della galleria pressurizzata, può incendiarsi. Le scariche elettrostatiche sono una delle cause note delle esplosioni di polveri negli impianti industriali terrestri.

## Riassunto {#riassunto}

Un nastro trasportatore di gomma si carica strofinando i rulli e trasporta di continuo la sua carica. La carica di una superficie nell'aria è limitata dalla rottura dell'aria, che sul pianeta avviene intorno a {{eb|1}} milioni di volt per metro; la densità massima è di circa quattordici microcoulomb per metro quadrato. Una scossa coinvolge circa un microcoulomb, migliaia di miliardi di elettroni, ma una frazione di appena $10^{-16}$ degli elettroni di un corpo. Uno squilibrio dell'uno per cento fra due persone produrrebbe una forza paragonabile al peso di un pianeta: per questo la materia resta neutra. Il rimedio alle scosse è collegare a terra i conduttori e disperdere la carica con punte sottili.

## Domande di controllo {#controllo}

::: esercizio Gli elettroni della scintilla [base]
Una scintilla trasporta 0,3 µC. Quanti elettroni la attraversano?
>>> soluzione
$N = 0{,}3 \times 10^{-6}/1{,}602 \times 10^{-19} \approx 1{,}9 \times 10^{12}$.
:::

::: esercizio Il nastro più veloce [medio]
Se il nastro scorresse a 4 m/s invece che a 2, con la stessa densità di carica, come cambierebbe la carica trasportata ogni secondo?
>>> soluzione
Raddoppierebbe: la carica trasportata è il prodotto della densità di carica, della larghezza e della velocità.
:::

::: esercizio Il limite terrestre [medio]
Quale densità di carica massima può portare una superficie nell'aria terrestre, dove la rottura avviene intorno a 3 MV/m?
>>> soluzione
$\sigma_\text{max} = \varepsilon_0 E_\text{max} \approx 8{,}85 \times 10^{-12} \times 3 \times 10^6 \approx 27$ µC/m².
:::
