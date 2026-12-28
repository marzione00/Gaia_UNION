"""I quattro laboratori sui circuiti quantistici (3.17.0). Gli attesi vengono dai conti delle lezioni, provati anche da
tests/frontiera/conti-circuiti.test.mjs."""

from .banco import banco, corsa, dopo
from .laboratori_neurali import MENU
from .laboratori_quantistica import _premi
from .laboratori_statistica import _legge


async def _traguardo(v, nome):
    v.check(f'{nome}, il traguardo si accende', await v.pg.locator('.lab-esito.si').count() == 1)


async def giri(v):
    """Due radici di X, la H ritrovata da asse e angolo, le tre manopole al loro posto, un colpo e tre colpi."""

    async def porta(v, nome):
        for _ in range(2):
            await _premi(v, 'Applica la porta', 'Apply the gate')
        await _legge(v, nome, v.T('90° attorno a x|√X √X|100%', '90° about x|√X √X|100%'))
        await _premi(v, 'Ricomincia', 'Start again')
        await _legge(v, nome, v.T('nessuna|0%', 'none|0%'))

    async def matrice(v, nome):
        await _premi(v, 'Mostra H', 'Show H')
        await _legge(v, nome, '0|50%|')
        await _legge(v, nome, v.T('È la porta H', 'It is the gate H'), 'esito')

    async def manopole(v, nome):
        await _premi(v, 'Mostra i tre angoli', 'Show the three angles')
        await _legge(v, nome, '0°|0%')
        await _traguardo(v, nome)

    await banco(v, 'giri', [porta, matrice, manopole, dopo([(0, 20)], '9.55%|0.912%|216°')])


async def registro(v):
    """Lo scambio con tre CNOT, due qubit che si intrecciano, lo scarto disfatto, otto valori e una risposta."""

    async def tabellone(v, nome):
        for mossa in ('CNOT 1 0', 'CNOT 0 1', 'CNOT 1 0'):
            await _premi(v, mossa, mossa)
        await _legge(v, nome, v.T('3|4 su 4', '3|4 of 4'))
        await _traguardo(v, nome)
        await _premi(v, 'Annulla l’ultima', 'Undo the last')
        await _legge(v, nome, '2|')

    async def rinculo(v, nome):
        await _legge(v, nome, '|+⟩ → |-⟩')
        await v.pg.locator(MENU).nth(1).select_option('0')
        await _legge(v, nome, v.T('sono intrecciati', 'are entangled'), 'esito')

    async def scarto(v, nome):
        await v.pg.locator('.lab .lab-spunta input').check()
        await _legge(v, nome, v.T('Lo scarto è tornato a 0', 'The garbage is back at 0'), 'esito')

    async def valori(v, nome):
        await _legge(v, nome, v.T('8|12.5%|0|0 su 8', '8|12.5%|0|0 of 8'))
        await _premi(v, 'Prepara e misura', 'Prepare and measure')
        await _legge(v, nome, v.T('|1|1 su 8', '|1|1 of 8'))
        await _premi(v, 'Prepara soltanto', 'Only prepare')
        await _legge(v, nome, '8|12.5%|')

    await banco(v, 'registro', [tabellone, rinculo, scarto, valori])


async def officina(v):
    """Sette T, i tre pezzi con il controllo a zero, otto porte che diventano una, la stella, le righe fino in fondo."""

    async def pezzi(v, nome):
        await v.ultimo()
        await _legge(v, nome, v.T('dove lo manda la porta intera', 'where the whole gate sends it'), 'esito')
        await v.pg.locator(MENU).nth(1).select_option(index=1)
        await v.ultimo()
        await _legge(v, nome, v.T('è tornato alla partenza', 'is back at the start'), 'esito')

    async def riscrivi(v, nome):
        await v.ultimo()
        await _legge(v, nome, '8 → 1|2 → 0|7 → 1')

    async def mappa(v, nome):
        await _legge(v, nome, v.T('4|15. invece di 3|6', '4|15. instead of 3|6'))
        await v.pg.locator(MENU).nth(1).select_option('stella')
        await _legge(v, nome, v.T('1|6. invece di 3|5', '1|6. instead of 3|5'))
        await v.ultimo()

    async def segni(v, nome):
        await v.ultimo()
        righe = ''.join(await v.pg.locator('.lab .riga-segni').all_text_contents()).replace('−', '-')
        v.check(f'{nome}, le tre righe alla fine', righe == '-XXY+ZZI+IZX', righe)

    await banco(v, 'officina', [dopo([(1, 7)], '9168|10.18°'), pezzi, riscrivi, mappa, segni])


async def esecuzioni(v):
    """Un programma sbagliato e uno corretto, la riga accesa in Q#, lo scarto con una moneta, troppi guasti."""

    async def scrivi(v, nome):
        editor = v.pg.locator('.lab textarea')
        await editor.fill('qc = QuantumCircuit(2)\nqc.h(5)')
        await _premi(v, 'Esegui il programma', 'Run the program')
        avviso = await v.pg.locator('.lab .lab-avviso').first.text_content()
        v.check(
            f'{nome}, lo sbaglio si dice con la sua riga',
            '2' in avviso and '0 a 1' in avviso or 'to 1' in avviso,
            avviso,
        )
        await editor.fill('qc = QuantumCircuit(4)\nqc.h(range(4))\nqc.measure_all()')
        await _premi(v, 'Esegui il programma', 'Run the program')
        await _legge(v, nome, '4|4|1|16')

    async def lingue(v, nome):
        await v.pg.locator(MENU).nth(1).select_option('qsharp')
        await v.ultimo()
        riga = await v.pg.locator('.lab .lab-codice .qui').text_content()
        v.check(f'{nome}, in Q# il controllo sta davanti', riga.strip().startswith('Controlled R1([q[1]]'), riga)

    async def esperimento(v, nome):
        await corsa(v, 0, 0.6)
        await _legge(v, nome, '|1.564|')
        await _legge(v, nome, v.T('altre esecuzioni non aiutano', 'more runs do not help'), 'esito')

    await banco(v, 'esecuzioni', [scrivi, lingue, dopo([(0, 0.5)], '0.0289|'), esperimento])


TUTTI = [giri, registro, officina, esecuzioni]
