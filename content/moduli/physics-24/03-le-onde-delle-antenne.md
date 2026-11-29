---
id: m03
titolo: Le onde delle antenne
sottotitolo: Capitolo di campo alla stazione meteorologica sulla linea di costa, da cui un'antenna invia ogni dieci minuti i dati alla colonia, sulla corrente di spostamento che Maxwell aggiunse alla legge di Ampère, sulle quattro equazioni del campo, sulle onde elettromagnetiche che ne discendono, sull'energia che trasportano e sulla loro polarizzazione
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:stazione
concetti: corrente di spostamento; equazioni di Maxwell; onde elettromagnetiche; energia e vettore di Poynting; polarizzazione; sorgenti del campo e legge di Ampère
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafi «Induzione ed equazioni di Maxwell» e «Onde elettromagnetiche, energia e quantità di moto»
---
## L'antenna sulla scogliera {#antenna}

La stazione meteorologica Tensol sta su una scogliera a nord del porto, esposta ai venti che portano le tempeste dal mare. Ogni dieci minuti il suo trasmettitore invia alla colonia la pressione, la temperatura e la velocità del vento con una potenza di cinque watt, attraverso un'antenna fatta di due aste di metallo allineate in verticale, lunga in tutto un metro. Thandiwe Mokoena ci porta Tommaso Rizzi per sostituire un connettore corroso dalla salsedine, e lui le chiede come faccia un segnale a viaggiare dieci chilometri nell'aria senza fili. La risposta, gli dice lei, la trovò James Clerk Maxwell, quando si accorse che la legge di Ampère, nella forma che conosceva, era incompleta.

## Il problema del condensatore {#problema}

La legge di Ampère dice che la circuitazione del campo magnetico lungo un percorso chiuso è proporzionale alla corrente che attraversa una qualunque superficie appoggiata a quel percorso. Si pensi a un condensatore che si carica. Un percorso circolare intorno al filo che porta corrente all'armatura può essere il bordo di due superfici diverse: un disco piatto, attraversato dal filo e quindi dalla corrente $I$, oppure una superficie a forma di sacco che passa fra le armature senza toccare il filo, dove nessuna carica attraversa lo spazio vuoto. Per la prima superficie la legge di Ampère dà $\mu_0 I$, per la seconda zero. Lo stesso percorso non può avere due circuitazioni.

## La corrente di spostamento {#spostamento}

Maxwell notò che fra le armature, mentre il condensatore si carica, cambia il campo elettrico. Con la legge di Gauss il flusso del campo elettrico attraverso la superficie a sacco è $Q/\varepsilon_0$, e la sua derivata nel tempo è $I/\varepsilon_0$. Se alla corrente delle cariche si aggiunge il termine

$$I_s = \varepsilon_0\,\frac{\mathrm{d}\Phi_E}{\mathrm{d}t},$$

detto corrente di spostamento, le due superfici danno lo stesso risultato: attraverso il disco passa la corrente del filo, attraverso il sacco una corrente di spostamento uguale. La legge corretta, di Ampère e Maxwell, è

$$\oint \vec B \cdot \mathrm{d}\vec l = \mu_0 I + \mu_0\varepsilon_0\,\frac{\mathrm{d}\Phi_E}{\mathrm{d}t}.$$

La correzione è anche ciò che serve per rispettare la conservazione della carica: senza di essa, in forma locale, la legge di Ampère imporrebbe che la carica non cambi mai in nessun punto. Il significato fisico è profondo. Come un campo magnetico che cambia produce un campo elettrico, secondo Faraday, così un campo elettrico che cambia produce un campo magnetico, anche dove non ci sono cariche in moto.

## Le quattro equazioni {#maxwell}

Con questa aggiunta, nel 1865, Maxwell riunì tutte le leggi dell'elettricità e del magnetismo in quattro equazioni, che qui si scrivono in forma integrale e a parole.

La legge di Gauss per il campo elettrico: il flusso di $\vec E$ attraverso una superficie chiusa è la carica racchiusa divisa per $\varepsilon_0$. Le cariche sono le sorgenti e i pozzi del campo elettrico.

La legge di Gauss per il campo magnetico: il flusso di $\vec B$ attraverso una superficie chiusa è nullo. Le linee del campo magnetico si chiudono sempre su se stesse.

La legge di Faraday: la circuitazione di $\vec E$ lungo un percorso chiuso è l'opposto della rapidità di variazione del flusso magnetico concatenato.

La legge di Ampère e Maxwell: la circuitazione di $\vec B$ è $\mu_0$ per la corrente concatenata, più $\mu_0\varepsilon_0$ per la rapidità di variazione del flusso elettrico.

Insieme alla forza di Lorentz, che dice come i campi agiscono sulle cariche, le [equazioni di Maxwell](unit:physics-24#s-7-6) contengono tutto l'elettromagnetismo classico, dalla bussola al trasformatore.

## Le onde {#onde}

Le due leggi di Faraday e di Ampère e Maxwell si alimentano a vicenda. Un campo elettrico che cambia produce un campo magnetico che cambia, il quale produce a sua volta un campo elettrico che cambia, e il disturbo si propaga nello spazio vuoto come un'onda. Combinando le equazioni si ottiene un'equazione delle onde, e la velocità dell'onda risulta

$$c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} \approx 3{,}00 \times 10^8\ \text{m/s}.$$

Maxwell calcolò quel numero con le misure elettriche e magnetiche del suo tempo e trovò che coincideva con la velocità della luce misurata in laboratorio. Ne concluse che la luce è un'onda elettromagnetica. Vent'anni dopo, fra il 1886 e il 1888, Heinrich Hertz produsse e rivelò onde elettromagnetiche con scintille fra due sfere metalliche, e ne misurò la lunghezza d'onda: le onde radio di Tommaso sono le loro discendenti.

In un'onda piana nel vuoto il campo elettrico e il campo magnetico sono perpendicolari fra loro e alla direzione di propagazione: l'onda è trasversale. I loro moduli stanno nel rapporto $E = cB$, e oscillano in fase. Lunghezza d'onda e frequenza sono legate da $\lambda f = c$. L'antenna della stazione trasmette a 150 MHz, con una lunghezza d'onda di due metri, e le sue due aste, lunghe in tutto metà dell'onda, sono quella che si chiama un dipolo a mezz'onda. La luce visibile ha lunghezze d'onda fra circa 380 e 750 nanometri, i raggi X meno di un nanometro: sono tutte onde dello stesso tipo, distinte dalla frequenza.

## Come irradia un'antenna {#irraggiamento}

Le onde nascono dalle cariche accelerate. Nell'antenna della stazione il trasmettitore spinge gli elettroni avanti e indietro lungo le aste centocinquanta milioni di volte al secondo, e ogni elettrone che oscilla emette onde. Una carica ferma ha un campo elettrico che resta attaccato a lei; una carica che si muove a velocità costante trascina con sé il suo campo; una carica che accelera lascia invece dietro di sé un disturbo che si stacca e viaggia per conto suo alla velocità della luce.

Un dipolo che oscilla non irradia in modo uguale in tutte le direzioni. Lungo il suo asse l'emissione è nulla, perché da lì le cariche si vedono muovere soltanto avanti e indietro lungo la linea di vista; perpendicolarmente all'asse è massima. L'antenna verticale della stazione irradia quindi soprattutto verso l'orizzonte, dove si trova la colonia, e quasi niente verso l'alto. La potenza irradiata da un dipolo piccolo rispetto alla lunghezza d'onda cresce inoltre con la quarta potenza della frequenza: raddoppiando la frequenza, a parità d'ampiezza dell'oscillazione, si irradia sedici volte di più. Lo stesso fatto, applicato agli elettroni delle molecole dell'aria che oscillano sotto la luce della stella, spiega perché il cielo diffonda molto più la luce blu di quella rossa.

::: esercizio Il cielo blu [medio]
Di quanto è più intensa la diffusione della luce violetta a 400 nm rispetto a quella rossa a 700 nm, se cresce con la quarta potenza della frequenza?
>>> soluzione
Il rapporto delle frequenze è $700/400 = 1{,}75$, e $1{,}75^4 \approx 9{,}4$: la luce violetta è diffusa circa nove volte di più.
:::

## L'energia dell'onda {#poynting}

Un'onda elettromagnetica trasporta energia. In ogni punto dello spazio la densità d'energia è la somma di quella elettrica e di quella magnetica,

$$u = \frac12\varepsilon_0E^2 + \frac{B^2}{2\mu_0},$$

e nell'onda le due parti sono uguali. L'energia scorre nella direzione di propagazione, e il flusso d'energia per unità di superficie è dato dal vettore di Poynting

$$\vec S = \frac{1}{\mu_0}\,\vec E \times \vec B,$$

perpendicolare a entrambi i campi. Mediata nel tempo, l'intensità di un'onda con ampiezza del campo elettrico $E_0$ vale $I = \frac12 c\varepsilon_0E_0^2$.

Se il trasmettitore della stazione irradiasse i suoi cinque watt in modo uguale in tutte le direzioni, a dieci chilometri l'energia sarebbe distribuita su una sfera di area $4\pi r^2$, e l'intensità sarebbe circa $4 \times 10^{-9}$ W/m². Il campo elettrico corrispondente ha un'ampiezza di meno di due millivolt al metro, e il campo magnetico di qualche millesimo di miliardesimo di tesla: valori piccolissimi, che un buon ricevitore rivela senza difficoltà. Un'onda trasporta anche quantità di moto, e un'onda assorbita esercita una pressione pari all'intensità divisa per $c$.

## La polarizzazione {#polarizzazione}

Il campo elettrico dell'onda emessa da un dipolo oscilla nel piano che contiene l'antenna: l'antenna verticale della stazione emette onde con il campo elettrico verticale. L'onda è polarizzata linearmente, e la direzione del campo elettrico è la sua polarizzazione. L'antenna ricevente della colonia, per raccogliere il segnale al meglio, deve essere anch'essa verticale: se fosse orizzontale, il campo elettrico dell'onda non spingerebbe gli elettroni lungo le sue aste, e il segnale crollerebbe. La luce delle lampade e della stella è invece fatta di onde emesse da miliardi di atomi indipendenti, con polarizzazioni casuali: è luce non polarizzata, che può però polarizzarsi riflettendosi su una superficie o diffondendosi nell'aria, come mostrerà il golfo.

## Le onde di {{colonia}} {#colonia}

Le antenne ramificate della colonia, cresciute come alberi sulle colline intorno al porto, sono il punto d'arrivo di tutte queste leggi. Ricevono i dati delle stazioni meteorologiche, i messaggi delle barche in mare e i segnali delle navette in orbita, ciascuno su una sua frequenza, e i circuiti risonanti dei ricevitori scelgono quella giusta fra tutte le onde che le attraversano nello stesso istante. Le onde più lunghe, di centinaia di metri, si piegano intorno alle colline e seguono la curvatura del pianeta; quelle di pochi metri, come le onde della stazione Tensol, viaggiano quasi in linea retta, e per questo le antenne stanno sulle alture. Le onde più corte, di centimetri, portano molti più dati, ma la pioggia delle tempeste ne assorbe una parte: nelle notti di burrasca i collegamenti con le navette si fanno più lenti.

## Riassunto {#riassunto}

Per rendere coerente la legge di Ampère con la conservazione della carica, Maxwell vi aggiunse la corrente di spostamento, $\varepsilon_0\,\mathrm{d}\Phi_E/\mathrm{d}t$: un campo elettrico variabile produce un campo magnetico. Le quattro equazioni di Maxwell, con la forza di Lorentz, descrivono tutto l'elettromagnetismo classico. Le leggi di Faraday e di Ampère e Maxwell insieme prevedono onde elettromagnetiche trasversali che viaggiano nel vuoto alla velocità $1/\sqrt{\mu_0\varepsilon_0}$, la velocità della luce, con $E = cB$. Le onde trasportano energia, con il flusso dato dal vettore di Poynting, e quantità di moto. La direzione del campo elettrico definisce la polarizzazione dell'onda.

## Domande di controllo {#controllo}

::: esercizio La lunghezza d'onda [base]
Quale lunghezza d'onda ha un'onda radio a 98 MHz, e quale lunghezza dovrebbe avere un dipolo a mezz'onda per riceverla?
>>> soluzione
$\lambda = 3{,}0 \times 10^8/9{,}8 \times 10^7 \approx 3{,}1$ m; il dipolo dovrebbe essere lungo circa 1,5 m.
:::

::: esercizio Il campo magnetico dell'onda [base]
In un'onda il campo elettrico ha un'ampiezza di 30 V/m. Quanto vale l'ampiezza del campo magnetico?
>>> soluzione
$B = E/c = 30/3{,}0 \times 10^8 = 1{,}0 \times 10^{-7}$ T.
:::

::: esercizio La corrente di spostamento [medio]
Un condensatore viene caricato da una corrente costante di 2,0 mA. Quanto vale la corrente di spostamento fra le armature?
>>> soluzione
Anch'essa 2,0 mA: il flusso elettrico fra le armature cresce come $Q/\varepsilon_0$, e $\varepsilon_0\,\mathrm{d}\Phi_E/\mathrm{d}t = \mathrm{d}Q/\mathrm{d}t = I$.
:::

::: esercizio L'intensità e il campo [avanzato]
Quale ampiezza del campo elettrico ha un'onda con un'intensità di 1,0 W/m²?
>>> soluzione
$E_0 = \sqrt{2I/c\varepsilon_0} = \sqrt{2/(3{,}0 \times 10^8 \cdot 8{,}85 \times 10^{-12})} \approx 27$ V/m.
:::
