/* Eksami vastused 164...201: magnetism, elektromagnetiline induktsioon, geomeetriline optika. Konspektid LAJSA12, LAJSA13, LAJSA14. */
(function () {
const R = String.raw;

A(164, [
  ['Jõujoonte kuju', R`Sirge vooluga juhtme magnetvälja jõujooned on kontsentrilised ringid, mis asuvad juhtmega ristuval tasandil ja mille keskpunkti läbib juhe.`],
  ['Kruvi reegel', R`Kui elektrivoolu suund juhtmes ühtib kruvi kulgliikumise suunaga, siis magnetvälja jõujoonte suund ühtib kruvi pöördliikumise suunaga.`],
  ['Erinevus elektriväljast', R`Magnetvälja jõujooned on suletud kõverad, elektrostaatilise välja jõujooned algavad ja lõpevad laengutel.`]
], { src: 'LAJSA12, lk 1–2', fig: FIG.sirgjuhe });

A(165, [
  ['Jõujooned', R`Mähise üksikute keerdude magnetväljad liituvad. Väli on kõige tugevam mähise sees, kus jõujooned on kõige tihedamad. Väljaspool mähist jõujooned sulguvad.`],
  ['Kruvi reegel mähise kohta', R`Kui piki mähise telge suunatud kruvi pöördliikumise suund ühtib voolusuunaga keerdudes, siis magnetvälja jõujoonte suund mähise sees ühtib kruvi kulgliikumise suunaga.`]
], { src: 'LAJSA12, lk 2–3', fig: FIG.mahis });

A(166, [
  ['Ehitus', R`Elektromagnet on suure keerdude arvuga mähis, mis on ühendatud elektromotoorjõu allikaga. Magnetvälja tugevdamiseks võib mähise sees olla rauast või muust ferromagneetilisest materjalist südamik.`],
  ['Miks mähis', R`Keerdude väljad liituvad, seega annab ka suhteliselt nõrk vool tugeva magnetvälja.`]
], { src: 'LAJSA12, lk 3', fig: FIG.elektromagnet });

A(167, [
  ['Jõujooned', R`Sirge püsimagneti väli sarnaneb vooluga sirgmähise väljale. Jõujooned väljuvad magnetist põhjapooluse kaudu ja sisenevad lõunapooluse kaudu, nad on kinnised kõverad.`],
  ['Välja põhjus', R`Välja tekitavad ümber aatomituumade tiirlevad elektronid (nagu ringvoolud) ja elektronide spinnid.`],
  ['Magnetpoolused', R`Magneti osad, kus magnetväli on kõige tugevam. Vabalt pöörlev magnet seab end Maa magnetväljas põhja-lõunasuunda, siit nimed põhja- ja lõunapoolus. Pooluseid ei saa lahutada: magneti tükeldamisel on igal tükil mõlemad poolused.`]
], { src: 'LAJSA12, lk 3–4', fig: FIG.pysimagnet });

A(168, [
  ['Ampère’i seadus', R`Magnetväljas asuvale vooluga sirgjuhtmele mõjub jõud $$F_m = BIl\sin\alpha$$ $B$ on magnetiline induktsioon (ühik 1 tesla), $I$ voolutugevus, $l$ juhtme pikkus, $\alpha$ nurk juhtme ja jõujoonte vahel.`],
  ['Vasaku käe reegel', R`Kui asetada vasak käsi nii, et magnetvälja jõujooned suunduvad peopessa ja sõrmed näitavad voolu suunda juhtmes, siis väljasirutatud pöial näitab juhtmele mõjuva magnetilise jõu suunda.`],
  ['Jõu suund', R`Jõud on risti nii juhtme kui ka jõujoontega.`]
], { src: 'LAJSA12, lk 4–5', fig: FIG.vasakkasi });

A(169, [
  ['Definitsioon', R`Magnetvoog läbi mingi avatud pinna on seda pinda läbivate magnetvälja jõujoonte arv. Ühik on 1 veeber, $1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$.`],
  ['Valem', R`$$d\Phi_B = \vec B\cdot\vec n\,dS = B\,dS\cos\alpha$$ $B$ on magnetiline induktsioon pinna asukohas, $dS$ pinnaelemendi pindala, $\vec n$ tema normaal-ühikvektor, $\alpha$ nurk vektorite $\vec B$ ja $\vec n$ vahel.`]
], { src: 'LAJSA12, lk 6', fig: FIG.vooB });

A(170, [
  ['Tuletuskäik', [
    R`Vooluga juhtmele mõjub Ampère’i jõud $F_m = BIl\sin\alpha$.`,
    R`Voolutugevus on $I = \dfrac{q}{t}$, seega $F_m = \dfrac{Bql\sin\alpha}{t}$.`,
    R`Laeng läbib aja $t$ jooksul juhtme pikkuse $l$, tema kiirus on $v = \dfrac{l}{t}$.`,
    R`Asendame: $F_L = qvB\sin\alpha$.`
  ]],
  ['Selgitused', R`$q$ on laeng, $v$ tema kiirus, $B$ magnetiline induktsioon, $\alpha$ nurk kiirusvektori ja vektori $\vec B$ vahel. Vektorkujul $\vec F_L = q\,\vec v\times\vec B$.`],
  ['Vasaku käe reegel', R`$\vec B$ läheb peopessa, pöial näitab jõudu. <b>Positiivse</b> laengu korral näitavad sõrmed liikumise suunda, <b>negatiivse</b> korral liikumisele vastupidist suunda. Samas suunas liikuvad erimärgilised osakesed kalduvad vastassuundadesse.`]
], { src: 'LAJSA12, lk 6–8', fig: FIG.lorentz });

A(171, [
  ['Trajektoori kuju (homogeenne väli)', R`<ul><li>Liikumine piki jõujooni: $\sin\alpha = 0$, jõudu ei ole, trajektoor on sirge.</li><li>Liikumine jõujoontega risti: trajektoor on ringjoon.</li><li>Liikumine nurga $\alpha$ all: trajektoor on kruvijoon.</li></ul>`],
  ['Raadius (liikumine jõujoontega risti)', [
    R`$\sin\alpha = 1$, Lorentzi jõud on $F_L = qvB$ ja ta on kiirusega risti.`,
    R`Ringjoonel liikumisel on Lorentzi jõud ja kesktõukejõud võrdsed: $qvB = \dfrac{mv^2}{r}$.`,
    R`Jagame kiirusega ja avaldame raadiuse: $r = \dfrac{mv}{qB}$.`
  ]],
  ['Tiirlemisperiood', [
    R`Periood on ringi pikkus jagatud kiirusega: $T = \dfrac{2\pi r}{v}$.`,
    R`Asendame raadiuse $r = \dfrac{mv}{qB}$.`,
    R`Kiirus taandub: $T = \dfrac{2\pi m}{qB}$. Periood ei sõltu kiirusest.`
  ]],
  ['Kruvijoon', R`Raadius $r = \dfrac{mv\sin\alpha}{qB}$ ja sammu pikkus $s = vT\cos\alpha = \dfrac{2\pi mv\cos\alpha}{qB}$.`]
], { src: 'LAJSA12, lk 8–11', fig: FIG.ringliikumine });

A(172, [
  ['Aatomisisese magnetvälja teke', R`Ümber tuuma tiirlev elektron on nagu ringvool ja tekitab <b>orbitaalmagnetvälja</b>. Lisaks tekitab iga elektron ja nukleon oma spinni tõttu <b>spinnmagnetvälja</b>.`],
  ['Diamagneetikud', R`Iga molekuli orbitaal- ja spinnväljad tasakaalustavad üksteist, molekuli summaarne väli on null. Magnetväli aines nõrgeneb vaakumiga võrreldes. Näited: plii, tina, vask.`],
  ['Paramagneetikud', R`Molekuli summaarne väli erineb mõnevõrra nullist. Ilma välise väljata on molekulide väljad soojusliikumise tõttu kaootilised ja summa on null. Välises väljas orienteeruvad nad välja suunas ja magnetväli tugevneb. Näited: alumiinium, plaatina.`],
  ['Ferromagneetikud', R`Molekuli väli erineb nullist tunduvalt. Molekulid paiknevad domeenidena, iga domeeni sees on väljad samasuunalised. Välises väljas orienteeruvad domeenid välja suunas ja magnetväli tugevneb isegi tuhandeid kordi. Näited: raud, nikkel, koobalt.`],
  ['Curie temperatuur', R`Temperatuur, mille juures domeenid desorienteeruvad ja ferromagneetik kaotab oma magnetilised omadused. Raual 770 °C.`]
], { src: 'LAJSA12, lk 11–12' });

A(173, [
  ['Aparatuur', R`Mähis, mis on ühendatud galvanomeetriga (näitab, kas vool on olemas), ja püsimagnet.`],
  ['Käik ja tulemus', R`Kui magnet ja mähis on teineteise suhtes paigal, siis galvanomeeter voolu ei näita. Kui magnetit mähise suhtes liigutada, siis näitab galvanomeeter voolu.`],
  ['Järeldus', R`Magneti liikumisel muutub mähist läbiv magnetvoog. See tekitab mähises elektromotoorjõu ja see omakorda voolu. Sellel põhineb generaator.`]
], { src: 'LAJSA13, lk 1–2', fig: FIG.faraday1 });

A(174, [
  ['Aparatuur', R`Kaks omavahel elektriliselt ühendamata mähist, mis võivad olla ühisel raudsüdamikul. Esimene on ühendatud alalispinge allikaga, teine galvanomeetriga.`],
  ['Käik ja tulemus', R`Galvanomeeter näitab voolu teises mähises siis, kui esimeses mähises vool sisse või välja lülitada, s.t kui voolutugevus muutub. Kui esimest mähist läbib alalisvool, siis teises mähises voolu ei ole.`],
  ['Järeldus', R`Voolu muutumine esimeses mähises muudab teist mähist läbivat magnetvoogu ja tekitab seal elektromotoorjõu. Sellel põhineb transformaator.`]
], { src: 'LAJSA13, lk 1–2', fig: FIG.faraday2 });

A(175, [
  ['Elektromagnetiline induktsioon', R`Elektromotoorjõu tekkimine suletud juhtivas kontuuris, kui muutub seda läbiv magnetvoog. Tekkivat voolu nimetatakse induktsioonivooluks.`],
  ['Lenzi reegel', R`Suletud juhtivas kontuuris muutuva magnetvälja tekitatud induktsioonivool on alati suunatud nii, et induktsioonivoolu magnetväli püüab takistada seda voolu tekitanud magnetvälja muutust.`]
], { src: 'LAJSA13, lk 2' });

A(176, [
  ['Mis see on', R`Generaator on seade mehaanilise energia muundamiseks elektrienergiaks. Aluseks on Faraday esimene katse.`],
  ['Tööpõhimõte', [
    R`Magneti pooluste vahel on juhtmeraam, mida läbib magnetvoog $\Phi_B = BS\cos\alpha$.`,
    R`Raam pannakse pöörlema, nurk $\alpha$ jõujoonte ja raami normaali vahel muutub.`,
    R`Koos nurgaga muutub magnetvoog.`,
    R`Muutuv magnetvoog indutseerib raamis elektromotoorjõu.`
  ]],
  ['Suurem elektromotoorjõud', R`Raami asemel võetakse $N$ keeruga mähis, siis on voog $N$ korda suurem: $\Phi_B = BSN\cos\alpha$.`]
], { src: 'LAJSA13, lk 2–3', fig: FIG.generaator });

A(177, [
  ['Ehitus', R`Transformaator on seade vahelduvpinge muundamiseks. Ta koosneb primaar- ja sekundaarmähisest, millel on ühine ferromagneetiline südamik.`],
  ['Tööpõhimõte', [
    R`Primaarmähisele antakse vahelduvpinge $U_1$, mähist läbib vahelduvvool $I_1$.`,
    R`Vahelduvvool tekitab südamikus muutuva magnetvoo.`,
    R`Muutuv magnetvoog indutseerib sekundaarmähises pinge $U_2$.`
  ]],
  ['Ülekandetegur', R`$$n = \frac{U_2}{U_1} = \frac{N_2}{N_1}$$ $n > 1$: pingekõrgendustrafo. $n < 1$: pingemadaldustrafo.`],
  ['Võimsus ja energiakaod', R`Ideaalse trafo korral $U_1I_1 = U_2I_2$: mitu korda pinge tõuseb, nii mitu korda vool nõrgeneb. Reaalse trafo korral $U_1I_1 > U_2I_2$. Kaod: 1) vaseskaod, juhtmete soojenemine, 2) rauaskaod, südamiku pidev ümbermagneetimine.`],
  ['NB!', R`Trafo töötab ainult vahelduvpingega. Alalispinge korral on magnetväli südamikus konstantne ja pinget ei indutseerita.`]
], { src: 'LAJSA13, lk 3–4', fig: FIG.trafo });

A(178, [
  ['Tuletuskäik', [
    R`Homogeenses väljas $B$ on raam, millel libiseb juhe pikkusega $l$ kiirusega $v$ risti väljaga. Juhtme vabale elektronile mõjub Lorentzi jõud $F_L = qvB$.`,
    R`Jõud liigutab elektroni läbi juhtme ja teeb tööd $A = F_Ll = qvBl$.`,
    R`Lorentzi jõud ei ole elektriline jõud, seega on see töö ka $A = q\varepsilon$. Võrdlemisel $\varepsilon = vBl$.`,
    R`Kiirus on $v = \dfrac{ds}{dt}$, seega $\varepsilon = Bl\dfrac{ds}{dt} = \dfrac{d(Bls)}{dt}$.`,
    R`$ls$ on raami pindala $S$ ja $BS$ magnetvoog $\Phi_B$, seega arvväärtus on $\varepsilon = \dfrac{d\Phi_B}{dt}$.`,
    R`Suunda kruvi reegliga võrreldes selgub, et elektromotoorjõud on vastupidise suunaga, seega lisandub miinus: $\varepsilon = -\dfrac{d\Phi_B}{dt}$.`
  ]],
  ['Sõnastus', R`Suletud juhtivas kontuuris indutseeritud elektromotoorjõud võrdub kontuuri läbiva magnetvoo muutumiskiiruse vastandväärtusega.`]
], { src: 'LAJSA13, lk 4–6', fig: FIG.raam });

A(179, [
  ['Omamagnetväli', R`Mähist läbiva voolu enda tekitatud magnetväli. Selle jõujooned läbivad mähise keerde.`],
  ['Omamagnetvoog', R`Summaarne magnetvoog läbi mähise keerdude, mille on tekitanud mähist ennast läbiv vool. Ühe keeru voog on $BS$, kogu mähise voog $\Psi_B = BSN$. See on võrdeline vooluga: $$\Psi_B = LI$$`],
  ['Induktiivsus', R`Võrdetegur $L$ on mähist iseloomustav positiivne konstant. Ühik on 1 henri (1 H).`]
], { src: 'LAJSA13, lk 7', fig: FIG.omaväli });

A(180, [
  ['Tuletuskäik', [
    R`Mähise omamagnetvoog on $\Psi_B = LI$.`,
    R`Kui vool muutub, muutub ka voog. Võtame aja järgi tuletise, $L$ on konstant: $\dfrac{d\Psi_B}{dt} = L\dfrac{dI}{dt}$.`,
    R`Induktsiooni elektromotoorjõud on magnetvoo muutumiskiiruse vastandväärtus: $\varepsilon_I = -\dfrac{d\Psi_B}{dt}$.`,
    R`Asendame: $\varepsilon_I = -L\dfrac{dI}{dt}$.`
  ]],
  ['Tähendus', R`Eneseinduktsiooni elektromotoorjõud on võrdeline voolu muutumise kiirusega ja mähise induktiivsusega. Miinus näitab, et ta on suunatud voolu muutumisele vastu ja püüab seda takistada (Lenzi reegel).`]
], { src: 'LAJSA13, lk 7–8' });

A(181, [
  ['Tuletuskäik', [
    R`Mähis ($R$, $L$) ühendatakse allikaga ($\varepsilon$, $r$). Kirchhoffi II seadus: $\varepsilon + \varepsilon_I = I(R + r)$.`,
    R`Asendame $\varepsilon_I = -L\dfrac{dI}{dt}$ ja korrastame: $\dfrac{dI}{dt} + \dfrac{R + r}{L}I - \dfrac{\varepsilon}{L} = 0$.`,
    R`Otsime lahendit kujul $I(t) = C_1e^{C_2t} + C_3$, tema tuletis on $C_1C_2e^{C_2t}$.`,
    R`Asendame võrrandisse: $C_1\left[C_2 + \dfrac{R + r}{L}\right]e^{C_2t} + \left[\dfrac{R + r}{L}C_3 - \dfrac{\varepsilon}{L}\right] = 0$.`,
    R`Mõlemad sulud peavad olema nullid: $C_2 = -\dfrac{R + r}{L}$, $C_3 = \dfrac{\varepsilon}{R + r}$.`,
    R`Algtingimusest $I(0) = 0$ saame $C_1 = -\dfrac{\varepsilon}{R + r}$.`,
    R`Tulemus: $I(t) = \dfrac{\varepsilon}{R + r}\left[1 - e^{-\frac{R + r}{L}t}\right]$.`
  ]],
  ['Graafik', R`Vool kasvab nullist ja läheneb eksponentsiaalselt väärtusele $\dfrac{\varepsilon}{R + r}$, mis on kooskõlas Ohmi seadusega. Eneseinduktsioon ei lase voolul kohe maksimumini tõusta.`]
], { src: 'LAJSA13, lk 10–12', fig: FIG.skeemL + FIG.Ikasv, note: R`Konspekti lk 12 on kirjas, et vool on peaaegu maksimaalne, kui $t \gg (R+r)/L$. Eksponendi järgi peab see olema $t \gg L/(R+r)$, praktikas umbes $5L/(R+r)$.` });

A(182, [
  ['Tuletuskäik', [
    R`Mähist läbib vool $I_0$. Lüliti lühistab mähise klemmid, allikat ringis enam pole: $\varepsilon_I = IR$.`,
    R`Asendame $\varepsilon_I = -L\dfrac{dI}{dt}$: $\dfrac{dI}{dt} + \dfrac RL I = 0$.`,
    R`Otsime lahendit kujul $I = C_1e^{C_2t} + C_3$ ja asendame võrrandisse. Saame $C_3 = 0$ ja $C_2 = -\dfrac RL$.`,
    R`Algtingimusest $I(0) = I_0$ saame $C_1 = I_0$.`,
    R`Tulemus: $I(t) = I_0e^{-\frac RLt}$.`
  ]],
  ['Relaksatsiooniaeg', R`$\tau = \dfrac LR$ on aeg, mille jooksul voolutugevus väheneb $e \approx 2.71$ korda.`],
  ['Graafik', R`Vool läheneb eksponentsiaalselt nullile. Eneseinduktsioon takistab voolu vähenemist.`]
], { src: 'LAJSA13, lk 13–14', fig: FIG.skeemL + FIG.Ikahan });

A(183, [
  ['Tuletuskäik', [
    R`Kondensaator $C$ laadub läbi eeltakisti $R$ allikast ($\varepsilon$, $r$). Kirchhoffi II seadus: $\varepsilon = Ir + IR + \dfrac qC$.`,
    R`Vool on laengu tuletis, $I = \dot q$, seega $\varepsilon = (R + r)\dot q + \dfrac qC$.`,
    R`Saame diferentsiaalvõrrandi $\dot q = -\dfrac{q}{(R + r)C} + \dfrac{\varepsilon}{R + r}$.`,
    R`Lahend, mis rahuldab tingimust $q(0) = 0$: $q(t) = \varepsilon C\left[1 - e^{-\frac{t}{C(R + r)}}\right]$.`,
    R`Võtame tuletise: $I(t) = \dot q = \dfrac{\varepsilon}{R + r}e^{-\frac{t}{C(R + r)}}$.`
  ]],
  ['Lahendi kontroll', R`Asendame $q(t)$ võrrandi paremale poolele: $$-\frac{\varepsilon}{R + r}\left[1 - e^{-\frac{t}{C(R + r)}}\right] + \frac{\varepsilon}{R + r} = \frac{\varepsilon}{R + r}e^{-\frac{t}{C(R + r)}} = \dot q$$`],
  ['Pinge kondensaatoril', R`$$U(t) = \frac{q}{C} = \varepsilon\left[1 - e^{-\frac{t}{C(R + r)}}\right]$$ Pinge läheneb elektromotoorjõule, seda aeglasemalt, mida suurem on $C(R + r)$.`],
  ['Graafik', R`Vool on alguses suurim, $I_0 = \dfrac{\varepsilon}{R + r}$, ja läheneb eksponentsiaalselt nullile.`]
], { src: 'LAJSA13, lk 16–17', fig: FIG.skeemC + FIG.Ulaad, note: R`Konspektis on lõpuni kirjutatud laeng ja pinge. Voolu valem on saadud neist konspekti seosega $I = \dot q$.` });

A(184, [
  ['Tuletuskäik', [
    R`Laetud kondensaatori plaadid ühendatakse läbi eeltakisti $R$. Allikat ringis pole: $0 = U_R + U_C = IR + \dfrac qC$.`,
    R`Vool on $I = \dot q$, seega $\dot q = -\dfrac{q}{RC}$.`,
    R`Lahend on $q(t) = q_0e^{-\frac{t}{RC}}$, sest selle tuletis on $-\dfrac{1}{RC}q_0e^{-\frac{t}{RC}} = -\dfrac{q}{RC}$.`,
    R`Algtingimusest $t = 0$ näeme, et $q_0$ on alglaeng, ja algpinge on $U_0 = \dfrac{q_0}{C}$.`,
    R`Vool: $I(t) = \dot q = -\dfrac{q_0}{RC}e^{-\frac{t}{RC}} = -\dfrac{U_0}{R}e^{-\frac{t}{RC}}$.`
  ]],
  ['Märk', R`Miinus näitab, et tühjenemisvool on laadimisvoolule vastassuunaline.`],
  ['Pinge kondensaatoril', R`$$U(t) = U_0e^{-\frac{t}{RC}}$$`],
  ['Relaksatsiooniaeg', R`$\tau = RC$ on aeg, mille jooksul pinge (ja voolu moodul) väheneb $e$ korda.`]
], { src: 'LAJSA13, lk 17–19', fig: FIG.skeemC + FIG.Utyhj, note: R`Konspektis on valem (13.13) kujul $\tau = 1/(RC)$. See ei klapi sealsamas järgneva lausega $U(\tau) = U_0/e$, mis kehtib ainult siis, kui $\tau = RC$. Voolu valem on saadud konspekti seosega $I = \dot q$.` });

A(185, [
  ['Tuletuskäik', [
    R`Pärast mähise klemmide lühistamist hoiab voolu alal magnetvälja energia. Väikese aja $dt$ jooksul läbib mähist laeng $dq = i\,dt$.`,
    R`Eneseinduktsiooni elektromotoorjõud teeb töö $dA = \varepsilon_I\,dq = \varepsilon_Ii\,dt$.`,
    R`Asendame $\varepsilon_I = -L\dfrac{di}{dt}$: $dA = -Li\,di$.`,
    R`Integreerime voolust $I$ kuni nullini: $A = -L\displaystyle\int_I^0i\,di = \dfrac{LI^2}{2}$.`,
    R`Energia jäävuse seaduse järgi võrdub see magnetvälja energiaga: $W_m = \dfrac{LI^2}{2}$.`
  ]],
  ['Võrdlus', R`Laetud kondensaatori elektrivälja energia on sarnase kujuga: $W_e = \dfrac{CU^2}{2}$.`]
], { src: 'LAJSA13, lk 14–15' });

A(186, [
  ['Geomeetrilise optika I seadus', R`Homogeenses keskkonnas levib valgus sirgjooneliselt.`],
  ['Kõrvalekalle gravitatsiooniväljas', R`Suure massiga taevakehast möödudes muudab valguskiir suunda. Kui kauge tähe valgus möödub Päikesest, näeb vaatleja tähte silma jõudnud kiire pikendusel, seega on tähe näiv asukoht tegeliku suhtes nihkunud. Seda saab jälgida täieliku päikesevarjutuse ajal. Kõrvalekalle on ainult umbes üks kaaresekund.`],
  ['Mustad augud', R`Musta augu juures on kõrvalekalle märgatav. Lähemalt mööduvad kiired kalduvad rohkem, seepärast hajub paralleelne kiirtekimp laiali.`]
], { src: 'LAJSA14, lk 1–2', fig: FIG.gravKiir });

A(187, [
  ['Sõnastus', R`Valguse langemisnurk võrdub peegeldumisnurgaga, kusjuures langev kiir, peegeldunud kiir ja pinnanormaal asuvad ühel tasandil.`],
  ['Valem', R`$$\alpha = \beta$$ $\alpha$ on langemisnurk, $\beta$ peegeldumisnurk. Kõik nurgad optikas mõõdetakse pinnanormaali suhtes.`]
], { src: 'LAJSA14, lk 2–3', fig: FIG.peegeldus });

A(188, [
  ['Sõnastus', R`Ühest keskkonnast teise levides muudab valgus nende lahutuspinnal suunda, kusjuures langev kiir, murdunud kiir ja pinnanormaal asuvad ühel tasandil.`],
  ['Valem', R`$$n_1\sin\alpha = n_2\sin\gamma$$ $\alpha$ on langemisnurk, $\gamma$ murdumisnurk, $n_1$ ja $n_2$ esimese ja teise keskkonna murdumisnäitajad.`],
  ['Suund', R`Optiliselt hõredamast tihedamasse murdub kiir pinnanormaali poole ($\alpha > \gamma$), tihedamast hõredamasse normaalist eemale ($\alpha < \gamma$).`]
], { src: 'LAJSA14, lk 3–4', fig: FIG.murdumine });

A(189, [
  ['Murdumisnäitaja', R`Näitab, mitu korda on valguse kiirus keskkonnas väiksem valguse kiirusest vaakumis: $$n = \frac cv$$ Vesi 1,33, klaas 1,4 kuni 1,8, teemant 2,5, õhk 1,00029.`],
  ['Optiliselt tihe keskkond', R`Aine, milles valguse kiirus on väiksem ja murdumisnäitaja seega suurem.`],
  ['Optiliselt hõre keskkond', R`Aine, milles valguse kiirus on suurem ja murdumisnäitaja seega väiksem.`]
], { src: 'LAJSA14, lk 4' });

A(190, [
  ['Mõiste', R`Täielik peegeldumine on nähtus, mille korral optiliselt tihedamast keskkonnast hõredamasse leviv valgus peegeldub lahutuspinnalt täielikult tagasi.`],
  ['Tingimus', R`Valgus levib tihedamast keskkonnast hõredamasse ($n_1 > n_2$) ja langemisnurk on vähemalt piirnurga suurune: $\alpha \ge \alpha_{kr}$.`],
  ['Piirnurga tuletamine', [
    R`Murdumisseadusest $\sin\gamma = \dfrac{n_1}{n_2}\sin\alpha$.`,
    R`Kuna $\dfrac{n_1}{n_2} > 1$, võib suure langemisnurga korral parem pool olla ühest suurem. Sellist nurka $\gamma$ ei ole, murdumist ei toimu.`,
    R`Piirjuhul on $\sin\gamma = 1$ ehk $\gamma = 90°$: $\dfrac{n_1}{n_2}\sin\alpha_{kr} = 1$.`,
    R`Avaldame piirnurga: $\alpha_{kr} = \arcsin\dfrac{n_2}{n_1}$.`
  ]],
  ['Kasutamine', R`Valgusjuhtmed.`]
], { src: 'LAJSA14, lk 4–5', fig: FIG.taielik });

A(191, [
  ['Fermat’ printsiip', R`Valgus levib ühest ruumipunktist teise alati niisugust teed mööda, et tema levimise aeg oleks ekstremaalne.`]
], { src: 'LAJSA14, lk 6' });

A(192, [
  ['Tuletuskäik', [
    R`Valgus läheb punktist $A$ peegli punkti $O$ kaudu punkti $B$ samas keskkonnas (murdumisnäitaja $n$). Punkti $O$ asukohta määrab $x_1$.`,
    R`Teepikkused: $s_1 = \sqrt{x_1^2 + y_1^2}$ ja $s_2 = \sqrt{(x - x_1)^2 + y_2^2}$.`,
    R`Kiirus on $\dfrac cn$, levimisaeg on $t = \dfrac nc\left(\sqrt{x_1^2 + y_1^2} + \sqrt{(x - x_1)^2 + y_2^2}\right)$.`,
    R`Fermat’ printsiibi järgi $\dfrac{dt}{dx_1} = 0$: $\dfrac nc\left(\dfrac{x_1}{\sqrt{x_1^2 + y_1^2}} - \dfrac{x - x_1}{\sqrt{(x - x_1)^2 + y_2^2}}\right) = 0$.`,
    R`Jooniselt on murrud nurkade siinused: $\sin\alpha - \sin\beta = 0$.`,
    R`Järelikult $\alpha = \beta$.`
  ]]
], { src: 'LAJSA14, lk 6–8 (meetod)', fig: FIG.fermatPeeg, note: R`Konspektis on Fermat’ printsiibist tuletatud ainult murdumisseadus. Siin on sama arutluskäik tehtud läbi peegeldumise jaoks: mõlemad lõigud on samas keskkonnas.` });

A(193, [
  ['Tuletuskäik', [
    R`Valgus läheb punktist $A$ (keskkond $n_1$) lahutuspinna punkti $O$ kaudu punkti $B$ (keskkond $n_2$). Ainus tundmatu on $x_1$, mis määrab punkti $O$ asukoha.`,
    R`Esimeses keskkonnas on teepikkus $\sqrt{x_1^2 + y_1^2}$ ja kiirus $\dfrac{c}{n_1}$, seega $t_1 = \dfrac{n_1\sqrt{x_1^2 + y_1^2}}{c}$.`,
    R`Teises keskkonnas samamoodi $t_2 = \dfrac{n_2\sqrt{(x - x_1)^2 + y_2^2}}{c}$. Koguaeg on $t = t_1 + t_2$.`,
    R`Ekstreemumi tingimus on $\dfrac{dt}{dx_1} = 0$.`,
    R`Tuletis: $\dfrac{n_1x_1}{c\sqrt{x_1^2 + y_1^2}} - \dfrac{n_2(x - x_1)}{c\sqrt{(x - x_1)^2 + y_2^2}} = 0$.`,
    R`Jooniselt $\sin\alpha = \dfrac{x_1}{\sqrt{x_1^2 + y_1^2}}$ ja $\sin\gamma = \dfrac{x - x_1}{\sqrt{(x - x_1)^2 + y_2^2}}$, seega $\dfrac1c(n_1\sin\alpha - n_2\sin\gamma) = 0$.`,
    R`Saame murdumisseaduse $n_1\sin\alpha = n_2\sin\gamma$.`
  ]]
], { src: 'LAJSA14, lk 6–8', fig: FIG.fermatMurd });

A(194, [
  ['Kiirte käik', R`Kumerlääts on keskelt paksem kui äärtest. Kui läätse murdumisnäitaja on suurem kui keskkonnal, koondab ta optilise peateljega paralleelsed kiired fookusesse.`],
  ['Elemendid', R`<ul>
<li><b>Fookus F</b>: punkt, milles lõikuvad pärast läätse läbimist paralleelsed kiired, mis langesid läätsele tema sümmeetriatasandiga risti. Läätsel on kaks fookust, teine teisel pool läätse.</li>
<li><b>Optiline peatelg</b>: läätse fookusi ühendav kujuteldav telg.</li>
<li><b>Optiline keskpunkt O</b>: sümmeetriatasandi ja optilise peatelje lõikepunkt.</li>
<li><b>Fookuskaugus f</b>: optilise keskpunkti ja fookuse vaheline kaugus, koondaval läätsel positiivne.</li></ul>`]
], { src: 'LAJSA14, lk 8–9', fig: FIG.kumer });

A(195, [
  ['Kiirte käik', R`Nõguslääts on keskelt õhem kui äärtest. Kui läätse murdumisnäitaja on suurem kui keskkonnal, hajutab ta paralleelsed kiired.`],
  ['Elemendid', R`<ul>
<li><b>Ebafookus F</b>: punkt, milles lõikuvad pärast läätse läbimist paralleelsete kiirte <i>pikendused</i>.</li>
<li><b>Optiline peatelg</b>: läätse fookusi ühendav kujuteldav telg.</li>
<li><b>Optiline keskpunkt O</b>: sümmeetriatasandi ja optilise peatelje lõikepunkt.</li>
<li><b>Fookuskaugus f</b>: optilise keskpunkti ja fookuse vaheline kaugus, hajutaval läätsel negatiivne.</li></ul>`]
], { src: 'LAJSA14, lk 8–9', fig: FIG.nogus });

A(196, [
  ['Kujutise leidmine', R`Kasutame kahte kiirt: 1) optilist keskpunkti läbiv kiir ei muuda suunda, 2) optilise peateljega paralleelne kiir läheb pärast läätse läbi fookuse. Kujutis tekib nende lõikepunktis. Joonisel on kujutis suurendatud, ümberpööratud ja tõeline (lõikuvad kiired, mitte pikendused).`],
  ['Läätse valemi tuletamine', [
    R`Sarnastest kolmnurkadest $A'OB'$ ja $AOB$: $\dfrac{h'}{h} = \dfrac ka$, seega $h' = \dfrac{hk}{a}$.`,
    R`Sarnastest kolmnurkadest $FOC$ ja $FA'B'$: $\dfrac hf = \dfrac{h'}{k - f}$.`,
    R`Asendame $h'$: $\dfrac hf = \dfrac{hk}{a(k - f)}$, millest $fk = ka - fa$.`,
    R`Jagame korrutisega $afk$ ja korrastame: $\dfrac1f = \dfrac1a + \dfrac1k$.`
  ]],
  ['Selgitused', R`$f$ on fookuskaugus, $a$ eseme kaugus läätsest, $k$ kujutise kaugus läätsest. $a$ on alati positiivne. $f > 0$ koondava ja $f < 0$ hajutava läätse korral. $k > 0$ tähendab tõelist, $k < 0$ näivat kujutist.`],
  ['Suurendus', R`$S = \dfrac{h'}{h} = \dfrac ka$.`]
], { src: 'LAJSA14, lk 9–11', fig: FIG.laats });

A(197, [
  ['Kujutise leidmine', R`Optilist keskpunkti läbiv kiir $BO$ suunda ei muuda. Peateljega paralleelne kiir $BC$ murdub nii, et tema pikendus läheb läbi fookuse $F$. Kujutis tekib kiire $BO$ ja murdunud kiire pikenduse lõikepunktis.`],
  ['Kujutise iseloomustus', R`Hajutav lääts tekitab sõltumata eseme asukohast alati päripidise ja vähendatud ebakujutise (näiva kujutise). Seda ei saa ekraanile tekitada.`]
], { src: 'LAJSA14, lk 11', fig: FIG.hajutav });

A(198, [
  ['Luup', R`Koondav lääts, mille korral vaadeldav ese asetatakse läätsele lähemale kui tema fookuskaugus.`],
  ['Kujutise teke', R`Optilist keskpunkti läbiv kiir ja peateljega paralleelne kiir hajuvad pärast läätse läbimist. Lõikuvad nende pikendused ja lõikumiskohas tekib kujutis.`],
  ['Kujutis', R`Ebakujutis (näiv), suurendatud ja päripidine.`]
], { src: 'LAJSA14, lk 11–12', fig: FIG.luup });

A(199, [
  ['Definitsioon', R`Läätse optiline tugevus on tema fookuskauguse pöördväärtus: $$D = \frac1f$$`],
  ['Tähendus', R`Lääts on seda tugevam, mida rohkem kiired teda läbides murduvad, s.t mida väiksem on fookuskaugus. Koondaval läätsel on $D > 0$, hajutaval $D < 0$.`],
  ['Läätsede süsteem', R`Õhukeste, tihedalt teineteise vastas asuvate läätsede tugevused ligikaudu liituvad: $D = \sum D_i$.`]
], { src: 'LAJSA14, lk 12–13', fig: FIG.optTugevus });

A(200, [
  ['Kiirte käik', R`Nõguspeegli peegeldav pind on sfääri sisepind. Ta koondab optilise peateljega paralleelsed kiired fookusesse.`],
  ['Elemendid', R`<ul>
<li><b>Kõveruskeskpunkt C</b>: selle sfääri keskpunkt, mille osa peegel on. Teda läbinud kiir peegeldub sama teed mööda tagasi.</li>
<li><b>Lagipunkt P</b>: peegli geomeetriline keskpunkt.</li>
<li><b>Optiline peatelg CP</b>: lagipunkti ja kõveruskeskpunkti ühendav sirge.</li>
<li><b>Kõverusraadius R</b>: $R = |CP|$.</li>
<li><b>Fookus F</b>: punkt, milles koonduvad peateljega paralleelsed kiired. Asub C ja P vahel.</li>
<li><b>Fookuskaugus f</b>: võrdub poolega kõverusraadiusest, $f = R/2$.</li></ul>`]
], { src: 'LAJSA14, lk 13–14', fig: FIG.nogusPeegel, note: R`Konspekti tekstis on fookuskaugus kirjas lõiguna $|CF|$, konspekti joonisel 14.12 on ta mõõdetud fookusest lagipunktini ($|FP|$). Mõlemad on $R/2$.` });

A(201, [
  ['Kiirte käik', R`Kumerpeegli peegeldav pind on sfääri välispind. Ta hajutab valgust: peateljega paralleelsed kiired hajuvad pärast peegeldumist nii, et nende pikendused lõikuvad fookuses peegli taga.`],
  ['Elemendid', R`Samad mis nõguspeeglil: kõveruskeskpunkt C, lagipunkt P, optiline peatelg CP, kõverusraadius R, fookus F, fookuskaugus f.`],
  ['Erinevused nõguspeeglist', R`Fookuses lõikuvad kiirte pikendused, mitte kiired ise. Fookuskaugus võetakse negatiivne.`]
], { src: 'LAJSA14, lk 14', fig: FIG.kumerPeegel });
})();
