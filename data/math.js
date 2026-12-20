window.LESSONS = window.LESSONS || {};
window.LESSONS.math = [
 {
  lv: 0,
  ic: '🧮',
  t: ["Compter et calculer de tête : les 4 opérations", "العد والحساب الذهني : العمليات الأربع"],
  intro: ["Tu es à la boulangerie avec 100 DA en poche. Le pain coûte 35 DA et le gâteau 40 DA : te reste-t-il assez pour un jus à 20 DA ? Sans papier ni calculatrice, ton cerveau peut répondre en quelques secondes !", "أنت في المخبزة ومعك 100 دج. ثمن الخبز 35 دج وثمن الحلوى 40 دج : هل يبقى لك ما يكفي لشراء عصير بـ 20 دج ؟ من دون ورقة ولا آلة حاسبة، يستطيع عقلك أن يجيب في ثوانٍ !"],
  idea: ["Il n’existe que quatre opérations. L’addition rassemble (on met ensemble), la soustraction enlève ou compare, la multiplication est une addition répétée (3 × 4 = 4 + 4 + 4) et la division partage en parts égales.\nLe calcul mental devient facile quand on utilise des astuces : arrondir à la dizaine ou à la centaine, décomposer un nombre, ou se servir des tables de multiplication. Multiplier et diviser sont des opérations « contraires » : si 6 × 5 = 30, alors 30 ÷ 5 = 6.", "توجد أربع عمليات فقط. الجمع يضمّ الأعداد معًا، والطرح ينقص أو يقارن، والضرب جمع متكرر (3 × 4 = 4 + 4 + 4)، والقسمة توزيع إلى أجزاء متساوية.\nيصبح الحساب الذهني سهلًا عندما نستعمل حيلًا بسيطة : التقريب إلى العشرات أو المئات، أو تفكيك العدد، أو الاستعانة بجدول الضرب. الضرب والقسمة عمليتان متعاكستان : إذا كان 6 × 5 = 30 فإن 30 ÷ 5 = 6."],
  key: ["98 + 47 = 100 + 47 − 2 = 145", "نقرّب ثم نصحّح : 98 + 47 = 100 + 47 − 2 = 145"],
  ex: ["Tu veux calculer 98 + 47. Arrondis 98 à 100 : 100 + 47 = 147. Mais tu as ajouté 2 de trop, donc tu les retires : 147 − 2 = 145. Autre cas : 3 cahiers à 40 DA coûtent 3 × 40 = 120 DA, et si tu paies avec 200 DA, on te rend 200 − 120 = 80 DA.", "تريد حساب 98 + 47. قرّب 98 إلى 100 : 100 + 47 = 147. لكنك أضفت 2 زيادة، فاطرحهما : 147 − 2 = 145. مثال آخر : ثمن 3 دفاتر بسعر 40 دج للدفتر هو 3 × 40 = 120 دج، وإذا دفعت 200 دج يعيدون لك 200 − 120 = 80 دج."],
  rem: ["Il y a 4 opérations : + − × ÷\nLa multiplication est une addition répétée\nMultiplier et diviser sont des opérations contraires\nArrondir puis corriger rend le calcul mental rapide", "هناك 4 عمليات : + − × ÷\nالضرب هو جمع متكرر\nالضرب والقسمة عمليتان متعاكستان\nالتقريب ثم التصحيح يجعل الحساب الذهني سريعًا"],
  fun: ["Le signe « = » a été inventé en 1557 par Robert Recorde, car selon lui rien n’est plus égal que deux traits parallèles !", "ابتكر روبرت ريكورد علامة « = » سنة 1557 لأنه رأى أنه لا شيء أكثر تساويًا من خطين متوازيين !"],
  exp: ["Prends un jeu de cartes sans les figures (As = 1).\nTire deux cartes et fais-en l’addition de tête.\nTire encore deux cartes et multiplie-les.\nChronomètre-toi : combien de calculs justes en une minute ?\nRecommence demain pour battre ton record.", "خذ ورق لعب من دون الصور (الآس = 1).\nاسحب ورقتين واجمع العددين ذهنيًا.\nاسحب ورقتين أخريين واضربهما.\nاحسب الوقت : كم عملية صحيحة أنجزت في دقيقة ؟\nأعد المحاولة غدًا لتحطّم رقمك القياسي."],
  quiz: [
   ["Combien font 24 + 38 ?", "كم يساوي 24 + 38 ؟", [["52", "52"], ["72", "72"], ["62", "62"]], 2],
   ["Un cahier coûte 40 DA. Combien coûtent 3 cahiers ?", "ثمن الدفتر 40 دج. كم ثمن 3 دفاتر ؟", [["120 DA", "120 دج"], ["160 DA", "160 دج"], ["43 DA", "43 دج"]], 0],
   ["Combien font 84 ÷ 4 ?", "كم يساوي 84 ÷ 4 ؟", [["18", "18"], ["21", "21"], ["22", "22"]], 1]
  ]
 },
 {
  lv: 0,
  ic: '🔷',
  t: ["Les formes géométriques", "الأشكال الهندسية"],
  intro: ["Regarde autour de toi : la fenêtre, le ballon, le toit, la roue du vélo… Le monde est rempli de formes ! Les reconnaître, c’est comme apprendre l’alphabet de la géométrie.", "انظر حولك : النافذة والكرة والسقف وعجلة الدراجة… العالم مليء بالأشكال ! التعرّف عليها يشبه تعلّم أبجدية الهندسة."],
  idea: ["Une forme plate a des côtés (les lignes) et des sommets (les coins). Le triangle a 3 côtés, le carré 4 côtés égaux, le rectangle 4 côtés (les côtés opposés sont égaux), le pentagone 5, l’hexagone 6. Le cercle, lui, n’a ni côté ni sommet : tous ses points sont à la même distance du centre.\nUn angle mesure l’ouverture entre deux côtés. L’angle droit (90°) est celui d’un coin de feuille. Dans un carré et un rectangle, les 4 angles sont droits.", "للشكل المستوي أضلاع (الخطوط) ورؤوس (الزوايا). للمثلث 3 أضلاع، وللمربع 4 أضلاع متساوية، وللمستطيل 4 أضلاع (كل ضلعين متقابلين متساويان)، وللخماسي 5، وللمسدس 6. أما الدائرة فليس لها ضلع ولا رأس : كل نقاطها تبعد المسافة نفسها عن المركز.\nالزاوية تقيس الانفتاح بين ضلعين. الزاوية القائمة (90°) هي زاوية ركن الورقة. في المربع والمستطيل الزوايا الأربع كلها قائمة."],
  key: ["Triangle : 3 côtés   Carré : 4 côtés   Hexagone : 6 côtés\nSomme des angles d’un triangle = 180°", "المثلث : 3 أضلاع   المربع : 4 أضلاع   المسدس : 6 أضلاع\nمجموع زوايا المثلث = 180°"],
  ex: ["Une pizza ronde est un cercle ; la boîte qui la contient est un carré. Un panneau « stop » est un octogone : 8 côtés. Si un triangle a deux angles de 60° et 70°, le troisième vaut 180 − 60 − 70 = 50°.", "البيتزا المستديرة دائرة، والعلبة التي تحويها مربعة. وإشارة « قف » على الطريق مثمّن : له 8 أضلاع. إذا كان لمثلث زاويتان قياسهما 60° و70° فالزاوية الثالثة تساوي 180 − 60 − 70 = 50°."],
  rem: ["Un polygone a des côtés droits et des sommets\nLe cercle n’a ni côté ni sommet\nL’angle droit mesure 90°\nLes 3 angles d’un triangle font toujours 180°", "المضلّع له أضلاع مستقيمة ورؤوس\nالدائرة ليس لها ضلع ولا رأس\nقياس الزاوية القائمة 90°\nمجموع زوايا المثلث الثلاث دائمًا 180°"],
  fun: ["Les abeilles construisent des alvéoles en forme d’hexagone : cette forme remplit tout l’espace sans trou et demande très peu de cire.", "تبني النحلة خلايا على شكل مسدس : هذا الشكل يملأ المساحة دون فراغات ويحتاج إلى قليل من الشمع."],
  exp: ["Dessine un grand triangle sur une feuille et découpe-le.\nColorie chacun des trois coins d’une couleur différente.\nDéchire les trois coins.\nColle-les côte à côte, pointes réunies en un même point.\nIls forment une ligne droite : 180° !", "ارسم مثلثًا كبيرًا على ورقة وقصّه.\nلوّن كل زاوية من زواياه الثلاث بلون مختلف.\nمزّق الزوايا الثلاث.\nألصقها جنبًا إلى جنب بحيث تلتقي رؤوسها في نقطة واحدة.\nستشكّل خطًا مستقيمًا : 180° !"],
  quiz: [
   ["Combien de côtés a un hexagone ?", "كم ضلعًا للمسدس ؟", [["6", "6"], ["5", "5"], ["8", "8"]], 0],
   ["Quelle forme n’a aucun sommet ?", "أي شكل ليس له أي رأس ؟", [["Le rectangle", "المستطيل"], ["Le triangle", "المثلث"], ["Le cercle", "الدائرة"]], 2],
   ["Quelle est la somme des angles d’un triangle ?", "كم مجموع زوايا المثلث ؟", [["90°", "90°"], ["180°", "180°"], ["360°", "360°"]], 1]
  ]
 },
 {
  lv: 0,
  ic: '📏',
  t: ["Les mesures et les unités", "القياس والوحدات"],
  intro: ["Combien mesures-tu ? Combien pèse ton cartable ? Combien de jus y a-t-il dans ta bouteille ? Mesurer, c’est comparer avec une unité que tout le monde connaît.", "كم طولك ؟ كم يزن محفظتك ؟ كم من العصير في قارورتك ؟ القياس هو المقارنة بوحدة يعرفها الجميع."],
  idea: ["On mesure les longueurs en mètres (m), les masses en kilogrammes (kg), les capacités en litres (L) et le temps en secondes, minutes et heures. Les préfixes ont un sens : « kilo » veut dire 1000 fois plus, « centi » 100 fois moins, « milli » 1000 fois moins.\nPour changer d’unité, on multiplie ou on divise par 10, 100 ou 1000. Si l’unité devient plus petite, le nombre devient plus grand !", "نقيس الأطوال بالمتر (م) والكتل بالكيلوغرام (كغ) والسعات باللتر (ل) والزمن بالثانية والدقيقة والساعة. للبادئات معنى : « كيلو » تعني 1000 مرة أكبر، و« سنتي » 100 مرة أصغر، و« ميلي » 1000 مرة أصغر.\nلتغيير الوحدة نضرب أو نقسم على 10 أو 100 أو 1000. إذا صارت الوحدة أصغر صار العدد أكبر !"],
  key: ["1 m = 100 cm   1 km = 1000 m\n1 kg = 1000 g   1 L = 1000 mL", "1 م = 100 سم   1 كم = 1000 م\n1 كغ = 1000 غ   1 ل = 1000 مل"],
  ex: ["Un trajet de 2,5 km fait 2,5 × 1000 = 2500 m. En cuisine, un gâteau demande 250 g de farine : pour en faire deux, il te faut 500 g, soit 0,5 kg. Une bouteille de 1,5 L contient 1500 mL de boisson.", "مسافة 2,5 كم تساوي 2,5 × 1000 = 2500 م. وفي المطبخ تحتاج كعكة إلى 250 غ من الدقيق : ولصنع كعكتين تحتاج إلى 500 غ أي 0,5 كغ. وقارورة سعتها 1,5 ل تحوي 1500 مل من المشروب."],
  rem: ["Kilo = 1000 fois plus, centi = 100 fois moins, milli = 1000 fois moins\nPlus l’unité est petite, plus le nombre est grand\nIl faut toujours écrire l’unité avec le nombre", "كيلو = 1000 مرة أكبر، سنتي = 100 مرة أصغر، ميلي = 1000 مرة أصغر\nكلما صغرت الوحدة كبر العدد\nيجب دائمًا كتابة الوحدة بجانب العدد"],
  fun: ["Le mètre a été défini à l’origine comme un dix-millionième de la distance entre le pôle Nord et l’équateur. Aujourd’hui, on le définit grâce à la vitesse de la lumière.", "عُرّف المتر أصلًا بأنه جزء من عشرة ملايين جزء من المسافة بين القطب الشمالي وخط الاستواء. أما اليوم فيُعرَّف بالاستناد إلى سرعة الضوء."],
  exp: ["Mesure l’empan de ta main (pouce écarté à auriculaire écarté) avec une règle, en cm.\nUtilise cet empan pour mesurer la longueur de ta table.\nMesure la même table avec un mètre ou une règle.\nCompare : pourquoi les unités standard sont-elles utiles ?", "قِس شبر يدك (من الإبهام إلى الخنصر وهما مفتوحان) بالمسطرة بالسنتيمتر.\nاستعمل هذا الشبر لقياس طول طاولتك.\nقِس الطاولة نفسها بالمتر أو بالمسطرة.\nقارن : لماذا تفيدنا الوحدات المتفق عليها ؟"],
  quiz: [
   ["Combien de mètres font 3 km ?", "كم مترًا في 3 كم ؟", [["300 m", "300 م"], ["3000 m", "3000 م"], ["30 m", "30 م"]], 1],
   ["1,5 L correspond à combien de mL ?", "1,5 ل يساوي كم مل ؟", [["150 mL", "150 مل"], ["15 mL", "15 مل"], ["1500 mL", "1500 مل"]], 2],
   ["Un sac pèse 2 kg. Tu enlèves 500 g. Que reste-t-il ?", "كيس وزنه 2 كغ. أخرجت منه 500 غ. كم يبقى ؟", [["1,5 kg", "1,5 كغ"], ["1,8 kg", "1,8 كغ"], ["2,5 kg", "2,5 كغ"]], 0]
  ]
 },
 {
  lv: 1,
  ic: '🍕',
  t: ["Les fractions", "الكسور"],
  intro: ["Une pizza, 8 parts, 3 copains affamés : comment partager équitablement ? Les fractions servent à décrire des parts d’un tout, et tu les utilises sans le savoir !", "بيتزا من 8 قطع وثلاثة أصدقاء جائعين : كيف نتقاسمها بعدل ؟ تصف الكسور أجزاء من كلّ، وأنت تستعملها دون أن تدري !"],
  idea: ["Une fraction s’écrit avec deux nombres. Le nombre du bas (dénominateur) dit en combien de parts égales on coupe le tout ; celui du haut (numérateur) dit combien de parts on prend. Ainsi 3/8 veut dire : 3 parts sur 8.\nDes fractions différentes peuvent valoir la même chose : 1/2 = 2/4 = 4/8. Pour additionner deux fractions de même dénominateur, on additionne les numérateurs et on garde le dénominateur : 1/4 + 2/4 = 3/4. Pour prendre une fraction d’un nombre, on divise par le bas puis on multiplie par le haut.", "يُكتب الكسر بعددين. العدد السفلي (المقام) يبيّن إلى كم جزء متساوٍ قُسّم الكلّ، والعدد العلوي (البسط) يبيّن كم جزءًا أخذنا. فالكسر 3/8 يعني : 3 أجزاء من 8.\nقد تكون كسور مختلفة متساوية القيمة : 1/2 = 2/4 = 4/8. لجمع كسرين لهما المقام نفسه نجمع البسطين ونُبقي المقام : 1/4 + 2/4 = 3/4. ولأخذ كسر من عدد نقسم على المقام ثم نضرب في البسط."],
  key: ["a/b = a parts prises sur b parts égales\n3/4 de 20 = 20 ÷ 4 × 3 = 15", "a/b = a جزءًا من b جزءًا متساويًا\n3/4 من 20 = 20 ÷ 4 × 3 = 15"],
  ex: ["Tu manges 3 parts d’une pizza coupée en 8 : tu as mangé 3/8, il en reste 5/8 (car 8/8 − 3/8 = 5/8). Dans une classe de 20 élèves, les 3/4 aiment le foot : 20 ÷ 4 = 5, puis 5 × 3 = 15 élèves.", "أكلتَ 3 قطع من بيتزا مقسمة إلى 8 : أكلتَ 3/8 ويبقى 5/8 (لأن 8/8 − 3/8 = 5/8). في قسم فيه 20 تلميذًا، 3/4 منهم يحبون كرة القدم : 20 ÷ 4 = 5 ثم 5 × 3 = 15 تلميذًا."],
  rem: ["Le dénominateur (en bas) donne le nombre de parts du tout\nLe numérateur (en haut) donne les parts prises\nDes fractions différentes peuvent être égales : 1/2 = 2/4\nOn additionne seulement les numérateurs si les dénominateurs sont identiques", "المقام (في الأسفل) يعطي عدد أجزاء الكلّ\nالبسط (في الأعلى) يعطي عدد الأجزاء المأخوذة\nقد تتساوى كسور مختلفة : 1/2 = 2/4\nنجمع البسطين فقط إذا كان المقامان متماثلين"],
  fun: ["En musique, les durées des notes sont des fractions : une blanche dure 1/2 de la ronde, une noire 1/4 et une croche 1/8.", "في الموسيقى، مدد النغمات كسور : مدة البيضاء 1/2 من مدة المستديرة، والسوداء 1/4، والمفردة 1/8."],
  exp: ["Prends une feuille rectangulaire et plie-la en deux : colorie une moitié.\nPlie-la encore en deux : tu obtiens des quarts.\nPlie une troisième fois : ce sont des huitièmes.\nColorie 2/4 puis 4/8 sur deux feuilles identiques et compare : c’est la même surface.", "خذ ورقة مستطيلة واطوِها إلى نصفين : لوّن نصفًا.\nاطوِها نصفين مرة أخرى فتحصل على أرباع.\nاطوِها مرة ثالثة فتحصل على أثمان.\nلوّن 2/4 ثم 4/8 على ورقتين متماثلتين وقارن : المساحة نفسها."],
  quiz: [
   ["Quelle fraction vaut 1/2 ?", "أي كسر يساوي 1/2 ؟", [["2/3", "2/3"], ["1/4", "1/4"], ["2/4", "2/4"]], 2],
   ["Combien font les 3/4 de 12 ?", "كم يساوي 3/4 من 12 ؟", [["9", "9"], ["8", "8"], ["3", "3"]], 0],
   ["Combien font 1/4 + 2/4 ?", "كم يساوي 1/4 + 2/4 ؟", [["3/8", "3/8"], ["3/4", "3/4"], ["2/4", "2/4"]], 1]
  ]
 },
 {
  lv: 1,
  ic: '🏷️',
  t: ["Les proportions et les pourcentages", "التناسب والنسبة المئوية"],
  intro: ["−25 % sur les baskets ! Mais combien vas-tu vraiment payer ? Les pourcentages sont partout : soldes, batterie du téléphone, résultats de matchs. Découvrons leur secret.", "تخفيض 25 % على الأحذية الرياضية ! لكن كم ستدفع فعلًا ؟ النسب المئوية في كل مكان : التخفيضات وبطارية الهاتف ونتائج المباريات. هيا نكتشف سرّها."],
  idea: ["Une proportion garde le même rapport : si une recette pour 4 personnes demande 200 g de riz, alors pour 6 personnes il faut 300 g (200 ÷ 4 = 50 g par personne, puis 50 × 6).\nUn pourcentage est une proportion sur 100 : 25 % veut dire 25 sur 100. Quelques repères utiles : 50 % = 1/2, 25 % = 1/4, 10 % = on divise par 10, 100 % = le tout. Pour calculer p % d’un nombre, on le multiplie par p puis on divise par 100.", "التناسب يحافظ على النسبة نفسها : إذا كانت وصفة لـ 4 أشخاص تحتاج إلى 200 غ من الأرز، فإن 6 أشخاص يحتاجون إلى 300 غ (200 ÷ 4 = 50 غ للشخص ثم 50 × 6).\nالنسبة المئوية هي تناسب على 100 : 25 % تعني 25 من 100. بعض المعالم المفيدة : 50 % = 1/2 و25 % = 1/4 و10 % نقسم على 10 و100 % هي الكلّ. لحساب p % من عدد نضربه في p ثم نقسم على 100."],
  key: ["p % de N = N × p ÷ 100\n50 % = 1/2   25 % = 1/4   10 % = N ÷ 10", "p % من N = N × p ÷ 100\n50 % = 1/2   25 % = 1/4   10 % = N ÷ 10"],
  ex: ["Un maillot coûte 2000 DA avec 25 % de réduction. 25 % = 1/4, donc 2000 ÷ 4 = 500 DA de réduction. Tu paies 2000 − 500 = 1500 DA. Autre exemple : 30 bonnes réponses sur 40 donnent 30 ÷ 40 = 0,75, soit 75 %.", "قميص رياضي ثمنه 2000 دج عليه تخفيض 25 %. 25 % = 1/4 إذن 2000 ÷ 4 = 500 دج تخفيض. تدفع 2000 − 500 = 1500 دج. مثال آخر : 30 إجابة صحيحة من 40 تعطي 30 ÷ 40 = 0,75 أي 75 %."],
  rem: ["Pourcentage = proportion sur 100\n50 % = la moitié, 25 % = le quart\nPour 10 %, on divise par 10\nUne proportion garde le même rapport quand on agrandit ou réduit", "النسبة المئوية = تناسب على 100\n50 % هي النصف و25 % هي الربع\nلحساب 10 % نقسم على 10\nيحافظ التناسب على النسبة نفسها عند التكبير أو التصغير"],
  fun: ["Environ 71 % de la surface de la Terre est couverte d’eau, ce qui explique qu’on l’appelle la planète bleue.", "يغطي الماء نحو 71 % من سطح الأرض، ولهذا تُسمّى الكوكب الأزرق."],
  exp: ["Choisis 10 objets de ta chambre (jouets, livres…).\nCompte combien sont rouges ou bleus.\nÉcris la fraction, par exemple 3/10.\nTransforme-la en pourcentage : 3/10 = 30/100 = 30 %.\nRecommence avec 20 objets et compare.", "اختر 10 أشياء من غرفتك (ألعاب، كتب…).\nعدّ كم منها أحمر أو أزرق.\nاكتب الكسر مثل 3/10.\nحوّله إلى نسبة مئوية : 3/10 = 30/100 = 30 %.\nأعد التجربة مع 20 شيئًا وقارن."],
  quiz: [
   ["Combien font 10 % de 250 ?", "كم يساوي 10 % من 250 ؟", [["100", "100"], ["25", "25"], ["10", "10"]], 1],
   ["Tu as 30 bonnes réponses sur 40. Quel est ton pourcentage ?", "أجبت إجابة صحيحة عن 30 سؤالًا من 40. ما نسبتك المئوية ؟", [["75 %", "75 %"], ["70 %", "70 %"], ["30 %", "30 %"]], 0],
   ["Une recette pour 4 personnes demande 200 g de riz. Combien pour 6 personnes ?", "وصفة لـ 4 أشخاص تحتاج إلى 200 غ من الأرز. كم نحتاج لـ 6 أشخاص ؟", [["250 g", "250 غ"], ["400 g", "400 غ"], ["300 g", "300 غ"]], 2]
  ]
 },
 {
  lv: 1,
  ic: '📊',
  t: ["Lire un graphique", "قراءة التمثيل البياني"],
  intro: ["Une image vaut mille mots, et un graphique vaut mille chiffres ! Météo, scores d’un match, taille d’un enfant au fil des ans : les graphiques racontent des histoires en un coup d’œil.", "صورة واحدة تغني عن ألف كلمة، والتمثيل البياني يغني عن ألف رقم ! الطقس ونتائج المباريات وطول الطفل عبر السنين : تحكي الرسوم البيانية قصصًا بنظرة واحدة."],
  idea: ["Il existe plusieurs sortes de graphiques. Le diagramme en barres compare des quantités. La courbe montre comment une valeur change au cours du temps. Le diagramme circulaire (le camembert) montre les parts d’un tout.\nPour bien lire un graphique : lis d’abord le titre, regarde ce que représente chaque axe (la ligne du bas et celle de gauche), repère l’unité, puis lis les valeurs. Attention : une barre plus haute veut dire une valeur plus grande, pas « meilleure » !", "هناك أنواع عدة من الرسوم البيانية. مخطط الأعمدة يقارن بين الكميات. المنحنى يبيّن كيف تتغير قيمة مع الزمن. والمخطط الدائري يبيّن حصص كلّ ما.\nلقراءة الرسم جيدًا : اقرأ العنوان أولًا، ثم انظر إلى ما يمثله كل محور (الخط السفلي والخط الأيسر)، وحدّد الوحدة، ثم اقرأ القيم. انتبه : العمود الأطول يعني قيمة أكبر، وليس « أفضل » !"],
  key: ["Barres : comparer   Courbe : évolution   Cercle : parts d’un tout", "الأعمدة : للمقارنة   المنحنى : للتطور   الدائرة : لأجزاء الكلّ"],
  ex: ["Dans ta classe, on a demandé le fruit préféré : pomme 8 élèves, banane 5, orange 7. Total : 8 + 5 + 7 = 20 élèves. La pomme gagne, et elle a 8 − 5 = 3 voix de plus que la banane. Pour suivre la température d’une journée, on trace plutôt une courbe.", "سألنا تلاميذ القسم عن فاكهتهم المفضلة : التفاح 8 تلاميذ، الموز 5، البرتقال 7. المجموع : 8 + 5 + 7 = 20 تلميذًا. يفوز التفاح بفارق 8 − 5 = 3 أصوات عن الموز. ولمتابعة حرارة يوم كامل نرسم منحنى."],
  rem: ["Lis toujours le titre, les axes et l’unité\nBarres pour comparer, courbe pour suivre l’évolution\nCamembert pour les parts d’un tout\nUn graphique peut tromper si l’axe ne commence pas à zéro", "اقرأ دائمًا العنوان والمحورين والوحدة\nالأعمدة للمقارنة والمنحنى لمتابعة التطور\nالدائرة لأجزاء الكلّ\nقد يخدعنا الرسم إذا لم يبدأ المحور من الصفر"],
  fun: ["Florence Nightingale, une infirmière du 19e siècle, a utilisé des graphiques colorés pour convaincre les chefs de l’armée d’améliorer l’hygiène des hôpitaux, et elle a sauvé des vies.", "استعملت فلورنس نايتنغيل، وهي ممرضة من القرن التاسع عشر، رسومًا بيانية ملونة لإقناع قادة الجيش بتحسين النظافة في المستشفيات، فأنقذت أرواحًا كثيرة."],
  exp: ["Demande à 10 personnes de ta famille ou de tes amis leur couleur préférée.\nNote les réponses dans un tableau.\nSur une feuille quadrillée, dessine un axe avec les couleurs et un axe avec les nombres.\nTrace une barre par couleur.\nQuelle couleur gagne ? Combien de voix d’écart avec la deuxième ?", "اسأل 10 أشخاص من عائلتك أو أصدقائك عن لونهم المفضل.\nدوّن الإجابات في جدول.\nعلى ورقة مربعات، ارسم محورًا للألوان ومحورًا للأعداد.\nارسم عمودًا لكل لون.\nأي لون يفوز ؟ وكم صوتًا يفصله عن الثاني ؟"],
  quiz: [
   ["Pages lues : lundi 4, mardi 6, mercredi 9, jeudi 5. Quel jour a-t-on lu le plus ?", "الصفحات المقروءة : الاثنين 4، الثلاثاء 6، الأربعاء 9، الخميس 5. في أي يوم قُرئ أكثر ؟", [["Mardi", "الثلاثاء"], ["Jeudi", "الخميس"], ["Mercredi", "الأربعاء"]], 2],
   ["Avec les mêmes données (4, 6, 9, 5), combien de pages en tout ?", "بالمعطيات نفسها (4 و6 و9 و5)، كم صفحة في المجموع ؟", [["20", "20"], ["24", "24"], ["28", "28"]], 1],
   ["Quel graphique convient le mieux pour suivre la température pendant une journée ?", "أي رسم بياني أنسب لمتابعة درجة الحرارة خلال يوم كامل ؟", [["Une courbe", "منحنى"], ["Un diagramme circulaire", "مخطط دائري"], ["Une liste de prénoms", "قائمة أسماء"]], 0]
  ]
 },
 {
  lv: 2,
  ic: '🟩',
  t: ["Périmètre et aire", "المحيط والمساحة"],
  intro: ["Tu veux poser une guirlande autour de ta chambre et carreler le sol. Pour la guirlande, il faut mesurer le tour ; pour le carrelage, la surface. Ce sont deux mesures très différentes !", "تريد تعليق شريط زينة حول غرفتك وتبليط أرضيتها. للشريط تقيس الحدود، وللبلاط تقيس السطح. إنهما قياسان مختلفان تمامًا !"],
  idea: ["Le périmètre est la longueur du contour d’une figure : on additionne tous les côtés, et on l’exprime en unités de longueur (cm, m). L’aire est la taille de la surface à l’intérieur : on la compte en carrés, donc en cm² ou en m².\nPour un rectangle de longueur L et de largeur l : périmètre = 2 × (L + l), aire = L × l. Le carré est un rectangle dont les côtés sont égaux. Pour un triangle, l’aire vaut base × hauteur ÷ 2, car c’est la moitié d’un rectangle.", "المحيط هو طول حدود الشكل : نجمع أطوال كل الأضلاع ونعبّر عنه بوحدات الطول (سم، م). أما المساحة فهي حجم السطح الداخلي : نعدّها بالمربعات، أي بالسنتيمتر المربع أو المتر المربع.\nللمستطيل طوله L وعرضه l : المحيط = 2 × (L + l) والمساحة = L × l. المربع مستطيل أضلاعه متساوية. أما مساحة المثلث فتساوي القاعدة × الارتفاع ÷ 2 لأنه نصف مستطيل."],
  key: ["Rectangle : P = 2 × (L + l)   A = L × l\nTriangle : A = b × h ÷ 2", "المستطيل : P = 2 × (L + l)   A = L × l\nالمثلث : A = b × h ÷ 2"],
  ex: ["Ta chambre mesure 5 m sur 4 m. Aire : 5 × 4 = 20 m², donc 20 carreaux d’1 m² suffisent pour le sol. Périmètre : 2 × (5 + 4) = 18 m, c’est la longueur de guirlande nécessaire. Un triangle de base 10 cm et de hauteur 4 cm a pour aire 10 × 4 ÷ 2 = 20 cm².", "غرفتك طولها 5 م وعرضها 4 م. المساحة : 5 × 4 = 20 م²، فيكفي 20 بلاطة مساحتها 1 م² للأرضية. المحيط : 2 × (5 + 4) = 18 م، وهو طول شريط الزينة اللازم. مثلث قاعدته 10 سم وارتفاعه 4 سم مساحته 10 × 4 ÷ 2 = 20 سم²."],
  rem: ["Périmètre = tour de la figure, en cm ou m\nAire = surface, en cm² ou m²\nRectangle : A = L × l\nTriangle : A = base × hauteur ÷ 2", "المحيط = حدود الشكل، بالسم أو المتر\nالمساحة = السطح، بالسم² أو المتر²\nالمستطيل : A = L × l\nالمثلث : A = القاعدة × الارتفاع ÷ 2"],
  fun: ["Le mot « géométrie » vient du grec et signifie « mesure de la terre ». Les Égyptiens de l’Antiquité mesuraient les champs après les crues du Nil.", "كلمة « الهندسة » في اللغات الأوروبية (géométrie) أصلها إغريقي ومعناها « قياس الأرض ». وكان المصريون القدماء يقيسون الحقول بعد فيضان النيل."],
  exp: ["Coupe une ficelle de 24 cm et fais-en un rectangle sur une feuille quadrillée (carreaux de 1 cm).\nFais un rectangle de 6 × 6, compte les carreaux : 36.\nRefais-en un de 8 × 4 : 32 carreaux.\nEt un de 10 × 2 : 20 carreaux.\nLe périmètre est toujours 24 cm, mais l’aire change !", "اقطع خيطًا طوله 24 سم وشكّل منه مستطيلًا على ورقة مربعات (مربعاتها 1 سم).\nشكّل مستطيلًا 6 × 6 وعدّ المربعات : 36.\nشكّل مستطيلًا 8 × 4 : 32 مربعًا.\nثم مستطيلًا 10 × 2 : 20 مربعًا.\nالمحيط دائمًا 24 سم، لكن المساحة تتغير !"],
  quiz: [
   ["Quelle est l’aire d’un rectangle de 8 m sur 5 m ?", "ما مساحة مستطيل طوله 8 م وعرضه 5 م ؟", [["13 m²", "13 م²"], ["40 m²", "40 م²"], ["26 m²", "26 م²"]], 1],
   ["Quel est le périmètre d’un carré de côté 6 cm ?", "ما محيط مربع طول ضلعه 6 سم ؟", [["12 cm", "12 سم"], ["36 cm", "36 سم"], ["24 cm", "24 سم"]], 2],
   ["Quelle est l’aire d’un triangle de base 10 cm et de hauteur 4 cm ?", "ما مساحة مثلث قاعدته 10 سم وارتفاعه 4 سم ؟", [["20 cm²", "20 سم²"], ["40 cm²", "40 سم²"], ["14 cm²", "14 سم²"]], 0]
  ]
 },
 {
  lv: 2,
  ic: '⚖️',
  t: ["Les équations simples", "المعادلات البسيطة"],
  intro: ["Je pense à un nombre, je lui ajoute 5 et j’obtiens 12. Quel est ce nombre ? Tu viens de résoudre une équation dans ta tête ! Les équations sont des devinettes dont la mathématique donne la méthode.", "فكّرتُ في عدد وأضفتُ إليه 5 فحصلتُ على 12. ما هو هذا العدد ؟ لقد حللتَ للتو معادلة في ذهنك ! المعادلات ألغاز تعطينا الرياضيات طريقة حلّها."],
  idea: ["Une équation est comme une balance en équilibre : ce qu’il y a d’un côté du signe « = » pèse autant que ce qu’il y a de l’autre. L’inconnue, souvent notée x, est le nombre que l’on cherche.\nLa règle d’or : tout ce que tu fais d’un côté, tu dois le faire de l’autre pour garder l’équilibre. Pour trouver x, on défait les opérations avec leur contraire : on enlève ce qui est ajouté, on divise ce qui est multiplié. À la fin, on vérifie en remplaçant x par la valeur trouvée.", "المعادلة مثل ميزان متوازن : ما في جهة علامة « = » يساوي في الثقل ما في الجهة الأخرى. المجهول، ويُرمز له عادة بـ x، هو العدد الذي نبحث عنه.\nالقاعدة الذهبية : كل ما تفعله في جهة افعله في الجهة الأخرى لتحافظ على التوازن. لإيجاد x نلغي كل عملية بعكسها : نطرح ما أُضيف ونقسم ما ضُرب. وفي النهاية نتحقق بتعويض x بالقيمة التي وجدناها."],
  key: ["x + 5 = 12  →  x = 12 − 5 = 7\n2x + 3 = 11  →  2x = 8  →  x = 4", "الحل : x + 5 = 12  →  x = 12 − 5 = 7\n2x + 3 = 11  →  2x = 8  →  x = 4"],
  ex: ["Tu as x billes. Un ami t’en donne 6 et tu en as maintenant 15 : x + 6 = 15, donc x = 15 − 6 = 9. Autre cas : 2 paquets de gâteaux identiques et 3 gâteaux seuls font 11 gâteaux : 2x + 3 = 11, donc 2x = 8 et x = 4 gâteaux par paquet. Vérification : 2 × 4 + 3 = 11. ✓", "لديك x كرة زجاجية. أعطاك صديقك 6 فصار عندك 15 : x + 6 = 15 إذن x = 15 − 6 = 9. حالة أخرى : علبتان متماثلتان من البسكويت مع 3 قطع منفردة تساوي 11 قطعة : 2x + 3 = 11 إذن 2x = 8 وx = 4 قطع في العلبة. التحقق : 2 × 4 + 3 = 11. ✓"],
  rem: ["Une équation est une égalité avec une inconnue\nOn garde l’équilibre : même opération des deux côtés\nOn défait une opération avec son contraire\nOn vérifie toujours la solution", "المعادلة مساواة فيها مجهول\nنحافظ على التوازن : العملية نفسها في الطرفين\nنلغي العملية بعكسها\nنتحقق دائمًا من الحل"],
  fun: ["Le mot « algèbre » vient du titre d’un livre écrit vers 820 par le savant Al-Khwarizmi : « al-jabr ».", "كلمة « algèbre » مأخوذة من عنوان كتاب ألّفه العالم الخوارزمي نحو سنة 820 : « الجبر »."],
  exp: ["Demande à un ami de cacher des pièces dans un gobelet opaque, sans te dire combien.\nIl ajoute 3 pièces visibles à côté et annonce : « Au total, il y a 8 pièces. »\nÉcris l’équation : x + 3 = 8.\nRetire 3 des deux côtés : x = 5.\nSoulève le gobelet pour vérifier !", "اطلب من صديق أن يخفي قطعًا نقدية في كوب غير شفاف دون أن يخبرك بعددها.\nيضع بجانبه 3 قطع ظاهرة ويعلن : « المجموع 8 قطع ».\nاكتب المعادلة : x + 3 = 8.\nاطرح 3 من الطرفين : x = 5.\nارفع الكوب وتحقق !"],
  quiz: [
   ["Quelle est la solution de x + 9 = 20 ?", "ما حل المعادلة x + 9 = 20 ؟", [["29", "29"], ["9", "9"], ["11", "11"]], 2],
   ["Quelle est la solution de 4x = 28 ?", "ما حل المعادلة 4x = 28 ؟", [["7", "7"], ["24", "24"], ["32", "32"]], 0],
   ["Quelle est la solution de 3x − 2 = 13 ?", "ما حل المعادلة 3x − 2 = 13 ؟", [["3", "3"], ["5", "5"], ["4", "4"]], 1]
  ]
 },
 {
  lv: 3,
  ic: '🎲',
  t: ["Les probabilités", "الاحتمالات"],
  intro: ["Pile ou face pour décider qui commence ? Un dé pour avancer sur le plateau ? Le hasard fait partie de la vie, mais il suit des règles que les mathématiques savent décrire.", "قرعة بالوجه والظهر لنعرف من يبدأ ؟ حجر نرد لنتقدم على لوحة اللعب ؟ الصدفة جزء من الحياة، لكنها تخضع لقواعد تستطيع الرياضيات وصفها."],
  idea: ["La probabilité mesure la chance qu’un événement se produise. Elle va de 0 (impossible) à 1 (certain). Quand tous les résultats ont la même chance, on la calcule ainsi : nombre de cas favorables divisé par nombre de cas possibles.\nAvec un dé à 6 faces, la probabilité d’obtenir 6 est 1/6. Obtenir un nombre pair (2, 4, 6) a 3 cas favorables sur 6, soit 1/2. Attention : le hasard n’a pas de mémoire ! Même après 5 « pile » de suite, la pièce a toujours 1 chance sur 2 de donner pile au lancer suivant.", "الاحتمال يقيس حظ وقوع حدث ما. يتراوح بين 0 (مستحيل) و1 (مؤكد). عندما تتساوى حظوظ كل النتائج نحسبه هكذا : عدد الحالات المناسبة مقسومًا على عدد الحالات الممكنة.\nفي حجر نرد ذي 6 أوجه، احتمال الحصول على 6 هو 1/6. والحصول على عدد زوجي (2 و4 و6) فيه 3 حالات مناسبة من 6 أي 1/2. انتبه : الصدفة لا ذاكرة لها ! حتى بعد 5 مرات متتالية من « الوجه »، يبقى للقطعة النقدية حظ 1 من 2 في اللفة التالية."],
  key: ["P = cas favorables ÷ cas possibles\n0 ≤ P ≤ 1", "P = الحالات المناسبة ÷ الحالات الممكنة\n0 ≤ P ≤ 1"],
  ex: ["Un sac contient 3 billes rouges, 2 bleues et 5 vertes : 10 billes en tout. Tu tires une bille sans regarder : P(rouge) = 3/10, soit 30 %. P(bleue) = 2/10 = 1/5. Et P(jaune) = 0, car il n’y a aucune bille jaune.", "في كيس 3 كرات حمراء و2 زرقاء و5 خضراء : أي 10 كرات في المجموع. تسحب كرة دون أن تنظر : P(حمراء) = 3/10 أي 30 %. P(زرقاء) = 2/10 = 1/5. وP(صفراء) = 0 لأنه لا توجد كرة صفراء."],
  rem: ["Une probabilité est toujours entre 0 et 1\n0 = impossible, 1 = certain\nP = cas favorables ÷ cas possibles\nLe hasard n’a pas de mémoire", "الاحتمال دائمًا بين 0 و1\n0 = مستحيل و1 = مؤكد\nP = الحالات المناسبة ÷ الحالات الممكنة\nالصدفة لا ذاكرة لها"],
  fun: ["Dans un groupe de 23 personnes, il y a plus d’une chance sur deux que deux d’entre elles soient nées le même jour de l’année : c’est le paradoxe des anniversaires.", "في مجموعة من 23 شخصًا، يزيد احتمال أن يكون شخصان منهم مولودين في اليوم نفسه من السنة على النصف : إنها مفارقة أعياد الميلاد."],
  exp: ["Lance une pièce 20 fois et note chaque résultat dans un tableau (pile / face).\nCompte les « pile » et calcule la fraction sur 20.\nRelance 20 fois de plus et additionne : compte sur 40 lancers.\nLa fraction de « pile » se rapproche-t-elle de 1/2 quand tu lances plus de fois ?", "ارمِ قطعة نقدية 20 مرة ودوّن كل نتيجة في جدول (وجه / ظهر).\nعدّ مرات « الوجه » واحسب كسرها من 20.\nأعد الرمي 20 مرة أخرى واجمع : الحساب على 40 رمية.\nهل يقترب كسر « الوجه » من 1/2 كلما زاد عدد الرميات ؟"],
  quiz: [
   ["Avec un dé à 6 faces, quelle est la probabilité d’obtenir un nombre impair ?", "بحجر نرد ذي 6 أوجه، ما احتمال الحصول على عدد فردي ؟", [["1/2", "1/2"], ["1/3", "1/3"], ["1/6", "1/6"]], 0],
   ["Un sac contient 4 billes rouges et 6 bleues. Quelle est la chance de tirer une rouge ?", "في كيس 4 كرات حمراء و6 زرقاء. ما حظ سحب كرة حمراء ؟", [["4 sur 6", "4 من 6"], ["4 sur 10", "4 من 10"], ["6 sur 10", "6 من 10"]], 1],
   ["Tu as eu pile 5 fois de suite. Quelle est la probabilité d’avoir pile au lancer suivant ?", "حصلتَ على « الوجه » 5 مرات متتالية. ما احتمال الحصول عليه في الرمية التالية ؟", [["Pile a moins de chances", "حظ « الوجه » أقل"], ["Face est plus probable", "« الظهر » أكثر احتمالًا"], ["Toujours 1 chance sur 2", "دائمًا حظ 1 من 2"]], 2]
  ]
 },
 {
  lv: 3,
  ic: '📈',
  t: ["La moyenne et la médiane", "المتوسط الحسابي والوسيط"],
  intro: ["Comment résumer les notes de toute la classe en un seul nombre ? Ou le temps de trajet de 5 élèves ? Les statisticiens utilisent des valeurs « au milieu » qui racontent l’essentiel d’une série.", "كيف نلخّص علامات القسم كله في عدد واحد ؟ أو مدة طريق خمسة تلاميذ إلى المدرسة ؟ يستعمل علماء الإحصاء قيمًا « وسطى » تحكي أهم ما في سلسلة من الأعداد."],
  idea: ["La moyenne se calcule en additionnant toutes les valeurs, puis en divisant par leur nombre. C’est comme partager équitablement : si tout le monde recevait la même chose, combien aurait-on chacun ?\nLa médiane est la valeur du milieu quand on range les nombres du plus petit au plus grand. Une moitié des valeurs est en dessous, l’autre au-dessus. Quand il y a un nombre pair de valeurs, on prend la moyenne des deux valeurs du milieu.\nUne valeur extrême (très grande ou très petite) fait bouger la moyenne, mais presque pas la médiane.", "يُحسب المتوسط الحسابي بجمع كل القيم ثم القسمة على عددها. إنه كالتقاسم العادل : لو نال الجميع الحصة نفسها فكم يكون نصيب كل واحد ؟\nالوسيط هو القيمة التي تقع في المنتصف عندما نرتّب الأعداد من الأصغر إلى الأكبر. نصف القيم أقل منه ونصفها أكبر. وإذا كان عدد القيم زوجيًا نأخذ المتوسط الحسابي للقيمتين الوسطيتين.\nالقيمة المتطرفة (كبيرة جدًا أو صغيرة جدًا) تحرّك المتوسط كثيرًا لكنها بالكاد تؤثر في الوسيط."],
  key: ["Moyenne = somme ÷ nombre de valeurs\nMédiane = valeur du milieu (après tri)", "المتوسط = المجموع ÷ عدد القيم\nالوسيط = القيمة الوسطى (بعد الترتيب)"],
  ex: ["Cinq élèves ont reçu de l’argent de poche : 200, 250, 300, 250 et 1000 DA. Moyenne : (200 + 250 + 300 + 250 + 1000) ÷ 5 = 2000 ÷ 5 = 400 DA. Médiane : on range 200, 250, 250, 300, 1000, la valeur du milieu est 250 DA. Le 1000 DA fait monter la moyenne : ici la médiane décrit mieux un élève typique.", "تلقى خمسة تلاميذ مصروف جيب : 200 و250 و300 و250 و1000 دج. المتوسط : (200 + 250 + 300 + 250 + 1000) ÷ 5 = 2000 ÷ 5 = 400 دج. الوسيط : نرتّب 200 و250 و250 و300 و1000 فتكون القيمة الوسطى 250 دج. القيمة 1000 دج رفعت المتوسط، لذا فالوسيط هنا يصف التلميذ المعتاد أفضل."],
  rem: ["Moyenne = somme des valeurs ÷ nombre de valeurs\nMédiane = valeur du milieu, après avoir rangé les nombres\nUne valeur extrême change beaucoup la moyenne\nLa médiane résiste aux valeurs extrêmes", "المتوسط = مجموع القيم ÷ عدد القيم\nالوسيط = القيمة الوسطى بعد ترتيب الأعداد\nالقيمة المتطرفة تغيّر المتوسط كثيرًا\nالوسيط لا يتأثر بالقيم المتطرفة"],
  fun: ["La moyenne peut être un nombre que personne n’a : dire qu’une famille a en moyenne 2,5 enfants ne veut pas dire qu’il existe une famille avec un demi-enfant !", "قد يكون المتوسط عددًا لا يملكه أحد : أن نقول إن للأسرة في المتوسط 2,5 طفل لا يعني أن هناك أسرة لها نصف طفل !"],
  exp: ["Mesure la taille de 5 personnes de ta famille ou de tes amis, en cm.\nAdditionne les 5 tailles et divise par 5 : c’est la moyenne.\nRange les tailles de la plus petite à la plus grande : la 3e est la médiane.\nAjoute une personne très grande (ou invente une taille de 250 cm) : laquelle bouge le plus, la moyenne ou la médiane ?", "قِس أطوال 5 أشخاص من عائلتك أو أصدقائك بالسنتيمتر.\nاجمع الأطوال الخمسة واقسم على 5 : هذا هو المتوسط.\nرتّب الأطوال من الأصغر إلى الأكبر : الطول الثالث هو الوسيط.\nأضف شخصًا طويلًا جدًا (أو افترض طولًا قدره 250 سم) : أيهما يتغير أكثر، المتوسط أم الوسيط ؟"],
  quiz: [
   ["Quelle est la moyenne de 4, 6, 8 et 10 ?", "ما المتوسط الحسابي للأعداد 4 و6 و8 و10 ؟", [["6", "6"], ["8", "8"], ["7", "7"]], 2],
   ["Quelle est la médiane de 3, 9, 5, 7 et 1 ?", "ما وسيط الأعداد 3 و9 و5 و7 و1 ؟", [["5", "5"], ["3", "3"], ["7", "7"]], 0],
   ["Temps de trajet de 5 élèves : 5, 6, 6, 7 et 60 minutes. Quelle valeur décrit le mieux un trajet typique ?", "مدة طريق 5 تلاميذ : 5 و6 و6 و7 و60 دقيقة. أي قيمة تصف أفضل الطريق المعتاد ؟", [["La moyenne (16,8)", "المتوسط (16,8)"], ["La médiane (6)", "الوسيط (6)"], ["Le maximum (60)", "أكبر قيمة (60)"]], 1]
  ]
 }
];
