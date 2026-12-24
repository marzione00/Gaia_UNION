# Banca di chemistry-15 «Resa e bilanci di materia» (2.4.0).
# Il confronto fra sintesi lineari e convergenti sta in un approfondimento: quel modello è avanzato.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-15')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-15', 64, 'Chimica', 'base', 'Resa e bilanci di materia · modelli parametrici')
m = B.modello

m(
    'pc15-resa',
    'resa effettiva',
    [k('resa teorica')],
    'base',
    90,
    [v('n', 0.01, 0.2, 0.01), vs('M', [180.16, 122.12, 136.15, 94.11, 151.16, 206.28]), v('r', 50, 95, 1)],
    ['abs(n)'],
    'n*M*r/100',
    'risposta*100-n*M*r',
    'Una sintesi parte da \\({{n}}\\ \\mathrm{mol}\\) di reagente limitante, e ogni mole dà una mole di prodotto, di massa molare \\({{M}}\\ \\mathrm{g/mol}\\). Quanti grammi di prodotto si raccolgono con una resa del \\({{r}}\\%\\)?',
    'La resa teorica è \\({{n}}\\cdot{{M}}\\simeq{{n*M|2}}\\ \\mathrm g\\); il \\({{r}}\\%\\) di questa massa è \\({{risposta|2}}\\ \\mathrm g\\).',
    format='\\({{valore|2}}\\ \\mathrm g\\)',
    distractors=[
        ('n*M', 'Quella è la resa teorica, che si otterrebbe senza perdite.'),
        ('n*M*(100-r)/100', 'Quella è la massa persa.'),
        ('n*r/100', 'Quelle sono le moli raccolte; servono i grammi.'),
        ('n*M*r', 'La resa percentuale va divisa per cento.'),
    ],
)

m(
    'pc15-perdite',
    'perdite nella ricristallizzazione',
    [k('perdite di prodotto'), k('purezza e ricristallizzazione')],
    'media',
    100,
    [v('mg', 5, 30), v('s', 0.2, 2.0, 0.1), v('V', 20, 150, 10)],
    ['max(0,mg-s*V/100-0.5)', 'max(0,mg-s*V/10)'],
    'mg-s*V/100',
    'risposta-mg+s*V/100',
    'Si ricristallizzano \\({{mg}}\\ \\mathrm g\\) di un prodotto grezzo in \\({{V}}\\ \\mathrm{mL}\\) di solvente caldo. A freddo il prodotto si scioglie nel solvente per \\({{s}}\\ \\mathrm g\\) ogni \\(100\\ \\mathrm{mL}\\). Quanti grammi di cristalli si recuperano al massimo, trascurando le impurezze?',
    'Nelle acque madri fredde restano disciolti \\({{s}}\\cdot{{V}}/100={{s*V/100}}\\ \\mathrm g\\); si recuperano \\({{mg}}-{{s*V/100}}={{risposta}}\\ \\mathrm g\\).',
    format='\\({{valore}}\\ \\mathrm g\\)',
    distractors=[
        ('mg', 'Una parte del prodotto resta sciolta nelle acque madri.'),
        ('s*V/100', 'Quella è la parte che resta disciolta.'),
        ('mg-s*V/10', 'La solubilità è data per cento millilitri.'),
        ('mg-s', 'La solubilità va moltiplicata per il volume del solvente.'),
    ],
)

m(
    'pc15-oltre-cento',
    'rese superiori al cento per cento',
    [k('superiori al cento')],
    'base',
    70,
    [v('r', 102, 125)],
    ['abs(r)'],
    '1',
    '0',
    'Uno studente calcola per la sua sintesi una resa del \\({{r}}\\%\\). Quale spiegazione è la più probabile?',
    'Una resa oltre il cento per cento segnala un errore: di solito il prodotto è ancora umido di solvente o contiene impurezze. La resa si calcola sul prodotto puro, essiccato fino a massa costante.',
    choices=[
        ('il prodotto contiene ancora solvente o impurezze', None),
        (
            'la reazione ha prodotto materia in più',
            'La massa si conserva: il prodotto puro non supera la resa teorica.',
        ),
        ('il reagente limitante era in eccesso', 'Il reagente limitante fissa il massimo di prodotto possibile.'),
        ('la reazione è stata più veloce del previsto', 'La velocità non cambia la quantità massima di prodotto.'),
        ('la resa teorica vale sempre meno del prodotto reale', 'La resa teorica è il massimo ottenibile.'),
    ],
)

m(
    'pc15-selettivita',
    'conversione e selettività',
    [k('conversione e selettività')],
    'media',
    90,
    [v('X', 50, 99), v('S', 50, 99)],
    ['abs(X-S)'],
    'X*S/100',
    'risposta*100-X*S',
    'Un processo converte il \\({{X}}\\%\\) del reagente limitante, con una selettività del \\({{S}}\\%\\) verso il prodotto desiderato. Quanto vale la resa?',
    'La resa è il prodotto di conversione e selettività: \\({{X/100}}\\cdot{{S/100}}={{risposta/100}}\\), cioè il \\({{risposta}}\\%\\).',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('X', 'Una parte del reagente convertito diventa sottoprodotti.'),
        ('S', 'Una parte del reagente resta da convertire.'),
        ('(X+S)/2', 'Conversione e selettività si moltiplicano.'),
        ('X*S', 'Le percentuali si moltiplicano come frazioni: il prodotto va diviso per cento.'),
    ],
)

m(
    'pc15-selettivita-moli',
    'conversione e selettività',
    [k('conversione e selettività')],
    'media',
    100,
    [v('n0', 10, 100, 10), v('fr', 0.2, 0.9, 0.1), v('fp', 0.5, 0.95, 0.05)],
    ['abs(n0)'],
    'fp*100',
    'risposta-fp*100',
    'In un reattore entrano \\({{n0}}\\ \\mathrm{mol}\\) di reagente; ne reagiscono \\({{n0*fr}}\\ \\mathrm{mol}\\), e se ne trovano trasformate nel prodotto desiderato \\({{n0*fr*fp}}\\ \\mathrm{mol}\\), una per mole. Quanto vale la selettività?',
    'La selettività è la frazione del reagente convertito che è diventata prodotto: \\({{n0*fr*fp}}/{{n0*fr}}\\), cioè il \\({{risposta}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('fr*100', 'Quella è la conversione.'),
        ('fr*fp*100', 'Quella è la resa, riferita a tutto il reagente entrato.'),
        ('100-fp*100', 'Quella è la frazione persa in sottoprodotti.'),
        ('fp*fp*100', 'La selettività si calcola sul reagente convertito.'),
    ],
)

m(
    'pc15-purezza',
    'purezza',
    [k('purezza e ricristallizzazione')],
    'media',
    90,
    [v('mt', 5, 20), v('r', 60, 98, 2), v('imp', 2, 15)],
    ['abs(imp)'],
    'r*(100-imp)/100',
    'risposta*100-r*(100-imp)',
    'Il calcolo dà una resa del \\({{r}}\\%\\) su una resa teorica di \\({{mt}}\\ \\mathrm g\\), ma l’analisi rivela che le impurezze sono \\({{imp}}\\%\\) della massa del prodotto. Quanto vale la resa in prodotto puro?',
    'La massa di prodotto puro è il \\({{100-imp}}\\%\\) di quella raccolta: la resa scende a \\({{r}}\\cdot{{(100-imp)/100}}\\simeq{{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('r-imp', 'La frazione di impurezze riduce la massa in proporzione.'),
        ('r', 'Le impurezze vanno escluse dalla massa del prodotto.'),
        ('r*imp/100', 'Quella è la parte di impurezze.'),
        ('r*100/(100-imp)', 'La resa diminuisce togliendo le impurezze.'),
    ],
)

m(
    'pc15-passaggi',
    'resa complessiva',
    [k('più passaggi')],
    'base',
    90,
    [v('r1', 60, 98, 2), v('r2', 60, 98, 2), v('r3', 60, 98, 2)],
    ['abs(r1-r2)+abs(r2-r3)'],
    'r1*r2*r3/10000',
    'risposta*10000-r1*r2*r3',
    'Una sintesi in tre passaggi ha rese del \\({{r1}}\\), del \\({{r2}}\\) e del \\({{r3}}\\%\\). Quanto vale la resa complessiva?',
    'Il prodotto di ogni passaggio è il reagente del successivo: le rese si moltiplicano, \\({{r1/100}}\\cdot{{r2/100}}\\cdot{{r3/100}}\\simeq{{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('(r1+r2+r3)/3', 'Le rese si moltiplicano, invece di farne la media.'),
        ('min(r1,min(r2,r3))', 'Ogni passaggio riduce ancora il prodotto.'),
        ('r1+r2+r3-200', 'Le rese si moltiplicano.'),
        ('r1*r2/100', 'Anche il terzo passaggio riduce il prodotto.'),
    ],
)

m(
    'pc15-materia-prima',
    'materiale di partenza',
    [k('più passaggi')],
    'media',
    100,
    [vs('r', [0.7, 0.75, 0.8, 0.85, 0.9, 0.95]), v('n', 3, 15)],
    ['abs(n)'],
    '1/pow(r,n)',
    'risposta*pow(r,n)-1',
    'Una sintesi di \\({{n}}\\) passaggi ha resa \\({{r*100}}\\%\\) in ciascuno. Se ogni intermedio ha la stessa massa molare del materiale di partenza, quanti grammi di partenza servono per ogni grammo di prodotto finale?',
    'La resa complessiva è \\({{r}}^{{{n}}}\\simeq{{pow(r,n)|3}}\\), e la massa di partenza per un grammo di prodotto è il suo inverso: \\({{risposta|2}}\\ \\mathrm g\\).',
    format='\\({{valore|2}}\\ \\mathrm g\\)',
    distractors=[
        ('pow(r,n)', 'Quella è la resa complessiva; si chiede il suo inverso.'),
        ('1/(r*n)', 'Le rese dei passaggi si moltiplicano: \\(r^n\\).'),
        ('n/r', 'Le rese dei passaggi si moltiplicano: \\(r^n\\).'),
        ('1/r', 'Quello vale per un passaggio solo.'),
    ],
)

m(
    'pc15-convergente',
    'sintesi lineari e convergenti',
    [k('lineari e convergenti')],
    'alta',
    110,
    [vs('r', [0.7, 0.75, 0.8, 0.85, 0.9]), v('a', 2, 5), v('b', 2, 5)],
    ['abs(a)'],
    '100*pow(r,max(a,b)+1)',
    'risposta-100*pow(r,max(a,b)+1)',
    'Due frammenti si preparano in rami separati di \\({{a}}\\) e \\({{b}}\\) passaggi, poi si uniscono in un passaggio finale; ogni passaggio ha resa \\({{r*100}}\\%\\). Quale resa complessiva limita la sintesi, riferita al ramo più lungo?',
    'Ogni molecola di prodotto contiene un frammento di ciascun ramo, e la quantità è limitata dal ramo più lungo: \\({{max(a,b)}}\\) passaggi più quello di unione, \\({{r}}^{{{max(a,b)+1}}}\\simeq{{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('100*pow(r,a+b+1)', 'Quella sarebbe la resa di una sintesi lineare con tutti i passaggi in fila.'),
        ('100*pow(r,min(a,b)+1)', 'La quantità è limitata dal ramo più lungo.'),
        ('100*pow(r,max(a,b))', 'Anche il passaggio di unione ha la sua resa.'),
        ('100*r', 'Le rese dei passaggi del ramo si moltiplicano.'),
    ],
    avanzato=True,
)

m(
    'pc15-essiccatore',
    'bilanci di materia',
    [k('bilanci di materia')],
    'media',
    110,
    [v('w1', 10, 60, 5), v('w2', 1, 8)],
    ['abs(w1-w2)'],
    '1-(1-w1/100)/(1-w2/100)',
    'risposta-1+(1-w1/100)/(1-w2/100)',
    'Un prodotto umido contiene il \\({{w1}}\\%\\) in massa di acqua e viene essiccato fino al \\({{w2}}\\%\\). Quanti chilogrammi di acqua si evaporano per ogni chilogrammo di prodotto umido?',
    'Il solido secco passa invariato: \\({{1-w1/100}}\\ \\mathrm{kg}\\), che in uscita è il \\({{100-w2}}\\%\\) del prodotto. Il prodotto essiccato pesa \\({{(1-w1/100)/(1-w2/100)|3}}\\ \\mathrm{kg}\\), e l’acqua evaporata è \\({{risposta|3}}\\ \\mathrm{kg}\\).',
    format='\\({{valore|3}}\\ \\mathrm{kg}\\)',
    distractors=[
        (
            '(w1-w2)/100',
            'Il bilancio va fatto sul solido secco, che resta invariato; le percentuali si riferiscono a masse diverse.',
        ),
        ('w1/100', 'Una parte dell’acqua resta nel prodotto essiccato.'),
        ('(1-w1/100)/(1-w2/100)', 'Quella è la massa del prodotto essiccato.'),
        ('1-(1-w1/100)*(1-w2/100)', 'Il solido secco è una frazione della massa in uscita: si divide.'),
    ],
)

m(
    'pc15-stazionario',
    'regime stazionario',
    [k('regime stazionario')],
    'media',
    100,
    [v('A', 100, 1000, 50), v('x', 5, 30), v('Bq', 50, 1000, 50)],
    ['abs(A)'],
    'A*x/(A+Bq)',
    'risposta*(A+Bq)-A*x',
    'In un miscelatore che lavora in regime stazionario entrano \\({{A}}\\ \\mathrm{kg/h}\\) di una soluzione al \\({{x}}\\%\\) in massa di sale e \\({{Bq}}\\ \\mathrm{kg/h}\\) di acqua pura; esce una sola corrente. Quale percentuale di sale contiene?',
    'In regime stazionario nulla si accumula: escono \\({{A+Bq}}\\ \\mathrm{kg/h}\\), con dentro tutto il sale entrato, \\({{A*x/100}}\\ \\mathrm{kg/h}\\). La percentuale è \\({{risposta|2}}\\%\\).',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('x', 'L’acqua pura diluisce la soluzione.'),
        ('x*Bq/(A+Bq)', 'Il sale entra soltanto con la soluzione.'),
        ('A*x/Bq', 'La corrente in uscita comprende anche la soluzione.'),
        ('x/2', 'La diluizione dipende dalle due portate.'),
    ],
)

m(
    'pc15-riciclo',
    'riciclo',
    [k('riciclo e spurgo')],
    'media',
    100,
    [v('F', 10, 200, 10), vs('X', [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8])],
    ['abs(F)'],
    'F*(1-X)/X',
    'risposta*X-F*(1-X)',
    'Un reattore converte a ogni passaggio una frazione \\({{X}}\\) della corrente che lo attraversa; il prodotto si separa e i reagenti rimasti tornano all’ingresso. Con un’alimentazione fresca di \\({{F}}\\ \\mathrm{mol/h}\\), in regime stazionario, quanto vale la portata del riciclo?',
    'Il prodotto formato deve uguagliare l’alimentazione fresca: nel reattore passano \\({{F}}/{{X}}\\ \\mathrm{mol/h}\\), e tornano indietro \\({{F}}\\cdot(1-{{X}})/{{X}}\\simeq{{risposta|1}}\\ \\mathrm{mol/h}\\).',
    format='\\({{valore|1}}\\ \\mathrm{mol/h}\\)',
    distractors=[
        ('F/X', 'Quella è la portata che attraversa il reattore.'),
        ('F*(1-X)', 'Si riferisce la frazione non convertita alla portata nel reattore, \\(F/X\\).'),
        ('F*X', 'Quella sarebbe la parte convertita di un solo passaggio dell’alimentazione fresca.'),
        ('F', 'In regime stazionario esce come prodotto quanto entra; nel riciclo circola altro materiale.'),
    ],
)

m(
    'pc15-spurgo',
    'spurgo',
    [k('riciclo e spurgo')],
    'base',
    70,
    [v('p', 1, 5), v('ctx', 1, 6)],
    ['abs(p)'],
    '1',
    '0',
    'In un impianto con riciclo si spurga continuamente il \\({{p}}\\%\\) della corrente riciclata (esempio \\({{ctx}}\\)). A che cosa serve lo spurgo?',
    'Lo spurgo impedisce che si accumulino nel ciclo le impurezze e i gas inerti entrati con l’alimentazione, che non reagiscono e non escono con il prodotto.',
    choices=[
        ('a evitare l’accumulo di impurezze e inerti nel ciclo', None),
        ('ad aumentare la conversione per passaggio', 'La conversione dipende dal reattore e dalle sue condizioni.'),
        ('a raffreddare il reattore', 'Il calore si toglie con gli scambiatori.'),
        ('a recuperare il prodotto', 'Il prodotto si separa nel separatore, prima del riciclo.'),
        ('a ridurre la selettività', 'Lo spurgo non cambia la chimica del reattore.'),
    ],
)

m(
    'pc15-scala',
    'dal laboratorio all’impianto',
    [k("laboratorio all'impianto")],
    'media',
    90,
    [v('kk', 2, 12), v('ctx', 1, 2)],
    ['abs(kk)'],
    'kk',
    'risposta-kk',
    'Un reattore viene ingrandito mantenendone la forma, con dimensioni lineari \\({{kk}}\\) volte maggiori (esempio \\({{ctx}}\\)). Di quante volte diminuisce il rapporto fra la superficie delle pareti, che smaltisce il calore, e il volume, che lo produce?',
    'La superficie cresce con il quadrato delle dimensioni, \\({{kk}}^2\\), il volume con il cubo, \\({{kk}}^3\\): il rapporto diminuisce di \\({{risposta}}\\) volte, e raffreddare diventa più difficile.',
    format='\\({{valore}}\\)',
    distractors=[
        ('kk*kk', 'Quello è l’aumento della superficie.'),
        ('kk*kk*kk', 'Quello è l’aumento del volume.'),
        ('kk*kk*kk*kk*kk', 'Il rapporto è superficie diviso volume.'),
        ('3*kk', 'Il volume cresce con il cubo delle dimensioni, cioè come una potenza.'),
    ],
)

m(
    'pc15-economia',
    'economia atomica',
    [k('economia atomica')],
    'media',
    100,
    [v('Mp', 40, 300, 2), v('Mb', 0, 200, 2)],
    ['abs(Mb)'],
    'Mp/(Mp+Mb)*100',
    'risposta*(Mp+Mb)-Mp*100',
    'Una reazione bilanciata trasforma i reagenti nel prodotto desiderato, di massa \\({{Mp}}\\ \\mathrm g\\) per mole di reazione, e in un sottoprodotto di massa \\({{Mb}}\\ \\mathrm g\\). Quanto vale l’economia atomica?',
    'Per la conservazione della massa i reagenti pesano \\({{Mp+Mb}}\\ \\mathrm g\\): l’economia atomica è \\({{Mp}}/{{Mp+Mb}}\\simeq{{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('Mb/(Mp+Mb)*100', 'Quella è la frazione che finisce nel sottoprodotto.'),
        ('Mp/Mb*100', 'Al denominatore va la massa di tutti i reagenti.'),
        ('100', 'Il sottoprodotto porta via una parte degli atomi.'),
        ('(Mp-Mb)/Mp*100', 'L’economia atomica è il rapporto fra prodotto e reagenti.'),
    ],
)

m(
    'pc15-fattore-e',
    'fattore E',
    [k('economia atomica')],
    'media',
    90,
    [v('mp', 1, 50), v('ms', 1, 500)],
    ['abs(mp-ms)'],
    'ms/mp',
    'risposta*mp-ms',
    'Un processo produce \\({{mp}}\\ \\mathrm{kg}\\) di prodotto e, in tutto, \\({{ms}}\\ \\mathrm{kg}\\) di scarti fra sottoprodotti, solventi e perdite. Quanto vale il fattore E?',
    'Il fattore E è il rapporto fra la massa degli scarti e quella del prodotto: \\({{ms}}/{{mp}}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('mp/ms', 'Il rapporto è rovesciato: scarti diviso prodotto.'),
        ('ms/(mp+ms)', 'Al denominatore va la sola massa del prodotto.'),
        ('ms-mp', 'Il fattore E è un rapporto fra masse.'),
        ('(mp+ms)/mp', 'Al numeratore vanno i soli scarti.'),
    ],
)

m(
    'pc15-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('più passaggi')],
    'media',
    100,
    [vs('r', [0.5, 0.6, 0.7, 0.8, 0.85, 0.9]), v('n', 5, 40)],
    ['min(1,max(0,(abs(n*log10(r)-round(n*log10(r)))-0.01)*1000))'],
    'floor(log10(1/pow(r,n)))',
    'risposta-floor(log10(1/pow(r,n)))',
    'Una sintesi di \\({{n}}\\) passaggi, ciascuno con resa \\({{r*100}}\\%\\), ha intermedi con la stessa massa molare del materiale di partenza. Qual è l’ordine di grandezza, in grammi, del materiale di partenza necessario per un grammo di prodotto?',
    'La resa complessiva è \\({{r}}^{{{n}}}\\); il materiale di partenza per un grammo è il suo inverso, dell’ordine di \\(10^{{{risposta}}}\\ \\mathrm g\\).',
    format='\\(10^{{{valore}}}\\ \\mathrm g\\)',
    distractors=[
        ('floor(log10(1/pow(r,n)))+1', 'Il conto va rifatto con le rese date.'),
        ('floor(log10(1/pow(r,n)))+2', 'Il conto va rifatto con le rese date.'),
        ('floor(log10(pow(r,n)))', 'Quella è la resa complessiva; serve il suo inverso.'),
        ('floor(log10(n/r))', 'Le rese si moltiplicano: \\(r^n\\).'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-15')
