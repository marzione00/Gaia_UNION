#!/usr/bin/env python3
"""Collaudo della frontiera: l'ammasso e le mappe delle galassie, i laboratori, tutte le lezioni del registro e la pagina
che le elenca, nelle due lingue, sullo schermo largo e sul telefono, dalla versione leggera e dal sito 3D. GAIA_URL cambia
indirizzo, GAIA_BROWSER cambia motore (con webkit o firefox si salta la parte 3D), GAIA_STAZIONI limita le stazioni lette
(per esempio GAIA_STAZIONI=sistemi-lineari,qubit) e GAIA_PARTI le parti eseguite: giri, lezioni, sito, ammasso."""
import asyncio, json, os, re, sys
from pathlib import Path
from playwright.async_api import async_playwright
BASE = os.environ.get('GAIA_URL', 'http://127.0.0.1:8137').rstrip('/')
MOTORE = os.environ.get('GAIA_BROWSER', 'chromium')
SCATTI = Path(os.environ.get('GAIA_SCATTI', '/tmp/frontiera')); SCATTI.mkdir(parents=True, exist_ok=True)
esiti = []
REGISTRO = json.loads((Path(__file__).resolve().parent.parent.parent / 'content/frontiera/index.json').read_text())
PRONTE = [s['id'] for g in REGISTRO['galassie'] for k in g['settori'] for s in k['stazioni'] if s['lezioni']]
LABORATORI, LEZIONI = 14, 4 * len(PRONTE)
STAZIONI = {'matematica': (40, 5), 'informatica': (24, 4), 'dati': (20, 3), 'quantum': (24, 6), 'cybersecurity': (20, 5)}
# Parole comuni dell'italiano che l'inglese non ha: se una compare nell'edizione inglese, manca una traduzione.
ITALIANO = re.compile(r"\b(della|delle|degli|dello|sulla|nella|alla|che|sono|una|perché|può|più|con|per|non(?!-)|gli|stato|parola|passo|dopo|primo|porta|filo|vettore|matrice|autovettore|lezione|laboratorio|esercizio|soluzione|pari|dispari|destra|sinistra|ferma|riporto|scorri|torna|cerca|segna|fine|inizio|chiamate|pila|albero|nessuno|legge|scrive)\b", re.I)


def check(nome, ok, nota=''):
    esiti.append(bool(ok)); print('PASS' if ok else 'FAIL', nome, '' if ok else str(nota)[:400], flush=True)


PAGINA = "[...document.querySelectorAll('.libro:not([hidden]) .libro-pagina')].at(-1)"
LARGO = "()=>{const p=" + PAGINA + ";return p.scrollWidth<=p.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1}"
TESTO = "()=>{const c=" + PAGINA + ".cloneNode(true);c.querySelectorAll('mjx-container,script,style').forEach(x=>x.remove());return [c.textContent,...[...c.querySelectorAll('[aria-label]')].map(x=>x.getAttribute('aria-label'))].join(' \\n ')}"
NOMI = """()=>{const p=""" + PAGINA + """,g=[],vis=x=>x.getClientRects().length,nome=x=>(x.getAttribute('aria-label')||x.textContent||x.closest('label')?.textContent||'').trim();
 p.querySelectorAll('button,input,select,a').forEach(x=>{if(vis(x)&&!nome(x)&&!x.labels?.length)g.push(x.outerHTML.slice(0,90))});p.querySelectorAll('svg[role=img],svg[role=slider]').forEach(x=>{if(!x.getAttribute('aria-label')&&!x.closest('mjx-container'))g.push('svg senza nome '+x.getAttribute('class'))});
 const ids=[...p.querySelectorAll('[id]')].filter(x=>!x.closest('mjx-container')).map(x=>x.id);if(new Set(ids).size!==ids.length)g.push('id ripetuti');return g.slice(0,5)}"""


async def giro(b, nome, vista, lingua):
    en = lingua == 'en'; ctx = await b.new_context(viewport=vista, has_touch=vista['width'] < 600); pg = await ctx.new_page(); errori = []
    pg.on('pageerror', lambda e: errori.append(str(e))); pg.on('console', lambda m: errori.append(m.text) if m.type in ('error', 'warning') else None)
    URL = BASE + ('/en' if en else '') + '/leggera.html'; T = lambda it, inglese: inglese if en else it; testi = []

    async def comune(cosa):
        check(f'{nome}: {cosa}, nessuno scorrimento di lato', await pg.evaluate(LARGO)); x = await pg.evaluate(NOMI); check(f'{nome}: {cosa}, ogni comando ha un nome', not x, x); testi.append(await pg.evaluate(TESTO))

    async def apri(lab):
        await pg.goto(f'{URL}#/frontiera?lab={lab}'); await pg.reload(); await pg.wait_for_selector('.lab', timeout=20000); await pg.wait_for_timeout(500)

    async def esito(): return await pg.evaluate("document.querySelector('.lab-esito').textContent")

    async def ultimo(): await pg.locator('.lab-freccia').nth(4).click(); await pg.wait_for_timeout(60)
    await pg.goto(URL + '#/frontiera'); await pg.reload(); await pg.wait_for_selector('.fr-galassie li')
    check(f'{nome}: la pagina elenca {LABORATORI} laboratori, cinque galassie e {LEZIONI} lezioni', await pg.evaluate("[document.querySelectorAll('[data-va^=\"lab:\"]').length,document.querySelectorAll('.fr-galassie li').length,document.querySelectorAll('[data-va^=\"lezione:\"]').length].join()") == f'{LABORATORI},5,{LEZIONI}')
    await comune('indice'); await pg.screenshot(path=SCATTI / f'{nome}-indice.png')
    # Le mappe disegnate: ogni galassia ha tutte le sue stazioni, e una stazione accesa porta alle sue lezioni.
    for g, quante in STAZIONI.items():
        await pg.goto(f'{URL}#/frontiera?galassia={g}'); await pg.wait_for_function("g=>document.querySelector('.fr-schede [aria-current]')?.dataset.va==='galassia:'+g", arg=g); c = await pg.evaluate("[document.querySelectorAll('.fr-carta svg a').length,document.querySelectorAll('.fr-carta svg text').length,document.querySelectorAll('.fr-allestimento li,.fr-stazioni button').length]")
        check(f'{nome}: la mappa di {g} ha {quante[0]} stazioni e {quante[1]} settori, e il pannello le elenca', c == [quante[0], quante[1], quante[0]], c); await comune('mappa ' + g)
    await pg.goto(f'{URL}#/frontiera?galassia=quantum'); await pg.wait_for_selector('.fr-carta .viva'); await pg.screenshot(path=SCATTI / f'{nome}-mappa.png'); await pg.locator('.fr-carta .viva .tocco').click(); await pg.wait_for_selector('.fr-quattro'); await pg.wait_for_timeout(700); await comune('stazione')
    check(f'{nome}: toccando la stazione accesa compaiono le quattro lezioni, in vista', 'stazione=qubit' in pg.url and await pg.locator('.fr-quattro button').count() == 4 and await pg.evaluate("document.querySelector('.fr-quattro').getBoundingClientRect().top<innerHeight*.7"), pg.url)
    await pg.locator('.fr-quattro button').first.click(); await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000); await pg.keyboard.press('Escape'); await pg.wait_for_selector('.fr-quattro'); check(f'{nome}: chiudendo la lezione si torna alla stazione', 'stazione=qubit' in pg.url, pg.url)
    # Autovettori: le frecce portano v sulla bisettrice, dove il laboratorio riconosce l'autovettore.
    await apri('autovettori'); await comune('autovettori'); await pg.locator('.lab-piano').focus()
    for _ in range(25): await pg.keyboard.press('ArrowLeft')
    e = await esito(); check(f'{nome}: a 45° v è un autovettore con λ = 3', 'λ = 3' in e and await pg.locator('.lab-esito.si').count() == 1, e)
    check(f'{nome}: la formula di Av è composta', await pg.locator('.lab-formula mjx-container').count() >= 1); testi.append(e)
    q = await pg.locator('.lab-piano').bounding_box(); g = await pg.locator('.lab-presa').bounding_box(); m = pg.mouse; await m.move(g['x'] + 28, g['y'] + 28); await m.down(); await m.move(q['x'] + q['width'] * .3, q['y'] + q['height'] * .3, steps=6); await m.up(); e = await esito()
    check(f'{nome}: trascinando la punta di v si trova la seconda direzione', 'λ = 1' in e, e); check(f'{nome}: fuori dalla punta la figura lascia scorrere la pagina', await pg.evaluate("getComputedStyle(document.querySelector('.lab-piano')).touchAction") == 'auto'); testi.append(e)
    await pg.locator('.lab-comandi select').select_option('rotazione'); e = await esito(); check(f'{nome}: la rotazione cambia ogni direzione', T('complessi', 'complex') in e, e); testi.append(e)
    await pg.locator('.lab-altro summary').click(); await pg.wait_for_timeout(700); check(f'{nome}: gli autovalori della rotazione sono ±i', await pg.locator('.lab-altro mjx-container').count() == 2)
    await pg.screenshot(path=SCATTI / f'{nome}-autovettori.png')
    # Il metodo delle potenze: con la matrice simmetrica v si avvicina alla direzione dell'autovalore maggiore.
    await apri('autovettori'); potenze = pg.locator('.lab-riga button', has_text=T('Metti v dove sta Av', 'Put v where Av is'))
    for _ in range(8): await potenze.click()
    e = await esito(); check(f'{nome}: mettendo v dove sta Av si arriva a λ = 3', 'λ = 3' in e and await pg.locator('.lab-piano .scia').count() == 8, e); testi.append(await pg.evaluate(TESTO))
    # Ricorsione: Fibonacci di 4 fa nove chiamate; il codice cambia lingua di programmazione.
    await apri('ricorsione'); await comune('ricorsione'); await pg.locator('.lab-comandi select').first.select_option('fibonacci'); await ultimo()
    check(f'{nome}: fib(4) = 3 con nove chiamate', await esito() == 'fib(4) = 2 + 1 = 3.' and await pg.locator('.lab-albero .nodo').count() == 9 and ': 9' in await pg.locator('.lab-conti').text_content(), await esito())
    await pg.locator('.lab-comandi select').last.select_option('cpp'); check(f'{nome}: il codice passa in C++ con la riga in evidenza', 'long fib(int n)' in await pg.locator('.lab-codice').text_content() and await pg.locator('.lab-codice li.qui').count() == 1)
    await pg.locator('.lab-freccia').nth(1).focus(); await pg.keyboard.press('Home'); check(f'{nome}: Home torna al primo passo', (await pg.locator('.lab-conto').text_content()).startswith('0 '))
    for f in ['fattoriale', 'potenza', 'mcd', 'hanoi', 'ricerca', 'fusione']:
        await pg.locator('.lab-comandi select').first.select_option(f); n = int(await pg.locator('.lab-passi input').get_attribute('max'))
        testi.append(await pg.evaluate("""n=>{const r=document.querySelector('.lab-passi input'),o=[];for(let i=0;i<=n;i++){r.value=i;r.dispatchEvent(new Event('input'));o.push(document.querySelector('.lab-esito').textContent)}return document.querySelector('.lab-codice').textContent+' '+document.querySelector('.lab-albero').textContent+' '+o.join(' ')}""", n))
    check(f'{nome}: le sette funzioni girano, e il codice inglese ha nomi inglesi', (T('fondi(', 'merge(') in testi[-1]) and (T('ordina', 'sort') in testi[-1]))
    await pg.screenshot(path=SCATTI / f'{nome}-ricorsione.png')
    # Automi: una parola letta fino in fondo, la trasformazione in deterministico, una casella sbagliata.
    await apri('automi'); await comune('automi'); await pg.locator('.lab-comandi input').fill('101'); await ultimo(); e = await esito(); check(f'{nome}: 101 ha un numero pari di 1', T('accettata', 'accepted') in e, e); testi.append(e)
    await pg.locator('.lab-comandi input').fill('10'); await ultimo(); e = await esito(); check(f'{nome}: 10 è rifiutata', T('rifiutata', 'rejected') in e, e); testi.append(e)
    await pg.locator('.lab-comandi select').select_option('fine'); prima = await pg.locator('.lab-parole').text_content(); await pg.locator('.lab-altro summary').click(); await pg.locator('.lab-altro button', has_text=T('Rendi deterministico', 'Make deterministic')).click()
    check(f'{nome}: l’automa deterministico accetta le stesse parole', await pg.locator('.lab-parole').text_content() == prima and await pg.locator('.lab-altro button', has_text=T('Rendi deterministico', 'Make deterministic')).is_disabled())
    await pg.locator('.lab-tabella input[type=text]').first.fill('z9'); await pg.locator('.lab-tabella input[type=text]').first.blur(); e = await pg.locator('.lab-avviso').text_content(); check(f'{nome}: uno stato inesistente è spiegato', 'z9' in e, e); testi.append(await pg.evaluate(TESTO))
    await comune('automi aperti'); await pg.screenshot(path=SCATTI / f'{nome}-automi.png')
    # Macchina di Turing: 1011 + 1 = 1100; un palindromo e una parola che non lo è.
    await apri('turing'); await comune('turing'); await ultimo(); e = await esito(); check(f'{nome}: 1011 più 1 fa 1100', '1100' in e, e); testi.append(e)
    for q, p, buona in [('palindromi', 'abba', True), ('palindromi', 'abb', False), ('uguali', 'aabb', True), ('uguali', 'aab', False)]:
        await pg.locator('.lab-comandi select').select_option(q); await pg.locator('.lab-comandi input').fill(p); await ultimo(); check(f'{nome}: {q}, {p}', await pg.locator('.lab-esito.' + ('si' if buona else 'no')).count() == 1, await esito()); testi.append(await pg.evaluate(TESTO))
    await pg.screenshot(path=SCATTI / f'{nome}-turing.png')
    # Circuiti: la coppia di Bell, una porta posata e tolta, Grover con un esito certo.
    await apri('circuiti'); await comune('circuiti'); await pg.wait_for_selector('.lab-formula mjx-container')
    quote = "[...document.querySelectorAll('.lab-barre:not(.misure) .barra')].filter(x=>!x.classList.contains('spenta')).map(x=>x.querySelector('.nome').textContent+x.querySelector('.quota').textContent).join()"
    check(f'{nome}: la coppia di Bell ha due esiti al 50%', await pg.evaluate(quote) == '|00⟩50%,|11⟩50%', await pg.evaluate(quote))
    await pg.locator('[data-porta=X]').click(); await pg.locator('.posto').first.click(); check(f'{nome}: la porta X sul primo filo scambia gli esiti', await pg.evaluate(quote) == '|01⟩50%,|10⟩50%', await pg.evaluate(quote))
    await pg.locator('.lab-fili .porta').last.click(); check(f'{nome}: toccare la porta la toglie', await pg.evaluate(quote) == '|00⟩50%,|11⟩50%')
    await pg.locator('[data-porta=CX]').click(); await pg.locator('.posto').nth(1).click(); testi.append(await esito()); await pg.locator('.posto').first.click(); check(f'{nome}: CNOT prende prima il controllo e poi il bersaglio', await pg.evaluate(quote) == '|00⟩50%,|01⟩50%', await pg.evaluate(quote))
    await pg.locator('.lab-comandi select').select_option('grover'); check(f'{nome}: Grover trova |11⟩ con certezza', await pg.evaluate(quote) == '|11⟩100%', await pg.evaluate(quote))
    await pg.locator('.lab-altro summary').click(); q = await pg.locator('.lab-qiskit').text_content(); check(f'{nome}: il codice Qiskit porta l’avvertenza sull’ordine', 'QuantumCircuit(2)' in q and '#' in q, q); testi.append(await pg.evaluate(TESTO)); await comune('circuiti aperti')
    for k in ['fase', 'nascosta', 'fourier']:
        await pg.locator('.lab-comandi select').select_option(k)
        for i in range(3): await pg.locator('.lab-freccia').nth(1).click(); testi.append(await esito())
    await pg.wait_for_timeout(500); await pg.screenshot(path=SCATTI / f'{nome}-circuiti.png')
    # Sfera di Bloch: H, T, H da |0⟩; una misura ripetuta dà lo stesso esito; lo stato si riprepara.
    await apri('bloch'); await comune('sfera'); await pg.locator('.lab-comandi select').select_option('0')
    for g in ['H', 'T', 'H']: await pg.locator('.lab-tavola button', has_text=g).first.click()
    barre = "[...document.querySelectorAll('.lab-bloch .barra')].map(x=>x.querySelector('.nome').textContent+x.querySelector('.quota').textContent.replace(',','.')).join()"
    check(f'{nome}: H, T, H danno 0 con probabilità 85,4%', await pg.evaluate(barre) == '|0⟩85.4%,|1⟩14.6%,|+⟩50%,|−⟩50%,|i⟩14.6%,|−i⟩85.4%', await pg.evaluate(barre)); testi.append(await esito())
    lungo = pg.locator('.lab-bloch button', has_text=T('Misura lungo x', 'Measure along x')); await lungo.click(); uno = await pg.evaluate(barre); testi.append(await esito())
    for _ in range(4): await lungo.click()
    check(f'{nome}: la misura ripetuta lungo x conferma il primo esito', await pg.evaluate(barre) == uno and ('|+⟩100%' in uno or '|−⟩100%' in uno) and '5' in await pg.locator('.lab-bloch .lab-lato > .lab-legenda').text_content(), uno); testi.append(await pg.evaluate(TESTO))
    await pg.locator('.lab-bloch button', has_text=T('Prepara di nuovo', 'Prepare the state')).click(); check(f'{nome}: lo stato si riprepara', '|0⟩85.4%' in await pg.evaluate(barre))
    await pg.locator('.lab-corsa input').first.fill('90'); await pg.locator('.lab-corsa input').last.fill('90'); check(f'{nome}: con θ e φ a 90° lo stato è |i⟩', '|i⟩100%' in await pg.evaluate(barre), await pg.evaluate(barre)); await pg.screenshot(path=SCATTI / f'{nome}-bloch.png')
    # Eliminazione di Gauss: una mossa scelta a mano, un moltiplicatore scritto male, l'algoritmo fino in fondo, il ritorno.
    await apri('gauss'); await comune('gauss'); k = pg.locator('.lab-comandi input[type=text]'); applica = pg.locator('.lab-comandi button.lab-forte')
    await k.fill('mezzo'); await applica.click(); a = await pg.locator('.lab-avviso').text_content(); check(f'{nome}: un moltiplicatore che non è un numero è spiegato', '−3/2' in a, a); testi.append(a)
    await k.fill('-1/2'); await applica.click(); check(f'{nome}: R2 − ½ R1 porta il sistema a gradini', await pg.locator('.lab-mosse li').count() == 1 and await pg.locator('.lab-esito.si').count() == 1, await esito()); testi.append(await esito())
    await pg.locator('.lab-gauss button', has_text=T('Fino in fondo', 'All the way')).click(); e = await esito(); check(f'{nome}: la forma ridotta dà x = 2, y = 1', 'x = 2, y = 1' in e, e); testi.append(e)
    for v in ['scambia', 'scala', 'somma']: await pg.locator('.lab-comandi select').first.select_option(v); testi.append(await pg.evaluate(TESTO))
    await pg.locator('.lab-gauss button', has_text=T('Ricomincia', 'Start again')).click(); check(f'{nome}: si torna al sistema di partenza', await pg.locator('.lab-mosse li').count() == 0); await pg.screenshot(path=SCATTI / f'{nome}-gauss.png')
    # Trasformazioni e minimi quadrati, come si aprono dalla pagina dei laboratori.
    await apri('trasformazioni'); await comune('trasformazioni'); await pg.screenshot(path=SCATTI / f'{nome}-trasformazioni.png')
    await apri('minimi'); await comune('minimi'); testi.append(await esito()); await pg.locator('.lab-minimi button', has_text=T('Metti la retta migliore', 'Place the best line')).click(); e = await esito(); z = await pg.evaluate("[...document.querySelectorAll('.lab-somme dd')].map(x=>x.textContent).join()"); check(f'{nome}: la retta migliore annulla le due somme degli scarti', await pg.locator('.lab-esito.si').count() == 1 and z.replace('.', ',').split(',')[-2:] == ['0', '0'], [e, z]); testi.append(e); await pg.screenshot(path=SCATTI / f'{nome}-minimi.png')
    # Probabilità (3.6.0): ogni laboratorio dà i numeri noti, risponde ai comandi e torna alla partenza.
    punto = lambda t: t.replace(',', '.'); conti = "[...document.querySelectorAll('.lab-somme dd')].map(x=>x.textContent).join('|')"; tasto = lambda it, inglese: pg.locator('.lab button', has_text=T(it, inglese)).first
    await apri('bayes'); await comune('bayes'); e = punto(await esito()); testi.append(e); check(f'{nome}: un positivo su sei e mezzo è malato', '59' in e and '15.4%' in e, e); await tasto('Arriva un secondo segnale', 'A second signal').click(); e = punto(await esito()); testi.append(e); check(f'{nome}: il secondo segnale porta la fiducia al 76,6%', '76.6%' in e, e)
    await tasto('Ricomincia', 'Start again').click(); check(f'{nome}: Bayes torna alla partenza', '15.4%' in punto(await esito()))
    for k in ['posta', 'allarme']: await pg.locator('.lab-comandi select').select_option(k); testi.append(await pg.evaluate(TESTO))
    await pg.screenshot(path=SCATTI / f'{nome}-bayes.png')
    await apri('leggi'); await comune('leggi')
    for k, v in {'binomiale': '2.5', 'geometrica': '12', 'poisson': '3', 'uniforme': '0.0833', 'esponenziale': '4', 'normale': '1'}.items(): await pg.locator('.lab-comandi select').select_option(k); c = punto(await pg.evaluate(conti)); check(f'{nome}: {k}, la varianza è {v}', c.split('|')[1] == v, c); testi.append(await pg.evaluate(TESTO))
    for k in ['poisson', 'normale']: await pg.locator('.lab-comandi select').select_option(k)
    e = punto(await esito()); check(f'{nome}: la normale entro una deviazione vale 0,6827', '0.6827' in e, e); await pg.locator('.lab-comandi input[type=checkbox]').click(); await pg.wait_for_timeout(100); check(f'{nome}: la ripartizione si disegna', await pg.locator('.lab-legge .livella').count() == 2); await pg.screenshot(path=SCATTI / f'{nome}-leggi.png')
    await apri('congiunte'); await comune('congiunte'); await pg.locator('.lab-tabella thead button').first.click(); testi.append(await pg.evaluate(TESTO)); check(f'{nome}: toccando una colonna si condiziona', await pg.locator('.lab-tabella td.spenta').count() > 0); await tasto('Rendi indipendenti', 'Make independent').click(); c = (await pg.evaluate(conti)).split('|'); check(f'{nome}: le variabili rese indipendenti hanno covarianza zero', c[2:] == ['0', '0'], c); testi.append(await pg.evaluate(TESTO)); await pg.screenshot(path=SCATTI / f'{nome}-congiunte.png')
    await apri('campioni'); await comune('campioni'); a = await esito(); await tasto('Estrai di nuovo', 'Draw again').click(); check(f'{nome}: una nuova estrazione cambia le cinque medie', a != await esito(), a)
    for k in ['moneta', 'attesa', 'raro', 'pesante']: await pg.locator('.lab-comandi select').select_option(k); testi.append(await pg.evaluate(TESTO))
    await pg.screenshot(path=SCATTI / f'{nome}-campioni.png')
    await apri('entropia'); await comune('entropia'); c = punto(await pg.evaluate(conti)); check(f'{nome}: entropia e codice valgono 1,75 bit', c.split('|')[0].startswith('1.75 ') and c.split('|')[2].startswith('1.75 '), c); await tasto('Rendi uguali i pesi', 'Make the weights equal').click(); c = punto(await pg.evaluate(conti)); check(f'{nome}: con pesi uguali servono due bit', c.split('|')[0].startswith('2 '), c); testi.append(await pg.evaluate(TESTO)); await pg.screenshot(path=SCATTI / f'{nome}-entropia.png')
    # La lezione: formule, previsione, simboli legati alla figura, svolgimento a passi, domande, livelli.
    await pg.goto(URL + '#/frontiera?lezione=autovalori-1'); await pg.reload(); await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=90000)
    check(f'{nome}: le formule della lezione sono composte senza errori', await pg.evaluate("document.querySelectorAll('.libro-capitolo mjx-container').length>150&&!document.querySelector('mjx-merror,[data-mjx-error]')"))
    r = await pg.evaluate("""async()=>{const q=(s,r=document)=>r.querySelector(s),A=(s,r=document)=>[...r.querySelectorAll(s)],aspetta=ms=>new Promise(f=>setTimeout(f,ms)),o={};
      const p=q('[data-previsione]');o.prima=q('.fr-esito',p).hidden;A('.fr-scelte button',p)[0].click();o.dopo=!q('.fr-esito',p).hidden&&A('.giusta',p).length===1&&A('.altra',p).length===1;
      const L=q('[data-lettura]');q('[data-parte=l]',L).click();o.acceso=A('svg.libro-svg .fr-qui',L).length>=4&&A('mjx-container svg .fr-qui',L).length===1&&A('.fr-spenta',L).length>=2;q('[data-parte=l]',L).click();o.spento=A('.fr-qui',L).length===0;
      const s=q('.libro-esercizio'),d=q('details',s);d.open=true;await aspetta(80);const passi=A('.fr-svolgimento>li',s);o.passi=passi.filter(x=>!x.hidden).length===1;const b=q('[data-azione=passo]',s);while(!b.hidden)b.click();o.tutti=passi.every(x=>!x.hidden);const f=q('[data-azione=risolto]',s);o.risolto=!f.disabled;f.click();
      const D=q('[data-domanda]');A('.fr-scelte button',D)[0].click();o.perche=!A('.fr-perche',D)[0].hidden&&A('.fr-perche',D)[1].hidden;A('.fr-scelte button',D)[1].click();o.giusta=A('li.giusta',D).length===1;
      q('[data-livello=base]').click();o.base=A('.libro-sezione:not([hidden])').map(x=>x.id).join();q('[data-livello=applica]').click();o.applica=A('.libro-sezione:not([hidden])').length;return o}""")
    check(f'{nome}: la previsione svela l’esito dopo la scelta', r['prima'] and r['dopo'], r); check(f'{nome}: un simbolo accende la figura e la formula', r['acceso'] and r['spento'], r); check(f'{nome}: lo svolgimento si scopre un passo alla volta', r['passi'] and r['tutti'] and r['risolto'], r)
    check(f'{nome}: ogni alternativa di una domanda spiega il suo perché', r['perche'] and r['giusta'], r); check(f'{nome}: il livello Base toglie formule, esempi ed esercizi', r['base'] == 'problema,idea,esperimento,errori,domande,sintesi' and r['applica'] == 9, r)
    await pg.reload(); await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=90000)
    check(f'{nome}: livello ed esercizio svolto restano nel diario', await pg.evaluate("document.querySelector('[data-livello=applica]').getAttribute('aria-pressed')==='true'&&document.querySelector('[data-azione=risolto]').getAttribute('aria-pressed')==='true'"))
    await pg.evaluate("location.hash='#/frontiera?lezione=autovalori-1&s=dimostrazione'"); await pg.wait_for_timeout(500); check(f'{nome}: un collegamento a una sezione nascosta alza il livello', await pg.evaluate("!document.querySelector('#dimostrazione').hidden"))
    await pg.evaluate("document.querySelector('[data-laboratorio]').scrollIntoView()"); await pg.wait_for_selector('.fr-lab .lab', timeout=20000); await pg.wait_for_timeout(900); check(f'{nome}: i laboratori della lezione si accendono', await pg.locator('.fr-lab .lab-piano').count() >= 1); await comune('lezione')
    a = await pg.evaluate("(()=>{const l=document.querySelector('[data-azione=segnala]');l.addEventListener('click',e=>e.preventDefault());l.click();return l.href})()"); check(f'{nome}: la segnalazione porta lezione e punto', 'issues/new?' in a and 'autovalori-1' in a, a)
    await pg.screenshot(path=SCATTI / f'{nome}-lezione.png')
    if en: trovate = sorted({m.group(0) for t in testi for m in ITALIANO.finditer(t)}); check(f'{nome}: nessuna parola italiana', not trovate, trovate)
    await pg.evaluate("location.hash='#/'"); await pg.wait_for_selector('summary'); check(f'{nome}: si torna alle unità', await pg.evaluate("!document.querySelector('.libro:not([hidden])')&&!document.querySelector('#contenuto').hidden"))
    check(f'{nome}: nessun errore', not errori, errori); await ctx.close()


# Nelle lezioni inglesi «per» e «fine» sono parole inglesi.
PAROLE = lambda t: sorted({m.group(0) for m in ITALIANO.finditer(t)} - {'per', 'fine', 'Per', 'Fine'})


async def lezioni(b, lingua):
    """Le lezioni sul telefono: formule senza errori, nessuno scorrimento di lato con tutto aperto, laboratori accesi, codice."""
    en = lingua == 'en'; T = lambda it, inglese: inglese if en else it; ctx = await b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True); pg = await ctx.new_page(); errori = []
    pg.on('pageerror', lambda e: errori.append(str(e))); pg.on('console', lambda m: errori.append(m.text) if m.type in ('error', 'warning') else None)
    scelte = os.environ.get('GAIA_STAZIONI'); elenco = [s for s in PRONTE if not scelte or s in scelte.split(',')]
    for st in elenco:
        for k in range(1, 5):
            l = f'{st}-{k}'; await pg.goto(BASE + ('/en' if en else '') + f'/leggera.html#/frontiera?lezione={l}'); await pg.reload(); await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000)
            await pg.evaluate("document.querySelector('[data-livello=approfondisci]').click();document.querySelectorAll('.libro-capitolo details').forEach(d=>{d.open=true;const b=d.querySelector('[data-azione=passo]');while(b&&!b.hidden)b.click()});document.querySelectorAll('.libro-capitolo [data-domanda],.libro-capitolo [data-previsione]').forEach(d=>d.querySelectorAll('button').forEach(b=>b.click()))")
            n = await pg.locator('[data-laboratorio]').count()
            for i in range(n): await pg.evaluate("i=>document.querySelectorAll('[data-laboratorio]')[i].scrollIntoView()", i); await pg.wait_for_function("i=>document.querySelectorAll('[data-laboratorio]')[i].querySelector('.lab')", arg=i, timeout=20000)
            await pg.wait_for_timeout(700); x = await pg.evaluate(NOMI); t = await pg.evaluate(TESTO)
            fuori = await pg.evaluate("[...document.querySelectorAll('.libro-capitolo mjx-container')].filter(c=>{const r=c.getBoundingClientRect(),q=c.closest('.libro-formula,.libro-formula-lunga,table,.lab,.libro-tabella,svg');return r.width&&!q&&r.right>innerWidth-8}).length")
            check(f'{l} {lingua}: formule, larghezza, nomi e {n} laboratori', not await pg.locator('mjx-merror,[data-mjx-error],.lab-guasto').count() and await pg.evaluate(LARGO) and not x and not fuori and '$' not in t, [x, fuori, await pg.evaluate(LARGO), t[max(0, t.find('$') - 60):][:120] if '$' in t else ''])
            if en: check(f'{l}: nessuna parola italiana', not PAROLE(t), PAROLE(t))
            tasto = {'ortogonalita-e-minimi-quadrati-1': T('Vai alla proiezione', 'Go to the projection'), 'decomposizione-ai-valori-singolari-4': T('Vai alla coppia giusta', 'Go to the right pair')}.get(l)
            if tasto: await pg.locator('.fr-lab .lab button', has_text=tasto).first.click(); await pg.wait_for_timeout(200); check(f'{l} {lingua}: il pulsante porta alla posizione giusta', await pg.locator('.fr-lab .lab-esito.si').count() >= 1)
            if st == 'ricorsione': check(f'{l} {lingua}: il codice porta titolo, uscita e pulsante', await pg.evaluate("[...document.querySelectorAll('.fr-codice')].length>=1&&[...document.querySelectorAll('.fr-codice')].every(f=>f.querySelector('.fr-uscita')&&f.querySelector('[data-azione=copia]')&&f.querySelector('b,i,em,span'))"))
    await pg.evaluate("document.querySelector('.fr-accanto a,.fr-accanto button').click()"); await pg.wait_for_function("x=>location.hash.includes(x)", arg=elenco[-1] + '-3', timeout=8000); check(f'{lingua}: dalla quarta lezione si passa alla terza', True)
    check(f'lezioni {lingua}: nessun errore', not errori, errori); await ctx.close()


async def tre(b, lingua):
    en = lingua == 'en'; ctx = await b.new_context(viewport={'width': 1280, 'height': 800}); pg = await ctx.new_page(); errori = []; pg.on('pageerror', lambda e: errori.append(str(e)))
    await pg.goto(BASE + ('/en' if en else '') + '/index.html'); await pg.wait_for_function('window.GAIA?.state.loaded', timeout=120000); await pg.evaluate("GAIA.atlas.close();GAIA.state.tour=null;GAIA.state.keyGuide=false;GAIA.route('lab')"); await pg.wait_for_timeout(900)
    await pg.evaluate("GAIA.buttons.find(b=>b.id==='lab-frontiera').action()"); await pg.wait_for_selector('.fr-galassie li', timeout=30000); check(f'sito 3D {lingua}: la scheda Frontiera dei laboratori apre la pagina', '#/frontiera' in pg.url)
    await pg.locator('[data-va="lab:automi"]').click(); await pg.wait_for_selector('.lab-grafo'); check(f'sito 3D {lingua}: un laboratorio ha il suo indirizzo', pg.url.endswith('#/frontiera?lab=automi'), pg.url)
    await pg.locator('.lab-comandi input').fill('1101'); check(f'sito 3D {lingua}: la tastiera resta al laboratorio', await pg.locator('.lab-comandi input').input_value() == '1101' and 'lab=automi' in pg.url)
    await pg.go_back(); await pg.wait_for_selector('.fr-galassie li'); await pg.locator('[data-va="lezione:autovalori-1"]').click(); await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000); await pg.wait_for_timeout(600)
    check(f'sito 3D {lingua}: la lezione si apre ed entra in «Riprendi»', await pg.evaluate("JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>localStorage[k].includes('\"schema\"'))||'x')||'{}').ultimo?.id") == 'autovalori-1')
    await pg.keyboard.press('Escape'); await pg.wait_for_selector('.fr-galassie li'); await pg.keyboard.press('Escape'); await pg.wait_for_selector('.fr-aperta'); await pg.wait_for_timeout(700); ammasso = pg.url; await pg.keyboard.press('Escape'); await pg.wait_for_timeout(900); check(f'sito 3D {lingua}: Esc risale dalla lezione all’elenco, all’ammasso e ai laboratori', ammasso.endswith('#/frontiera') and '#/lab' in pg.url, [ammasso, pg.url])
    check(f'sito 3D {lingua}: nessun errore', not errori, errori); await ctx.close()


async def galassie(b, lingua, vista):
    """L'ammasso e le mappe in 3D: dall'ingresso a una lezione, il ritorno livello per livello, il puntatore e i tasti."""
    en, tel = lingua == 'en', vista['width'] < 850; nome = f"ammasso {'telefono' if tel else 'largo'} {lingua}"; ctx = await b.new_context(viewport=vista, has_touch=tel); pg = await ctx.new_page(); errori = []
    pg.on('pageerror', lambda e: errori.append(str(e))); pg.on('console', lambda m: errori.append(m.text) if m.type == 'error' else None)
    # L'indirizzo cambia subito e la camera parte al quadro seguente: si aspetta che la scena mostri la galassia dell'indirizzo, con i suoi punti.
    FERMA = "(()=>{const A=window.GAIA?.ammasso,g=new URLSearchParams(location.hash.split('?')[1]||'').get('galassia');return A&&GAIA.frontiera.mappa3D&&!A.volo&&A.pronta&&(A.scelta||null)===g&&(!g||A.punti.length>0)})()"
    if os.environ.get('GAIA_LENTO'): await (await ctx.new_cdp_session(pg)).send('Emulation.setCPUThrottlingRate', {'rate': float(os.environ['GAIA_LENTO'])})

    async def ferma(): await pg.wait_for_function(FERMA, timeout=90000); await pg.wait_for_timeout(400)

    async def premi(x): await pg.wait_for_function("x=>GAIA.buttons.some(b=>b.id===x)", arg=x, timeout=30000); await pg.evaluate("x=>GAIA.buttons.find(b=>b.id===x).action()", x)

    async def testo(): return await pg.evaluate("document.querySelector('.fr-lati').innerText+' '+[...document.querySelectorAll('.fr-lati [aria-label]')].map(x=>x.getAttribute('aria-label')).join(' ')+' '+GAIA.buttons.filter(b=>b.id.startsWith('ammasso-')).map(b=>b.label).join(' ')")
    await pg.goto(BASE + ('/en' if en else '') + '/index.html'); await pg.wait_for_function('window.GAIA?.state.loaded', timeout=120000); await pg.evaluate("GAIA.state.tour=null;GAIA.state.keyGuide=false;GAIA.store.data.atlas.guideDone=true"); await premi('atlas-welcome-frontier'); await ferma()
    c = await pg.evaluate("GAIA.buttons.filter(b=>b.id.startsWith('ammasso-')).map(b=>({id:b.id,x:b.x,y:b.y,w:b.w,h:b.h}))"); check(f'{nome}: dall’ingresso si apre l’ammasso con sei galassie, tutte sullo schermo', len(c) == 6 and pg.url.endswith('#/frontiera') and all(q['x'] > -2 and q['x'] + q['w'] < vista['width'] + 2 and q['y'] > 90 and q['y'] + q['h'] < vista['height'] - 25 for q in c), c)
    check(f'{nome}: le galassie si leggono anche senza vederle', await pg.evaluate("[...document.querySelectorAll('[data-id^=ammasso-]')].filter(x=>(x.getAttribute('aria-label')||x.textContent).length>12).length") == 6); testi = [await testo()]; await pg.screenshot(path=SCATTI / f'{nome}.png'.replace(' ', '-'))
    q = next(x for x in c if x['id'] == 'ammasso-quantum'); await pg.mouse.click(q['x'] + q['w'] / 2, q['y'] + q['h'] * .4); await pg.wait_for_function("location.hash.includes('galassia=quantum')", timeout=20000); await ferma()
    p = await pg.evaluate("(()=>{const p=GAIA.ammasso.punti.find(p=>p.id==='qubit');return [p.x,p.y,GAIA.ammasso.punti.length,GAIA.renderer.frameStats.stars]})()"); check(f'{nome}: toccando una galassia ci si arriva, con le sue stazioni e le sue stelle', p[2] == 24 and p[3] > 20000, p); testi.append(await testo()); await pg.screenshot(path=SCATTI / f'{nome}-galassia.png'.replace(' ', '-'))
    await pg.mouse.click(p[0], p[1]); await pg.wait_for_selector('.fr-quattro', timeout=20000); check(f'{nome}: toccando il segno della stazione compaiono le quattro lezioni', 'stazione=qubit' in pg.url and await pg.locator('.fr-quattro button').count() == 4, pg.url); testi.append(await testo())
    await pg.locator('.fr-quattro button').first.click(); await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000); await pg.wait_for_timeout(500); luoghi = [pg.url.split('#')[1]]
    for _ in range(4): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(1500); luoghi.append(pg.url.split('#')[1].split('?unit')[0])
    check(f'{nome}: Esc risale di un livello alla volta', luoghi == ['/frontiera?lezione=qubit-1', '/frontiera?galassia=quantum&stazione=qubit', '/frontiera?galassia=quantum', '/frontiera', '/galaxy'], luoghi)
    # Tre tocchi al massimo: la frontiera riapre l'ultima galassia, e da lì l'elenco porta a ogni lezione.
    await pg.evaluate("GAIA.apriFrontiera&&GAIA.atlas.open('welcome')"); await premi('atlas-welcome-frontier'); await ferma(); check(f'{nome}: la frontiera riapre l’ultima galassia visitata', pg.url.endswith('galassia=quantum'), pg.url)
    await pg.locator('.fr-elenco').click(); await pg.wait_for_selector('.fr-galassie li'); check(f'{nome}: ingresso, elenco, lezione: tre tocchi', await pg.locator('[data-va^="lezione:"]').count() == LEZIONI); await pg.locator('.fr-galassie button').nth(1).click(); await ferma()
    # Tutte le mappe: ogni stazione dentro il riquadro libero, raggiungibile col puntatore.
    for g, quante in STAZIONI.items():
        await pg.evaluate("g=>GAIA.apriFrontiera({galassia:g})", g); await pg.wait_for_function("g=>GAIA.ammasso.scelta===g", arg=g); await ferma()
        x = await pg.evaluate("(()=>{const A=GAIA.ammasso,L=A.libero;return [A.punti.length,A.punti.filter(p=>p.x<L.x||p.x>L.x+L.w||p.y<L.y||p.y>L.y+L.h).length,A.punti.filter(p=>A.sotto(p.x,p.y)?.stazione!==p.id).length,document.querySelector('.fr-pannello').scrollWidth-document.querySelector('.fr-pannello').clientWidth,(()=>{const b=document.querySelector('.fr-schede [aria-current]').getBoundingClientRect(),r=document.querySelector('.fr-schede').getBoundingClientRect();return b.left>=r.left-1&&b.right<=r.right+1})()]})()"); check(f'{nome}: {g}, {quante[0]} stazioni in vista e raggiungibili, scheda accesa', x[0] == quante[0] and x[1:3] == [0, 0] and x[3] <= 1 and x[4], x); testi.append(await testo())
    # Il puntatore gira la vista, la rotella allontana fino a risalire; i tasti fanno lo stesso.
    L = await pg.evaluate("GAIA.ammasso.libero"); cx, cy = L['x'] + L['w'] / 2, L['y'] + L['h'] / 2; g0 = await pg.evaluate("GAIA.ammasso.giro"); await pg.mouse.move(cx, cy); await pg.mouse.down(); await pg.mouse.move(cx + 60, cy + 10, steps=5); await pg.mouse.up(); await pg.wait_for_timeout(300)
    g1 = await pg.evaluate("GAIA.ammasso.giro"); await pg.evaluate("document.activeElement?.blur()"); await pg.keyboard.press('ArrowLeft'); g2 = await pg.evaluate("GAIA.ammasso.giro"); await pg.keyboard.press('Home'); check(f'{nome}: trascinando e con le frecce la mappa gira, Home la rimette dritta', abs(g1 - g0) > .1 and g2 != g1 and await pg.evaluate("GAIA.ammasso.giro") == 0, [g0, g1, g2])
    for _ in range(12):
        if pg.url.endswith('#/frontiera'): break
        await pg.mouse.wheel(0, 120); await pg.wait_for_timeout(60)
    await pg.wait_for_timeout(500); check(f'{nome}: allontanandosi si risale all’ammasso', pg.url.endswith('#/frontiera'), pg.url); await ferma()
    await premi('ammasso-gaia'); await pg.wait_for_function("GAIA.state.scene==='galaxy'", timeout=30000); check(f'{nome}: GAIA porta alla sua mappa', True); await premi('atlas-cluster'); await ferma(); check(f'{nome}: dalla mappa il pulsante porta all’ammasso', pg.url.endswith('#/frontiera'), pg.url)
    if en: t = ' '.join(testi); check(f'{nome}: nessuna parola italiana', not PAROLE(t), PAROLE(t))
    check(f'{nome}: nessun errore', not errori, errori); await ctx.close()


async def main():
    async with async_playwright() as p:
        b = await getattr(p, MOTORE).launch(args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] if MOTORE == 'chromium' else [])
        parti = (os.environ.get('GAIA_PARTI') or 'giri,lezioni,sito,ammasso').split(',')
        if 'giri' in parti:
            for lingua in ('it', 'en'):
                await giro(b, f'largo {lingua}', {'width': 1366, 'height': 900}, lingua); await giro(b, f'telefono {lingua}', {'width': 390, 'height': 844}, lingua)
        if 'lezioni' in parti:
            for lingua in ('it', 'en'): await lezioni(b, lingua)
        if MOTORE == 'chromium' and 'sito' in parti:
            for lingua in ('it', 'en'): await tre(b, lingua)
        if MOTORE == 'chromium' and 'ammasso' in parti: await galassie(b, 'it', {'width': 1366, 'height': 768}); await galassie(b, 'en', {'width': 390, 'height': 844})
        await b.close()
    print(f'{sum(esiti)}/{len(esiti)}'); sys.exit(0 if all(esiti) else 1)

asyncio.run(main())
