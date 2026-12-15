// Site languages. The English text in the HTML is the key: if you change it there, change it here too.
// Each row holds the translations in this order: tr, id, es, pt, fr, de, it, ru, ja
(() => {
  const LANGS = {
    en: 'English', tr: 'Türkçe', id: 'Indonesia', es: 'Español', pt: 'Português',
    fr: 'Français', de: 'Deutsch', it: 'Italiano', ru: 'Русский', ja: '日本語'
  };
  const ORDER = ['tr', 'id', 'es', 'pt', 'fr', 'de', 'it', 'ru', 'ja'];

  const T = {
    // Shared
    'Games': ['Oyunlar', 'Game', 'Juegos', 'Jogos', 'Jeux', 'Spiele', 'Giochi', 'Игры', 'ゲーム'],
    'Get it on Google Play': ['Google Play\'den indir', 'Unduh di Google Play', 'Descargar en Google Play', 'Baixar no Google Play', 'Télécharger sur Google Play', 'Bei Google Play laden', 'Scarica da Google Play', 'Скачать в Google Play', 'Google Playで入手'],
    'Screenshots': ['Ekran görüntüleri', 'Tangkapan layar', 'Capturas de pantalla', 'Capturas de tela', 'Captures d\'écran', 'Screenshots', 'Schermate', 'Скриншоты', 'スクリーンショット'],
    'Free to play on Android, with ads': ['Android\'de ücretsiz, reklam içerir', 'Gratis di Android, dengan iklan', 'Gratis en Android, con anuncios', 'Grátis no Android, com anúncios', 'Gratuit sur Android, avec publicités', 'Kostenlos für Android, mit Werbung', 'Gratis su Android, con pubblicità', 'Бесплатно на Android, с рекламой', 'Androidで無料プレイ（広告あり）'],
    'NoExit privacy policy': ['NoExit gizlilik politikası', 'Kebijakan privasi NoExit', 'Política de privacidad de NoExit', 'Política de privacidade do NoExit', 'Confidentialité de NoExit', 'Datenschutz NoExit', 'Privacy di NoExit', 'Конфиденциальность NoExit', 'NoExit プライバシーポリシー'],
    'Unseen Case privacy policy': ['Unseen Case gizlilik politikası', 'Kebijakan privasi Unseen Case', 'Política de privacidad de Unseen Case', 'Política de privacidade do Unseen Case', 'Confidentialité de Unseen Case', 'Datenschutz Unseen Case', 'Privacy di Unseen Case', 'Конфиденциальность Unseen Case', 'Unseen Case プライバシーポリシー'],

    // Home
    'Beca Fearworks | Horror games for Android': ['Beca Fearworks | Android korku oyunları', 'Beca Fearworks | Game horor untuk Android', 'Beca Fearworks | Juegos de terror para Android', 'Beca Fearworks | Jogos de terror para Android', 'Beca Fearworks | Jeux d\'horreur pour Android', 'Beca Fearworks | Horrorspiele für Android', 'Beca Fearworks | Giochi horror per Android', 'Beca Fearworks | Хорроры для Android', 'Beca Fearworks | Android向けホラーゲーム'],
    'Beca Fearworks makes horror games for Android: NoExit: Horror Escape and Unseen Case. Both are free on Google Play.': [
      'Beca Fearworks, Android için korku oyunları geliştirir: NoExit: Horror Escape ve Unseen Case. İkisi de Google Play\'de ücretsiz.',
      'Beca Fearworks membuat game horor untuk Android: NoExit: Horror Escape dan Unseen Case. Keduanya gratis di Google Play.',
      'Beca Fearworks crea juegos de terror para Android: NoExit: Horror Escape y Unseen Case. Ambos son gratis en Google Play.',
      'A Beca Fearworks cria jogos de terror para Android: NoExit: Horror Escape e Unseen Case. Os dois são grátis no Google Play.',
      'Beca Fearworks crée des jeux d\'horreur pour Android : NoExit: Horror Escape et Unseen Case. Les deux sont gratuits sur Google Play.',
      'Beca Fearworks entwickelt Horrorspiele für Android: NoExit: Horror Escape und Unseen Case. Beide sind kostenlos bei Google Play.',
      'Beca Fearworks crea giochi horror per Android: NoExit: Horror Escape e Unseen Case. Entrambi sono gratis su Google Play.',
      'Beca Fearworks делает хорроры для Android: NoExit: Horror Escape и Unseen Case. Обе игры бесплатны в Google Play.',
      'Beca FearworksはAndroid向けホラーゲームを制作しています。『NoExit: Horror Escape』と『Unseen Case』はどちらもGoogle Playで無料です。'],
    'Find the clues, solve the puzzles and get out of five levels before whatever lives there finds you.': [
      'İpuçlarını bul, bulmacaları çöz ve orada yaşayan şey seni bulmadan beş bölümden de kaç.',
      'Temukan petunjuk, pecahkan teka-teki, dan keluar dari lima level sebelum penghuninya menemukanmu.',
      'Encuentra las pistas, resuelve los enigmas y escapa de cinco niveles antes de que te encuentre lo que vive allí.',
      'Encontre as pistas, resolva os enigmas e escape de cinco fases antes que aquilo que vive lá encontre você.',
      'Trouve les indices, résous les énigmes et échappe-toi de cinq niveaux avant que ce qui y vit ne te trouve.',
      'Finde die Hinweise, löse die Rätsel und entkomme aus fünf Leveln, bevor dich findet, was dort lebt.',
      'Trova gli indizi, risolvi gli enigmi e fuggi da cinque livelli prima che ti trovi ciò che li abita.',
      'Находи подсказки, решай головоломки и выберись с пяти уровней, пока тебя не нашли их обитатели.',
      '手がかりを見つけ、謎を解き、そこに潜む何かに見つかる前に5つのステージから脱出しよう。'],
    'About NoExit': ['NoExit hakkında', 'Tentang NoExit', 'Más sobre NoExit', 'Sobre o NoExit', 'En savoir plus sur NoExit', 'Mehr über NoExit', 'Scopri NoExit', 'Подробнее о NoExit', 'NoExitについて'],
    'Your sister went into the forest and never came back. Follow her notes and break the witches\' curse.': [
      'Kız kardeşin ormana girdi ve bir daha dönmedi. Notlarını takip et ve cadıların lanetini boz.',
      'Adikmu masuk ke hutan dan tidak pernah kembali. Ikuti catatannya dan patahkan kutukan para penyihir.',
      'Tu hermana entró en el bosque y nunca volvió. Sigue sus notas y rompe la maldición de las brujas.',
      'Sua irmã entrou na floresta e nunca voltou. Siga os bilhetes dela e quebre a maldição das bruxas.',
      'Ta sœur est entrée dans la forêt et n\'est jamais revenue. Suis ses notes et brise la malédiction des sorcières.',
      'Deine Schwester ging in den Wald und kam nie zurück. Folge ihren Notizen und brich den Fluch der Hexen.',
      'Tua sorella è entrata nella foresta e non è mai tornata. Segui i suoi appunti e spezza la maledizione delle streghe.',
      'Твоя сестра ушла в лес и не вернулась. Иди по её запискам и сними проклятие ведьм.',
      '妹は森へ入り、二度と戻らなかった。妹のメモをたどり、魔女の呪いを解こう。'],
    'About Unseen Case': ['Unseen Case hakkında', 'Tentang Unseen Case', 'Más sobre Unseen Case', 'Sobre o Unseen Case', 'En savoir plus sur Unseen Case', 'Mehr über Unseen Case', 'Scopri Unseen Case', 'Подробнее об Unseen Case', 'Unseen Caseについて'],

    // NoExit
    'NoExit: Horror Escape is a free first-person horror escape game for Android. Five levels of puzzles, platforming and creatures.': [
      'NoExit: Horror Escape, Android için ücretsiz, birinci şahıs bir korku ve kaçış oyunu. Bulmaca, platform ve yaratık dolu beş bölüm.',
      'NoExit: Horror Escape adalah game horor pelarian orang pertama gratis untuk Android. Lima level penuh teka-teki, lompatan, dan makhluk.',
      'NoExit: Horror Escape es un juego gratuito de terror y escape en primera persona para Android. Cinco niveles de enigmas, saltos y criaturas.',
      'NoExit: Horror Escape é um jogo grátis de terror e fuga em primeira pessoa para Android. Cinco fases de enigmas, saltos e criaturas.',
      'NoExit: Horror Escape est un jeu d\'horreur et d\'évasion gratuit à la première personne pour Android. Cinq niveaux d\'énigmes, de sauts et de créatures.',
      'NoExit: Horror Escape ist ein kostenloses Horror-Escape-Spiel aus der Ego-Perspektive für Android. Fünf Level voller Rätsel, Sprünge und Kreaturen.',
      'NoExit: Horror Escape è un gioco horror di fuga in prima persona gratuito per Android. Cinque livelli di enigmi, salti e creature.',
      'NoExit: Horror Escape — бесплатный хоррор-побег от первого лица для Android. Пять уровней с головоломками, прыжками и чудовищами.',
      '『NoExit: Horror Escape』はAndroid向けの無料一人称視点ホラー脱出ゲーム。謎解き、アクション、怪物が待つ全5ステージ。'],
    'A first-person horror escape game for Android. Every door is locked for a reason, and you are not alone.': [
      'Android için birinci şahıs bir korku ve kaçış oyunu. Her kapının kilitli olmasının bir nedeni var ve yalnız değilsin.',
      'Game horor pelarian orang pertama untuk Android. Setiap pintu terkunci karena suatu alasan, dan kamu tidak sendirian.',
      'Un juego de terror y escape en primera persona para Android. Cada puerta está cerrada por algo, y no estás a solas.',
      'Um jogo de terror e fuga em primeira pessoa para Android. Cada porta está trancada por um motivo, e há mais alguém aqui.',
      'Un jeu d\'horreur et d\'évasion à la première personne pour Android. Chaque porte est verrouillée pour une raison, et quelque chose rôde ici avec toi.',
      'Ein Horror-Escape-Spiel aus der Ego-Perspektive für Android. Jede Tür ist aus gutem Grund verschlossen, und du bist nicht allein.',
      'Un gioco horror di fuga in prima persona per Android. Ogni porta è chiusa per un motivo, e qui non ci sei solo tu.',
      'Хоррор-побег от первого лица для Android. Каждая дверь заперта не просто так, и ты здесь не один на один с темнотой.',
      'Android向けの一人称視点ホラー脱出ゲーム。どの扉にも閉ざされた理由がある。そして、ここにいるのはあなただけではない。'],
    'Find a way out': ['Bir çıkış yolu bul', 'Temukan jalan keluar', 'Encuentra la salida', 'Encontre a saída', 'Trouve une issue', 'Finde einen Ausweg', 'Trova una via d\'uscita', 'Найди выход', '出口を探せ'],
    'Pick up the flashlight, then search the rooms for hidden objects, read the clues left behind and work out how to open the way forward.': [
      'El fenerini al, odalarda gizli eşyaları ara, geride bırakılan ipuçlarını oku ve yolu nasıl açacağını çöz.',
      'Ambil senter, cari benda tersembunyi di setiap ruangan, baca petunjuk yang tertinggal, dan cari cara membuka jalan.',
      'Coge la linterna, busca objetos ocultos en las habitaciones, lee las pistas que otros dejaron y descubre cómo abrirte camino.',
      'Pegue a lanterna, procure objetos escondidos nas salas, leia as pistas deixadas para trás e descubra como abrir caminho.',
      'Prends la lampe torche, cherche les objets cachés dans les pièces, lis les indices laissés derrière et trouve comment ouvrir la voie.',
      'Nimm die Taschenlampe, durchsuche die Räume nach versteckten Gegenständen, lies die hinterlassenen Hinweise und finde heraus, wie sich der Weg öffnet.',
      'Prendi la torcia, cerca gli oggetti nascosti nelle stanze, leggi gli indizi lasciati da altri e scopri come aprirti la strada.',
      'Возьми фонарик, ищи в комнатах спрятанные предметы, читай оставленные подсказки и пойми, как открыть путь дальше.',
      '懐中電灯を手に取り、部屋に隠された物を探し、残された手がかりを読み、先へ進む方法を見つけ出そう。'],
    'The flashlight is also your only defence. Switch it to UV and hold the beam on a creature to fight it off, but watch the battery: the UV light drains fast.': [
      'El feneri aynı zamanda tek savunman. UV moduna geçir ve yaratığı püskürtmek için ışığı üzerinde tut. Ama pile dikkat et: UV ışığı çabuk tükenir.',
      'Senter juga satu-satunya pertahananmu. Ubah ke mode UV dan arahkan sinarnya ke makhluk itu untuk mengusirnya, tetapi awasi baterainya: sinar UV cepat habis.',
      'La linterna es también tu única defensa. Cámbiala a luz UV y mantén el haz sobre una criatura para ahuyentarla, pero vigila la batería: la luz UV se agota rápido.',
      'A lanterna também é sua única defesa. Mude para a luz UV e mantenha o feixe sobre a criatura para afastá-la, mas fique de olho na bateria: a luz UV acaba rápido.',
      'La lampe est aussi ta seule défense. Passe en lumière UV et garde le faisceau sur une créature pour la repousser, mais surveille la batterie : les UV la vident vite.',
      'Die Taschenlampe ist auch deine einzige Verteidigung. Schalte auf UV und halte den Strahl auf eine Kreatur, um sie abzuwehren. Achte auf den Akku: Das UV-Licht verbraucht ihn schnell.',
      'La torcia è anche la tua unica difesa. Passa alla luce UV e tieni il fascio su una creatura per respingerla, ma occhio alla batteria: la luce UV si esaurisce in fretta.',
      'Фонарик — ещё и твоя единственная защита. Включи ультрафиолет и держи луч на чудовище, чтобы отогнать его, но следи за зарядом: ультрафиолет быстро его расходует.',
      '懐中電灯は唯一の武器でもある。UVライトに切り替え、怪物に光を当て続けて撃退しよう。ただし電池に注意。UVライトはすぐに切れてしまう。'],
    'The way out leads through a morgue, an abandoned village, flooded tunnels, a school and finally a crypt with a throne. Each level is harder than the one before, with new puzzles, longer jumps and more creatures. When one of them sees you, run.': [
      'Çıkış yolu bir morgdan, terk edilmiş bir köyden, su basmış tünellerden, bir okuldan ve son olarak içinde taht bulunan bir mahzenden geçiyor. Her bölüm bir öncekinden daha zor: yeni bulmacalar, daha uzun atlayışlar ve daha çok yaratık. Biri seni görürse kaç.',
      'Jalan keluar melewati kamar mayat, desa terbengkalai, terowongan banjir, sekolah, dan akhirnya ruang makam dengan sebuah takhta. Setiap level lebih sulit dari sebelumnya, dengan teka-teki baru, lompatan lebih jauh, dan lebih banyak makhluk. Kalau ada yang melihatmu, lari.',
      'La salida pasa por una morgue, un pueblo abandonado, túneles inundados, una escuela y, por último, una cripta con un trono. Cada nivel es más difícil que el anterior, con nuevos enigmas, saltos más largos y más criaturas. Si una te ve, corre.',
      'A saída passa por um necrotério, uma vila abandonada, túneis alagados, uma escola e, por fim, uma cripta com um trono. Cada fase é mais difícil que a anterior, com novos enigmas, saltos mais longos e mais criaturas. Se uma delas vir você, corra.',
      'La sortie passe par une morgue, un village abandonné, des tunnels inondés, une école et enfin une crypte où se dresse un trône. Chaque niveau est plus difficile que le précédent, avec de nouvelles énigmes, des sauts plus longs et plus de créatures. Si l\'une d\'elles te voit, cours.',
      'Der Weg nach draußen führt durch eine Leichenhalle, ein verlassenes Dorf, geflutete Tunnel, eine Schule und zuletzt eine Gruft mit einem Thron. Jedes Level ist schwerer als das vorige, mit neuen Rätseln, weiteren Sprüngen und mehr Kreaturen. Wenn dich eine sieht, lauf.',
      'La via d\'uscita passa per un obitorio, un villaggio abbandonato, gallerie allagate, una scuola e infine una cripta con un trono. Ogni livello è più difficile del precedente, con nuovi enigmi, salti più lunghi e più creature. Se una ti vede, scappa.',
      'Путь наружу ведёт через морг, заброшенную деревню, затопленные туннели, школу и, наконец, склеп с троном. Каждый уровень сложнее предыдущего: новые головоломки, более длинные прыжки и больше чудовищ. Если тебя заметили — беги.',
      '出口までの道は、死体安置所、廃村、水没したトンネル、学校、そして玉座のある地下墓所へと続く。進むほど難しくなり、新たな謎、より長いジャンプ、より多くの怪物が待ち受ける。見つかったら、逃げろ。'],
    'Five levels, each in a different place': ['Her biri farklı bir yerde geçen beş bölüm', 'Lima level, masing-masing di tempat berbeda', 'Cinco niveles, cada uno en un lugar distinto', 'Cinco fases, cada uma em um lugar diferente', 'Cinq niveaux, chacun dans un lieu différent', 'Fünf Level, jedes an einem anderen Ort', 'Cinque livelli, ognuno in un luogo diverso', 'Пять уровней, каждый в новом месте', '舞台の異なる5つのステージ'],
    'Code locks, rituals and other puzzles': ['Şifreli kilitler, ritüeller ve başka bulmacalar', 'Kunci kode, ritual, dan teka-teki lainnya', 'Cerraduras con código, rituales y otros enigmas', 'Cadeados com código, rituais e outros enigmas', 'Serrures à code, rituels et autres énigmes', 'Zahlenschlösser, Rituale und andere Rätsel', 'Serrature a codice, rituali e altri enigmi', 'Кодовые замки, ритуалы и другие головоломки', '暗証番号の錠、儀式など多彩な謎解き'],
    'Creatures that hunt you, and only a UV light against them': ['Seni avlayan yaratıklar ve onlara karşı yalnızca bir UV ışığı', 'Makhluk yang memburumu, dan hanya sinar UV untuk melawannya', 'Criaturas que te persiguen y solo una luz UV contra ellas', 'Criaturas que caçam você, e só uma luz UV contra elas', 'Des créatures qui te traquent, et une simple lumière UV contre elles', 'Kreaturen, die dich jagen, und nur ein UV-Licht gegen sie', 'Creature che ti danno la caccia, e solo una luce UV contro di loro', 'Чудовища охотятся на тебя, а против них — только ультрафиолет', '追ってくる怪物に対抗できるのはUVライトだけ'],
    'Platforming over collapsed floors and chasms': ['Çökmüş zeminler ve uçurumlar üzerinde platform bölümleri', 'Melompati lantai runtuh dan jurang', 'Saltos sobre suelos derrumbados y abismos', 'Saltos sobre pisos desabados e abismos', 'Des sauts au-dessus de sols effondrés et de gouffres', 'Sprungpassagen über eingestürzte Böden und Abgründe', 'Salti su pavimenti crollati e voragini', 'Прыжки над провалами и пропастями', '崩れた床や奈落を越えるジャンプアクション'],
    'Playable in nine languages': ['Dokuz dilde oynanabilir', 'Tersedia dalam sembilan bahasa', 'Disponible en nueve idiomas', 'Disponível em nove idiomas', 'Jouable en neuf langues', 'In neun Sprachen spielbar', 'Giocabile in nove lingue', 'Доступна на девяти языках', '9言語に対応'],
    'Run when they see you': ['Seni gördüklerinde kaç', 'Lari saat mereka melihatmu', 'Corre cuando te vean', 'Corra quando virem você', 'Cours quand elles te voient', 'Lauf, wenn sie dich sehen', 'Scappa quando ti vedono', 'Беги, если тебя заметили', '見つかったら逃げろ'],
    'UV light in the morgue': ['Morgda UV ışığı', 'Sinar UV di kamar mayat', 'Luz UV en la morgue', 'Luz UV no necrotério', 'Lumière UV dans la morgue', 'UV-Licht in der Leichenhalle', 'Luce UV nell\'obitorio', 'Ультрафиолет в морге', '死体安置所のUVライト'],
    'A code lock in the school': ['Okuldaki şifreli kilit', 'Kunci kode di sekolah', 'Una cerradura con código en la escuela', 'Um cadeado com código na escola', 'Une serrure à code dans l\'école', 'Ein Zahlenschloss in der Schule', 'Una serratura a codice nella scuola', 'Кодовый замок в школе', '学校の暗証番号錠'],
    'Crossing the collapsed gym': ['Çökmüş spor salonunu geçerken', 'Menyeberangi gimnasium yang runtuh', 'Cruzando el gimnasio derrumbado', 'Atravessando o ginásio desabado', 'La traversée du gymnase effondré', 'Durch die eingestürzte Turnhalle', 'Attraverso la palestra crollata', 'Через обрушенный спортзал', '崩れた体育館を渡る'],
    'The first corridor': ['İlk koridor', 'Koridor pertama', 'El primer pasillo', 'O primeiro corredor', 'Le premier couloir', 'Der erste Korridor', 'Il primo corridoio', 'Первый коридор', '最初の廊下'],
    'The candle ritual in the crypt': ['Mahzendeki mum ritüeli', 'Ritual lilin di ruang makam', 'El ritual de las velas en la cripta', 'O ritual das velas na cripta', 'Le rituel des bougies dans la crypte', 'Das Kerzenritual in der Gruft', 'Il rituale delle candele nella cripta', 'Ритуал со свечами в склепе', '地下墓所のロウソクの儀式'],
    'Play NoExit for free': ['NoExit\'i ücretsiz oyna', 'Main NoExit gratis', 'Juega gratis a NoExit', 'Jogue NoExit de graça', 'Joue à NoExit gratuitement', 'Spiele NoExit kostenlos', 'Gioca gratis a NoExit', 'Играй в NoExit бесплатно', 'NoExitを無料でプレイ'],
    'See Unseen Case': ['Unseen Case\'e göz at', 'Lihat Unseen Case', 'Ver Unseen Case', 'Ver Unseen Case', 'Voir Unseen Case', 'Unseen Case ansehen', 'Vedi Unseen Case', 'Смотреть Unseen Case', 'Unseen Caseを見る'],

    // Unseen Case
    'Unseen Case is a free first-person survival horror game for Android. Search a cursed forest for your missing sister.': [
      'Unseen Case, Android için ücretsiz, birinci şahıs bir hayatta kalma korku oyunu. Lanetli ormanda kayıp kız kardeşini ara.',
      'Unseen Case adalah game horor bertahan hidup orang pertama gratis untuk Android. Cari adikmu yang hilang di hutan terkutuk.',
      'Unseen Case es un juego gratuito de terror y supervivencia en primera persona para Android. Busca a tu hermana desaparecida en un bosque maldito.',
      'Unseen Case é um jogo grátis de terror e sobrevivência em primeira pessoa para Android. Procure sua irmã desaparecida em uma floresta amaldiçoada.',
      'Unseen Case est un jeu d\'horreur et de survie gratuit à la première personne pour Android. Cherche ta sœur disparue dans une forêt maudite.',
      'Unseen Case ist ein kostenloses Survival-Horror-Spiel aus der Ego-Perspektive für Android. Suche in einem verfluchten Wald nach deiner verschwundenen Schwester.',
      'Unseen Case è un survival horror in prima persona gratuito per Android. Cerca tua sorella scomparsa in una foresta maledetta.',
      'Unseen Case — бесплатный хоррор на выживание от первого лица для Android. Найди пропавшую сестру в проклятом лесу.',
      '『Unseen Case』はAndroid向けの無料一人称視点サバイバルホラーゲーム。呪われた森で行方不明の妹を探そう。'],
    'Your sister went into the forest. She never came back. A first-person survival horror game for Android.': [
      'Kız kardeşin ormana girdi. Bir daha geri dönmedi. Android için birinci şahıs bir hayatta kalma korku oyunu.',
      'Adikmu masuk ke hutan. Dia tidak pernah kembali. Game horor bertahan hidup orang pertama untuk Android.',
      'Tu hermana entró en el bosque. Nunca volvió. Un juego de terror y supervivencia en primera persona para Android.',
      'Sua irmã entrou na floresta. Ela nunca voltou. Um jogo de terror e sobrevivência em primeira pessoa para Android.',
      'Ta sœur est entrée dans la forêt. Elle n\'est jamais revenue. Un jeu d\'horreur et de survie à la première personne pour Android.',
      'Deine Schwester ging in den Wald. Sie kam nie zurück. Ein Survival-Horror-Spiel aus der Ego-Perspektive für Android.',
      'Tua sorella è entrata nella foresta. Non è mai tornata. Un survival horror in prima persona per Android.',
      'Твоя сестра ушла в лес. Она так и не вернулась. Хоррор на выживание от первого лица для Android.',
      'あなたの妹は森へ入った。そして、二度と戻らなかった。Android向け一人称視点サバイバルホラーゲーム。'],
    'Watch the trailer': ['Fragmanı izle', 'Tonton trailer', 'Ver el tráiler', 'Ver o trailer', 'Voir la bande-annonce', 'Trailer ansehen', 'Guarda il trailer', 'Смотреть трейлер', 'トレーラーを見る'],
    'The forest keeps its dead': ['Orman, ölülerini bırakmaz', 'Hutan menyimpan yang mati', 'El bosque no suelta a sus muertos', 'A floresta guarda seus mortos', 'La forêt garde ses morts', 'Der Wald behält seine Toten', 'La foresta trattiene i suoi morti', 'Лес не отпускает мёртвых', '森は死者を離さない'],
    'Centuries ago, soldiers killed a coven of witches in this forest and left the bodies where they fell. With her last breath, their leader cursed the place. People who walk in have been disappearing ever since.': [
      'Yüzyıllar önce askerler bu ormanda bir grup cadıyı öldürdü ve cesetleri düştükleri yerde bıraktı. Cadıların lideri son nefesinde burayı lanetledi. O günden beri ormana girenler kayboluyor.',
      'Berabad-abad lalu, para prajurit membunuh sekelompok penyihir di hutan ini dan membiarkan mayat mereka tergeletak. Dengan napas terakhirnya, pemimpin mereka mengutuk tempat ini. Sejak itu, orang yang masuk terus menghilang.',
      'Hace siglos, unos soldados mataron a un aquelarre de brujas en este bosque y dejaron los cuerpos donde cayeron. Con su último aliento, su líder maldijo el lugar. Desde entonces, quienes entran desaparecen.',
      'Séculos atrás, soldados mataram um clã de bruxas nesta floresta e deixaram os corpos onde caíram. Em seu último suspiro, a líder amaldiçoou o lugar. Desde então, quem entra desaparece.',
      'Il y a des siècles, des soldats ont tué un clan de sorcières dans cette forêt et laissé les corps là où ils étaient tombés. Dans son dernier souffle, leur cheffe a maudit les lieux. Depuis, ceux qui y entrent disparaissent.',
      'Vor Jahrhunderten töteten Soldaten in diesem Wald einen Hexenzirkel und ließen die Leichen liegen, wo sie fielen. Mit ihrem letzten Atemzug verfluchte die Anführerin den Ort. Seitdem verschwinden Menschen, die ihn betreten.',
      'Secoli fa, dei soldati uccisero una congrega di streghe in questa foresta e lasciarono i corpi dove erano caduti. Con l\'ultimo respiro, la loro guida maledisse il luogo. Da allora chi vi entra scompare.',
      'Много веков назад солдаты убили в этом лесу ковен ведьм и бросили тела там, где те упали. С последним вздохом их предводительница прокляла это место. С тех пор люди, вошедшие в лес, исчезают.',
      '数百年前、兵士たちはこの森で魔女の一団を殺し、亡骸をその場に打ち捨てた。魔女の長は最期の息でこの地を呪った。それ以来、森に入った者は姿を消し続けている。'],
    'You never believed the stories until your sister became one of them. Looking for her, you found a legend: three seals are hidden among the trees, and burning them can break the curse.': [
      'Kız kardeşin de kaybolana kadar bu hikâyelere hiç inanmadın. Onu ararken bir efsaneyle karşılaştın: ağaçların arasında üç mühür gizli ve onları yakmak laneti bozabilir.',
      'Kamu tidak pernah percaya cerita itu sampai adikmu ikut menghilang. Saat mencarinya, kamu menemukan sebuah legenda: tiga segel tersembunyi di antara pepohonan, dan membakarnya bisa mematahkan kutukan.',
      'Nunca creíste esas historias hasta que tu hermana desapareció también. Al buscarla, encontraste una leyenda: hay tres sellos ocultos entre los árboles, y quemarlos puede romper la maldición.',
      'Você nunca acreditou nessas histórias até sua irmã também desaparecer. Ao procurá-la, você encontrou uma lenda: há três selos escondidos entre as árvores, e queimá-los pode quebrar a maldição.',
      'Tu n\'as jamais cru à ces histoires, jusqu\'à ce que ta sœur disparaisse à son tour. En la cherchant, tu as découvert une légende : trois sceaux sont cachés parmi les arbres, et les brûler peut briser la malédiction.',
      'Du hast die Geschichten nie geglaubt, bis auch deine Schwester verschwand. Auf der Suche nach ihr bist du auf eine Legende gestoßen: Drei Siegel sind zwischen den Bäumen versteckt, und wer sie verbrennt, kann den Fluch brechen.',
      'Non hai mai creduto a quelle storie, finché non è scomparsa anche tua sorella. Cercandola hai scoperto una leggenda: tre sigilli sono nascosti tra gli alberi, e bruciarli può spezzare la maledizione.',
      'Эти истории казались тебе выдумкой, пока не пропала и твоя сестра. В поисках тебе открылась легенда: среди деревьев спрятаны три печати, и если их сжечь, проклятие можно снять.',
      '妹が消えるまで、あなたはそんな話を信じていなかった。妹を探すうちに、ある伝説にたどり着く。木々の間に3つの封印が隠されており、それを燃やせば呪いを解けるという。'],
    'Follow the notes she left behind through the cabin, the graveyard and the stone circle. You have a flashlight, a pistol and very few bullets. The witches know you are there.': [
      'Geride bıraktığı notları izleyerek kulübeden, mezarlıktan ve taş çemberden geç. Bir el fenerin, bir tabancan ve çok az mermin var. Cadılar orada olduğunu biliyor.',
      'Ikuti catatan yang ditinggalkannya melewati pondok, pemakaman, dan lingkaran batu. Kamu punya senter, pistol, dan sangat sedikit peluru. Para penyihir tahu kamu ada di sana.',
      'Sigue las notas que dejó por la cabaña, el cementerio y el círculo de piedra. Tienes una linterna, una pistola y muy pocas balas. Las brujas saben que estás ahí.',
      'Siga os bilhetes que ela deixou pela cabana, pelo cemitério e pelo círculo de pedras. Você tem uma lanterna, uma pistola e pouquíssimas balas. As bruxas sabem que você está aí.',
      'Suis les notes qu\'elle a laissées à travers la cabane, le cimetière et le cercle de pierres. Tu as une lampe torche, un pistolet et très peu de balles. Les sorcières savent que tu es là.',
      'Folge ihren Notizen durch die Hütte, den Friedhof und den Steinkreis. Du hast eine Taschenlampe, eine Pistole und sehr wenige Kugeln. Die Hexen wissen, dass du da bist.',
      'Segui gli appunti che ha lasciato attraverso la capanna, il cimitero e il cerchio di pietre. Hai una torcia, una pistola e pochissimi proiettili. Le streghe sanno che sei lì.',
      'Иди по её запискам через хижину, кладбище и каменный круг. У тебя есть фонарик, пистолет и совсем мало патронов. Ведьмы знают, что ты здесь.',
      '妹が残したメモをたどり、小屋、墓地、ストーンサークルを進もう。手元にあるのは懐中電灯と拳銃、そしてわずかな弾だけ。魔女たちは、あなたがいることを知っている。'],
    'One dark forest to explore by flashlight': ['El feneriyle keşfedilecek karanlık bir orman', 'Hutan gelap untuk dijelajahi dengan senter', 'Un bosque oscuro para explorar con linterna', 'Uma floresta escura para explorar com a lanterna', 'Une forêt sombre à explorer à la lampe torche', 'Ein dunkler Wald, den du mit der Taschenlampe erkundest', 'Una foresta oscura da esplorare con la torcia', 'Тёмный лес, который предстоит исследовать с фонариком', '懐中電灯で探索する暗い森'],
    'A story told through notes, voice-over and cutscenes': ['Notlar, seslendirme ve ara sahnelerle anlatılan bir hikâye', 'Cerita lewat catatan, narasi suara, dan adegan sinematik', 'Una historia contada con notas, narración y escenas', 'Uma história contada por bilhetes, narração e cenas', 'Une histoire racontée par des notes, une voix off et des cinématiques', 'Eine Geschichte in Notizen, Erzählstimme und Zwischensequenzen', 'Una storia raccontata da appunti, voce narrante e filmati', 'История в записках, озвучке и роликах', 'メモ、ナレーション、ムービーで語られる物語'],
    'Puzzles in the cabin, the graveyard and the stone circle': ['Kulübede, mezarlıkta ve taş çemberde bulmacalar', 'Teka-teki di pondok, pemakaman, dan lingkaran batu', 'Enigmas en la cabaña, el cementerio y el círculo de piedra', 'Enigmas na cabana, no cemitério e no círculo de pedras', 'Des énigmes dans la cabane, le cimetière et le cercle de pierres', 'Rätsel in der Hütte, auf dem Friedhof und im Steinkreis', 'Enigmi nella capanna, nel cimitero e nel cerchio di pietre', 'Загадки хижины, кладбища и каменного круга', '小屋、墓地、ストーンサークルの謎解き'],
    'Hide from the witches, or spend your bullets on them': ['Cadılardan saklan ya da mermilerini onlara harca', 'Bersembunyi dari para penyihir, atau habiskan pelurumu untuk mereka', 'Escóndete de las brujas o gasta tus balas en ellas', 'Esconda-se das bruxas ou gaste suas balas com elas', 'Cache-toi des sorcières, ou dépense tes balles contre elles', 'Versteck dich vor den Hexen oder opfere deine Kugeln', 'Nasconditi dalle streghe o spendi i tuoi proiettili', 'Прячься от ведьм или трать на них патроны', '魔女から隠れるか、弾を使って立ち向かうか'],
    'Four difficulty levels, up to Nightmare': ['Kabus\'a kadar dört zorluk seviyesi', 'Empat tingkat kesulitan, hingga Mimpi Buruk', 'Cuatro niveles de dificultad, hasta Pesadilla', 'Quatro níveis de dificuldade, até o Pesadelo', 'Quatre niveaux de difficulté, jusqu\'au Cauchemar', 'Vier Schwierigkeitsgrade bis hin zu Albtraum', 'Quattro livelli di difficoltà, fino a Incubo', 'Четыре уровня сложности, вплоть до «Кошмара»', '「ナイトメア」まで4段階の難易度'],
    'Playable in ten languages': ['On dilde oynanabilir', 'Tersedia dalam sepuluh bahasa', 'Disponible en diez idiomas', 'Disponível em dez idiomas', 'Jouable en dix langues', 'In zehn Sprachen spielbar', 'Giocabile in dieci lingue', 'Доступна на десяти языках', '10言語に対応'],
    'A witch on the path': ['Yolda bir cadı', 'Seorang penyihir di jalan setapak', 'Una bruja en el camino', 'Uma bruxa no caminho', 'Une sorcière sur le chemin', 'Eine Hexe auf dem Weg', 'Una strega sul sentiero', 'Ведьма на тропе', '道に立つ魔女'],
    'The graveyard': ['Mezarlık', 'Pemakaman', 'El cementerio', 'O cemitério', 'Le cimetière', 'Der Friedhof', 'Il cimitero', 'Кладбище', '墓地'],
    'The gate and the bells': ['Kapı ve çanlar', 'Gerbang dan lonceng', 'La verja y las campanas', 'O portão e os sinos', 'La grille et les cloches', 'Das Tor und die Glocken', 'Il cancello e le campane', 'Ворота и колокола', '門と鐘'],
    'An abandoned car': ['Terk edilmiş bir araba', 'Mobil yang ditinggalkan', 'Un coche abandonado', 'Um carro abandonado', 'Une voiture abandonnée', 'Ein verlassenes Auto', 'Un\'auto abbandonata', 'Брошенная машина', '捨てられた車'],
    'The hill between two trees': ['İki ağaç arasındaki tepe', 'Bukit di antara dua pohon', 'La colina entre dos árboles', 'A colina entre duas árvores', 'La colline entre deux arbres', 'Der Hügel zwischen zwei Bäumen', 'La collina tra due alberi', 'Холм между двумя деревьями', '2本の木の間の丘'],
    'Play Unseen Case for free': ['Unseen Case\'i ücretsiz oyna', 'Main Unseen Case gratis', 'Juega gratis a Unseen Case', 'Jogue Unseen Case de graça', 'Joue à Unseen Case gratuitement', 'Spiele Unseen Case kostenlos', 'Gioca gratis a Unseen Case', 'Играй в Unseen Case бесплатно', 'Unseen Caseを無料でプレイ'],
    'See NoExit': ['NoExit\'e göz at', 'Lihat NoExit', 'Ver NoExit', 'Ver NoExit', 'Voir NoExit', 'NoExit ansehen', 'Vedi NoExit', 'Смотреть NoExit', 'NoExitを見る']
  };

  // Collect every translatable text once, with its English original
  const items = [];
  const clean = s => s.replace(/\s+/g, ' ').trim();
  const add = (text, set) => { const en = clean(text); if (T[en]) items.push({ en, set }); };
  add(document.title, v => { document.title = v; });
  const desc = document.querySelector('meta[name="description"]');
  add(desc.content, v => { desc.content = v; });
  const nav = document.querySelector('.top nav');
  add(nav.getAttribute('aria-label'), v => nav.setAttribute('aria-label', v));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) { const node = walker.currentNode; add(node.data, v => { node.data = v; }); }
  const shots = [...document.querySelectorAll('figure')].map(f => ({ img: f.querySelector('img'), cap: f.querySelector('figcaption'), alt: f.querySelector('img').alt }));
  const covers = [...document.querySelectorAll('.poster > img, .hero > img')].map(img => ({ img, alt: img.alt }));
  const stores = [...document.querySelectorAll('a[href*="play.google.com"]')].map(a => ({ a, href: a.href }));

  function apply(lang) {
    const i = ORDER.indexOf(lang);
    document.documentElement.lang = lang;
    for (const { en, set } of items) set(i < 0 ? en : T[en][i]);
    for (const s of shots) s.img.alt = i < 0 ? s.alt : s.cap.textContent;
    for (const c of covers) c.img.alt = i < 0 ? c.alt : '';
    for (const s of stores) s.a.href = i < 0 ? s.href : s.href + '&hl=' + lang;
  }

  // Order: ?lang= in the address, then the visitor's earlier choice, then the browser language
  const known = code => { code = (code || '').toLowerCase().split('-')[0]; if (code === 'in') code = 'id'; return LANGS[code] ? code : null; };
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const asked = known(new URLSearchParams(location.search).get('lang'));
  if (asked) { try { localStorage.setItem('lang', asked); } catch (e) {} }
  const current = asked || known(saved) || (navigator.languages || [navigator.language]).map(known).find(Boolean) || 'en';

  const select = document.createElement('select');
  select.id = 'lang';
  select.setAttribute('aria-label', 'Language');
  for (const [code, name] of Object.entries(LANGS)) select.add(new Option(code.toUpperCase() + '  ' + name, code));
  select.value = current;
  select.addEventListener('change', () => {
    try { localStorage.setItem('lang', select.value); } catch (e) {}
    if (location.search) history.replaceState(null, '', location.pathname);
    apply(select.value);
  });
  nav.append(select);
  apply(current);
})();
