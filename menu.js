(() => {
    const entries = [
        ['الرئيسية', 'Home'],
        ['الأجسام الثلاثة', 'Three bodies'],
        ['الدوران ثلاثي الأبعاد', '3D rotation'],
        ['الهيدروجين ثلاثي الأبعاد', '3D hydrogen'],
        ['لف البروتون', 'Proton spin'],
        ['شبكة 9 × 9', '9 × 9 grid'],
        ['حالات المادة', 'States of matter'],
        ['فتح القائمة', 'Open menu', 'Ouvrir le menu'],
        ['إغلاق القائمة', 'Close menu'],
        ['التبديل إلى المظهر الفاتح', 'Switch to light theme'],
        ['التبديل إلى المظهر الداكن', 'Switch to dark theme'],
        ['مختبر التصور', 'Visualization laboratory', 'Laboratoire de visualisation'],
        ['استكشف المادة في حركة.', 'Explore matter in motion.', 'Explorer la matière en mouvement.'],
        ['مساحة من المحاكاة التفاعلية لمراقبة الدورانات ودوال الموجة والسلوك الكمومي في الوقت الفعلي.', 'Interactive simulations for observing rotations, wave functions, and quantum behavior in real time.', 'Un espace de simulations interactives pour observer les rotations, les fonctions d’onde et les comportements quantiques en temps réel.'],
        ['النظام المحلي جاهز للاستكشاف', 'Local system ready to explore', 'Système local prêt à explorer'],
        ['التجارب', 'Experiments', 'Expériences'],
        ['07 وحدات متاحة', '07 modules available', '07 modules disponibles'],
        ['ثلاثة أجسام', 'Three bodies', 'Trois corps'],
        ['احتمالات وتفاعلات الدوران بين ثلاثة أجسام.', 'Rotation probabilities and interactions between three bodies.', 'Probabilités et interactions de rotation entre trois objets.'],
        ['افتح التجربة ←', 'Open experiment →', 'Ouvrir l’expérience →'],
        ['كرة ثلاثية الأبعاد', '3D sphere', 'Sphère 3D'],
        ['عرض محور دوران مع إعدادات مباشرة.', 'Visualize a rotation axis with live controls.', 'Visualisation d’un axe de rotation avec réglages en direct.'],
        ['هيدروجين ثلاثي الأبعاد', '3D hydrogen', 'Hydrogène 3D'],
        ['دوال الموجة والسحب الإلكترونية في ثلاثة أبعاد.', 'Wave functions and electron clouds in three dimensions.', 'Fonctions d’onde et nuages électroniques en trois dimensions.'],
        ['لف البروتون', 'Proton spin', 'Spin du proton'],
        ['حلقة تحكم وتمثيل لدوران مستقطب.', 'A control ring and a representation of polarized rotation.', 'Anneau de contrôle et représentation d’une rotation polarisée.'],
        ['شبكة 9 × 9', '9 × 9 grid', 'Grille 9 × 9'],
        ['مختبر للمواقع والحقول ومسارات الجسيمات.', 'A lab for particle positions, fields, and trajectories.', 'Laboratoire de positions, champs et trajectoires de particules.'],
        ['حالات المادة', 'States of matter', 'États de la matière'],
        ['محاكاة ثلاثية الأبعاد للحالات الصلبة والسائلة والغازية.', 'A 3D simulation of solid, liquid, and gas states.', 'Simulation 3D des états solide, liquide et gazeux.'],
        ['الأفلاك الذرية 3D', '3D atomic orbitals', 'Orbitales atomiques 3D'],
        ['جدول تفاعلي للأفلاك الذرية مع نماذج ثلاثية الأبعاد.', 'An interactive atomic orbital table with 3D models.', 'Tableau interactif des orbitales atomiques avec modèles 3D.'],
        ['محاكاة محلية · بيانات الزيارة مخزنة على جهازك', 'Local simulations · visit data stored on your device', 'simulations locales · données de visite stockées sur votre machine'],
        ['مختبر دوران 3 كرات', 'Three-Ball Rotation Lab'],
        ['شبكة تفاعلية 9×9 — غيّر السرعة والاتجاه وأضف حقولًا جديدة.', 'Interactive 9×9 grid: change speed and direction, and add fields.'],
        ['المحاكاة — شبكة 9×9', 'Simulation — 9×9 grid'],
        ['الموضع', 'Position'],
        ['الكرة', 'Ball'],
        ['السرعة', 'Speed'],
        ['دورة/د', 'rev/min'],
        ['دورة/ث', 'rev/s'],
        ['مع عقارب الساعة', 'Clockwise'],
        ['عكس عقارب الساعة', 'Counterclockwise'],
        ['إيقاف', 'Pause'],
        ['تشغيل', 'Play'],
        ['يعمل', 'Running'],
        ['متوقف', 'Stopped'],
        ['توحيد الاتجاه', 'Align directions'],
        ['اتجاهان متعاكسان', 'Opposite directions'],
        ['إعادة الضبط', 'Reset'],
        ['الحقول القابلة للإضافة', 'Custom fields'],
        ['إعدادات المدار المحدد', 'Selected orbit settings'],
        ['الكرة المحددة', 'Selected ball'],
        ['حقل جديد', 'Add field'],
        ['حقل', 'Field'],
        ['مركز المدار', 'Orbit center'],
        ['نصف قطر الدوران', 'Orbit radius'],
        ['نصف قطر المدار', 'Orbit radius'],
        ['مضاعف السرعة', 'Speed multiplier'],
        ['إضافة مدار', 'Add orbit'],
        ['تحديد', 'Select'],
        ['حذف المدار', 'Remove orbit'],
        ['شبكة تفاعلية 9×9 — حدد خلية وخصص سرعة المدار واتجاهه، أو أضف مدارات مستقلة.', 'Interactive 9×9 grid: select a cell and set its orbit speed and direction, or add independent orbits.'],
        ['انقر على الكرة أو زر تحديد لاختيارها، ثم انقر خلية لنقل مركز دورانها. أضف مدارًا لضبط سرعته واتجاهه ونصف قطره بشكل مستقل.', 'Select a ball, then click a cell to move its orbit center. Add orbits with independent speed, direction, and radius.'],
        ['القيمة', 'Value'],
        ['الوحدة', 'Unit'],
        ['خلية', 'cell'],
        ['حذف', 'Delete'],
        ['عدد الكرات', 'Number of balls'],
        ['متوسط السرعة', 'Average speed'],
        ['اسحب الكرة داخل الخلية لتغيير موقعها. كل حقل جديد يمكنه تمثيل معامل مستقل، ويمكن تغيير الاسم والقيمة أثناء التشغيل. الحقول المضافة تحفظ داخل الصفحة فقط ولا تتطلب اتصالًا بالإنترنت.', 'Drag a ball within the grid cell to move it. Each field represents an independent parameter; edit its name and value while running. Added fields are saved on this page and require no internet connection.'],
        ['اسحب الكرة لتغيير موضعها', 'Drag the ball to change its position'],
        ['محاكاة حيّة — ثلاثة أجسام', 'Live simulation — three bodies'],
        ['احتمالات دوران 3 أجسام', 'Rotation possibilities of three bodies'],
        ['استكشف أنماطاً مختلفة لحركة ودوران ثلاثة أجسام في فضاء تفاعلي، مع إمكانية التحكم بالسرعة وإضافة أنماط جديدة', 'Explore different motion and rotation patterns of three bodies in an interactive space. Control speed and add new patterns.'],
        ['السرعة:', 'Speed:'],
        ['دوران دائري', 'Circular rotation'],
        ['سرعات مختلفة', 'Different speeds'],
        ['دوران عكسي', 'Reverse rotation'],
        ['مسارات بيضاوية', 'Elliptical paths'],
        ['اقتراب وابتعاد', 'Approach and retreat'],
        ['سرعة متغيرة', 'Variable speed'],
        ['حركة حلزونية', 'Spiral motion'],
        ['مركز متحرك', 'Moving center'],
        ['حركة فوضوية', 'Chaotic motion'],
        ['دوران سريع', 'Fast rotation'],
        ['دوران بطيء', 'Slow rotation'],
        ['نصف قطر متغير', 'Variable radius'],
        ['مدارات مختلفة', 'Different orbits'],
        ['حركة متذبذبة', 'Oscillating motion'],
        ['مدارات متداخلة', 'Interlocking orbits'],
        ['حركة موجية', 'Wave motion'],
        ['دوران متعاكس', 'Counter-rotation'],
        ['نمط مختلط', 'Mixed pattern'],
        ['الأفلاك الذرية 3D', '3D Atomic Orbitals', 'Orbitales atomiques 3D'],
        ['جدول الأفلاك الذرية 3D', '3D Atomic Orbital Table'],
        ['اضغط على أي فلك لفتح المجسم والتفاصيل والتحكم في الإضاءة واللمعان.', 'Select an orbital to view its 3D model, details, and lighting controls.'],
        ['على الكمبيوتر يظهر الجدول بالشكل الكامل، وعلى الهاتف يتحول تلقائيًا إلى شبكة مناسبة للشاشة.', 'The full table appears on desktop and adapts to a screen-sized grid on mobile.'],
        ['كروي', 'Spherical'],
        ['كروي بعقدة', 'Spherical with a node'],
        ['فصّان', 'Two lobes'],
        ['أربعة فصوص', 'Four lobes'],
        ['فصّان + حلقة', 'Two lobes + ring'],
        ['متعدد الفصوص', 'Multiple lobes'],
        ['مدار s', 's orbital'],
        ['مدار p', 'p orbital'],
        ['مدار d', 'd orbital'],
        ['مدار f', 'f orbital'],
        ['لا اتجاه مفضل', 'No preferred direction'],
        ['1 شعاعية', '1 radial'],
        ['1 زاوية', '1 angular'],
        ['2 زاوية', '2 angular'],
        ['3 زاوية', '3 angular'],
        ['فلك s كروي ومتماثل حول النواة.', 'The s orbital is spherical and symmetric around the nucleus.'],
        ['فلك s ذو مستوى عقدي شعاعي، لذلك يظهر كطبقتين كرويتين.', 'The s orbital has a radial nodal surface, so it appears as two spherical layers.'],
        ['فصّان متقابلان على محور x، ويمكن إظهار الطورين بلونين مختلفين.', 'Two lobes face each other along the x-axis; the two phases can be shown in different colors.'],
        ['فصّان متقابلان على محور y.', 'Two lobes face each other along the y-axis.'],
        ['فصّان متقابلان على محور z.', 'Two lobes face each other along the z-axis.'],
        ['أربعة فصوص تقع بين محوري x وy.', 'Four lobes lie between the x- and y-axes.'],
        ['أربعة فصوص بين محوري y وz.', 'Four lobes lie between the y- and z-axes.'],
        ['أربعة فصوص بين محوري x وz.', 'Four lobes lie between the x- and z-axes.'],
        ['أربعة فصوص موجهة على محوري x وy.', 'Four lobes point along the x- and y-axes.'],
        ['فصّان على z مع حلقة حول النواة.', 'Two lobes along z with a ring around the nucleus.'],
        ['بنية f متعددة الفصوص.', 'A multi-lobed f-orbital structure.'],
        ['بنية f ذات اعتماد قوي على z.', 'An f-orbital structure with strong z dependence.'],
        ['بنية f موجهة على x.', 'An f-orbital structure oriented along x.'],
        ['بنية f موجهة على y.', 'An f-orbital structure oriented along y.'],
        ['بنية f تجمع z مع x²-y².', 'An f-orbital structure combining z with x²-y².'],
        ['بنية f تجمع x مع y²-z².', 'An f-orbital structure combining x with y²-z².'],
        ['بنية f تجمع y مع z²-x².', 'An f-orbital structure combining y with z²-x².'],
        ['اسحب بإصبعك/الفأرة للدوران • عجلة للتكبير', 'Drag with touch or mouse to rotate • scroll to zoom'],
        ['الشكل', 'Shape'],
        ['الفئة', 'Family'],
        ['العقد', 'Nodes'],
        ['الاتجاه', 'Orientation'],
        ['اللون الأول', 'First color'],
        ['اللون الثاني', 'Second color'],
        ['إضاءة اللونين', 'Color lighting'],
        ['الشفافية', 'Opacity'],
        ['قوة التوهج', 'Glow intensity'],
        ['نوع اللمعان', 'Glow mode'],
        ['متوهج ثابت', 'Steady glow'],
        ['تلميع/وميض', 'Sparkle/flash'],
        ['نجوم مضيئة ✨', 'Glowing stars ✨'],
        ['لمعان عشوائي للنقط ✨', 'Random particle sparkle ✨'],
        ['نبض', 'Pulse'],
        ['موجة ضوئية', 'Light wave'],
        ['بدون لمعان', 'No glow'],
        ['سرعة اللمعان', 'Glow speed'],
        ['حجم النقاط', 'Particle size'],
        ['كثافة النقاط', 'Particle density'],
        ['حجم المجسم', 'Model size'],
        ['سرعة الدوران', 'Rotation speed'],
        ['لونان عشوائيان', 'Randomize colors'],
        ['إعادة ضبط', 'Reset'],
        ['إضافة عمود', 'Add column'],
        ['حذف عمود', 'Remove column'],
        ['تسريع الأجسام', 'Speed up bodies'],
        ['إبطاء الأجسام', 'Slow down bodies'],
        ['إعادة', 'Restart'],
        ['تحويل إلى GIF', 'Export as GIF'],
        ['تحميل جسم GIF', 'Load GIF body'],
        ['تم تحميل الجسم المخصص ✓', 'Custom body loaded ✓'],
        ['لا توجد محاكاة للتصدير', 'There is no simulation to export'],
        ['تم تصدير الـ GIF ✓', 'GIF exported ✓'],
        ['محاكاة كرة بمحور دوران ثلاثي الأبعاد', '3D sphere rotation-axis simulation'],
        ['غيّر اتجاه محور الدوران في X وY وZ، واضبط سرعة الكرة بشكل مستقل، ثم راقب الدوران لحظياً.', 'Change the rotation axis along X, Y, and Z, set the sphere speed independently, and watch it rotate in real time.'],
        ['المحور الأبيض = اتجاه الدوران • الشبكة = مرجع ثلاثي الأبعاد', 'White axis = rotation direction • grid = 3D reference'],
        ['سرعة الدوران الخاصة بالكرة', 'Sphere rotation speed'],
        ['بطيئة', 'Slow'],
        ['متوسطة', 'Medium'],
        ['سريعة', 'Fast'],
        ['سريعة جداً', 'Very fast'],
        ['الإشارة الموجبة = دوران عكس عقارب الساعة حول اتجاه المحور، والسالبة تعكس الاتجاه.', 'A positive value rotates counterclockwise around the axis; a negative value reverses the direction.'],
        ['اتجاه محور الدوران', 'Rotation axis direction'],
        ['اتجاه عشوائي للمحور', 'Random axis direction'],
        ['اتجاهات جاهزة', 'Presets'],
        ['محور', 'Axis'],
        ['قطري', 'Diagonal'],
        ['مائل', 'Tilted'],
        ['عشوائي', 'Random'],
        ['نمط واتجاه الدوران', 'Rotation mode and direction'],
        ['الاتجاه', 'Direction'],
        ['دوران عشوائي', 'Random rotation'],
        ['عشوائية كاملة', 'Full randomization'],
        ['محور عشوائي الآن', 'Randomize axis now'],
        ['تفعيل العشوائية', 'Enable randomization'],
        ['إيقاف العشوائية', 'Stop randomization'],
        ['سرعة عشوائية المحور', 'Random axis speed'],
        ['زمن تغيير المحور', 'Axis change interval'],
        ['ث', 's'],
        ['بطيء جداً', 'Very slow'],
        ['فائق', 'Very fast'],
        ['فائقة', 'Very fast'],
        ['فائقة جداً', 'Extremely fast'],
        ['سرعة عشوائية المحور تحدد مدى سرعة انتقال الكرة من محور إلى محور آخر. القيمة الأعلى تعني تغيّرًا أسرع وأكثر حيوية.', 'Random axis speed controls how quickly the sphere moves from one axis to another. Higher values mean faster, more dynamic changes.'],
        ['حجم الكرة المركزية', 'Central sphere size'],
        ['حجم الكرة', 'Ball size'],
        ['الحجم', 'Size'],
        ['يمكن تغيير حجم الكرة المركزية من 1% إلى 115% دون تغيير حيز أو مواقع أو كثافة الكرات الضوئية الملونة المحيطة.', 'Change the central sphere size from 1% to 115% without changing the space, positions, or density of the surrounding colored lights.'],
        ['الكرات الضوئية المحيطة', 'Surrounding light particles'],
        ['عدد النقاط', 'Number of points'],
        ['كثافة الكرات', 'Particle density'],
        ['سماكة سحابة الكرات', 'Cloud thickness'],
        ['تكثيف الكرات الخارجية', 'Outer particle density'],
        ['الوردي أسفل المحور', 'Pink below the axis'],
        ['السماوي أعلى المحور', 'Cyan above the axis'],
        ['سلسلة الألوان', 'Color spectrum'],
        ['إظهار الكرات الضوئية', 'Show light particles'],
        ['توهج النقاط', 'Particle glow'],
        ['تكثيف تلقائي حسب موقع النقطة', 'Adaptive density by position'],
        ['تتوزع كرات ضوئية صغيرة مستقلة في طبقات ثلاثية الأبعاد حول الكرة الرئيسية. يزداد عددها نحو الطبقات الخارجية، مع تكثيف الوردي أسفل المحور والسماوي أعلى المحور، بينما يملأ الأبيض المنطقة الانتقالية.', 'Independent light particles form 3D layers around the main sphere. Their density increases outward, with more pink below the axis and cyan above it; white fills the transition region.'],
        ['العرض', 'Display'],
        ['إظهار محور الدوران', 'Show rotation axis'],
        ['إظهار شبكة 3D', 'Show 3D grid'],
        ['إظهار حلقة الدوران', 'Show rotation ring'],
        ['إظهار خطوط سطح الكرة', 'Show sphere surface lines'],
        ['إظهار لمعان الكرة', 'Show sphere highlight'],
        ['إظهار أثر الدوران', 'Show rotation trail'],
        ['إظهار الحزام الضوئي الكثيف', 'Show dense light ring'],
        ['المحور الموحّد', 'Normalized axis'],
        ['السرعة الزاوية', 'Angular velocity'],
        ['الحالة', 'Status'],
        ['حرّك مؤشرات X/Y/Z معاً لتحصل على دوران حول أي محور في الفضاء. يمكنك أيضاً سحب داخل المشهد لتغيير زاوية الرؤية.', 'Move the X/Y/Z sliders together to rotate around any axis in space. Drag the scene to change the viewing angle.'],
        ['ملف HTML مستقل — لا يحتاج إلى مكتبات خارجية.', 'Standalone HTML file — no external libraries required.'],
        ['مدارات ذرة الهيدروجين — 3D', 'Hydrogen atom orbitals — 3D'],
        ['عرض تقريبي لكثافة الاحتمال | اختر الحالة من القائمة', 'Approximate probability density | Choose a quantum state'],
        ['اختيار الشكل الكمومي', 'Choose an orbital'],
        ['كثافة النقاط', 'Point density'],
        ['عتبة ظهور السحابة', 'Cloud visibility threshold'],
        ['حجم الكرات المضيئة', 'Glowing particle size'],
        ['سرعة اللمعان', 'Twinkle speed'],
        ['قوة اللمعان', 'Twinkle intensity'],
        ['عشوائية اللمعان', 'Twinkle randomness'],
        ['سطوع الإضاءة', 'Brightness'],
        ['نمط اللمعان', 'Twinkle mode'],
        ['ناعم — كل كرة بإيقاع مختلف', 'Soft — each particle has a different rhythm'],
        ['ومضات — كرات تشتعل فجأة', 'Sparks — particles flare suddenly'],
        ['نبض جماعي', 'Collective pulse'],
        ['موجة ضوئية', 'Light wave'],
        ['إيقاف اللمعان', 'Turn twinkle off'],
        ['دوران تلقائي', 'Auto-rotate'],
        ['إيقاف الدوران', 'Stop rotation'],
        ['عداد الكم', 'Quantum numbers'],
        ['عدد العقد الشعاعية', 'Radial nodes'],
        ['العقد الزاوية', 'Angular nodes'],
        ['طور موجب', 'Positive phase'],
        ['طور سالب', 'Negative phase'],
        ['المعنى', 'Meaning'],
        ['السحابة تمثل كثافة الاحتمال |ψ|² وليست مسارا للإلكترون.', 'The cloud represents probability density |ψ|², not an electron trajectory.'],
        ['اسحب للتدوير • عجلة الفأرة للتكبير/التصغير • اللمس مدعوم', 'Drag to rotate • Scroll to zoom • Touch supported'],
        ['جار بناء السحابة الكمومية ثلاثية الأبعاد…', 'Building the 3D quantum cloud…'],
        ['تعذر بناء السحابة. أعد تحميل الصفحة أو اختر حالة أخرى.', 'Could not build the cloud. Reload the page or choose another state.'],
        ['حدث خطأ أثناء تشغيل المحاكاة:', 'Simulation runtime error:'],
        ['تعذر تحميل أحد مكونات المحاكاة. تأكد من اتصال الإنترنت ثم أعد فتح الملف.', 'A simulation component could not be loaded. Check your internet connection and reopen the page.'],
        ['محاكاة حالات المادة ثلاثية الأبعاد', '3D states of matter simulation'],
        ['نموذج تعليمي تفاعلي يوضح ترتيب الجسيمات وحركتها مع تغيّر درجة الحرارة.', 'An interactive educational model showing particle arrangement and motion as temperature changes.'],
        ['المادة', 'Material'],
        ['الماء', 'Water'],
        ['ماء', 'Water'],
        ['الحديد', 'Iron'],
        ['الزئبق', 'Mercury'],
        ['اليود', 'Iodine'],
        ['ثاني أكسيد الكربون', 'Carbon dioxide'],
        ['درجة الحرارة', 'Temperature'],
        ['سرعة الحركة', 'Motion speed'],
        ['عدد الجسيمات', 'Number of particles'],
        ['إعادة ضبط', 'Reset'],
        ['ثلج', 'Ice'],
        ['بخار', 'Vapor'],
        ['حديد صلب', 'Solid iron'],
        ['حديد منصهر', 'Molten iron'],
        ['بخار الحديد', 'Iron vapor'],
        ['زئبق متجمد', 'Frozen mercury'],
        ['بخار الزئبق', 'Mercury vapor'],
        ['بلورات اليود', 'Iodine crystals'],
        ['يود سائل', 'Liquid iodine'],
        ['بخار اليود', 'Iodine vapor'],
        ['ثلج جاف', 'Dry ice'],
        ['CO₂ سائل مضغوط', 'Pressurized liquid CO₂'],
        ['ترابط وترتيب مرتفع', 'High order and cohesion'],
        ['حركة وتدفق متوسط', 'Moderate motion and flow'],
        ['تباعد وحركة عالية', 'High separation and motion'],
        ['درجة الانصهار', 'Melting point'],
        ['درجة الغليان', 'Boiling point'],
        ['الكثافة', 'Density'],
        ['ملاحظة', 'Note'],
        ['مثال تعليمي؛ القيم تخص ضغطًا قريبًا من الضغط الجوي.', 'Educational example; values are for near-atmospheric pressure.'],
        ['درجات الانصهار والغليان بالدرجة المئوية.', 'Melting and boiling points are in degrees Celsius.'],
        ['درجات التحول عند ضغط قريب من الضغط الجوي.', 'Transition temperatures are for near-atmospheric pressure.'],
        ['اللون البنفسجي يظهر بشكل مبسط في النموذج.', 'The purple color is simplified in this model.'],
        ['التحول يعتمد على الضغط؛ النموذج يركّز على الفكرة البصرية.', 'The transition depends on pressure; this model focuses on the visual concept.'],
        ['🖱️ اسحب للدوران • عجلة الفأرة للتقريب/الإبعاد • 3D', '🖱️ Drag to rotate • Scroll to zoom • 3D'],
        ['تُحدَّث حركة الجسيمات باستمرار وفق الحالة والحرارة.', 'Particle motion updates continuously according to state and temperature.'],
        ['المحور الأبيض = اتجاه الدوران • الحزام = جسيمات ضوئية قابلة للتحكم • الشبكة = مرجع ثلاثي الأبعاد', 'White axis = rotation direction • ring = adjustable light particles • grid = 3D reference'],
        ['الحزام الضوئي', 'Light ring'],
        ['نقطة', 'point'],
        ['عشوائية المحور:', 'Axis randomness:'],
        ['ملف HTML مستقل — لا يحتاج إلى مكتبات خارجية.', 'Standalone HTML file — no external libraries required.'],
        ['3D Hydrogen Wave Functions', 'Hydrogen wave functions — 3D'],
        ['بوز-أينشتاين', 'Bose–Einstein'],
        ['بوز-أينشتاين | مختبر التكاثف الكمومي', 'Bose–Einstein | Quantum condensation laboratory'],
        ['Laboratory', 'Laboratory'],
        ['واجهة مطوّرة لمحاكاة تكاثف بوز–أينشتاين بصريًا، مع نموذج جسيمي ثلاثي الأبعاد وهمي، نواة مكثفة، حلقات موجية، كثافة احتمالية، وتحكم منفصل في الفيزياء والمظهر.', 'An interactive visual simulation of Bose–Einstein condensation with a 3D particle model, condensed core, wave rings, probability density, and separate physics and display controls.'],
        ['سحابة كمومية', 'Quantum cloud'],
        ['المجسم الكمومي ثلاثي الأبعاد', '3D quantum model'],
        ['غاز بوزوني متشتت', 'Dispersed boson gas'],
        ['تركيز على النواة', 'Focus on core'],
        ['درجة الحرارة', 'Temperature'],
        ['الكثافة في الحالة الأرضية', 'Ground-state density'],
        ['سرعة نسبية', 'Relative speed'],
        ['اسحب للتدوير · عجلة للتقريب · زر «تركيز» لإبراز نواة BEC', 'Drag to rotate · scroll to zoom · use “Focus” to highlight the BEC core'],
        ['بوزونات ساخنة', 'Hot bosons'],
        ['بوزونات مبردة', 'Cooled bosons'],
        ['النواة المكثفة', 'Condensed core'],
        ['لوحة التحكم المتقدمة', 'Advanced control panel'],
        ['واجهة BEC v2', 'BEC interface v2'],
        ['الفيزياء', 'Physics'],
        ['المجسم', 'Model'],
        ['العرض', 'Display'],
        ['درجة الحرارة النسبية', 'Relative temperature'],
        ['العتبة الكمومية', 'Quantum threshold'],
        ['عدد الجسيمات', 'Particle count'],
        ['الكتلة النسبية', 'Relative mass'],
        ['معدل التفاعل الحراري', 'Thermal interaction rate'],
        ['حالات جاهزة', 'Presets'],
        ['غاز ساخن', 'Hot gas'],
        ['تبريد', 'Cooling'],
        ['شكل المجسم', 'Model shape'],
        ['سحابة جسيمية ثلاثية الأبعاد', '3D particle cloud'],
        ['نواة BEC مركزية', 'Central BEC core'],
        ['موجة احتمالية', 'Probability wave'],
        ['سحابة + نواة + موجة', 'Cloud + core + wave'],
        ['حجم النواة', 'Core size'],
        ['سُمك السحابة', 'Cloud thickness'],
        ['كثافة الحلقات الموجية', 'Wave-ring density'],
        ['وضع العرض', 'Display mode'],
        ['كمومي واقعي', 'Realistic quantum'],
        ['خريطة كثافة', 'Density map'],
        ['الحالة الأرضية', 'Ground state'],
        ['شبكة حجمية', 'Volumetric grid'],
        ['دوران تلقائي', 'Auto rotation'],
        ['شبكة ثلاثية', '3D grid'],
        ['متجهات الحركة', 'Motion vectors'],
        ['آثار الحركة', 'Motion trails'],
        ['وهج النواة', 'Core glow'],
        ['تباين مرتفع', 'High contrast'],
        ['شدة الإضاءة', 'Light intensity'],
        ['إيقاف مؤقت', 'Pause'],
        ['متابعة', 'Resume'],
        ['تركيز', 'Focus'],
        ['إعادة ضبط', 'Reset'],
        ['النسبة المكثفة', 'Condensed fraction'],
        ['إشغال الحالة الكمومية', 'Quantum-state occupancy'],
        ['السرعة النسبية', 'Relative speed'],
        ['أبرد', 'Colder'],
        ['أسخن', 'Hotter'],
        ['دون العتبة', 'Below threshold'],
        ['قريب من / بعد العتبة', 'Near / beyond threshold'],
        ['العبور الطوري', 'Phase transition'],
        ['مؤشر التكاثف', 'Condensation indicator'],
        ['غاز بوزوني ساخن', 'Hot boson gas'],
        ['تبريد واقتراب من العتبة', 'Cooling and approaching threshold'],
        ['بداية التكاثف', 'Condensation begins'],
        ['تكاثف بوز-أينشتاين', 'Bose–Einstein condensation'],
        ['غاز متشتت', 'Dispersed gas'],
        ['تبريد متزايد', 'Increasing cooling'],
        ['منطقة انتقال كمومي', 'Quantum transition region'],
        ['BEC · حالة جماعية', 'BEC · collective state'],
        ['الطاقة الحرارية مرتفعة؛ الجسيمات منتشرة وسرعاتها النسبية أكبر، لذلك لا تظهر نواة مكثفة واضحة.', 'Thermal energy is high; particles are dispersed and their relative speeds are higher, so no clear condensed core appears.'],
        ['مع خفض الحرارة تتباطأ الحركة وتبدأ الجسيمات المبردة بالتجمع قرب المركز.', 'As temperature decreases, motion slows and cooled particles begin gathering near the center.'],
        ['تظهر نواة أكثر كثافة، ويزداد تمثيل الحالة الأرضية مقارنة بالسحابة الحرارية.', 'A denser core appears, and the ground-state representation increases relative to the thermal cloud.'],
        ['في هذا النموذج البصري أصبحت الحصة المكثفة كبيرة، فتظهر نواة كمومية لامعة وهالة موجية أوضح.', 'In this visual model, the condensed fraction is large, producing a bright quantum core and a clearer wave halo.'],
        ['قراءة سريعة للمشهد', 'Quick scene reading'],
        ['في النموذج المبسط، تُمثّل النواة اللامعة الجسيمات ذات الإشغال المرتفع للحالة الأرضية، بينما تمثل الهالة الموجية توزعًا احتماليًا بصريًا.', 'In this simplified model, the bright core represents particles with high ground-state occupancy, while the wave halo represents a visual probability distribution.'],
        ['محاكاة تعليمية بصرية مبسطة؛ المؤشرات النسبية ليست حسابًا عدديًا لنظام ذري حقيقي.', 'A simplified educational visual simulation; relative indicators are not a numerical calculation of a real atomic system.']
    ];

    const dictionaries = { ar: new Map(), en: new Map() };
    entries.forEach(([arabic, english, french]) => {
        dictionaries.en.set(arabic, english);
        dictionaries.ar.set(english, arabic);
        if (french) {
            dictionaries.en.set(french, english);
            dictionaries.ar.set(french, arabic);
        }
    });
    const replacementRules = {
        ar: [...dictionaries.ar.entries()].sort((a, b) => b[0].length - a[0].length),
        en: [...dictionaries.en.entries()].sort((a, b) => b[0].length - a[0].length)
    };
    const textState = new WeakMap();
    const attributeState = new WeakMap();
    const pageName = decodeURIComponent(location.pathname.split('/').pop() || 'index.html');
    const isNested = location.pathname.split('/').filter(Boolean).length > 1;
    const prefix = isNested ? '../' : '';
    const items = [
        ['index.html', 'الرئيسية', 'Home'],
        ['coarc.html', 'الأجسام الثلاثة', 'Three bodies'],
        ['hderogen.html', 'الدوران ثلاثي الأبعاد', '3D rotation'],
        ['hydrogen_wave_functions_3D_PRO.html', 'الهيدروجين ثلاثي الأبعاد', '3D hydrogen'],
        ['atomic_orbitals_3d_responsive_fixed-.html', 'الأفلاك الذرية 3D', '3D atomic orbitals'],
        ['peroton%20spin%20imagen.html', 'لف البروتون', 'Proton spin'],
        ['c.html', 'شبكة 9 × 9', '9 × 9 grid'],
        ['محاكاة_حالات_المادة%20.html', 'حالات المادة', 'States of matter'],
        ['bose_einstein_interactive%20(1).html', 'بوز-أينشتاين', 'Bose–Einstein']
    ];

    let language = 'ar';
    let theme = 'light';
    try {
        language = localStorage.getItem('quantum-lab-language') === 'en' ? 'en' : 'ar';
        theme = localStorage.getItem('quantum-lab-theme') === 'dark' ? 'dark' : 'light';
    } catch {}
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const nav = document.createElement('nav');
    nav.className = 'quantum-nav';
    nav.setAttribute('aria-label', 'التنقل الرئيسي');
    nav.innerHTML = `
  <a class="quantum-nav__brand" href="${prefix}index.html">
    <span class="quantum-nav__mark" aria-hidden="true">Q</span>
    <span>Quantum Lab</span>
  </a>
    <button class="quantum-nav__theme" type="button"></button>
  <button class="quantum-nav__language" type="button"></button>
  <button class="quantum-nav__toggle" type="button" aria-expanded="false">☰</button>
  <ul class="quantum-nav__links"></ul>`;
    document.body.prepend(nav);

    const toggle = nav.querySelector('.quantum-nav__toggle');
    const themeButton = nav.querySelector('.quantum-nav__theme');
    const languageButton = nav.querySelector('.quantum-nav__language');
    const links = nav.querySelector('.quantum-nav__links');
    links.id = 'quantum-nav-links';
    toggle.setAttribute('aria-controls', links.id);

    function translateText(value) {
        const trimmed = value.trim();
        if (!trimmed) return value;
        const dictionary = dictionaries[language];
        const exact = dictionary.get(trimmed);
        if (exact !== undefined) return value.replace(trimmed, exact);
        let result = value;
        replacementRules[language].forEach(([source, target]) => {
            if (result.includes(source)) result = result.split(source).join(target);
        });
        return result;
    }

    function isExcluded(node) {
        const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
        return !element || element.closest('script, style, noscript, canvas, .quantum-nav, [contenteditable="true"]');
    }

    function translateTextNode(node) {
        if (isExcluded(node)) return;
        let state = textState.get(node);
        if (!state) {
            state = { source: node.nodeValue, output: node.nodeValue };
            textState.set(node, state);
        } else if (node.nodeValue !== state.output) {
            state.source = node.nodeValue;
        }
        const output = translateText(state.source);
        state.output = output;
        if (node.nodeValue !== output) node.nodeValue = output;
    }

    function translateAttributes(element) {
        if (isExcluded(element)) return;
        ['placeholder', 'title', 'aria-label', 'alt'].forEach((name) => {
            if (!element.hasAttribute(name)) return;
            let states = attributeState.get(element);
            if (!states) {
                states = new Map();
                attributeState.set(element, states);
            }
            const current = element.getAttribute(name);
            let state = states.get(name);
            if (!state) {
                state = { source: current, output: current };
                states.set(name, state);
            } else if (current !== state.output) {
                state.source = current;
            }
            const output = translateText(state.source);
            state.output = output;
            if (current !== output) element.setAttribute(name, output);
        });
    }

    function translateSubtree(root) {
        if (!root || isExcluded(root)) return;
        if (root.nodeType === Node.TEXT_NODE) {
            translateTextNode(root);
            return;
        }
        if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
        if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) translateTextNode(walker.currentNode);
        if (root.querySelectorAll) root.querySelectorAll('[placeholder], [title], [aria-label], [alt]').forEach(translateAttributes);
    }

    function renderNavigation() {
        nav.setAttribute('aria-label', language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
        const themeLabel = theme === 'light' ?
            (language === 'ar' ? 'التبديل إلى المظهر الداكن' : 'Switch to dark theme') :
            (language === 'ar' ? 'التبديل إلى المظهر الفاتح' : 'Switch to light theme');
        themeButton.textContent = theme === 'light' ? '☾' : '☀';
        themeButton.setAttribute('aria-label', themeLabel);
        themeButton.setAttribute('title', themeLabel);
        languageButton.textContent = language === 'ar' ? 'English' : 'العربية';
        languageButton.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
        toggle.setAttribute('aria-label', language === 'ar' ? 'فتح القائمة' : 'Open menu');
        links.innerHTML = items.map(([href, arabic, english]) => {
            const active = decodeURIComponent(href) === pageName ? ' aria-current="page"' : '';
            let label = `<bdi dir="${language === 'ar' ? 'rtl' : 'ltr'}">${language === 'ar' ? arabic : english}</bdi>`;
            if (language === 'ar' && href === 'atomic_orbitals_3d_responsive_fixed-.html') {
                label = '<span dir="rtl">الأفلاك الذرية</span> <bdi dir="ltr">3D</bdi>';
            } else if (language === 'ar' && href === 'c.html') {
                label = '<span dir="rtl">شبكة</span> <bdi dir="ltr">9 × 9</bdi>';
            }
            return `<li><a href="${prefix}${href}"${active}>${label}</a></li>`;
        }).join('');
        links.querySelectorAll('a[href]').forEach((link) => {
            link.addEventListener('click', (event) => {
                const href = link.getAttribute('href');
                if (!href || href.startsWith('#')) return;
                event.preventDefault();
                closeMenu();
                window.location.assign(href);
            });
        });
    }

    function closeMenu(returnFocus = false) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', language === 'ar' ? 'فتح القائمة' : 'Open menu');
        if (returnFocus) toggle.focus();
    }

    function setLanguage(nextLanguage) {
        language = nextLanguage;
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        try {
            localStorage.setItem('quantum-lab-language', language);
        } catch {}
        renderNavigation();
        translateSubtree(document.querySelector('head title'));
        translateSubtree(document.body);
    }

    toggle.addEventListener('click', () => {
        const open = links.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? (language === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (language === 'ar' ? 'فتح القائمة' : 'Open menu'));
    });
    document.addEventListener('click', (event) => {
        if (links.classList.contains('is-open') && !nav.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && links.classList.contains('is-open')) closeMenu(true);
    });
    themeButton.addEventListener('click', () => {
        theme = theme === 'light' ? 'dark' : 'light';
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;
        try {
            localStorage.setItem('quantum-lab-theme', theme);
        } catch {}
        renderNavigation();
    });
    languageButton.addEventListener('click', () => setLanguage(language === 'ar' ? 'en' : 'ar'));

    renderNavigation();
    setLanguage(language);
    new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'characterData') translateTextNode(mutation.target);
            if (mutation.type === 'attributes') translateAttributes(mutation.target);
            mutation.addedNodes && mutation.addedNodes.forEach(translateSubtree);
        });
    }).observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['placeholder', 'title', 'aria-label', 'alt']
    });
})();