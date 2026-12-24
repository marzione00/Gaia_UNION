# Banca di biology-17 «Ossigeno, endosimbiosi e cellule complesse» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-17')
k = lambda *p: cerca(C, *p)
B = Banca('biology-17', 91, 'Biologia', 'base', 'Ossigeno, endosimbiosi e cellule complesse · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb17-fotosistemi',
    'la fotosintesi ossigenica',
    [k('fotosintesi ossigenica'), k('cianobatteri')],
    'base',
    70,
    [v('l', 400, 700, 10)],
    ['abs(l)'],
    '1',
    '0',
    'Un cianobatterio, illuminato da luce di \\({{l}}\\ \\mathrm{nm}\\), libera ossigeno. Da dove vengono gli elettroni che usa per ridurre l’anidride carbonica?',
    'I cianobatteri combinano due fotosistemi in serie: il fotosistema II ossida l’acqua liberando ossigeno, il fotosistema I porta gli elettroni a un’energia sufficiente a ridurre l’anidride carbonica. L’acqua è un donatore disponibile ovunque.',
    choices=[
        ('dall’acqua, ossidata dal fotosistema II', None),
        ('dall’idrogeno solforato', 'Quello è il donatore di alcuni batteri con un solo fotosistema.'),
        ('dall’ossigeno dell’aria', 'L’ossigeno è il prodotto.'),
        ('dal glucosio', 'Il glucosio è il prodotto della fissazione.'),
        ('dal ferro ferroso', 'Il ferro ferroso è il donatore di altri fototrofi anossigenici.'),
    ],
)

m(
    'pb17-cianobatteri',
    'cianobatteri',
    [k('cianobatteri')],
    'base',
    70,
    [v('d', 1, 20)],
    ['abs(d)'],
    '1',
    '0',
    'Un organismo verde-azzurro di \\({{d}}\\ \\mathrm{\\mu m}\\), chiamato un tempo alga azzurra, è privo di nucleo e produce ossigeno. Che cosa è?',
    'È un cianobatterio: un batterio, senza nucleo né organelli, capace di fotosintesi ossigenica. Tutto l’ossigeno dell’atmosfera viene da cianobatteri o da organismi che ne hanno ereditato i fotosistemi, come le piante con i loro cloroplasti.',
    choices=[
        ('un cianobatterio', None),
        ('un’alga eucariotica', 'Le alghe eucariotiche hanno un nucleo.'),
        ('un archeo metanogeno', 'I metanogeni producono metano, in assenza di ossigeno.'),
        ('un fungo', 'I funghi sono eucarioti eterotrofi.'),
        ('un mitocondrio libero', 'I mitocondri consumano ossigeno.'),
    ],
)

m(
    'pb17-goe',
    'la grande ossidazione',
    [k('grande ossidazione')],
    'media',
    80,
    [v('a', 2.5, 3.2, 0.02)],
    ['abs(a)'],
    '1',
    '0',
    'Sedimenti fluviali di \\({{a|2}}\\) miliardi di anni contengono granelli arrotondati di pirite e di uraninite. Che cosa indicano?',
    'Pirite e uraninite si ossidano durante l’erosione in un’atmosfera con ossigeno. Trasportati dai fiumi senza ossidarsi, indicano un’atmosfera quasi priva di ossigeno, prima della grande ossidazione di circa 2,4 miliardi di anni fa.',
    choices=[
        ('un’atmosfera quasi priva di ossigeno', None),
        ('un’atmosfera ricca di ossigeno', 'In presenza di ossigeno questi minerali si sarebbero ossidati.'),
        ('la presenza di animali', 'Gli animali comparvero molto dopo.'),
        ('un oceano ghiacciato', 'I granelli indicano la chimica dell’atmosfera.'),
        ('un impatto meteoritico', 'Sono minerali erosi e trasportati dai fiumi.'),
    ],
)

m(
    'pb17-zolfo',
    'lo zolfo indipendente dalla massa',
    [k('zolfo indipendente')],
    'media',
    80,
    [v('a', 2.0, 3.8, 0.05)],
    ['abs(a)'],
    '1',
    '0',
    'Le rocce più antiche di circa 2,4 miliardi di anni mostrano una frazionazione degli isotopi dello zolfo indipendente dalla massa, quelle più giovani no. Una roccia di \\({{a|2}}\\) miliardi di anni la mostra: che cosa se ne deduce?',
    'La frazionazione indipendente dalla massa nasce dalla fotochimica dell’anidride solforosa sotto l’ultravioletto, possibile soltanto senza ossigeno né ozono. La sua presenza indica un’atmosfera anossica quando la roccia si formò.',
    choices=[
        ('un’atmosfera senza ossigeno né ozono', None),
        ('un’atmosfera con molto ossigeno', 'L’ozono avrebbe schermato l’ultravioletto.'),
        (
            'l’attività di batteri che riducono il solfato',
            'Quei batteri producono frazionazioni dipendenti dalla massa.',
        ),
        ('un errore di misura', 'È la prova più netta della chimica dell’atmosfera antica.'),
        ('un vulcano attivo', 'Lo zolfo vulcanico da solo non spiega la firma.'),
    ],
)

m(
    'pb17-bande',
    'ferro a bande e paleosuoli',
    [k('ferro a bande'), k('paleosuolo')],
    'media',
    80,
    [v('a', 2.4, 3.5, 0.05)],
    ['abs(a)'],
    '1',
    '0',
    'Un suolo fossile di \\({{a|2}}\\) miliardi di anni ha perso il ferro, e rocce coeve alternano strati di ossidi di ferro e di selce. Che cosa indicano insieme?',
    'Senza ossigeno il ferro resta solubile come ferro ferroso e viene portato via dalle acque: il paleosuolo si impoverisce, e l’oceano si arricchisce di ferro disciolto, che precipita nelle formazioni di ferro a bande. Entrambi indicano un mondo povero di ossigeno.',
    choices=[
        ('un mondo povero di ossigeno, con ferro solubile', None),
        ('un’atmosfera ricca di ossigeno', 'Con l’ossigeno il ferro diventa ferrico e insolubile, e resta nel suolo.'),
        ('un clima glaciale permanente', 'Le prove riguardano la chimica del ferro.'),
        ('l’assenza di acqua', 'Il ferro è stato portato via dalle acque.'),
        ('la presenza di piante terrestri', 'Le piante terrestri comparvero molto dopo.'),
    ],
)

m(
    'pb17-serbatoio',
    'il serbatoio di ossigeno',
    [k('serbatoio di ossigeno'), k('stato stazionario')],
    'base',
    80,
    [v('S', 0.5, 10.0, 0.5), v('tau', 5, 100, 5)],
    ['max(0,abs(S*tau-S-tau)-2)', 'max(0,abs(2*S*tau-S-tau)-2)', 'max(0,abs(tau/S-S-tau)-2)'],
    'S*tau',
    'risposta-S*tau',
    'Un serbatoio di ossigeno riceve \\({{S|1}}\\) unità per milione di anni e lo perde con tempo di permanenza \\(\\tau={{tau}}\\) milioni di anni. Quanto vale il suo valore stazionario?',
    'Allo stato stazionario l’ingresso eguaglia l’uscita, \\(S=O/\\tau\\): \\(O=S\\tau={{risposta|1}}\\) unità. Il 63% di questo valore si raggiunge dopo un tempo \\(\\tau\\).',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('S*tau*2', 'Allo stato stazionario l’ingresso eguaglia l’uscita, \\(S=O/\\tau\\).'),
        ('tau/S', 'Il valore stazionario è il prodotto \\(S\\tau\\).'),
        ('S*tau/2', 'Metà del valore si raggiunge dopo \\(\\tau\\ln2\\).'),
        ('S+tau', 'L’ingresso va moltiplicato per il tempo di permanenza.'),
    ],
)

m(
    'pb17-crescita',
    'avvicinarsi allo stato stazionario',
    [k('stato stazionario'), k('serbatoio di ossigeno')],
    'alta',
    100,
    [v('S', 0.5, 5.0, 0.5), v('tau', 10, 100, 10), v('t', 5, 300, 5)],
    ['max(0,1-exp(-t/tau)-0.05)*max(0,0.97-(1-exp(-t/tau)))'],
    'S*tau*(1-exp(-t/tau))',
    'risposta-S*tau*(1-exp(-t/tau))',
    'Un serbatoio vuoto riceve \\({{S|1}}\\) unità di ossigeno per milione di anni, con tempo di permanenza \\({{tau}}\\) milioni di anni. Quanto ossigeno contiene dopo \\({{t}}\\) milioni di anni, con \\(O=S\\tau(1-e^{-t/\\tau})\\)?',
    'Il valore stazionario è \\({{S*tau|1}}\\), e dopo \\({{t}}\\) milioni di anni si è alla frazione \\(1-e^{-{{t/tau|2}}}\\simeq{{1-exp(-t/tau)|3}}\\): \\({{risposta|1}}\\) unità.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('S*tau', 'Quello è il valore stazionario, raggiunto soltanto dopo molti tempi di permanenza.'),
        ('S*t', 'Va considerata anche la perdita.'),
        ('S*tau*exp(-t/tau)', 'Quella è la parte che manca allo stato stazionario.'),
        ('S*tau*(1-exp(-t/(2*tau)))', 'L’esponente è \\(-t/\\tau\\).'),
    ],
    avanzato=True,
)

m(
    'pb17-riducenti',
    'sorgente e pozzo',
    [k('sorgente e pozzo')],
    'media',
    90,
    [v('S', 0.5, 3.0, 0.1), v('R', 0.1, 2.9, 0.1), v('tau', 10, 100, 10)],
    ['max(0,S-R-0.1)'],
    '(S-R)*tau',
    'risposta-(S-R)*tau',
    'L’ossigeno di un pianeta segue \\(\\mathrm dO/\\mathrm dt=S-R-O/\\tau\\), con sorgente \\(S={{S|1}}\\), pozzo dei riducenti \\(R={{R|1}}\\) unità per milione di anni e \\(\\tau={{tau}}\\) milioni di anni. Quanto vale l’ossigeno stazionario?',
    'Il pozzo dei riducenti consuma ossigeno indipendentemente da quanto ce n’è: resta la differenza \\(S-R={{S-R|1}}\\), e lo stato stazionario è \\((S-R)\\tau={{risposta|1}}\\). Se \\(R\\) superasse \\(S\\), l’ossigeno resterebbe a zero, come nell’Archeano.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('S*tau', 'Va sottratto il consumo dei riducenti.'),
        ('(S+R)*tau', 'I riducenti consumano ossigeno.'),
        ('(S-R)*tau/2', 'Il valore stazionario è \\((S-R)\\tau\\).'),
        ('R*tau', 'Quello è l’ossigeno che i riducenti consumerebbero in un tempo \\(\\tau\\).'),
    ],
)

m(
    'pb17-residenza',
    'il tempo di residenza',
    [k('tempo di residenza')],
    'media',
    90,
    [v('a', 1.0, 9.9, 0.1), v('b', 13, 16)],
    ['abs(a)'],
    '3.7e19/(a*pow(10,b))',
    'risposta/(3.7e19/(a*pow(10,b)))-1',
    'L’atmosfera contiene circa \\(3{,}7\\cdot10^{19}\\) moli di ossigeno. Se un processo ne scambia \\({{a|1}}\\cdot10^{ {{b}} }\\) moli all’anno, quanto vale il tempo di residenza rispetto a quel processo?',
    'Il tempo di residenza è il contenuto diviso per il flusso: \\('
    + sci('risposta')
    + '\\) anni. La fotosintesi ricicla l’ossigeno in qualche migliaio di anni; la sepoltura di carbonio organico agisce su milioni di anni.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('a*pow(10,b)/3.7e19', 'Il tempo è il contenuto diviso per il flusso.'),
        ('3.7e19*a*pow(10,b)', 'Il tempo è il contenuto diviso per il flusso.'),
        ('3.7e19/(a*pow(10,b))/365', 'Il flusso è già annuo.'),
        ('3.7e19/(a*pow(10,b))*ln(2)', 'Il tempo di residenza è il semplice rapporto.'),
    ],
)

m(
    'pb17-passi',
    'il metodo passo per passo',
    [k('stato stazionario')],
    'media',
    100,
    [v('S', 0.5, 3.0, 0.5), v('tau', 20, 100, 10), vs('dt', [5, 10]), vs('n', [2, 3, 4])],
    ['abs(S)'],
    'S*tau*(1-pow(1-dt/tau,n))',
    'risposta-S*tau*(1-pow(1-dt/tau,n))',
    'Con \\(S={{S|1}}\\) unità per milione di anni, \\(\\tau={{tau}}\\) e passi di \\(\\Delta t={{dt}}\\) milioni di anni, la regola \\(O_{k+1}=(1-\\Delta t/\\tau)\\,O_k+S\\,\\Delta t\\) parte da \\(O_0=0\\). Quanto vale \\(O_{ {{n}} }\\)?',
    'Ogni passo moltiplica per \\({{1-dt/tau|3}}\\) e aggiunge \\({{S*dt|1}}\\): dopo \\({{n}}\\) passi \\(O={{risposta|2}}\\). La soluzione esatta, \\(S\\tau(1-e^{-t/\\tau})\\), è un po’ più bassa: il metodo a passi la sovrastima.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('S*dt*n', 'A ogni passo una parte dell’ossigeno si perde.'),
        ('S*tau*(1-exp(-n*dt/tau))', 'Quella è la soluzione esatta, diversa dal metodo a passi.'),
        ('S*tau', 'Quello è il valore stazionario.'),
        ('S*tau*(1-pow(1-dt/tau,n+1))', 'La regola si applica in ciascuno degli \\(n\\) passi.'),
    ],
)

m(
    'pb17-pal',
    'il livello atmosferico attuale',
    [k('grande ossidazione')],
    'base',
    80,
    [v('a', 1, 9), v('b', 1, 6)],
    ['abs(a)'],
    '0.21*a*pow(10,-b)',
    'risposta/(0.21*a*pow(10,-b))-1',
    'Oggi la pressione parziale dell’ossigeno al livello del mare è circa 0,21 bar. Quale pressione corrisponde a \\({{a}}\\cdot10^{-{{b}}}\\) PAL?',
    'PAL è il livello atmosferico attuale: \\(0{,}21\\cdot{{a}}\\cdot10^{-{{b}}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{bar}\\). Prima della grande ossidazione l’ossigeno era sotto \\(10^{-5}\\) PAL.',
    format='\\(' + sci('valore') + '\\ \\mathrm{bar}\\)',
    distractors=[
        ('a*pow(10,-b)', 'Un PAL vale 0,21 bar.'),
        ('0.21/(a*pow(10,-b))', 'La pressione è proporzionale alla frazione di PAL.'),
        ('0.21*a*pow(10,-b-1)', 'L’esponente è \\(-b\\).'),
        ('0.79*a*pow(10,-b)', 'L’ossigeno è il 21% dell’atmosfera; il 79% è soprattutto azoto.'),
    ],
)

m(
    'pb17-endosimbiosi',
    'l’endosimbiosi',
    [k('endosimbiosi'), k('mitocondrio')],
    'media',
    80,
    [v('n', 2, 2000)],
    ['abs(n)'],
    '1',
    '0',
    'Una cellula muscolare contiene circa \\({{n}}\\) mitocondri. Quale osservazione sostiene l’origine batterica dei mitocondri?',
    'Le due membrane, il DNA circolare, i ribosomi di tipo batterico e la posizione dei geni mitocondriali fra gli alfaproteobatteri negli alberi molecolari indicano un batterio inglobato. L’abbondanza in un tessuto riflette soltanto il suo fabbisogno di energia.',
    choices=[
        ('le due membrane e il DNA circolare', None),
        ('il loro grande numero nelle cellule muscolari', 'Riflette il fabbisogno di energia.'),
        ('la loro forma allungata', 'La forma da sola non indica l’origine.'),
        (
            'il fatto che consumano ossigeno',
            'Molte cellule consumano ossigeno, anche senza parentela batterica dei loro organelli.',
        ),
        ('la loro assenza nei batteri', 'Il punto è la loro somiglianza con i batteri.'),
    ],
)

m(
    'pb17-cloroplasto',
    'la riduzione del genoma',
    [k('cloroplasto')],
    'alta',
    110,
    [v('g0', 2000, 4000, 50), v('g1', 300, 1500, 10), v('t', 50, 200, 10)],
    ['max(0,g0-g1)'],
    '(1-pow(g1/g0,1/t))*100',
    'risposta-(1-pow(g1/g0,1/t))*100',
    'Un cianobatterio inglobato da un’ameba conserva \\({{g1}}\\) dei \\({{g0}}\\) geni del suo parente libero, in \\({{t}}\\) milioni di anni. Se ogni milione di anni andasse persa una frazione costante dei geni restanti, quale sarebbe?',
    'Si ha \\({{g1}}/{{g0}}\\simeq{{g1/g0|3}}=(1-p)^{ {{t}} }\\), da cui \\(p=1-({{g1/g0|3}})^{1/{{t}}}\\simeq{{risposta|2}}\\%\\) per milione di anni. Il cromatoforo di \\(\\textit{Paulinella}\\) mostra una riduzione simile, avviata fra 90 e 140 milioni di anni fa.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('(1-g1/g0)/t*100', 'Una perdita a frazione costante si compone in modo moltiplicativo.'),
        ('(1-g1/g0)*100', 'Quella è la perdita totale.'),
        ('pow(g1/g0,1/t)*100', 'Quella è la frazione conservata ogni milione di anni.'),
        ('(g0-g1)/t', 'Quello è il numero medio di geni persi per milione di anni.'),
    ],
    avanzato=True,
)

m(
    'pb17-respirazione',
    'la respirazione aerobica',
    [k('respirazione aerobica')],
    'base',
    70,
    [v('n', 10, 500, 10)],
    ['abs(n)'],
    '1',
    '0',
    'Un mitocondrio ossida molecole organiche cedendo gli elettroni all’ossigeno e produce circa \\({{n}}\\) ATP al secondo. Che ruolo ha l’ossigeno nella respirazione aerobica?',
    'L’ossigeno è l’accettore finale di elettroni: si riduce ad acqua. È un accettore molto forte, e la respirazione aerobica ricava dalle stesse molecole molta più energia dei metabolismi senza ossigeno.',
    choices=[
        ('è l’accettore finale di elettroni e diventa acqua', None),
        ('è il donatore di elettroni', 'Gli elettroni vengono dalle molecole organiche.'),
        ('è il prodotto della respirazione', 'L’ossigeno è prodotto dalla fotosintesi e consumato dalla respirazione.'),
        ('serve soltanto a scaldare la cellula', 'L’ossigeno partecipa alle ossidoriduzioni.'),
        ('diventa anidride carbonica', 'L’anidride carbonica viene dal carbonio delle molecole organiche.'),
    ],
)

m(
    'pb17-eucariote',
    'l’origine della cellula eucariotica',
    [k('cellula eucariotica')],
    'media',
    80,
    [v('a', 1.6, 2.2, 0.01)],
    ['abs(a)'],
    '1',
    '0',
    'Microfossili di circa \\({{a|2}}\\) miliardi di anni sono fra i candidati eucarioti più antichi. Quale quadro è oggi il più accettato per l’origine della cellula eucariotica?',
    'Una fusione fra due domini: un archeo di Asgard come ospite e un alfaproteobatterio come futuro mitocondrio, forse dopo una fase di scambio di sostanze come l’idrogeno fra cellule vicine.',
    choices=[
        ('un archeo di Asgard come ospite e un alfaproteobatterio come mitocondrio', None),
        ('un cianobatterio che si è ingrandito', 'I cianobatteri diedero origine ai cloroplasti, più tardi.'),
        ('un virus che ha inglobato un batterio', 'I virus sono privi di metabolismo.'),
        ('un batterio che ha prodotto un nucleo da solo', 'Le prove indicano una fusione fra un archeo e un batterio.'),
        ('due eucarioti più semplici', 'Si cerca proprio l’origine del primo eucariote.'),
    ],
)

m(
    'pb17-sesso',
    'il costo del sesso',
    [k('riproduzione sessuata')],
    'base',
    80,
    [v('g', 2, 12), v('c', 2, 8)],
    ['abs(g)'],
    'pow(2,g)',
    'risposta-pow(2,g)',
    'In una popolazione sessuata, in cui ogni femmina ha \\({{c}}\\) figli, compare una femmina asessuata che ne produce altrettanti, tutti femmine. Dopo \\({{g}}\\) generazioni, di quante volte è cresciuto il rapporto fra le femmine della sua linea e quelle della popolazione sessuata?',
    'A ogni generazione la linea asessuata raddoppia le femmine, mentre la sessuata le mantiene: il rapporto cresce di \\(2^{ {{g}} }={{risposta}}\\) volte. È il costo doppio del sesso, che deve essere compensato da vantaggi grandi.',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*g', 'Il vantaggio si moltiplica a ogni generazione.'),
        ('g*g', 'Il rapporto raddoppia a ogni generazione.'),
        ('pow(2,g-1)', 'Il raddoppio avviene in ciascuna delle \\(g\\) generazioni.'),
        ('pow(3,g)', 'La linea asessuata ha due figlie per femmina, la sessuata una.'),
    ],
)

R0 = 'sqrt(6*2.0e-9*0.28/1.24e-3)*1000'
m(
    'pb17-diffusione',
    'il limite di diffusione',
    [k('limite di diffusione')],
    'alta',
    100,
    [v('x', 0.1, 0.8, 0.01)],
    ['abs(x)'],
    R0 + '*sqrt(x)',
    'risposta-' + R0 + '*sqrt(x)',
    'Una sfera di tessuto senza circolazione ha raggio massimo \\(R_\\mathrm{max}=\\sqrt{6DC_0/q}\\), circa \\({{'
    + R0
    + '|2}}\\ \\mathrm{mm}\\) con l’ossigeno attuale. Quanto vale con \\({{x|2}}\\) volte l’ossigeno attuale?',
    'Il raggio massimo cresce come la radice quadrata della concentrazione esterna: \\({{'
    + R0
    + '|2}}\\cdot\\sqrt{ {{x|2}} }\\simeq{{risposta|2}}\\ \\mathrm{mm}\\). Per raddoppiare il raggio serve quattro volte l’ossigeno.',
    format='\\({{valore|2}}\\ \\mathrm{mm}\\)',
    distractors=[
        (R0 + '*x', 'Il raggio cresce come la radice quadrata della concentrazione.'),
        (R0 + '/sqrt(x)', 'Con meno ossigeno il raggio massimo diminuisce.'),
        (R0 + '*x*x', 'Il raggio cresce come la radice quadrata della concentrazione.'),
        (R0, 'Il raggio dipende dalla concentrazione di ossigeno.'),
    ],
)

m(
    'pb17-lamina',
    'organismi piatti',
    [k('limite di diffusione'), k('pluricellularità')],
    'alta',
    110,
    [v('C0', 0.05, 0.30, 0.01), v('q', 0.5, 3.0, 0.1)],
    ['abs(C0)'],
    'sqrt(2*2.0e-9*C0/(q*1e-3))*1000',
    'risposta-sqrt(2*2.0e-9*C0/(q*1e-3))*1000',
    'Una lamina di tessuto respira da entrambe le facce, con \\(D=2{,}0\\cdot10^{-9}\\ \\mathrm{m^2/s}\\), \\(C_0={{C0|2}}\\ \\mathrm{mol/m^3}\\) e consumo \\(q={{q|1}}\\cdot10^{-3}\\ \\mathrm{mol/(m^3\\,s)}\\). Quale semispessore massimo può avere, \\(h_\\mathrm{max}=\\sqrt{2DC_0/q}\\)?',
    'Si ottiene \\(h_\\mathrm{max}\\simeq{{risposta|2}}\\ \\mathrm{mm}\\). Il limite riguarda soltanto lo spessore: la lamina può estendersi quanto vuole, e per questo molti animali di Ediacara erano larghi decine di centimetri e spessi pochi millimetri.',
    format='\\({{valore|2}}\\ \\mathrm{mm}\\)',
    distractors=[
        ('sqrt(6*2.0e-9*C0/(q*1e-3))*1000', 'Per una lamina il fattore è 2; per una sfera sarebbe 6.'),
        ('sqrt(2*2.0e-9*C0/q)*1000', 'Il consumo vale \\(q\\cdot10^{-3}\\ \\mathrm{mol/(m^3\\,s)}\\).'),
        ('sqrt(2*2.0e-9*C0/(q*1e-3))*100', 'Il risultato in metri va moltiplicato per mille.'),
        ('sqrt(2*2.0e-9*C0/(q*1e-3))*1000*2', 'Si chiede il semispessore, metà dello spessore totale.'),
    ],
    avanzato=True,
)

m(
    'pb17-pluricellulari',
    'diventare pluricellulari',
    [k('pluricellularità')],
    'media',
    80,
    [v('n', 2, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Un organismo pluricellulare complesso ha \\({{n}}\\) tipi di cellule specializzate. Quale soluzione limita il conflitto fra le cellule di un organismo complesso?',
    'Far nascere ogni organismo da una sola cellula rende geneticamente identiche tutte le sue cellule, e separare presto la linea germinale riduce il vantaggio di una cellula che si moltiplichi a spese delle altre, come nel cancro.',
    choices=[
        ('nascere da una sola cellula e separare presto la linea germinale', None),
        ('aggregare cellule di molte specie diverse', 'Cellule diverse avrebbero interessi diversi.'),
        ('impedire ogni divisione cellulare', 'L’organismo deve crescere.'),
        ('produrre più ossigeno', 'Il problema è di cooperazione.'),
        ('restare piccoli', 'La dimensione è proprio uno dei vantaggi.'),
    ],
)

m(
    'pb17-lomagundi',
    'sorgenti di ossigeno nel ciclo del carbonio',
    [k('sorgente e pozzo')],
    'alta',
    100,
    [v('c', 2.0, 12.0, 0.5), vs('e', [20, 25, 30])],
    ['max(0,abs(c-5)-0.5)'],
    '(c+5)/e',
    'risposta-(c+5)/e',
    'I carbonati di un’epoca raggiungono \\(\\delta^{13}\\mathrm C=+{{c|1}}\\,‰\\). Il carbonio entra con \\(\\delta=-5\\,‰\\) e la materia organica è più leggera dei carbonati di \\({{e}}\\,‰\\). Quale frazione del carbonio è sepolta come materia organica?',
    'La materia organica ha \\(\\delta={{c-e|1}}\\,‰\\). Dal bilancio \\(-5=f({{c-e|1}})+(1-f)({{c|1}})\\) si ricava \\(f=({{c|1}}+5)/{{e}}\\simeq{{risposta|2}}\\). Ogni mole di carbonio organico sepolto lascia una mole di ossigeno nell’atmosfera.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('c/e', 'Va considerato il valore di ingresso, \\(-5\\,‰\\).'),
        ('(c-5)/e', 'Il carbonio entra con \\(-5\\,‰\\).'),
        ('(c+5)/(e+5)', 'La differenza fra carbonati e organico è \\(e\\).'),
        ('1-(c+5)/e', 'Quella è la frazione sepolta come carbonato.'),
    ],
    avanzato=True,
)

m(
    'pb17-falsi',
    'falsi positivi e processi abiotici',
    [k('falso positivo'), k('processo abiotico'), k('biosegnatura')],
    'media',
    80,
    [v('p', 1, 50)],
    ['abs(p)'],
    '1',
    '0',
    'Un pianeta attorno a una nana rossa molto attiva mostra il \\({{p}}\\%\\) di ossigeno nell’atmosfera, ma è povero d’acqua. Perché l’ossigeno, da solo, basta poco come biofirma?',
    'La luce ultravioletta può scindere l’acqua senza vita, e se l’idrogeno sfugge nello spazio lascia ossigeno: è un falso positivo prodotto da un processo abiotico. L’ossigeno va interpretato con il contesto dell’intero pianeta, cercando per esempio il metano insieme a esso.',
    choices=[
        ('l’ultravioletto può produrlo scindendo l’acqua, se l’idrogeno sfugge', None),
        ('l’ossigeno è sempre prodotto dalla vita', 'Esistono processi abiotici che lo producono.'),
        ('le nane rosse emettono ossigeno', 'L’ossigeno nasce nell’atmosfera del pianeta.'),
        ('l’ossigeno non si vede a distanza', 'Le righe di ossigeno e ozono sono osservabili.'),
        ('l’ossigeno indica sempre un pianeta morto', 'Sulla Terra quasi tutto l’ossigeno è biologico.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-17')
