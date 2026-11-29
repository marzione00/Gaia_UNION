---
id: m08
titolo: L'energia che doveva conservarsi
sottotitolo: La ricostruzione sbagliata di un tamponamento fra due rover, in cui un tecnico usò l'energia cinetica dove serviva la quantità di moto, ripresa accanto al relitto rimasto all'incrocio
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: urti completamente anelastici; conservazione della quantità di moto; energia cinetica negli urti; quantità di moto
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; rapporto del porto di {{colonia}} sull'incidente dell'incrocio, ricostruzione di fantasia
c-vd: sqrt(2*0.5*g*6)
c-vk: sqrt(2*0.5*g*6)*sqrt(3500/2000)
c-vp: sqrt(2*0.5*g*6)*3500/2000
c-vkk: sqrt(2*0.5*g*6)*sqrt(3500/2000)*3.6
c-vpk: sqrt(2*0.5*g*6)*3500/2000*3.6
c-kp: 0.5*2000*(sqrt(2*0.5*g*6)*3500/2000)^2/1000
c-kd: 0.5*3500*(sqrt(2*0.5*g*6))^2/1000
---
## L'incrocio {#incrocio}

All'incrocio fra la strada del porto e quella della miniera, il relitto di un rover da carico giace ancora sul ciglio, con il muso schiacciato contro il retro di un secondo rover, al quale è rimasto incastrato. Una sera di pioggia, il rover da carico, di 2000 chilogrammi, tamponò il secondo rover, di 1500 chilogrammi, fermo allo stop. I due veicoli, agganciati dall'urto, strisciarono insieme per sei metri sull'asfalto di pietra bagnata prima di fermarsi. Il limite di velocità sulla strada era di 40 chilometri all'ora, e la domanda dell'inchiesta era semplice: il rover da carico andava troppo forte?

## La ricostruzione del tecnico {#tecnico}

Il tecnico incaricato della perizia cominciò bene. Dalla lunghezza della strisciata ricavò la velocità dei due rover subito dopo l'urto. Durante la strisciata l'unica forza che compie lavoro è l'attrito, con un coefficiente di circa 0,5 fra le ruote bloccate e la pietra bagnata, e il teorema dell'energia cinetica dà una velocità dopo l'urto di $\sqrt{2\mu g d}$, circa {{vd|2}} m/s.

Poi il tecnico doveva risalire dalla velocità dopo l'urto a quella del rover da carico prima dell'urto. Scrisse che l'energia cinetica del rover da carico prima dell'urto era uguale all'energia cinetica dei due rover agganciati dopo l'urto, e ottenne una velocità di circa {{vk|1}} m/s, cioè circa {{vkk|0}} km/h. Il rover, concluse, rispettava il limite.

## Dove sta l'errore {#errore}

Il ragionamento ha una sua logica: l'energia si conserva, e sembra naturale scrivere che l'energia di prima è uguale all'energia di dopo. L'errore sta nel confondere l'energia totale con l'energia cinetica. In un tamponamento in cui i veicoli restano incastrati, una parte grande dell'energia cinetica si trasforma in deformazione delle lamiere, in calore e in rumore. L'energia totale si conserva, ma quella cinetica no, e il tecnico non aveva modo di misurare quanta ne fosse andata nelle lamiere.

La grandezza che si conserva nell'urto, indipendentemente da quanto i veicoli si deformino, è la quantità di moto. Durante il breve urto le forze esterne, l'attrito delle ruote e il peso, danno un impulso trascurabile rispetto alle enormi forze interne fra i due rover. La quantità di moto del rover da carico prima dell'urto è uguale a quella dei due rover agganciati subito dopo:

$$ m_A\, v_A = (m_A + m_B)\, v' \qquad\Rightarrow\qquad v_A = \frac{m_A + m_B}{m_A}\, v' . $$

Con le masse del rapporto, la velocità del rover da carico prima dell'urto risulta di circa {{vp|1}} m/s, cioè circa {{vpk|0}} km/h. Il rover andava ben oltre il limite.

## Quanto si è perso {#perso}

Il conto corretto permette di misurare l'energia trasformata nell'urto. Prima dell'urto, il rover da carico aveva un'energia cinetica di circa {{kp|0}} kJ. Subito dopo, i due rover agganciati ne avevano circa {{kd|0}} kJ. Più di un terzo dell'energia cinetica iniziale è andato nella deformazione dei due veicoli: è l'energia che ha schiacciato il muso del rover da carico e il retro del rover fermo. La frazione persa è proprio il rapporto fra la massa del rover fermo e la massa totale, come in ogni urto completamente anelastico contro un corpo fermo.

L'ipotesi del tecnico, la conservazione dell'energia cinetica, avrebbe significato un urto elastico: i due rover sarebbero rimbalzati senza deformarsi e senza restare uniti. Il relitto stesso, con i due rover incastrati, smentiva quell'ipotesi.

## Come riconoscere l'errore {#riconoscere}

L'errore si riconosce con una domanda da fare all'inizio di ogni problema d'urto: dopo l'urto i corpi si sono deformati o sono rimasti uniti? Se sì, l'energia cinetica non si conserva, e l'unica legge su cui contare è la conservazione della quantità di moto. L'energia cinetica serve prima e dopo l'urto, nelle fasi in cui agiscono forze di cui si conosce il lavoro, come l'attrito della strisciata; durante l'urto la legge è la quantità di moto.

La ricostruzione corretta, quindi, usa le due leggi in due fasi diverse: il teorema dell'energia cinetica per la strisciata dopo l'urto, la conservazione della quantità di moto per l'urto stesso. È il metodo che i periti degli incidenti stradali usano anche sulla Terra, completato da misure delle deformazioni dei veicoli.

## Perché l'errore resiste {#resiste}

L'errore del tecnico è frequente anche fra chi conosce bene la fisica, e Teodora Lungu, che ha rivisto la perizia, ne individua tre ragioni. La prima è la forza dell'abitudine: nei problemi di caduta, di piani inclinati e di molle, la conservazione dell'energia meccanica è lo strumento principale, e viene spontaneo usarla anche negli urti. La seconda è un equivoco sulla parola conservazione: si sente dire che l'energia si conserva sempre, ed è vero, ma l'energia che si conserva sempre è quella totale, mentre quella cinetica, che sola entra nel calcolo delle velocità, cambia ogni volta che qualcosa si deforma. La terza è la mancanza di un controllo: il tecnico avrebbe potuto calcolare la quantità di moto dei due rover con la velocità che aveva trovato, e accorgersi che quella dopo l'urto era più grande di quella prima, un risultato impossibile per un sistema isolato.

Il controllo è semplice e vale per ogni ricostruzione: con le velocità trovate, la quantità di moto deve essere la stessa prima e dopo l'urto, e l'energia cinetica dopo l'urto non deve superare quella prima. Il risultato del tecnico superava il primo controllo; quello corretto li supera entrambi.

## Esercizi {#esercizi}

::: esercizio Una strisciata più corta [base]
Se la strisciata fosse stata lunga 3 m invece di 6, quale velocità avrebbe avuto il rover da carico prima dell'urto?
>>> soluzione
La velocità dopo l'urto è proporzionale alla radice della strisciata: $v' \approx {{vd|2}}/\sqrt 2 \approx 5{,}93$ m/s. Prima dell'urto, $v_A = 1{,}75 \times 5{,}93 \approx 10{,}4$ m/s, circa 37 km/h, entro il limite.
:::

::: esercizio Il rover più pesante [medio]
Se il rover fermo avesse avuto una massa di 4000 kg, con la stessa strisciata di 6 m, quale velocità avrebbe avuto il rover da carico? Quale frazione dell'energia cinetica si sarebbe persa nell'urto?
>>> soluzione
$v_A = 6000/2000 \times {{vd|2}} \approx 25{,}2$ m/s. La frazione persa vale $4000/6000$, due terzi.
:::
