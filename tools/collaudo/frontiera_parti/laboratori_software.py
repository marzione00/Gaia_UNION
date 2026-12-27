"""I quattro laboratori di ingegneria del software (3.12.0). Gli attrezzi comuni stanno in banco.py; `punto` cambia in punti
anche le virgole degli elenchi, e gli attesi qui sotto ne tengono conto."""

from .banco import banco, dopo, fine
from .visita import TESTO, punto

# Quanto è chiara la scritta di un pulsante, da 0 a 1.
LUCE = 'x => Math.max(...getComputedStyle(x).color.match(/\\d+/g).slice(0, 3).map(Number)) / 255'
ESEMPI = '.lab-comandi .lab-campo:not(.lab-strumento) select'


async def _scegli(v, esempio):
    """Apre uno degli esempi della lezione."""
    await v.pg.locator(ESEMPI).first.select_option(index=esempio)
    await v.pg.wait_for_timeout(60)


async def _tasti(v, *nomi):
    for italiano, inglese in nomi:
        await v.tasto(italiano, inglese).click()
        await v.pg.wait_for_timeout(60)


async def _legge(v, nome, atteso, dove='conti'):
    """Un testo che deve comparire fra i conti o nella frase, dopo i gesti fatti fin qui."""
    trovato = punto(await (v.conti() if dove == 'conti' else v.esito())).replace('−', '-')
    v.check(f'{nome}, si legge {atteso}', atteso in trovato, trovato)
    v.testi.append(await v.pg.evaluate(TESTO))


async def oggetti(v):
    """La strada più breve che rompe una promessa, un metodo che manca, la metà dei calcoli, i file riaperti."""

    async def promessa(v, nome):
        rompe = ('Cerca una strada che rompe', 'Look for a path that breaks')
        await _tasti(v, rompe)
        await _legge(v, nome, v.T('in tutti la promessa è vera', 'in all of them the promise is true'), 'esito')
        await _scegli(v, 1)
        await _tasti(v, rompe)
        await _legge(v, nome, v.T('e la promessa è falsa', 'and the promise is false'), 'esito')
        # con i campi aperti basta toccare una casella fuori dalla zona chiara
        await _scegli(v, 0)
        await v.pg.locator('.lab-comandi .lab-spunta input').check()
        await v.pg.locator('.stato-oggetto').nth(8).click()
        await _legge(v, nome, v.T('falsa', 'false'))

    async def risposta(v, nome):
        await _scegli(v, 2)
        await v.ultimo()
        await _legge(v, nome, v.T('la chiamata si ferma con un errore', 'the call stops with an error'), 'esito')
        await _scegli(v, 0)
        await v.ultimo()
        await _legge(v, nome, v.T('Figura.descrivi. poi Quadrato.area', 'Shape.describe. then Square.area'))

    async def catena(v, nome):
        await v.ultimo()
        await _legge(v, nome, '12|4|[64. 144]')
        await v.pg.locator('.lab-comandi .lab-spunta input').check()
        await v.ultimo()
        await _legge(v, nome, '6|1|[64. 144]')

    async def cresce(v, nome):
        await _tasti(v, ('Aggiungi un tipo', 'Add a type'), ('Aggiungi un’operazione', 'Add an operation'))
        await _legge(v, nome, '1|3')

    await banco(v, 'oggetti', [promessa, risposta, catena, cresce])


async def fili(v):
    """Un incremento perso, uno stallo cercato apposta, una coda con due posti, due mani su un progetto."""
    uno, due = [(f'Avanti il filo {k}', f'Move thread {k}') for k in (1, 2)]

    async def intrecci(v, nome):
        righe = v.pg.locator('.tasto-filo')
        for k in (0, 1, 0, 0, 1, 1):
            await righe.nth(k).click()
        await _legge(v, nome, 'x = 1|20')
        await v.pg.locator('.tabella-finali button').first.click()
        await _legge(v, nome, v.T('i finali possibili sono 2', 'the possible endings are 2'), 'esito')

    async def stallo(v, nome):
        await _tasti(v, uno, due)
        await _legge(v, nome, v.T('Stallo', 'Deadlock'), 'esito')
        await _scegli(v, 1)
        await _tasti(v, uno, uno, uno, uno, due, due, due, due)
        await _legge(v, nome, v.T('hanno finito', 'have finished'), 'esito')

    await banco(v, 'fili', [intrecci, stallo, dopo([(0, 2)], '22|'), dopo([(0, 2)], '19|10')])


async def compilatore(v):
    """Una formula tradotta, sessantotto istruzioni eseguite, tre operazioni al posto di sette, un nome in memoria."""

    async def fasi(v, nome):
        await v.ultimo()
        await _legge(v, nome, v.T('6 di 6', '6 of 6'))
        await _scegli(v, 3)
        await v.ultimo()
        await _legge(v, nome, v.T('controllo dei nomi', 'checking the names'), 'esito')
        riga = v.pg.locator('.riga-lunga input')
        await riga.fill('w = 2 * (s + 1)')
        await v.ultimo()
        await _legge(v, nome, v.T('6 di 6', '6 of 6'))

    async def passate(v, nome):
        await _tasti(v, ('Tutte, finché', 'All of them'))
        await _legge(v, nome, v.T('3 (erano 7)', '3 (were 7)'))

    pila = fine('68', 'esito', esempio=3)
    registri = fine('|c', esempio=2)
    await banco(v, 'compilatore', [fasi, pila, passate, registri])


async def cantiere(v):
    """Quattro prove su cinque uscite, un caso ridotto a due numeri, un conflitto deciso a mano, un ciclo sciolto."""

    async def copertura(v, nome):
        await _legge(v, nome, v.T('4 su 10', '4 of 10'))
        for prova in ('5, 2', '64, 9', '65, 2', '30, 10'):
            await v.pg.locator('.lab-due-colonne input.lab-termine-scritto').fill(prova)
            await _tasti(v, ('Aggiungi la prova', 'Add the test'))
        await v.pg.locator('.mutante.vivo').first.click()
        await _legge(v, nome, v.T('quale prova se ne accorgerebbe', 'which test would notice'), 'esito')
        chiara = await v.pg.locator('.mutante.qui').evaluate(LUCE)
        v.check(f'{nome}, l’errore scelto ha una scritta leggibile', chiara > 0.5, chiara)
        await v.pg.locator('.lab-prove input').nth(3).check()
        await _legge(v, nome, v.T('10 su 10', '10 of 10'))

    async def unione(v, nome):
        await _legge(v, nome, '|0')
        await _scegli(v, 1)
        await _legge(v, nome, v.T('chiede a qualcuno di scegliere', 'asks someone to choose'), 'esito')
        await _tasti(v, ('Tieni la prima', 'Keep the first'))
        await _legge(v, nome, v.T('ha avuto una risposta', 'has received an answer'), 'esito')

    async def dipendenze(v, nome):
        await _legge(v, nome, v.T('un ciclo li impedisce', 'a cycle prevents them'))
        await _tasti(v, ('Cambia le frecce', 'Change the arrows'))
        for modulo in (4, 1):
            await v.pg.locator('[data-modulo]').nth(modulo).click(force=True)
        await _legge(v, nome, v.T('nessuno|4|56', 'none|4|56'))

    await banco(v, 'cantiere', [copertura, fine('[1. 0]'), unione, dipendenze])


TUTTI = [oggetti, fili, compilatore, cantiere]
