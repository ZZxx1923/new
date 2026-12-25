// ---------- Language ----------
// Two choices, each on its own: the theme (Arabic or English), and Steam itself with its store
// (Arabic, or whatever language Steam is set to). The texts in this file are Arabic. $t() hands out
// the English one when the theme is English; $t.inSteam() does when Steam is not Arabic, for the few
// words the theme adds inside Steam's own windows: that way every window speaks one language.
// Until someone chooses, the theme stays as it always was (Arabic inside an English Steam).
(() => {
    const EN = {
        'لم يشتغل بعد ': 'Didn’t start after ',
        ' محاولات': ' tries',
        'ما فيه مفتاح تحقق في هذي النسخة': 'This version has no update key',
        'السيرفر رد بـ ': 'The server answered ',
        'الاتصال بطيء، جرّب بعدين': 'The connection is slow. Try again later',
        'مصدر التحديثات مو مضبوط في هذي النسخة': 'This version has no update source',
        'ملف التحديث خربان': 'The update file is damaged',
        'ملف التحديث ناقص': 'The update file is incomplete',
        'توقيع التحديث غلط — ما راح يتثبّت': 'The update has a wrong signature, so it won’t be installed',
        'ملف التحديث مو لهذا الثيم': 'This update is for a different theme',
        'ما فيه تحديث': 'No update',
        'التحديث ناقص': 'The update is incomplete',
        'الملف ': 'File ',
        ' وصل ناقص أو متغيّر': ' arrived incomplete or changed',
        'ما فيه مساحة كافية لحفظ التحديث': 'Not enough space to save the update',
        'الكل': 'All',
        'المثبّتة': 'Installed',
        'لعبتها مؤخرًا': 'Recently played',
        'رمادي': 'Gray',
        'رمادي غامق': 'Dark gray',
        'أزرق': 'Blue',
        'بنفسجي': 'Purple',
        'أحمر': 'Red',
        'أخضر': 'Green',
        'ذهبي': 'Gold',
        'مرحبًا بك': 'Welcome',
        'الملف كبير (أكثر من 25 ميغا)': 'The file is too big (over 25 MB)',
        'ما قدرت أشغّل هذا الملف. جرّب mp3 أو ogg أو wav': 'Couldn’t play this file. Try mp3, ogg or wav',
        'تم: ': 'Saved: ',
        'ما قدرت أحفظ الملف': 'Couldn’t save the file',
        'جاهزة للعب': 'Ready to play',
        'تحميل ما كمل': 'Unfinished downloads',
        'غير مثبّتة': 'Not installed',
        'جاهزة للعب ✔': 'Ready to play ✔',
        'جاري التشغيل…': 'Starting…',
        'شغّالة الحين ●': 'Running now ●',
        'التحميل موقّف': 'Download paused',
        'يتحمّل الحين': 'Downloading now',
        'التحديث موقّف': 'Update paused',
        'يتحدّث الحين': 'Updating now',
        'جاري التثبيت': 'Installing',
        'جاري فحص الملفات': 'Checking files',
        'جاري إلغاء التثبيت': 'Uninstalling',
        'بالانتظار في التنزيلات': 'Waiting in downloads',
        'التحميل ما كمل': 'Download not finished',
        'فيه تحديث بالانتظار': 'Update waiting',
        'تحتاج تحديث قبل اللعب': 'Needs an update first',
        'التحميل وقف بسبب خطأ': 'Download stopped by an error',
        'التحديث وقف بسبب خطأ': 'Update stopped by an error',
        'التنزيل معطّل لها': 'Downloads are off for this game',
        'محمّلة مسبقًا — تنتظر الإصدار': 'Preloaded, waiting for release',
        'ما تقدر تشغّلها الحين': 'Can’t be played right now',
        'ملفك الشخصي': 'Your profile',
        'الصوت (M)': 'Sound (M)',
        'مركز التحكم (C)': 'Control center (C)',
        'إعدادات الثيم (S)': 'Theme settings (S)',
        'الإعدادات': 'Settings',
        'مكتبة ستيم العادية (Esc)': 'Normal Steam library (Esc)',
        'ما فيه ألعاب هنا': 'No games here',
        'الأسهم تنقّل  •  Enter تشغيل  •  F أو اكتب اسم اللعبة للبحث  •  V العرض  •  T الكؤوس  •  C مركز التحكم  •  S الإعدادات  •  Esc المكتبة العادية': 'Arrows move  •  Enter play  •  F or type a name to search  •  V view  •  T trophies  •  C control center  •  S settings  •  Esc normal library',
        '🎮 الواجهة': '🎮 Console Home',
        '⚙  إعدادات الثيم': '⚙  Theme settings',
        'عرض الصف (V)': 'Row view (V)',
        'عرض كل الألعاب (V)': 'All games view (V)',
        'النتائج: ': 'Results: ',
        'ما لعبتها': 'Never played',
        'اليوم': 'Today',
        'أمس': 'Yesterday',
        'آخر مرة:': 'Last played:',
        'الحجم:': 'Size:',
        '▶  تشغيل': '▶  Play',
        '●  اللعبة شغّالة': '●  Running',
        '⬇  تحميل مسبق': '⬇  Preload',
        '⬇  تثبيت': '⬇  Install',
        '▶  كمّل التحميل': '▶  Resume download',
        '⏸  وقّف التحميل': '⏸  Pause download',
        '↻  حاول مرة ثانية': '↻  Try again',
        '↻  حدّثها': '↻  Update',
        '⬇  شوف التنزيل': '⬇  View download',
        'صفحة اللعبة': 'Game page',
        'المتجر': 'Store',
        '🏆 الكؤوس': '🏆 Trophies',
        'اللعبة قاعد تشتغل… لحظات': 'The game is starting… one moment',
        'فيه لعبة ثانية قاعد تشتغل… لحظات': 'Another game is starting… one moment',
        'اللعبة شغّالة': 'The game is running',
        'مو جاهزة للتشغيل: ': 'Not ready to play: ',
        'جاري فتح التثبيت: ': 'Opening the installer: ',
        '⬇  رجع التحميل: ': '⬇  Download resumed: ',
        '⏸  وقّفت التحميل: ': '⏸  Download paused: ',
        'ما لقينا لعبة اسمها «{0}»': 'No game called “{0}”',
        '🔎  دوّر عليها في متجر ستيم': '🔎  Search the Steam store',
        'Enter يفتح المتجر  •  Esc يلغي البحث': 'Enter opens the store  •  Esc clears the search',
        'بحث (F)': 'Search (F)',
        'ابحث عن لعبة…': 'Search your games…',
        'إلغاء البحث (Esc)': 'Clear search (Esc)',
        'يتصل بستيم…': 'Connecting to Steam…',
        'يجهّز معلومات اللعبة…': 'Getting the game’s details…',
        'يجهّز حماية اللعبة…': 'Preparing the game’s protection…',
        'يزامن حفظك من السحابة…': 'Syncing your cloud saves…',
        'يتحقق من ملفات اللعبة…': 'Checking the game’s files…',
        'يحمّل ملفات ناقصة…': 'Downloading missing files…',
        'يحمّل إضافات الورشة…': 'Downloading workshop items…',
        'يثبّت متطلبات اللعبة…': 'Installing what the game needs…',
        'يجهّز الرسومات…': 'Preparing graphics…',
        'لحظات…': 'One moment…',
        'يفتح اللعبة…': 'Opening the game…',
        'ينتظر شاشة اللعبة…': 'Waiting for the game’s window…',
        'اللعبة اشتغلت': 'The game has started',
        'ما اشتغلت اللعبة': 'The game didn’t start',
        'تقدر تسكّر هالشاشة بـ Esc، واللعبة تكمّل تشتغل': 'You can close this screen with Esc. The game keeps starting',
        'من شوي': 'just now',
        ' و': ' ',
        'لعبة': 'Game',
        'شغالة • ': 'Running • ',
        'اللعبة شغالة (معاينة)': 'Game running (preview)',
        'اللعبة شغالة': 'Game running',
        'كذا تطلع لك الشاشة وقت ما اللعبة شغالة': 'This is what you see while a game is running',
        'بدأت من شوي': 'Just started',
        'صار لها ': 'Running for ',
        'تمام': 'OK',
        '⏻ إقفال اللعبة': '⏻ Close game',
        'متأكد؟ اضغط مرة ثانية': 'Sure? Press again',
        'جاري الإقفال…': 'Closing…',
        'اكتمل التحميل': 'Download complete',
        'تبي تلعبها الحين ولا تكمّل تصفّح؟': 'Play it now, or keep browsing?',
        '▶  العب الحين': '▶  Play now',
        'تصفّح': 'Browse',
        'Enter تلعب  ·  ← → تتنقّل  ·  Esc ': 'Enter play  ·  ← → move  ·  Esc ',
        'تقفل': 'close',
        'تتصفّح': 'browse',
        '(معاينة)': '(preview)',
        'إغلاق': 'Close',
        'تتجهّز اللعبة… لحظات': 'Getting the game ready… one moment',
        'هذي معاينة — ما راح تشتغل اللعبة': 'This is a preview, so the game won’t start',
        'اللعبة لسا تتجهّز… لحظات': 'The game is still getting ready… one moment',
        'ما قدر ستيم يشغّل اللعبة': 'Steam couldn’t start the game',
        'الأصدقاء': 'Friends',
        'التنزيلات': 'Downloads',
        'لقطات الشاشة': 'Screenshots',
        'الشاشة الكبيرة': 'Big Picture',
        'إعدادات الثيم': 'Theme settings',
        'إعدادات ستيم': 'Steam settings',
        'تلقائي (ويندوز)': 'Automatic (Windows)',
        'جهاز صوت': 'Audio device',
        'الجهاز المختار': 'Chosen device',
        ' (مو موصول)': ' (not connected)',
        '✗ الصوت مو متاح في ستيم عندك': '✗ Sound isn’t available in your Steam',
        'جهاز ويندوز التلقائي': 'Windows’ default device',
        '🔊 جرّب الصوت': '🔊 Test sound',
        '✗ ويندوز أو ستيم موقف الصوت (': '✗ Windows or Steam is blocking sound (',
        ') — اضغط أي زر وجرّب مرة ثانية': '). Press any button and try again',
        '🔈 الصوت واطي جداً — ارفع "مستوى الصوت"': '🔈 The volume is very low. Turn up “Volume”',
        '🔊 طلع الصوت على: ': '🔊 Played on: ',
        ' — إذا ما سمعته اختر جهاز ثاني فوق': '. If you didn’t hear it, pick another device above',
        'اللون الافتراضي': 'Default color',
        '⚙ إعدادات الثيم': '⚙ Theme settings',
        'شاشة البداية': 'Start screen',
        'تشغيل شاشة البداية': 'Show the start screen',
        'تطلع أول ما تفتح ستيم': 'Shows when you open Steam',
        'اختيار صورة من جهازي': 'Choose a picture from my PC',
        'الصورة كبيرة، جرّب صورة ثانية': 'The picture is too big. Try another one',
        'تم حفظ الصورة ✔': 'Picture saved ✔',
        'صورة حسابي': 'My account picture',
        'صورة من الجهاز': 'Picture from my PC',
        'مقدمة الفيديو': 'Video intro',
        'شكل البداية': 'Start style',
        'صورة بدائرة في وسط الشاشة، أو شعار الفيديو مكانها': 'A round picture in the middle of the screen, or the video logo instead',
        'العنوان': 'Title',
        'رسالة الترحيب': 'Welcome message',
        '▶ معاينة': '▶ Preview',
        'معاينة شاشة البداية': 'Preview the start screen',
        'تشغيل الألعاب': 'Launching games',
        'أنيميشن التشغيل': 'Launch animation',
        'شعار اللعبة وصوت لما تشغّل أي لعبة، ويبقى لين تشتغل اللعبة': 'The game’s logo and a sound when you start a game. It stays until the game opens',
        'وقت ما اللعبة شغالة': 'While a game is running',
        'شاشة ثابتة': 'Full screen',
        'شارة فوق بس': 'Badge at the top',
        'بدون': 'Off',
        'شاشة ثابتة: تطلع أول ما تشتغل اللعبة وتبقى لين تقفلها، وترجع لما ترجع لستيم': 'Full screen: shows when the game starts and stays until you close it. It comes back when you return to Steam',
        'شوف الشاشة': 'See the screen',
        'تجربة': 'Try it',
        'لو ما فيه لعبة شغالة تطلع معاينة باللعبة المختارة': 'With no game running, you see a preview with the selected game',
        'لما يخلص تحميل لعبة': 'When a download finishes',
        'الألعاب الجديدة': 'New games',
        'حتى التحديثات': 'Updates too',
        'شاشة "لعبتك جاهزة" فيها: العب الحين أو كمّل تصفّح': 'A “Download complete” page: play now or keep browsing',
        'خارج ستيم': 'Outside Steam',
        'لو ستيم مو قدامك، تطلع نفس الصفحة فوق كل البرامج (مو وقت اللعب)': 'If Steam isn’t in front, the same page opens over your other programs (not while you play)',
        'داخل ستيم': 'Inside Steam',
        'تجربة شاشة اكتمال التحميل': 'Try the download page',
        'معاينة باللعبة المختارة': 'Preview with the selected game',
        'معاينة (بدون تشغيل اللعبة)': 'Preview (doesn’t start the game)',
        'قائمة الأصدقاء بشكل PS5': 'PS5-style friends list',
        'في ستيم وداخل اللعبة (Shift+Tab): دخول اللعبة ودعوات بضغطة': 'In Steam and in games (Shift+Tab): Join Game and one-press invites',
        'حجم القائمة': 'List size',
        'القائمة كبيرة أو مقصوصة؟': 'List too big or cut off?',
        'يرجّع حجمها ومكانها. وإذا ما زانت عند خويك، خله ينسخ أرقام الشاشة ويرسلها لك': 'Puts its size and place back. If it still looks wrong on a friend’s PC, have them copy the screen numbers and send them to you',
        '↺ رجّع الحجم والمكان': '↺ Reset size and place',
        '📋 انسخ أرقام الشاشة': '📋 Copy screen numbers',
        'رجع حجم القائمة ومكانها': 'The list has its size and place back',
        'انتسخت أرقام الشاشة': 'Screen numbers copied',
        'ما قدرت أنسخها، جرّب مرة ثانية': 'Couldn’t copy them. Try again',
        'عادي': 'Normal',
        'أكبر': 'Bigger',
        'كبير': 'Large',
        'إشعار الدعوات': 'Invite notice',
        'دعوة اللعب تطلع لك بصورة صديقك واللعبة، بمكان وحجم إشعار الكأس': 'Game invites show your friend’s picture and the game, in the trophy notice’s spot and size',
        '👥 افتح القائمة': '👥 Open the list',
        '🎮 دعوة': '🎮 Invite',
        '🙋 طلب دخول': '🙋 Join request',
        'معاينة بس، ما ينرسل شي لأحد': 'Preview only. Nothing is sent to anyone',
        'الأصوات': 'Sounds',
        'مستوى الصوت': 'Volume',
        'مخرج الصوت': 'Sound output',
        'وين تطلع أصوات الثيم: سماعة الراس أو السماعات. إذا ما تسمع شي جرّب جهاز ثاني': 'Where the theme’s sounds play: headset or speakers. If you hear nothing, try another device',
        'تجربة الصوت': 'Sound test',
        'يشغّل نغمة قصيرة ويقول لك وين طلعت': 'Plays a short tone and tells you where it played',
        'الألوان': 'Colors',
        'ألوان جاهزة': 'Ready-made colors',
        'تغيّر الألوان الثلاثة تحت مرة وحدة': 'Changes the three colors below at once',
        'لون التمييز': 'Accent color',
        'الإطار حول البطاقة المختارة والأزرار': 'The frame around the selected game and the buttons',
        'لون الخلفية': 'Background color',
        'لون الثيم كله: الواجهة، النوافذ، ستيم': 'The whole theme: home screen, windows, Steam',
        'لون الإضاءة والنجوم': 'Glow and stars',
        'اللمعة حول الأشياء والنجوم والجزيئات': 'The glow around things, the stars and the particles',
        'الشكل': 'Look',
        'طريقة العرض': 'View',
        'صف': 'Row',
        'كل الألعاب': 'All games',
        'حجم البطاقات': 'Card size',
        'صغير': 'Small',
        'متوسط': 'Medium',
        'الساعة': 'Clock',
        'صورتك واسمك فوق': 'Your picture and name at the top',
        'إخفاء Spacewar': 'Hide Spacewar',
        'اسم ألعاب الكراك في ستيم': 'The name cracked games use in Steam',
        'إعادة الضبط': 'Reset',
        'رجّع كل الإعدادات الافتراضية': 'Restore all default settings',
        'رجعت الإعدادات الافتراضية': 'Default settings restored',
        'كل الإعدادات': 'All settings',
        'كلاسيك': 'Classic',
        'كريستال': 'Crystal',
        'ناعم': 'Soft',
        'ريترو': 'Retro',
        'هادئ': 'Calm',
        'فضاء': 'Space',
        'دافئ': 'Warm',
        'برونزي': 'Bronze',
        'فضي': 'Silver',
        'بلاتيني': 'Platinum',
        'كأس بلاتيني!': 'Platinum trophy!',
        'حصلت على كأس {0}': 'You earned a {0} trophy',
        'كسبت {0} وأنت تلعب 🏆': 'You earned {0} while playing 🏆',
        'أنهيت {0} 100%': 'You finished {0} 100%',
        'اللعبة': 'the game',
        'كأس {0}': '{0} trophy',
        'حدّد مكان إشعار الكأس': 'Place the trophy notice',
        'اسحب الإشعار لأي مكان بالشاشة، أو حرّكه بالأسهم، وبعدين اعتمد': 'Drag the notice anywhere on the screen, or move it with the arrow keys, then confirm',
        'كأس ذهبي': 'Gold trophy',
        'اسم الإنجاز': 'Achievement name',
        '% من اليسار  •  ': '% from the left  • ',
        '% من فوق': '% from the top',
        'اعتمد ✓': 'Confirm ✓',
        'جرّب الحين': 'Try it now',
        'إلغاء': 'Cancel',
        'كأس {0} تجريبي': 'Test trophy ({0})',
        'الكؤوس': 'Trophies',
        'الكؤوس والإشعارات': 'Trophies and notices',
        'مستوى الكؤوس ': 'Trophy level ',
        'المستوى': 'Level',
        '% للمستوى ': '% to level ',
        '⏳ نجمع كؤوسك من ألعابك… الأرقام تكمل لحالها': '⏳ Collecting the trophies from your games… the numbers fill in by themselves',
        'ما لقينا كؤوس للحين. العب لعبة فيها إنجازات وارجع هنا!': 'No trophies yet. Play a game with achievements and come back!',
        'كل الكؤوس': 'All trophies',
        'هذي اللعبة ما فيها كؤوس (إنجازات ستيم)': 'This game has no trophies (Steam achievements)',
        '{0} من {1}': '{0} of {1}',
        'كأس مخفي': 'Hidden trophy',
        'العب أكثر عشان تعرف وش هو': 'Play more to find out what it is',
        '% من اللاعبين': '% of players',
        'ما كسبت كؤوس فيها للحين': 'No trophies earned here yet',
        'كسبتها كلها! 🎉': 'You have them all! 🎉',
        'المكتسبة': 'Earned',
        'الباقية': 'Remaining',
        'كأس تجريبي': 'Test trophy',
        'اسمع': 'Listen',
        'وقّف': 'Stop',
        '📁 اختر ملف': '📁 Choose a file',
        'احذف الملف': 'Remove the file',
        'ما اخترت ملف': 'No file chosen',
        'نوع الأصوات': 'Sound style',
        'اختر وتسمع على طول': 'Pick one to hear it',
        'أصوات التنقّل': 'Navigation sounds',
        'لما تتحرك بين الألعاب والأزرار': 'When you move between games and buttons',
        'صوت تشغيل ستيم': 'Steam start sound',
        'دافي': 'Warm',
        'فضائي': 'Space',
        '🎵 من عندي': '🎵 My own',
        'مرة وحدة كل ما يشتغل ستيم': 'Once each time Steam starts',
        'ملف تشغيل ستيم': 'Steam start file',
        'صوت تشغيل لعبة': 'Game launch sound',
        'انطلاق': 'Whoosh',
        'قوي': 'Strong',
        'لما تشغّل أي لعبة، من الثيم أو من ستيم': 'When you start any game, from the theme or from Steam',
        'ملف تشغيل لعبة': 'Game launch file',
        'موسيقى الخلفية': 'Background music',
        'موسيقى هادئة تتألّف لحالها في الشاشة الرئيسية، وتوقف لما تطلع منها': 'Calm music made on the spot for the home screen. It stops when you leave it',
        'جو الموسيقى': 'Music mood',
        'موسيقى من عندك': 'Your own music',
        'صوت الموسيقى': 'Music volume',
        'إشعار الكأس': 'Trophy notice',
        'لما تفتح إنجاز في أي لعبة': 'When you unlock an achievement in any game',
        'إشعارات ستيم بشكل الثيم': 'Steam’s notices in the theme’s look',
        'الكؤوس، وبداية اللعبة، والرسائل والتحميل: بسطح المكتب وداخل اللعبة': 'Trophies, game start, messages and downloads: on the desktop and in games',
        'صوت الكأس': 'Trophy sound',
        'يطلع حتى وأنت داخل اللعبة': 'Plays even while you’re in a game',
        'مكان الإشعار': 'Notice position',
        'مثل ستيم': 'Like Steam',
        '↖ فوق يسار': '↖ Top left',
        '↗ فوق يمين': '↗ Top right',
        '↙ تحت يسار': '↙ Bottom left',
        '↘ تحت يمين': '↘ Bottom right',
        '✋ مكاني': '✋ My spot',
        'بسطح المكتب وداخل اللعبة. يطلع لك إشعار تجريبي بالمكان اللي تختاره': 'On the desktop and in games. A test notice appears where you choose',
        '✋ اسحبه لأي مكان': '✋ Drag it anywhere',
        'مكان بنفسك': 'Your own spot',
        'تسحب الإشعار على صورة شاشتك وتعتمد المكان': 'Drag the notice on a picture of your screen and confirm the spot',
        'البعد عن الحافة': 'Distance from the edge',
        'لاصق': 'None',
        'قريب': 'Near',
        'وسط': 'Medium',
        'بعيد': 'Far',
        'حجم الإشعار': 'Notice size',
        'كبير جداً': 'Extra large',
        'الشفافية': 'Transparency',
        'خفيفة': 'Slight',
        'شفاف': 'See-through',
        'نوع صوت الكأس': 'Trophy sound style',
        'ناعم وخفيف': 'Soft and light',
        'احتفالي': 'Party',
        'من عندي: تختار ملف لكل نوع كأس. النوع اللي ما له ملف يطلع بالصوت الناعم': 'My own: choose a file for each kind of trophy. Kinds without a file use the soft sound',
        'صوت الكأس ال{0}': '{0} trophy sound',
        'مستوى الكؤوس فوق': 'Trophy level at the top',
        'يطلع لك إشعار تجريبي على الشاشة': 'Shows a sample notice on your screen',
        '🎮 بداية لعبة': '🎮 Game start',
        'ستيم معك': 'Steam is with you',
        'استمتع باللعب': 'Enjoy your game',
        'يفتح ستيم': 'opens Steam',
        '🏆 افتح الكؤوس': '🏆 Open trophies',
        'كل كؤوسك': 'All your trophies',
        'أو اضغط T في الشاشة الرئيسية': 'Or press T on the home screen',
        'ما تحقّق للحين': 'not yet',
        'قبل شوي': 'just now',
        'تحسينات وإصلاحات': 'Improvements and fixes',
        'ما تم التحديث: ': 'Couldn’t update: ',
        'التحديثات': 'Updates',
        'يتحقق لحاله': 'Check automatically',
        'أول ما تفتح ستيم، وكل ٦ ساعات': 'When Steam starts, then every 6 hours',
        'ينزّل التحديث لحاله': 'Download automatically',
        'ينزل ويتجهّز بالخلفية، ويشتغل مع تشغيل ستيم الجاي': 'Downloads in the background and runs the next time Steam starts',
        'التحديثات مو متوفرة بهذي النسخة': 'This version has no updates',
        'الإصدار الحالي': 'Current version',
        'تحديث مباشر': 'Live update',
        'المثبّت بالجهاز ': 'Installed on this PC: ',
        ' · فحص ': ' · checked ',
        'آخر فحص: ': 'Last check: ',
        '⟳ تحقق من التحديثات': '⟳ Check for updates',
        'مصدر التحديثات مو مضبوط بهذي النسخة. (للمطوّر: شغّل publish.bat مرة وحدة)': 'This version has no update source. (Developer: run publish.bat once)',
        '⚠ التحديث ': '⚠ Update ',
        ' ما اشتغل، ورجعنا للنسخة المثبّتة.': ' didn’t start, so the installed version is back.',
        '✔ التحديث ': '✔ Update ',
        ' جاهز': ' is ready',
        'شغّله الحين': 'Run it now',
        'جاري إعادة تحميل الواجهة…': 'Reloading the interface…',
        'أو يشتغل لحاله مع تشغيل ستيم الجاي': 'Or it runs by itself the next time Steam starts',
        '★ فيه تحديث جديد: ': '★ New update: ',
        '⬇ حدّث الحين': '⬇ Update now',
        'النسخة الكاملة (zip)': 'Full version (zip)',
        'للمتجر وصفحة البروفايل: تحتاج تركيب يدوي': 'For the store and profile pages: install it by hand',
        '✔ عندك أحدث نسخة': '✔ You have the latest version',
        'رجوع للنسخة المثبّتة (': 'Back to the installed version (',
        'رجعنا للنسخة المثبّتة — يطبّق بعد إعادة التحميل': 'Back to the installed version. It applies after a reload',
        'فيه تحديث جديد: ': 'New update: ',
        'عندك أحدث نسخة ✔': 'You have the latest version ✔',
        'التحديث ': 'Update ',
        'تحديث جديد ': 'New update ',
        'يشتغل مع تشغيل ستيم الجاي': 'Runs the next time Steam starts',
        'التفاصيل': 'Details',
        'تم التحديث': 'Updated',
        'وش الجديد': 'What’s new',
        'يلا نبدأ': 'Let’s go',
        'معاينة الإشعار': 'Preview the notice',
        'اللاعب': 'Player',
        'عجلة الماوس أو ← →  للتنقل   •   Enter أو اضغط الصورة للدخول': 'Mouse wheel or ← → to move   •   Enter or click the picture to open',
        'فحص الملفات': 'Checking files',
        'حجز المساحة': 'Reserving space',
        'التثبيت': 'Installing',
        'التحديث': 'Updating',
        'فك الضغط': 'Unpacking',
        'التحقق': 'Verifying',
        'النقل': 'Moving',
        ' س ': ' h ',
        ' د': ' min',
        ' د ': ' min ',
        ' ث': ' s',
        'متوقف مؤقتاً': 'Paused',
        'جاري ': '',
        'جاري التنزيل…': 'Downloading…',
        'جاري فحص الملفات…': 'Checking files…',
        'جاري التثبيت…': 'Installing…',
        'جاري التجهيز…': 'Preparing…',
        'جاري التحميل…': 'Downloading…',
        'تقدر ترجع لها بعدين من زر ⬇ فوق، أو من غلاف اللعبة': 'Come back any time with the ⬇ button at the top, or from the game’s cover',
        '⬇  التحميل مستمر في الخلفية — ارجع له من الزر اللي فوق': '⬇  The download continues in the background. Come back with the button at the top',
        'معاينة فقط — هذا الخيار يشتغل مع التحميل الحقيقي': 'Preview only. This works with a real download',
        'استئناف': 'Resume',
        'إيقاف مؤقت': 'Pause',
        'تشغيل عند اكتمال التحميل': 'Play when the download finishes',
        'عرض في المكتبة': 'Show in library',
        'المفضلة': 'Favorites',
        'إضافة إلى': 'Add to',
        'إدارة': 'Manage',
        'الخصائص…': 'Properties…',
        'إنشاء اختصار على سطح المكتب': 'Create a desktop shortcut',
        '✓  تم إنشاء اختصار على سطح المكتب': '✓  Desktop shortcut created',
        'إزالة من قائمة التنزيلات': 'Remove from downloads',
        'إلغاء التثبيت…': 'Uninstall…',
        'خيارات': 'Options',
        'في قائمة الانتظار': 'In queue',
        'اكتمل التحميل ✓': 'Download complete ✓',
        'جاهزة للتشغيل': 'Ready to play',
        'اكتمل': 'Done',
        'اكتمل التنزيل ✓': 'Downloaded ✓',
        'التنزيل': 'Download',
        'السرعة': 'Speed',
        'أعلى سرعة': 'Peak speed',
        'الكتابة على القرص': 'Disk writes',
        'الوقت الباقي': 'Time left',
        'يخلّص التثبيت…': 'Finishing the install…',
        'التحميل في الخلفية': 'Download in the background',
        '▶  استئناف': '▶  Resume',
        '❚❚  إيقاف مؤقت': '❚❚  Pause',
        '⬇  كل التنزيلات': '⬇  All downloads',
        '⬇  التحميل ': '⬇  Downloading ',
        '✓  اكتمل تحميل ': '✓  Finished downloading ',
        'اللعبة ما عطت ستيم طريق الدخول. اطلب منه دعوة': 'The game gave Steam no way to join. Ask them for an invite',
        'داخل مع ': 'Joining ',
        'ستيم ما قدر يدخلك': 'Steam couldn’t join the game',
        'ما قدرت أفتح المحادثة معه': 'Couldn’t open the chat with them',
        'ما انرسلت، جرّب مرة ثانية': 'Not sent. Try again',
        'افتح لعبة أول، أو اختر لعبة للدعوة': 'Open a game first, or pick a game to invite to',
        'توّك مرسل له دعوة ✓': 'You just sent them an invite ✓',
        'انرسلت دعوتك لـ ': 'Invite sent to ',
        'أرسلتها لستيم، بس ما جاني تأكيد': 'Sent to Steam, but it didn’t confirm',
        'انرسلت لـ ': 'Sent to ',
        '، توصله لما يفتح ستيم': '. They’ll get it when they open Steam',
        'توّك طلبت منه ✓': 'You just asked them ✓',
        'انرسل طلبك لـ ': 'Request sent to ',
        'أنت باللعبة، كلّمه يدخلك معه': 'You’re in the game. Ask them to let you in',
        'شغّل ': 'Start ',
        ' وادخل معه': ' and join them',
        'أشغّل ': 'Starting ',
        ' مو عندك، فتحت لك صفحتها': ' isn’t in your library. Its page is open',
        'غير متصل': 'Offline',
        'بعيد عن الجهاز': 'Away',
        'مشغول': 'Busy',
        'متصل الحين': 'Online',
        'حالتي': 'My status',
        'أضف صديق': 'Add a friend',
        'قائمة ستيم والمجموعات': 'Steam’s list and groups',
        'دوّر على صديق أو لعبة': 'Search friends or games',
        '🎮 رجوع لقائمة الثيم': '🎮 Back to the theme’s list',
        'أرسلها كرسالة': 'Send it as a message',
        'انرسلت له رسالة ✓': 'Message sent ✓',
        'ما زبطت، جرّب مرة ثانية': 'That didn’t work. Try again',
        'انرسلت الدعوة لـ {0} ✓': 'Invite sent to {0} ✓',
        'انرسلت لـ {0} من {1}': 'Sent to {0} of {1}',
        'اختر اللعبة': 'Choose the game',
        'مين تدعي؟': 'Who to invite?',
        ' متصل': ' online',
        'ما فيه أحد متصل': 'Nobody online',
        'دعوات': 'Invites',
        'في لعبة': 'In a game',
        'متصلين': 'Online',
        'بعيدين': 'Away',
        'غير متصلين': 'Offline',
        'ما لقيت أحد بهالاسم': 'Nobody by that name',
        'قائمة أصدقائك فاضية': 'Your friends list is empty',
        'أرسل الدعوة (': 'Send invite (',
        'اختر أخوياك': 'Pick your friends',
        'رجوع': 'Back',
        'ما لعبت شي للحين': 'You haven’t played anything yet',
        'الدعوة على': 'Inviting to',
        'تلعب الحين': 'Playing now',
        'ما تلعب شي الحين': 'Not playing right now',
        'اختر لعبة': 'Choose a game',
        'ادعُ أخوياك': 'Invite friends',
        'يبي يدخل معك في ': 'wants to join you in ',
        'يدعوك تلعب معه ': 'invites you to play ',
        'أرسل له دعوة': 'Send an invite',
        'انضم للعبة': 'Join Game',
        'لاحقاً': 'Later',
        '✓ طلبت': '✓ Asked',
        'اطلب الدخول': 'Ask to join',
        '✓ انرسلت': '✓ Sent',
        'ادعُه': 'Invite',
        'ادعُه للعبة': 'Invite to game',
        '💬 رسالة': '💬 Message',
        '📞 مكالمة': '📞 Call',
        '👤 ملفه': '👤 Profile',
        '⋯ المزيد': '⋯ More',
        'افتح قائمة ستيم ☰ لباقي الخيارات': 'Open Steam’s list ☰ for the other options',
        '🎮 ادعُه يلعب معك': '🎮 Invite to play',
        'لعبته': 'their game',
        'للرد': 'to answer',
        'يبي يدخل معك في اللعبة': 'wants to join your game',
        'يدعوك تلعب معه': 'invites you to play',
        'لغة الثيم': 'Theme language',
        'الشاشة الرئيسية، الإعدادات، الكؤوس وقائمة الأصدقاء': 'The home screen, settings, trophies and friends list',
        'لغة ستيم والمتجر': 'Steam and store language',
        'القوائم والنوافذ والدردشة والمتجر. ممكن تكون غير لغة الثيم': 'Menus, windows, chat and the store. It can differ from the theme’s language',
        'ما قدرنا نعرّب ستيم (غالبًا بعد تحديث له)، فهو بلغته الأصلية للحين': 'Steam couldn’t be switched to Arabic (usually right after a Steam update), so it stays in its own language for now',
        'تطبيق': 'Apply',
        'واجهة ستيم تعيد تشغيل نفسها لحظات': 'Steam’s interface restarts for a few seconds',
        'طبّق اللغة الجديدة': 'Use the new language',
        'الإعداد من جديد': 'Run the setup again',
        'شغّل الإعداد': 'Start the setup',
        'اللغة واللون والشكل والأصوات، خطوة خطوة': 'Languages, color, layout and sounds, step by step',
        'كان هنا قبل لحظات': 'Online a moment ago',
        'آخر ظهور {0}': 'Last online {0}',
    };
    // a number with its word: Arabic has one / two / 3-10 / more, English one / more
    const WORDS = {
        min: [['دقيقة', 'دقيقتين', 'دقايق', 'دقيقة'], ['minute', 'minutes']],
        hour: [['ساعة', 'ساعتين', 'ساعات', 'ساعة'], ['hour', 'hours']],
        day: [['يوم', 'يومين', 'أيام', 'يوم'], ['day', 'days']],
        game: [['لعبة وحدة', 'لعبتين', 'ألعاب', 'لعبة'], ['game', 'games']],
        cup: [['كأس واحد', 'كاسين', 'كؤوس', 'كأس'], ['trophy', 'trophies']],
        friend: [['صديق واحد', 'صديقين', 'أصدقاء', 'صديق'], ['friend', 'friends']],
        month: [['شهر', 'شهرين', 'أشهر', 'شهر'], ['month', 'months']],
        year: [['سنة', 'سنتين', 'سنين', 'سنة'], ['year', 'years']],
    };
    let set = {};
    try { set = JSON.parse(localStorage.getItem('consoleHome.settings') || '{}') || {}; } catch (e) { /* first start */ }
    const lang = set.lang || '';
    const en = lang === 'en';
    const say = (english, s, a) => {
        const t = english && Object.prototype.hasOwnProperty.call(EN, s) ? EN[s] : s;
        return a.length ? t.replace(/\{(\d)\}/g, (m, i) => (a[i] == null ? '' : a[i])) : t;
    };
    const $t = (s, ...a) => say(en, s, a);
    $t.lang = lang;       // the theme: '' (nobody chose yet) | 'ar' | 'en'
    $t.en = en;
    $t.dir = en ? 'ltr' : 'rtl';
    // Steam itself: 'ar' | '' (its own language). Before 1.18 it went along with the theme's.
    $t.steam = (set.steamLang || lang) === 'ar' ? 'ar' : '';
    $t.inSteam = (s, ...a) => say($t.steam !== 'ar', s, a);
    $t.n = (n, word) => {
        const w = WORDS[word];
        if (en) return n + ' ' + w[1][n === 1 ? 0 : 1];
        if (n === 1 || n === 2) return w[0][n - 1];
        const r = n % 100;
        return n + ' ' + w[0][Number.isInteger(n) && r >= 3 && r <= 10 ? 2 : 3];
    };
    $t.ago = s => (en ? s + ' ago' : 'قبل ' + s);
    $t.date = d => d.toLocaleDateString(en ? 'en-US' : 'ar-SA-u-ca-gregory-nu-latn', { year: 'numeric', month: 'short', day: 'numeric' });
    window.__chT = $t;
})();

// ---------- Live updates ----------
// The theme can update itself without a reinstall: publish.bat (in the publisher kit)
// signs a new version and puts it online; here it is checked, downloaded, verified
// (ECDSA P-256 signature + SHA-256 of every file) and kept in this PC's Steam storage.
// On the next start the newer copy runs in place of the files on disk.
// Safety: only files signed with the author's key are accepted, and a copy that keeps
// failing to start is dropped by itself (back to the installed files).
// The three values below are written by publish.ps1 – do not edit them by hand.
(() => {
    const $t = window.__chT;
    const VERSION = /*@VER*/'1.19.0';
    const FEED = /*@FEED*/'https://raw.githubusercontent.com/ZZxx1923/new/main/update/';
    const PUBKEY = /*@KEY*/'BJO33qOTVjlOtqAJvS5txPYLjfItb12frJo8B8Nck7ZAhUdBANEqqApEvj940s68IpI6ElKwFuQ53jR2T/y9Aa4=';
    const K_STATE = 'consoleHome.ota';          // the downloaded update: {version, date, notes, files, tries, bad}
    const K_FILE = 'consoleHome.ota.f.';        // + file name → file text
    const K_CHECK = 'consoleHome.ota.check';    // last check: {at, version, manifest}
    const LIVE = ['console.js', 'console.css', 'global.css', 'vars.js'];
    const MAX_TRIES = 3;                        // starts in a row that did not get going → drop the update

    const nested = window.__chOtaBoot;          // set when this copy *is* a downloaded update being run
    const store = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { localStorage.setItem(k, v); },
        del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
        json(k) { try { return JSON.parse(store.get(k) || 'null'); } catch (e) { return null; } },
    };
    const cmp = (a, b) => {
        const pa = String(a || '0').split('.').map(n => parseInt(n, 10) || 0);
        const pb = String(b || '0').split('.').map(n => parseInt(n, 10) || 0);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const d = (pa[i] || 0) - (pb[i] || 0);
            if (d) return d > 0 ? 1 : -1;
        }
        return 0;
    };
    function clearUpdate() { LIVE.forEach(f => store.del(K_FILE + f)); store.del(K_STATE); }

    // ----- CSS: swap the installed stylesheet for the downloaded one -----
    const themeLink = name => node => node && node.tagName === 'LINK' && /\/v1\/themes\//.test(node.href || '') && new RegExp('/' + name.replace('.', '\\.') + '([?#]|$)').test(node.href);
    function applyCss(name) {
        const css = store.get(K_FILE + name);
        if (!css || document.getElementById('ch-ota-' + name)) return false;
        const style = document.createElement('style');
        style.id = 'ch-ota-' + name;
        style.textContent = css;
        const put = () => (document.head || document.documentElement).appendChild(style);
        put();
        const isOld = themeLink(name);
        const off = l => { l.disabled = true; l.media = 'not all'; l.dataset.chOtaOff = '1'; };
        document.querySelectorAll('link').forEach(l => { if (isOld(l)) off(l); });
        // Millennium may add its stylesheet after us: switch it off too, and keep ours last.
        new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
            if (isOld(n)) { off(n); put(); }
        }))).observe(document.documentElement, { childList: true, subtree: true });
        return true;
    }
    function removeCss() {
        document.querySelectorAll('style[id^="ch-ota-"]').forEach(s => s.remove());
        document.querySelectorAll('link[data-ch-ota-off]').forEach(l => { l.disabled = false; l.media = ''; delete l.dataset.chOtaOff; });
    }

    // ----- Start: run the downloaded copy instead of this one -----
    if (!nested && !window.__chUpdate) {
        const st = store.json(K_STATE);
        if (st && cmp(st.version, VERSION) <= 0) clearUpdate();          // a full install caught up: not needed any more
        else if (st && !st.bad) {
            const js = store.get(K_FILE + 'console.js');
            st.tries = (st.tries || 0) + 1;
            if (st.tries > MAX_TRIES) { st.bad = $t('لم يشتغل بعد ') + MAX_TRIES + $t(' محاولات'); st.tries = 0; }
            try { store.set(K_STATE, JSON.stringify(st)); } catch (e) { /* ignore */ }
            if (!st.bad && js) {
                window.__chOtaClaim = st.version;      // the other copies stand aside for this version
                window.__chOtaBoot = { version: st.version, base: VERSION };
                applyCss('console.css');
                applyCss('global.css');
                try { (0, eval)(js + '\n//# sourceURL=console-home-' + st.version + '.js'); }
                catch (e) {
                    // Could not run: back to the installed files, remember why.
                    st.bad = String(e && e.message || e);
                    try { store.set(K_STATE, JSON.stringify(st)); } catch (e2) { /* ignore */ }
                    delete window.__chOtaClaim; delete window.__chOtaBoot; delete window.__chUpdate;
                    window.__consoleHomeLoaded = false; window.__chDownloadsLoaded = false;
                    removeCss();
                }
            }
        }
    }
    if (window.__chUpdate) return;      // the downloaded copy set everything up

    // ----- Signature and hashes -----
    const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    const utf8 = s => new TextEncoder().encode(s);
    async function verify(text, sig) {
        if (!PUBKEY) throw new Error($t('ما فيه مفتاح تحقق في هذي النسخة'));
        const key = await crypto.subtle.importKey('raw', b64(PUBKEY), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
        return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64(sig), utf8(text));
    }
    async function getText(url) {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 20000);
        try {
            const r = await fetch(url, { cache: 'no-store', signal: ctl.signal });
            if (!r.ok) throw new Error($t('السيرفر رد بـ ') + r.status);
            return await r.text();
        } catch (e) {
            if (e.name === 'AbortError') throw new Error($t('الاتصال بطيء، جرّب بعدين'));
            throw e;
        } finally { clearTimeout(t); }
    }
    const fileUrl = (version, name) => FEED + encodeURIComponent(version) + '/' + encodeURIComponent(name);

    const running = nested ? nested.version : VERSION;
    const base = nested ? nested.base : VERSION;
    // The copy got going: reset the failed-start counter a little after start.
    if (nested) setTimeout(() => {
        const st = store.json(K_STATE);
        if (st && st.version === running && st.tries) { st.tries = 0; try { store.set(K_STATE, JSON.stringify(st)); } catch (e) { /* ignore */ } }
    }, 20000);

    const listeners = new Set();
    const emit = () => listeners.forEach(f => { try { f(api.state()); } catch (e) { /* ignore */ } });

    const api = {
        running, base, feed: FEED,
        configured: !!(FEED && PUBKEY),
        live: !!nested,
        cmp,
        on(f) { listeners.add(f); return () => listeners.delete(f); },
        state() {
            const st = store.json(K_STATE);
            const last = store.json(K_CHECK);
            const avail = last && last.manifest && cmp(last.manifest.version, running) > 0 ? last.manifest : null;
            return {
                running, base, live: !!nested, configured: api.configured,
                lastCheck: last ? last.at : 0,
                available: avail,
                downloaded: st && !st.bad && cmp(st.version, running) > 0 ? st : null,   // waits for a restart
                failed: st && st.bad ? st : null,
                busy: api.busy || '',
            };
        },
        // Check the feed. Returns the newer version's details, or null when up to date.
        async check() {
            if (!api.configured) throw new Error($t('مصدر التحديثات مو مضبوط في هذي النسخة'));
            api.busy = 'check'; emit();
            try {
                const raw = await getText(FEED + 'update.json?t=' + Date.now());
                let pkg;
                try { pkg = JSON.parse(raw); } catch (e) { throw new Error($t('ملف التحديث خربان')); }
                if (!pkg || typeof pkg.manifest !== 'string' || typeof pkg.sig !== 'string') throw new Error($t('ملف التحديث ناقص'));
                if (!(await verify(pkg.manifest, pkg.sig))) throw new Error($t('توقيع التحديث غلط — ما راح يتثبّت'));
                const m = JSON.parse(pkg.manifest);
                if (m.name !== 'Console Home' || !m.version || !m.files) throw new Error($t('ملف التحديث مو لهذا الثيم'));
                store.set(K_CHECK, JSON.stringify({ at: Date.now(), version: m.version, manifest: m }));
                return cmp(m.version, running) > 0 ? m : null;
            } finally { api.busy = ''; emit(); }
        },
        // Download every file, check its hash, then keep them all at once.
        async install(m, onProgress) {
            if (!m) { const s = api.state(); m = s.available; }
            if (!m) throw new Error($t('ما فيه تحديث'));
            api.busy = 'install'; emit();
            try {
                const names = Object.keys(m.files).filter(n => LIVE.includes(n));
                if (!names.includes('console.js')) throw new Error($t('التحديث ناقص'));
                const total = names.reduce((a, n) => a + (m.files[n].size || 1), 0);
                let done = 0;
                const got = {};
                for (const n of names) {
                    const text = await getText(fileUrl(m.version, n) + '?t=' + Date.now());
                    const sum = hex(await crypto.subtle.digest('SHA-256', utf8(text)));
                    if (sum !== m.files[n].sha256) throw new Error($t('الملف ') + n + $t(' وصل ناقص أو متغيّر'));
                    got[n] = text;
                    done += m.files[n].size || 1;
                    if (onProgress) onProgress(done / total, n);
                }
                clearUpdate();
                try {
                    names.forEach(n => store.set(K_FILE + n, got[n]));
                    store.set(K_STATE, JSON.stringify({ version: m.version, date: m.date || '', notes: m.notes || [], notesEn: m.notesEn || [], files: names, zip: m.zip || '', at: Date.now(), tries: 0 }));
                } catch (e) { clearUpdate(); throw new Error($t('ما فيه مساحة كافية لحفظ التحديث')); }
                return true;
            } finally { api.busy = ''; emit(); }
        },
        // Back to the files installed on disk.
        rollback() { clearUpdate(); emit(); },
        forgetFailure() { const st = store.json(K_STATE); if (st && st.bad) clearUpdate(); emit(); },
        // Reload Steam's interface so the update runs now.
        restart() {
            const tryCall = f => { try { f(); return true; } catch (e) { return false; } };
            const o = (() => { try { return window.opener; } catch (e) { return null; } })();
            if (o && o.SteamClient && o.SteamClient.Browser && o.SteamClient.Browser.RestartJSContext && tryCall(() => o.SteamClient.Browser.RestartJSContext())) return;
            if (window.SteamClient && SteamClient.Browser && SteamClient.Browser.RestartJSContext && tryCall(() => SteamClient.Browser.RestartJSContext())) return;
            location.reload();
        },
        openExternal(url) {
            try { window.opener.SteamClient.System.OpenInSystemBrowser(url); return; } catch (e) { /* next */ }
            try { window.opener.SteamClient.URL.ExecuteSteamURL('steam://openurl_external/' + url); return; } catch (e) { /* next */ }
            window.open(url, '_blank');
        },
    };
    window.__chUpdate = api;
})();

// ---------- Steam itself in the chosen language ----------
// Arabic: Steam ships with nearly complete Arabic texts of its own, it just does not offer them in
// its settings. This part puts them in place while Steam runs (its windows, menus, chat, the in-game
// screen) and asks the store for its Arabic pages. Nothing changes on disk or in the account: with
// Steam's own language chosen, or without the theme, Steam is as it was.
(() => {
    const $t = window.__chT;
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.19.0') return;   // a downloaded update runs instead
    // the theme's language, for its own parts in this window (dir on <html> is Steam's)
    document.documentElement.setAttribute('data-ch-lang', $t.en ? 'en' : 'ar');
    document.documentElement.style.setProperty('--ch-dir', $t.dir);
    let O = null;
    try { if (window.opener && window.opener.SteamClient) O = window.opener; } catch (e) { /* no Steam around */ }
    if (!O) return;

    // Texts Valve has not translated (mostly the achievements page): key=text
    const MORE = `
Achievements_RareCount=%1$s نادر
Achievements_RareCount_Plural=%1$s نادرة
Achievements_Header_FriendsAchievements=إنجازات %1$s
Achievements_Header_UnlockedCount=تم فتح %1$s/%2$s من الإنجازات <1>(%3$s)</1>
Achievements_Header_AcrossSets=في مجموعة واحدة
Achievements_Header_AcrossSets_Plural=في %1$s مجموعات
Achievements_Header_LatestAchievement=أحدث إنجاز
Achievements_Header_InSet=ضمن المجموعة: %1$s
Achievements_Header_LatestCompletedSet=أحدث مجموعة مكتملة
Achievements_Header_LatestSet=أحدث مجموعة
Achievements_Header_SetCompletedOnDate=اكتملت %1$s
Achievements_Header_CompletedSetsTitle=المجموعات المكتملة
Achievements_Header_CompletedSetsMore=و%1$s غيرها…
Achievements_Links_Leaderboards=لوحات الصدارة
Achievements_Links_Stats=الإحصائيات
Achievements_Links_StorePage=صفحة المتجر
Achievements_Playtime_Total=وقت اللعب: %1$s
Achievements_Playtime_Recent=آخر أسبوعين: %1$s
Achievements_Playtime_SetsCompletedCount=المجموعات: %1$s / %2$s
Achievements_Playtime_SetsTooltip=إنجازات هذه اللعبة مرتبة في مجموعات
Achievements_Overlay_Title=الإنجازات
Achievements_Playtime_AchievementsUnlockedCount=الإنجازات: %1$s / %2$s
Achievements_Playtime_AchievementsTooltip=كل الإنجازات التي يمكن لهذا اللاعب تحقيقها
Achievements_Playtime_AchievementsTooltip_WithDLC=كل إنجازات اللعبة الأساسية مع إنجازات المحتوى الإضافي لدى هذا اللاعب
Achievements_Summary_AchievementCount=إنجاز واحد متبقٍ
Achievements_Summary_AchievementCount_Plural=%1$s من الإنجازات متبقية
Achievements_Summary_AchievementTotal=إنجاز واحد
Achievements_Summary_AchievementTotal_Plural=%1$s من الإنجازات
Achievements_Summary_RareCount=(%1$s نادر)
Achievements_Summary_RareCount_Plural=(%1$s نادرة)
Achievements_Summary_FromBaseGameCount=<1>%1$s</1><2>من اللعبة الأساسية</2>
Achievements_Summary_FromDLCCount=<1>%1$s</1><2>من المحتوى الإضافي</2>
Achievements_Summary_SetCount=<1>%1$s</1><2>مجموعة</2>
Achievements_Summary_SetCount_Plural=<1>%1$s</1><2>مجموعات</2>
Achievements_Summary_FromBaseGameAcrossSets=<1>%2$s</1> من اللعبة الأساسية في <2>مجموعة واحدة</2>
Achievements_Summary_FromBaseGameAcrossSets_Plural=<1>%2$s</1> من اللعبة الأساسية في <2>%1$s مجموعات</2>
Achievements_Summary_FromDLCAcrossSets=<1>%2$s</1> من المحتوى الإضافي في <2>مجموعة واحدة</2>
Achievements_Summary_FromDLCAcrossSets_Plural=<1>%2$s</1> من المحتوى الإضافي في <2>%1$s مجموعات</2>
Achievements_Summary_NotOwned=هذه اللعبة ليست في مكتبتك
Achievements_Toolbar_ShowGlobalStats=عرض الإحصائيات العامة
Achievements_Toolbar_PinAchievements=تثبيت الإنجازات
Achievements_Toolbar_SearchPlaceholder=بحث...
Achievements_Toolbar_SearchButton=بحث
Achievements_Toolbar_CloseSearchButton=إغلاق البحث
Achievements_Toolbar_SortBy=الترتيب حسب
Achievements_Toolbar_SortByUnlockDate=تاريخ الفتح
Achievements_Toolbar_SortByRarity=الندرة
Achievements_Toolbar_ChangeSortOrder=تغيير الترتيب
Achievements_Filter_AllAchievements=كل الإنجازات
Achievements_Filter_UnlockedAchievements=الإنجازات المفتوحة
Achievements_Filter_LockedAchievements=الإنجازات المقفلة
Achievements_Filter_AllSets=كل المجموعات (%1$s)
Achievements_Filter_DLCTag=محتوى إضافي
Achievements_Filter_Label=تصفية
Achievements_Filter_LabelWithSelection=تصفية: %1$s
Achievements_Set_BaseGame=اللعبة الأساسية
Achievements_Set_DLCLabel=محتوى إضافي:
Achievements_Set_DeveloperOnly=للمطور فقط
Achievements_Set_Unreleased=لم يصدر بعد
Achievements_Set_UnlockedCount=تم فتح %1$s / %2$s (%3$s)
Achievements_Set_AvailableInStore=متوفر في متجر Steam
Achievements_Archived_Label=مؤرشف
Achievements_Archived_Tooltip=لم يعد من الممكن تحقيقه
Achievements_Table_UnlockedTitle=الإنجازات المفتوحة (%1$s)
Achievements_Table_LockedTitle=الإنجازات المقفلة (%1$s)
Achievements_Table_AllTitle=الإنجازات (%1$s)
Achievements_Table_HiddenTitle=الإنجازات المخفية (%1$s)
Achievements_Table_PinnedTitle=الإنجازات المثبّتة (%1$s)
Achievements_Table_HiddenByFilterCount=إنجاز واحد مخفي بسبب التصفية
Achievements_Table_HiddenByFilterCount_Plural=%1$s من الإنجازات مخفية بسبب التصفية
Achievements_Table_ClickToClearFilter=انقر لإلغاء التصفية
Achievements_Table_SelectToClearFilter=اختر لإلغاء التصفية
Achievements_Table_SelectToClearFilterAfterCount=- اختر لإلغاء التصفية
Achievements_Hidden_Heading=إنجازات مخفية
Achievements_Hidden_Count=إنجاز مخفي واحد
Achievements_Hidden_Count_Plural=%1$s من الإنجازات المخفية
Achievements_Hidden_Description=ستظهر تفاصيل هذا الإنجاز بعد فتحه
Achievements_Hidden_Description_Plural=ستظهر تفاصيل هذه الإنجازات بعد فتحها
Achievements_Hidden_ClickToViewAll=انقر لعرض كل الإنجازات المخفية
Achievements_Hidden_SelectToViewAll=اختر لعرض كل الإنجازات المخفية
Achievements_Row_UnlockedOnDate=تم فتحه %1$s
Achievements_Row_UnlockedNoDate=تم فتحه
Achievements_Row_ClickToRevealSpoilers=انقر لإظهار التفاصيل المخفية
Achievements_Row_SelectToRevealSpoilers=اختر لإظهار التفاصيل المخفية
Achievements_Row_RevealSpoilers=إظهار التفاصيل المخفية
Achievements_Row_HideSpoilers=إخفاء التفاصيل
Achievements_Pin_Pin=تثبيت الإنجاز
Achievements_Pin_Unpin=إلغاء تثبيت الإنجاز
Achievements_Pin_MoveToTop=نقل إلى الأعلى
Achievements_Pin_MoveToBottom=نقل إلى الأسفل
Achievements_Pin_DragToReorder=اسحب لتغيير الترتيب
Achievements_Pin_MoveUp=تحريك للأعلى
Achievements_Pin_MoveDown=تحريك للأسفل
Achievements_Pin_Empty=لم تثبّت أي إنجازات بعد.
Achievements_Page_Offline=هذه الإنجازات غير متاحة وأنت غير متصل بالإنترنت.
Achievements_Tooltip_GlobalUnlockPercent=حقق %1$s من اللاعبين هذا الإنجاز
Achievements_Progress_SetsLegendTitle=المجموعات:
Achievements_Progress_SetUnlockedCountCallout=تم فتح %1$s/%2$s
Achievements_Progress_SetCompleteCallout=اكتملت المجموعة
Achievements_Progress_SetCompleteCountCallout=تم فتح %1$s/%2$s من الإنجازات
Achievements_Compare_UnlockedCount=تم فتح %1$s / %2$s (%3$s)
Achievements_Compare_UnlockedCountTooltip=المجموع هو إنجازات اللعبة الأساسية مع إنجازات المحتوى الإضافي لدى هذا اللاعب
Achievements_Compare_CompletedSetsTooltip=مجموعات الإنجازات المكتملة
Achievements_Compare_PlaytimePlayed=لعب %1$s
Achievements_Compare_SelfSummary=لعبت %1$s وفتحت %2$s / %3$s من الإنجازات
Achievements_Compare_SelfSummary_NoPlaytime=فتحت %1$s / %2$s من الإنجازات
Achievements_Compare_CompareToYourProgress=مقارنة بتقدمك
Achievements_Compare_FriendPickerPlaceholder=مقارنة مع الأصدقاء...
Achievements_Compare_FriendPickerFilterPlaceholder=تصفية...
Achievements_Compare_SelectedFriendCount=صديق واحد
Achievements_Compare_SelectedFriendCount_Plural=%1$s أصدقاء
Achievements_Friends_FriendsWhoPlayCount=<1>صديق واحد</1> يلعب هذه اللعبة
Achievements_Friends_FriendsWhoPlayCount_Plural=<1>%1$s من الأصدقاء</1> يلعبون هذه اللعبة
AchievementSpoilerName=إنجاز مخفي
AchievementSpoilerDescription=ستظهر تفاصيل هذا الإنجاز بعد فتحه
AchievementRareTooltip=الإنجازات النادرة فتحها أقل من 10% من اللاعبين
BrowserConnectionError_CheckConnection=لا يمكن الوصول إلى الخادم. تحقق من اتصالك بالإنترنت.
BrowserConnectionError_ServerError=حدث خطأ أثناء الاتصال بالخادم. حاول مرة أخرى لاحقًا.
Settings_Controller_GuideButtonAccess=الوصول إلى زر الدليل
Settings_Controller_GuideButtonAccess_Steam=يسمح النظام لـ Steam باستخدام زر الدليل
Settings_Controller_GuideButtonAccess_System=يخفي النظام زر الدليل عن Steam
Settings_Controller_GuideButtonAccess_Settings=إعدادات النظام
Audio_EnableEchoCancellation_BuiltinWarning=لا يُنصح به مع السماعات المدمجة
Audio_EnableEchoCancellation_BuiltinWarning_Description=قد يسمع الآخرون صدى صوت لعبتك وأصواتهم.
`;
    // Genres and tags: Steam's server only knows them in English
    const TAGS = `
3D=ثلاثية الأبعاد|Online Co-Op=تعاونية عبر الإنترنت|FPS=تصويب منظور أول|Tactical=تكتيكية|War=حرب|Team-Based=لعب جماعي بفرق|PvE=ضد الذكاء الاصطناعي|
Heist=سطو|Stealth=تخفّي|Dark=مظلمة|Modern=حديثة|Artificial Intelligence=ذكاء اصطناعي|Immersive Sim=محاكاة غامرة|Nature=طبيعة|
Automobile Sim=محاكاة سيارات|2D=ثنائية الأبعاد|Combat=قتال|Cute=لطيفة|Destruction=تدمير|VR=الواقع الافتراضي|Relaxing=مريحة|
Real Time Tactics=تكتيك في الوقت الحقيقي|Competitive=تنافسية|Sci-fi=خيال علمي|Cinematic=سينمائية|Class-Based=فئات مختلفة|Medieval=العصور الوسطى|
Loot=جمع الغنائم|Stylized=أسلوب فني مميز|Choose Your Own Adventure=اختر مغامرتك|eSports=رياضات إلكترونية|Emotional=عاطفية|Software=برامج|
Resource Management=إدارة الموارد|Extraction Shooter=تصويب واستخراج|RTS=إستراتيجية في الوقت الحقيقي|Great Soundtrack=موسيقى رائعة|Difficult=صعبة|
Magic=سحر|Minimalist=بسيطة|Trading=تجارة|Colorful=ملوّنة|Co-op Campaign=قصة تعاونية|Swordplay=مبارزة بالسيوف|Economy=اقتصاد|
Character Customization=تخصيص الشخصية|Capitalism=رأسمالية|Robots=روبوتات|Gun Customization=تخصيص الأسلحة|Crime=جريمة|Party Game=ألعاب جمعات|
Linear=خطّية|Snow=ثلوج|Memes=ميمز|Souls-like=شبيهة بسولز|Creature Collector=جمع المخلوقات|Dogs=كلاب|Zombies=زومبي|Moddable=تدعم التعديلات|
Psychedelic=مهلوسة|MOBA=موبا|Comedy=كوميديا|Fast-Paced=سريعة الإيقاع|MMORPG=تقمص أدوار جماعية ضخمة|Perma Death=موت دائم|Espionage=تجسس|
Side Scroller=تمرير جانبي|Post-apocalyptic=ما بعد الكارثة|Local Co-Op=تعاونية محلية|Old School=الطراز القديم|Epic=ملحمية|Parkour=باركور|Dragons=تنانين|
Cyberpunk=سايبربانك|Cartoony=كرتونية|Futuristic=مستقبلية|Turn-Based Combat=قتال بالأدوار|Wargame=ألعاب حربية|Replay Value=تستحق الإعادة|
2D Fighter=قتال ثنائي الأبعاد|Top-Down=منظور علوي|Romance=رومانسية|Procedural Generation=عوالم مولّدة تلقائيًا|Dinosaurs=ديناصورات|Psychological=نفسية|
God Game=التحكم بالعالم|Beautiful=جميلة|Arena Shooter=تصويب في الساحات|Collectathon=جمع الأغراض|Isometric=منظور متساوي القياس|
Walking Simulator=محاكاة المشي|Dark Humor=فكاهة سوداء|Mining=تعدين|Horses=خيول|Inventory Management=إدارة المخزون|1990's=التسعينيات|
Hand-drawn=مرسومة باليد|Multiple Endings=نهايات متعددة|Female Protagonist=بطلة أنثى|Sniper=قنص|Dynamic Narration=سرد متغير|Life Sim=محاكاة الحياة|
Transportation=مواصلات|Supernatural=خوارق|Mythology=أساطير|Gambling=مقامرة|Time Management=إدارة الوقت|Cats=قطط|Underground=تحت الأرض|
Tactical RPG=تقمص أدوار تكتيكية|Cleaning=تنظيف|Deckbuilding=بناء مجموعة البطاقات|ATV=دبابات رباعية|Gaming=ألعاب|Motorbike=دراجات نارية|
Looter Shooter=تصويب وغنائم|Incremental=تطوّر تدريجي|Idler=ألعاب خمول|Escape Room=غرفة الهروب|Decorating=ديكور|
Open World Survival Craft=بقاء وتصنيع في عالم مفتوح|Organizing=ترتيب|Trains=قطارات|Dog=كلب|Western=الغرب الأمريكي|Satire=ساخرة|Card Game=ألعاب بطاقات|
4X=4X|Superhero=أبطال خارقون|Aliens=كائنات فضائية|Typing=كتابة على لوحة المفاتيح|Pirates=قراصنة|Ninja=نينجا|Surreal=سريالية|Hex Grid=شبكة سداسية|
Voxel=فوكسل|Unforgiving=قاسية|Turn-Based Strategy=إستراتيجية بالأدوار|Comic Book=قصص مصورة|Skateboarding=تزلج على اللوح|Space=فضاء|
Board Game=ألعاب لوحية|Steampunk=ستيمبانك|Based On A Novel=مبنية على رواية|Lore-Rich=عالم غني بالقصص|Precision Platformer=منصات دقيقة|Cooking=طبخ|
Immersive=غامرة|Gothic=قوطية|Rail Shooter=تصويب على مسار|Character Action Game=حركة استعراضية|Historical=تاريخية|Thriller=إثارة|
Transhumanism=ما بعد الإنسانية|World War II=الحرب العالمية الثانية|Beat 'em up=ضرب جماعي|Kids=أطفال|Chess=شطرنج|Addictive=تسبب الإدمان|
Shoot 'Em Up=إطلاق نار مكثف|Spaceships=سفن فضائية|Assassin=قاتل مأجور|Abstract=تجريدية|JRPG=تقمص أدوار يابانية|CRPG=تقمص أدوار كلاسيكية|Farming=زراعة|
Dwarves=أقزام|Quick-Time Events=أحداث سريعة|Cartoon=كرتون|Alternate History=تاريخ بديل|Top-Down Shooter=تصويب من الأعلى|
Twin Stick Shooter=تصويب بعصاتين|Spectacle fighter=قتال استعراضي|Mechs=آليات قتالية|6DOF=حركة في 6 اتجاهات|4 Player Local=4 لاعبين محليًا|
Billiards=بلياردو|Parody =محاكاة ساخرة|Bullet Hell=جحيم الرصاص|2.5D=بُعدان ونصف|Naval Combat=قتال بحري|Dystopian =ديستوبيا|Score Attack=تحدي النقاط|
Cold War=الحرب الباردة|Blood=دماء|Sequel=جزء ثانٍ|Mod=تعديل|Conspiracy=مؤامرة|2D Platformer=منصات ثنائية الأبعاد|World War I=الحرب العالمية الأولى|
3D Platformer=منصات ثلاثية الأبعاد|Benchmark=قياس الأداء|Programming=برمجة|Hacking=اختراق|Puzzle Platformer=منصات وألغاز|Remake=إعادة إنتاج|
Science=علوم|Bullet Time=إبطاء الوقت|Reboot=بداية جديدة للسلسلة|Elves=إلف|Birds=طيور|Diplomacy=دبلوماسية|3D Fighter=قتال ثلاثي الأبعاد|Pinball=بينبول|
Time Manipulation=التلاعب بالوقت|Mars=المريخ|Poker=بوكر|Nonlinear=غير خطّية|Naval=بحرية|Rome=روما|Real-Time with Pause=وقت حقيقي مع إيقاف|Party=حفلة|
Skiing=تزلج على الثلج|Dice=نرد|Grid-Based Movement=حركة على شبكة|Offroad=طرق وعرة|Narrative=سرد قصصي|1980s=الثمانينيات|Dwarf=قزم|
Soundtrack=موسيقى تصويرية|TrackIR=TrackIR|Minigames=ألعاب مصغّرة|Level Editor=محرر مراحل|Music-Based Procedural Generation=توليد حسب الموسيقى|
Hentai=هنتاي|Underwater=تحت الماء|Trading Card Game=تبادل بطاقات|Demons=شياطين|Animals=حيوانات|Samurai=ساموراي|Time Travel=السفر عبر الزمن|
Split Screen=شاشة مقسومة|Interactive Fiction=قصص تفاعلية|Boss Rush=تحدي الزعماء|Vehicular Combat=قتال بالمركبات|Mouse Only=بالماوس فقط|
Villain Protagonist=البطل شرير|Vikings=فايكنج|Boxing=ملاكمة|Vampires=مصاصو دماء|Solitaire=سوليتير|Tanks=دبابات|Archery=رماية بالقوس|Sailing=إبحار|
Experimental=تجريبية|Turn-Based Tactics=تكتيك بالأدوار|Nostalgia=حنين للماضي|Intentionally Awkward Controls=تحكم غريب متعمّد|Conversation=محادثات|
Philosophical=فلسفية|Motocross=موتوكروس|Silent Protagonist=بطل صامت|Space Sim=محاكاة الفضاء|Werewolves=مستذئبون|Lemmings=ليمنجز|
Asynchronous Multiplayer=جماعي غير متزامن|Pool=بلياردو (بول)|FMV=فيديو حقيقي|Submarine=غواصات|Dark Comedy=كوميديا سوداء|Wolves=ذئاب|
Language Learning=تعلّم اللغات|Agriculture=زراعة ومحاصيل|Mini Golf=ميني غولف|Word Game=ألعاب كلمات|Touch-Friendly=مناسبة للمس|Wuxia=ووشيا|
Political Sim=محاكاة سياسية|Voice Control=تحكم بالصوت|Snowboarding=تزلج بلوح الثلج|Fox=ثعلب|Text-Based=نصّية|Otome=أوتومي|Mahjong=ماجونغ|
Job Simulator=محاكاة وظائف|Falling Blocks=مكعبات متساقطة|Combat Flight Simulator=محاكاة طيران حربي|Sexual Themes=مواضيع جنسية|
Jump Scare=لقطات مرعبة مفاجئة|Dialogue Heavy=حوارات كثيرة|Coding=كتابة أكواد|Action Roguelike=روغلايك وحركة|LGBTQ+=LGBTQ+|Zoo=حديقة حيوان|
Wrestling=مصارعة|Rugby=رغبي|Cult=طوائف|On-Rails Shooter=تصويب على سكة|Electronic Music=موسيقى إلكترونية|Spelling=تهجئة|Farming Sim=محاكاة الزراعة|
Shop Keeper=إدارة متجر|Jet=طائرات نفاثة|Skating=تزلج|Cozy=هادئة ودافئة|Elf=إلف (شخصية)|8-bit Music=موسيقى 8 بت|Bikes=دراجات|Cricket=كريكيت|Faith=إيمان|
Instrumental Music=موسيقى آلات|Mystery Dungeon=زنزانات غامضة|BMX=BMX|Rock Music=موسيقى روك|Snooker=سنوكر|Clicker=ألعاب نقر|
Traditional Roguelike=روغلايك تقليدية|Foxes=ثعالب|Wholesome=لطيفة ومبهجة|Hardware=أجهزة|Bullet Heaven=جنّة الرصاص|Xianxia=شيانشيا|Volleyball=كرة طائرة|
Asymmetric VR=واقع افتراضي غير متماثل|Boomer Shooter=تصويب كلاسيكي سريع|Auto Battler=قتال تلقائي|Roguelike Deckbuilder=روغلايك وبطاقات|
Outbreak Sim=محاكاة الأوبئة|Medical Sim=محاكاة طبية|Hobby Sim=محاكاة هوايات|Football (Soccer)=كرة قدم|Football (American)=كرة قدم أمريكية|
Desktop Companion=رفيق سطح المكتب|Capybaras=كابيبارا|Noir=نوار|Match 3=مطابقة 3|Fishing=صيد السمك|Retro=ريترو|Sandbox=ساندبوكس
`;
    const table = (s, cut) => Object.fromEntries(s.trim().split(cut).map(l => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1)]; }));

    // Runs in Steam's shared window, not in this one: finds Valve's own Arabic texts among Steam's files, puts them in
    // place of the English ones, turns the windows right to left and has everything drawn again.
    async function arabize(opt) {
        const w = window, MORE = opt.more || {}, A = w.__chAr = { step: 'files' };
        const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* full */ } } };
        const files = Array.from(new Set(Array.from(document.querySelectorAll('link[rel=modulepreload],script[type=module][src]'), l => l.href || l.src))).filter(u => !opt.only || u.startsWith(opt.only));
        // ----- 1. the files with the texts: {name: [arabic file, english file]} -----
        // (no bare quotes in here: Millennium loses track of the strings in this file otherwise and breaks it)
        const RE = /(?:[\x22\x27\x60]([\w.\/-]*?)(arabic|english)(?:\.json)?[\x22\x27\x60]\s*:|([\w$]+)\.(arabic|english)\s*=)\s*\(\)\s*=>\s*[\w$]+\(\s*\(\)\s*=>\s*import\(\s*[\x22\x27\x60]\.\/([^\x22\x27\x60]+)[\x22\x27\x60]/g;
        async function scan(list) {
            const seen = opt.cache ? store.get(opt.cache) || {} : {}, out = [];
            const key = u => u.split('/').pop();
            await Promise.all(list.map(async u => {
                const k = key(u);
                if (!Array.isArray(seen[k])) {
                    try {
                        const s = await (await fetch(u)).text(), m = {};
                        let x; const re = new RegExp(RE.source, 'g');
                        while ((x = re.exec(s))) { const n = x[1] || x[3] || ''; (m[n] = m[n] || [])[(x[2] || x[4]) === 'arabic' ? 0 : 1] = x[5]; }
                        seen[k] = Object.keys(m).filter(n => m[n][0]).map(n => [n].concat(m[n]));
                    } catch (e) { seen[k] = []; }
                }
                seen[k].forEach(p => out.push({ name: p[0], ar: new URL(p[1], u).href, en: p[2] ? new URL(p[2], u).href : '' }));
            }));
            if (opt.cache) store.set(opt.cache, Object.fromEntries(list.map(u => [key(u), seen[key(u)] || []])));
            return out;
        }
        const load = async p => {
            const one = u => (u ? import(u).then(m => m.default || m) : Promise.resolve({}));
            try { const r = await Promise.all([one(p.ar), one(p.en).catch(() => ({}))]); return { name: p.name, ar: r[0], en: r[1] }; } catch (e) { return null; }
        };
        let found = await scan(files);
        let packs = (await Promise.all(found.map(load))).filter(Boolean);
        if (!packs.length && opt.cache) { store.set(opt.cache, {}); found = await scan(files); packs = (await Promise.all(found.map(load))).filter(Boolean); }
        A.packs = packs.length;
        A.news = {};
        packs.forEach(p => Object.keys(p.en).forEach(k => { if (/^PartnerEvent_(\d+|SteamAward\w+|MM_MajorUpdate)$/.test(k) && p.ar[k]) A.news[p.en[k]] = p.ar[k]; }));
        if (!packs.length) { A.step = 'none'; return A; }
        // Steam's own order: its main texts before the shared ones
        const weight = n => (/steamui_/.test(n) ? 0 : /friendsui_/.test(n) ? 1 : /steampops_/.test(n) ? 2 : /shared_/.test(n) ? 3 : 4);
        packs.sort((a, b) => weight(a.name) - weight(b.name));
        const isText = v => typeof v === 'string' && v !== '';
        // Valve's Arabic counts time as "48 من الدقائق": say it the way people do
        const UNIT = { 'الساعات': 'ساعة', 'الدقائق': 'دقيقة', 'الثواني': 'ثانية', 'الأيام': 'يوم' };
        // and a few button labels that are twice as long as they need to be
        const SAY = { 'البحث عن ألعاب Play Together': 'ألعاب نلعبها معًا', 'بحث عن ألعاب Play Together': 'ألعاب نلعبها معًا', 'رمز Authenticator غير صحيح': 'رمز المصادقة غير صحيح', 'تحديث قائمة الانتظار': 'تحديث في الانتظار', 'إدارة المحتوى القابل للتنزيل لـ%1$s الخاص بي': 'إدارة الـDLC (%1$s)', 'إدارة التسجيلات ولقطات الشاشة الخاصة بي لـ%1$s': 'إدارة التسجيلات واللقطات (%1$s)', 'إدارة التسجيلات ولقطات الشاشة الخاصة بي': 'إدارة التسجيلات واللقطات', ' أُنجزت': ' أنجز', 'قائمة الانتظار خالية ممن التنزيلات': 'لا توجد تنزيلات في قائمة الانتظار', 'عرض الـDLC في المتجر': 'الـDLC في المتجر' };
        const nice = t => (typeof t !== 'string' ? t : t === 'من الثواني' ? 'ثانية' : SAY[t] || t.replace(' (placeholder)', '').replace(/لديك (%\d\$s) من الدقائق المتبقية/, 'باقي لك $1 دقيقة').replace(/(%\d\$s) من ساعات اللعب/, '$1 ساعة لعب')
            .replace(/(%\d\$s\u200f?) من (الساعات|الدقائق|الثواني|الأيام)/g, (m, n, u) => n + ' ' + UNIT[u]));
        // the Arabic for one text: from the file whose English is exactly the text in use
        const arabic = (key, now, list) => nice(find(key, now, list));
        const find = (key, now, list) => {
            if (key === 'language' || !isText(now)) return undefined;
            let any;
            for (const p of list) {
                const t = p.ar[key];
                if (!isText(t)) continue;
                if (p.en[key] === now) return t !== now || !MORE[key] ? t : MORE[key];
                if (any === undefined) any = t;
            }
            return isText(MORE[key]) ? MORE[key] : any;
        };
        // ----- 2. put them in -----
        A.step = 'texts'; A.texts = 0;
        const L = w.LocalizationManager;
        if (L && L.m_mapTokens) {
            const main = packs.filter(p => /_$/.test(p.name)), list = main.length ? main : packs;
            L.m_mapTokens.forEach((now, key) => { const t = arabic(key, now, list); if (t !== undefined && t !== now) { L.m_mapTokens.set(key, t); A.texts++; } });
            try { A.dates = String((L.GetPreferredLocales() || [])[0] || 'en'); L.SetPreferredLocales(opt.locales); } catch (e) { /* dates stay as they are */ }
        }
        // the smaller text stores keep a Map language → texts nobody can reach: they are filled when Steam first asks for 'arabic'
        const get = w.__chMapGet || (w.__chMapGet = w.Map.prototype.get), own = packs.filter(p => !/_$/.test(p.name));
        const done = new w.WeakSet(); A.stores = 0;
        const fill = map => {
            const has = get.call(map, 'arabic');
            if (has !== undefined) return has;
            const en = get.call(map, 'english');
            if (!en || typeof en !== 'object' || !(en instanceof w.Map) || done.has(map)) return undefined;
            done.add(map);
            const keys = Array.from(en.keys());
            if (!keys.length || typeof keys[0] !== 'string' || keys[0][0] !== '#') return undefined;
            const best = own.map(p => [keys.reduce((n, k) => n + (p.en[k.slice(1)] === get.call(en, k) ? 1 : 0), 0), p]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
            const m = new w.Map();
            keys.forEach(k => { const t = arabic(k.slice(1), get.call(en, k), best.slice(0, 1)); if (t !== undefined) m.set(k, t); });
            map.set('arabic', m); A.stores++;
            return m;
        };
        w.Map.prototype.get = function (k) { return k === 'arabic' ? fill(this) : get.call(this, k); };
        // ----- 3. the language itself -----
        A.step = 'language';
        let Config = null; const texts = [], dates = [];
        for (const u of files) {
            let m; try { m = await import(u); } catch (e) { continue; }
            for (const k of Object.keys(m)) {
                let v; try { v = m[k]; } catch (e) { continue; }
                if (typeof v === 'function' && /^Localize(Calendar(Weekday|Month|Year)|Rtime32ToShorter)/.test(v.name)) dates.push(v);
                if (!v || typeof v !== 'object') continue;
                if (!Config && 'LANGUAGE' in v && 'EUNIVERSE' in v) Config = v;
                else if (typeof v.HasKey === 'function' && typeof v.Localize === 'function' && !texts.includes(v)) texts.push(v);
            }
            if (Config && opt.quick) break;
        }
        if (!Config) { w.Map.prototype.get = get; A.step = 'no config'; return A; }
        A.was = Config.LANGUAGE;
        Config.LANGUAGE = 'arabic';
        texts.forEach(t => { try { t.HasKey('#ch'); } catch (e) { /* not loaded yet */ } });
        // month and day names it has already written once are kept in lists of their own: empty those
        if (dates.length) {
            const kept = new Set(), mine = w.Map.prototype.get, now = new Date();
            w.Map.prototype.get = function (k) { kept.add(this); return mine.call(this, k); };
            try { dates.forEach(fn => [now, Math.floor(now / 1000)].forEach(x => { try { fn(x); } catch (e) { /* the other kind of date */ } })); } finally { w.Map.prototype.get = mine; }
            kept.forEach(m => { if (m.size < 5000 && Array.from(m).every(x => /^\d/.test(String(x[0])) && typeof x[1] === 'string')) m.clear(); });
        }
        // the chat's clock formats were made when Steam started: each one hands out its Arabic twin
        try {
            const P = w.Intl.DateTimeFormat.prototype, own = w.__chFormat || (w.__chFormat = Object.getOwnPropertyDescriptor(P, 'format')), twins = new w.WeakMap(), old = String(A.dates || 'en').split('-')[0];
            Object.defineProperty(P, 'format', { configurable: true, get() {
                let t = twins.get(this);
                if (!t) {
                    const o = this.resolvedOptions(), n = {};
                    ['timeZone', 'weekday', 'era', 'year', 'month', 'day', 'dayPeriod', 'hour', 'minute', 'second', 'timeZoneName', 'dateStyle', 'timeStyle'].concat(o.hour ? 'hourCycle' : []).forEach(k => { if (o[k]) n[k] = o[k]; });
                    t = o.locale.split('-')[0] === old ? new w.Intl.DateTimeFormat(opt.locales, n) : this;
                    twins.set(this, t);
                }
                return own.get.call(t);
            } });
        } catch (e) { A.clock = String(e); }
        const turn = h => { h.setAttribute('dir', 'rtl'); h.setAttribute('lang', 'ar'); };
        if (w.g_PopupManager) { for (const p of w.g_PopupManager.GetPopups()) { try { turn(p.window.document.documentElement); } catch (e) { /* closed */ } } }
        else turn(document.documentElement);
        // names Steam worked out while it was still English: its own game groups and the genres
        try {
            const cs = w.collectionStore, dict = {};
            packs.filter(p => /steamui_$/.test(p.name)).forEach(p => Object.keys(p.en).forEach(k => { if (/^(AppType_|GameList_|Collection)/.test(k) && isText(p.ar[k])) dict[p.en[k]] = p.ar[k]; }));
            if (cs) {
                cs.InitSystemCollectionNameMap();
                const mine = new Set(cs.userCollections.filter(c => !cs.BIsSystemCollectionId(c.id)));
                Object.getOwnPropertyNames(Object.getPrototypeOf(cs)).filter(k => /Collections?$/.test(k) && Object.getOwnPropertyDescriptor(Object.getPrototypeOf(cs), k).get).forEach(k => {
                    let v; try { v = cs[k]; } catch (e) { return; }
                    (Array.isArray(v) ? v : [v]).forEach(c => { if (c && typeof c.m_strName === 'string' && !mine.has(c) && dict[c.m_strName]) c.m_strName = dict[c.m_strName]; });
                });
                // the groups named after months: forget them, Steam makes them again (in Arabic) when it draws the list
                const memo = Object.getOwnPropertySymbols(cs).map(x => cs[x]).find(x => x && x.values_ && x.values_.get);
                ['recentAppCollectionMap', 'recentAppCollections'].forEach(k => { const c = memo && memo.values_.get(k); if (!c || typeof c.suspend_ !== 'function') return; const keep = c.keepAlive_; c.keepAlive_ = false; try { c.suspend_(); } finally { c.keepAlive_ = keep; } });
            }
            // genres and tags: Steam's server only has them in English, so they come from its own texts and from our list
            const st = w.appStore, tags = {};
            [/^Genre_/, /^Sale_default_label_/, /^FilterElement_Genre/].forEach(re => packs.forEach(p => Object.keys(p.en).forEach(k => { if (re.test(k) && isText(p.ar[k]) && p.ar[k] !== p.en[k]) tags[p.en[k]] = p.ar[k]; })));
            A.tags = Object.assign(tags, opt.tags);
            if (st && 'm_mapStoreTagLocalization' in st) {
                const put = m => { const n = {}; Object.keys(m || {}).forEach(id => { n[id] = A.tags[m[id]] || m[id]; }); return n; };
                const redo = () => { const m = st.m_mapStoreTagLocalization; if (m && m !== A.tagMap && Object.keys(m).length) { st.SetStoreTagLocalization(put(m)); A.tagMap = st.m_mapStoreTagLocalization; } };
                redo();
                // the server sends them again later, in English: MobX hands every new list to us first
                const box = Object.getOwnPropertySymbols(st).map(s => st[s]).find(x => x && x.values_ && x.values_.get), cell = box && box.values_.get('m_mapStoreTagLocalization');
                if (cell && cell.intercept_) cell.intercept_(c => { if (c && c.newValue) c.newValue = put(c.newValue); return c; });
                else w.setInterval(redo, 60000);
            }
        } catch (e) { A.names = String(e); }
        // the one word Steam writes itself: no key chosen for push-to-talk
        try {
            const v = w.g_FriendsUIApp.VoiceStore, box = Object.getOwnPropertySymbols(v).map(x => v[x]).find(x => x && x.values_ && x.values_.get), cell = box && box.values_.get('m_strPushToTalkDisplayString');
            if (v.m_strPushToTalkDisplayString === 'None') v.m_strPushToTalkDisplayString = 'بدون';
            if (cell && cell.intercept_) cell.intercept_(c => { if (c && c.newValue === 'None') c.newValue = 'بدون'; return c; });
        } catch (e) { /* no voice chat yet */ }
        // the headings of Steam's own friends list
        try {
            const g = w.g_FriendsUIApp.FriendStore.m_FriendGroupStore, say = {};
            packs.forEach(p => Object.keys(p.en).forEach(k => { if (/^FriendGroup_/.test(k) && isText(p.ar[k])) say[p.en[k]] = p.ar[k]; }));
            Object.keys(g).forEach(k => { const x = g[k]; if (/^m_group/.test(k) && x && typeof x.m_strName === 'string' && say[x.m_strName]) x.m_strName = say[x.m_strName]; });
        } catch (e) { /* no friends list yet: it will be made in Arabic */ }
        // ----- 4. draw again: every part gets new-looking props, stored texts count as out of date -----
        A.step = 'draw';
        const box = [document.getElementById('root'), document, document.documentElement, document.body].concat(Array.from(document.body ? document.body.children : []));
        let root = null;
        for (const n of box) { const k = n && Object.keys(n).find(x => x.startsWith('__reactContainer$')); if (k) { root = n[k].stateNode ? n[k].stateNode.current : n[k]; break; } }
        if (root) {
            const plain = v => typeof v === 'string' || (v && typeof v === 'object' && (v.$$typeof || (Array.isArray(v) && v.length && v.every(x => x && typeof x === 'object' && (x.$$typeof || Object.getPrototypeOf(x) === w.Object.prototype)))));
            const tops = [], stack = [[root, false]]; A.parts = 0;
            while (stack.length) {
                let [q, under] = stack.pop();
                for (; q; q = q.sibling) {
                    let u = under;
                    if ([0, 1, 11, 14, 15].includes(q.tag) && q.memoizedProps && typeof q.memoizedProps === 'object') { q.memoizedProps = Object.assign({}, q.memoizedProps, { __chRedraw: 1 }); A.parts++; }
                    if ([0, 11, 15].includes(q.tag)) {
                        for (let h = q.memoizedState, i = 0; h && typeof h === 'object' && 'next' in h && i < 200; h = h.next, i++) {
                            const s = h.memoizedState;
                            if (Array.isArray(s) && s.length === 2 && Array.isArray(s[1]) && plain(s[0])) h.memoizedState = [s[0], null];
                        }
                    }
                    if (q.tag === 1 && !under && q.stateNode && q.stateNode.forceUpdate) { tops.push(q.stateNode); u = true; }
                    if (q.child) stack.push([q.child, u]);
                }
            }
            tops.forEach(c => { try { c.forceUpdate(); } catch (e) { /* not on screen */ } });
            A.tops = tops.length;
        }
        try { if (L) L.m_cbkTokensChanged.Dispatch(); } catch (e) { /* nobody listens */ }
        A.step = 'ok';
        return A;
    }

    // Runs in Steam's shared window: tells every web page Steam shows (store, community, help,
    // the browser inside games) which language to use, right when the page starts loading.
    function webPages(opt) {
        const w = window, B = w.SteamClient.BrowserView;
        const mine = u => /^https:\/\/(?:[\w-]+\.)*(?:steampowered\.com|steamcommunity\.com)\//.test(u || '');
        const main = () => { try { return w.MainWindowBrowserManager; } catch (e) { return null; } };
        if (opt.page && !w.__chWeb) {
            const W = w.__chWeb = { pages: 0 };
            const js = () => 'javascript:' + encodeURIComponent('(' + opt.page + ')(' + JSON.stringify(Object.assign({}, opt.arg, { tags: Object.assign({}, (w.__chAr || {}).tags, opt.arg.tags) })) + ');void 0');
            const hook = v => {
                if (!v || v.__chWeb || typeof v.on !== 'function') return;
                v.__chWeb = 1;
                v.on('start-loading', (url, first) => { if (!first && mine(url)) { W.pages++; v.LoadURL(js()); } });
            };
            const make = B.Create, pop = B.CreatePopup;
            B.Create = function () { const v = make.apply(this, arguments); try { hook(v); } catch (e) { /* page stays as it is */ } return v; };
            B.CreatePopup = function () { const r = pop.apply(this, arguments); try { hook(r && r.browserView); } catch (e) { /* page stays as it is */ } return r; };
            const m = main();
            if (m) hook(m.m_browser);
        }
        // The store's older pages follow a cookie. It is set from a page nobody sees, once per start.
        if (!opt.cookie || w.__chCookie === opt.cookie) return;
        w.__chCookie = opt.cookie;
        const hosts = ['store.steampowered.com', 'steamcommunity.com', 'checkout.steampowered.com', 'help.steampowered.com'];
        let i = -1, at = -1, view = null, timer = 0;
        const end = () => {
            clearTimeout(timer);
            try { B.Destroy(view); } catch (e) { /* already gone */ }
            const m = main();
            if (m && mine(m.m_URL)) { try { m.m_browser.Reload(); } catch (e) { /* next page then */ } }
        };
        const next = () => { if (++i >= hosts.length) end(); else view.LoadURL('https://' + hosts[i] + '/robots.txt'); };
        view = B.Create({ parentPopupBrowserID: opt.parent, strUserAgentIdentifier: 'Valve Steam Client', strInitialURL: 'about:blank', strName: 'chlang' });
        view.SetVisible(false);
        view.on('finished-request', url => {
            if (at === i || !hosts[i] || String(url).indexOf('https://' + hosts[i]) !== 0) return;
            at = i;
            view.LoadURL("javascript:document.cookie='Steam_Language=" + opt.cookie + "; path=/; secure; samesite=none';void 0");
            setTimeout(next, 80);
        });
        view.on('load-error', () => { if (at !== i) { at = i; next(); } });
        timer = setTimeout(end, 20000);
        next();
    }

    // Runs inside a Steam web page the moment it starts loading, before anything is drawn.
    function page(arg) {
        const w = window, d = document, lang = arg.lang;
        if (w.__chPage) return;
        w.__chPage = 1;
        // the cookie decides the language of the older pages; if Steam has put its own back, set it again
        try {
            if (!new RegExp('(^|; )Steam_Language=' + lang + '(;|$)').test(d.cookie)) {
                d.cookie = 'Steam_Language=' + lang + '; path=/; secure; samesite=none';
                const safe = /^(store\.steampowered\.com|steamcommunity\.com)$/.test(location.hostname) && !/^\/(checkout|login|account|openid|cart)/.test(location.pathname);
                if (safe && !sessionStorage.getItem('chLang')) { sessionStorage.setItem('chLang', '1'); location.reload(); return; }
            }
        } catch (e) { /* a page without storage */ }
        // styles that need no place in the page, so the page cannot lose them
        const sheet = css => { const s = new CSSStyleSheet(); s.replaceSync(css); d.adoptedStyleSheets = d.adoptedStyleSheets.concat(s); return s; };
        try { sheet(arg.css); } catch (e) { /* looks only */ }
        // the newer store pages (sales, cart, wishlist, charts) carry their language inside the page: it is
        // changed before their scripts start, so they fetch Steam's own Arabic texts by themselves
        let ssr, cfg, was = '', wait = null;
        const show = () => { if (wait) { wait.disabled = true; wait = null; } };
        const turn = () => { const h = d.documentElement; if (h && h.dir !== 'rtl') h.dir = 'rtl'; };
        try {
            Object.defineProperty(w, 'SSR', { configurable: true, enumerable: true, get: () => ssr, set: v => {
                ssr = v;
                try {
                    was = v.renderContext.localizationSettings.languages[0].strLanguage;
                    if (was === lang) return;
                    v.renderContext.localizationSettings = { languages: [{ strLanguage: lang, eSource: 5, strISOCode: arg.iso }] };
                    // out of sight for a moment, so the other language does not flash by
                    wait = sheet('body{opacity:0!important}');
                    setTimeout(show, 3500);
                    let done;
                    Object.defineProperty(v, 'hydrated', { configurable: true, enumerable: true, get: () => done, set: x => { done = x; turn(); setTimeout(() => { turn(); show(); words(d.body); }, 80); } });
                    turn();
                    new MutationObserver(turn).observe(d.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });
                } catch (e) { show(); }
            } });
            Object.defineProperty(w, 'Config', { configurable: true, enumerable: true, get: () => cfg, set: v => { cfg = v; try { if (was && was !== lang) { v.LANGUAGE = lang; v.ELANGUAGE = arg.num; } } catch (e) { /* keep */ } } });
        } catch (e) { /* an older page */ }
        // genres, tags and a few headings the store only has in English
        const W = arg.words, T = arg.tags, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
        function words(root) {
            if (!root) return;
            const it = d.createTreeWalker(root, 4);
            for (let n; (n = it.nextNode());) {
                const s = n.data.length < 90 ? n.data.trim() : '';
                if (s.length < 2 || s.length > 60) continue;
                const t = has(W, s) ? W[s] : has(T, s) && n.parentElement && n.parentElement.closest(arg.where) ? T[s] : '';
                if (t && t !== s) n.data = n.data.replace(s, () => t);
            }
        }
        const begin = () => {
            words(d.body);
            let list = [], t = 0;
            new MutationObserver(ms => {
                ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) list.push(n); else if (n.nodeType === 3) list.push(m.target); }));
                if (!t && list.length) t = setTimeout(() => { const l = list; list = []; t = 0; l.forEach(words); }, 60);
            }).observe(d.body, { childList: true, subtree: true });
        };
        if (d.body && d.readyState !== 'loading') begin(); else d.addEventListener('DOMContentLoaded', begin);
    }
    // Right to left: what the theme's store and profile styles keep on a fixed side
    const CSS = `
/* the store's side menu sits on the right, so the page leaves its room there */
html[dir="rtl"] §responsive_page_frame { padding-left: 0 !important; padding-right: var(--ps-side, 0px) !important; }
@scope (§Panel§Focusable[role="navigation"]:has(form[role="search"])) {
:scope:is(#ch-x, *) {
    border-right: none !important;
    border-left: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 20px 0 0 20px !important;
    background:
        linear-gradient(270deg, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, 0.06) 100%),
        linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 40%, rgba(0, 0, 0, 0.12) 100%),
        rgba(18, 20, 24, 0.9) !important;
    box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.08), -12px 0 34px rgba(0, 0, 0, 0.5) !important;
}
:scope:is(#ch-x, *)::before {
    content: "المتجر";
    left: auto; right: 20px;
    padding-left: 0; padding-right: 22px;
    letter-spacing: 0;
    background: radial-gradient(circle 6px at calc(100% - 6px) 50%, #ffffff 0, #dfe4ea 40%, rgba(255, 255, 255, 0) 100%) no-repeat;
}
button[aria-expanded]:is(#ch-x, *),
a[href*="wishlist"]:is(#ch-x, *) { padding: 0 16px 0 12px !important; text-align: right !important; }
button[aria-expanded]:is(#ch-x, *) svg { margin-left: 0 !important; margin-right: auto !important; transform: rotate(90deg) !important; }
button[aria-expanded]:is(#ch-x, *):hover,
a[href*="wishlist"]:is(#ch-x, *):hover { background: linear-gradient(270deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.04)) !important; padding: 0 20px 0 12px !important; }
button[aria-expanded="true"]:is(#ch-x, *) { background: linear-gradient(270deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.08)) !important; padding: 0 20px 0 12px !important; }
form[role="search"] input[type="text"]:is(#ch-x, *) { padding-left: 0 !important; padding-right: 14px !important; }
form[role="search"] > button:is(#ch-x, *) { margin: 2px 0 0 2px !important; }
div:first-child > div:has(> form[role="search"]) > div:is(#ch-x, *) { left: auto !important; right: calc(var(--ps-side) + 8px) !important; }
}
@scope (§Panel§Focusable:has(> [role="navigation"] form[role="search"]) > div:not([role="navigation"])) {
:scope:is(#ch-x, *) {
    left: auto !important; right: calc(var(--ps-side) + 8px) !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), -14px 14px 40px rgba(0, 0, 0, 0.6) !important;
    animation-name: ch-flyout-rtl;
}
a:is(#ch-x, *), a:is(#ch-x, *) * { text-align: right !important; }
a:is(#ch-x, *):hover, a:is(#ch-x, *):focus-visible { background: linear-gradient(270deg, rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0.04)) !important; padding: 7px 18px 7px 14px !important; }
div:is(#ch-x, *) { letter-spacing: 0 !important; }
}
@keyframes ch-flyout-rtl { from { opacity: 0; transform: translateX(14px); } to { opacity: 1; transform: none; } }
html[dir="rtl"] div:has(> §Panel§Focusable > [role="navigation"] button[aria-expanded="true"]) > [role="presentation"] { left: 0 !important; right: var(--ps-side) !important; }
/* the sale banner has no Arabic version: no empty space where it would be */
html[dir="rtl"] §home_page_body_ctn:not(§has_takeover) §home_page_takeover_sizer { display: none !important; }
/* small things that had a fixed side */
html[dir="rtl"] form[role="search"] button[type="button"] { right: auto !important; left: 6px !important; }
html[dir="rtl"] §home_tab { margin-right: 0 !important; margin-left: 22px !important; }
html[dir="rtl"] #term, html[dir="rtl"] §searchbar_left input.text { padding-left: 0 !important; padding-right: 12px !important; }
html[dir="rtl"] [role="link"][aria-label*="% off"] > div:first-child > div, html[dir="rtl"] §nw-DtQ670Sc- { border-radius: 0 6px 6px 0 !important; }
html[dir="rtl"] [role="link"][aria-label*="% off"] > div:last-child { border-radius: 6px 0 0 6px !important; }
html[dir="rtl"] #game_area_purchase §game_area_purchase_game §game_purchase_action { float: left !important; }
html[dir="rtl"] #takeover_videos { direction: ltr; }
html[dir="rtl"] #takeover_videos video, html[dir="rtl"] #takeover_videos img { margin-right: 0 !important; }
/* profile page */
html[dir="rtl"] body§profile_page::before, html[dir="rtl"] body§profile_page::after { left: 0 !important; right: auto !important; }
html[dir="rtl"] body§profile_page §profile_count_link:hover { background: linear-gradient(270deg, rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0.04)) !important; padding-left: 12px !important; padding-right: 18px !important; }
/* the glowing dots before headings: on the other side of the text */
html[dir="rtl"] :is(§home_section_title, §home_title, §home_page_content > h2, [role="heading"][aria-level="2"], §IdjQXo6E9yc-)::before { margin: 0 2px 3px 12px; }
html[dir="rtl"] body§profile_page :is(§profile_recentgame_header > div:first-child, §commentthread_header_and_count > :first-child, §profile_in_game_header)::before { margin: 0 0 3px 11px; }
/* Arabic letters are joined: spacing would pull them apart */
*, *::before, *::after { letter-spacing: 0 !important; }
html[dir="rtl"] :is(h2, §home_section_title, §home_title, [role="heading"], §IdjQXo6E9yc-, §apphub_AppName) { letter-spacing: 0 !important; }
html[dir="rtl"] body§profile_page :is(§profile_recentgame_header > div:first-child, §commentthread_header_and_count > :first-child) { letter-spacing: 0 !important; }
/* sale events paint a coloured box behind their games: a quiet panel instead (as in store.css) */
§home_pagecontent_ctn > §ctn_background { background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.03)) !important; border: 1px solid rgba(255, 255, 255, 0.08) !important; border-radius: 16px !important; box-sizing: border-box !important; }
/* the red dot of the Live badge: on the side its room is */
html[dir="rtl"] §broadcast_live_stream_icon { background-position: calc(100% - 4px) 50% !important; }
`;
    // Words the store itself only has in English, and where they may be replaced
    const WEB = table(`
Add to Cart=أضف إلى السلة
In Cart=في السلة
Add all DLC to Cart=أضف كل المحتويات الإضافية إلى السلة
Show selected languages=عرض اللغات المختارة
Deals For You=عروض تناسبك
More Deals For You=عروض أخرى تناسبك
90% Off or More=خصم 90% أو أكثر
Explore More Deals=تصفح المزيد من العروض
See your Replay=شاهد ملخصك
Steam SSA=اتفاقية مشترك Steam
Charts Overview=نظرة عامة على القوائم
Live Charts=القوائم المباشرة
Weekly Charts=القوائم الأسبوعية
Monthly: Top Releases=أبرز إصدارات الشهر
Best of Year=الأفضل خلال العام
Top Sellers=الأكثر مبيعًا
Most Played=الأكثر لعبًا
Your year on Steam=سنتك على Steam
Steam Replay 2026=ملخص Steam لعام 2026
Popular user-defined tags for this product:=وسوم المستخدمين الشائعة لهذا المنتج:
Controller=وحدة التحكم
For more information=لمزيد من المعلومات
Especially deep discounts on some of the all-time greats=خصومات قوية على ألعاب من الأفضل على الإطلاق
Cast your votes in the 2026=صوّت لعام 2026
`, '\n');
    const WHERE = '.app_tag, .top_tag, .hero_tag, .deep_dive_tag, .tab_filter_control_label, .btn_green_steamui span, .btnv6_white_transparent span, .block_header div, .home_section_title, .home_seasonal_banner_button, a[href*="/tags/"], a[href*="/genre/"], a[href*="/charts/"], [role="navigation"] div, footer a, a[href*="subscriber_agreement"]';

    // The clock in games and a few lists use the language of Windows, not Steam's: an English Steam on
    // an Arabic PC said "9:27 ص". They get Steam's own language. (Runs in Steam's shared window.)
    function clock() {
        const D = window.Date.prototype;
        ['toLocaleTimeString', 'toLocaleDateString', 'toLocaleString'].forEach(k => {
            const own = D[k];
            if (own.__ch) return;
            D[k] = function (l, o) {
                if (l === undefined || (Array.isArray(l) && !l.length)) { try { l = window.LocalizationManager.GetPreferredLocales(); } catch (e) { /* as it was */ } }
                return own.call(this, l, o);
            };
            D[k].__ch = 1;
        });
    }

    // ----- start -----
    const run = (fn, arg) => new O.Function('return (' + fn.toString() + ')(' + JSON.stringify(arg) + ')')();
    const put = (k, v) => { try { if (localStorage.getItem(k) !== v) localStorage.setItem(k, v); } catch (e) { /* full */ } };
    const steamLang = (() => { try { return new URLSearchParams(O.location.search).get('LANGUAGE') || 'english'; } catch (e) { return 'english'; } })();
    const parent = (() => { try { return window.SteamClient.Browser.GetBrowserID(); } catch (e) { return 0; } })();
    if ($t.steam === 'ar') {
        const opt = { cache: 'consoleHome.arFiles', more: table(MORE, /\r?\n/), tags: table(TAGS, /\|\s*/), locales: ['ar-SA-u-ca-gregory-nu-latn', 'ar', 'en'] };
        // kept for the sign-in window, which opens before this one (see vars.js)
        put('consoleHome.arCode', 'return (' + arabize.toString() + ')(' + JSON.stringify(opt) + ')');
        try { if (!O.__chAr || O.__chAr.early || /^(none|no config|error)$/.test(O.__chAr.step)) run(arabize, opt); } catch (e) { O.__chAr = { step: 'error', error: String(e) }; }
        try { run(webPages, { page: page.toString(), arg: { lang: 'arabic', iso: 'ar', num: 25, css: CSS.replace(/§/g, '.'), tags: opt.tags, words: WEB, where: WHERE }, cookie: 'arabic', parent }); put('consoleHome.webAr', '1'); } catch (e) { window.__chWebErr = String(e); }
    } else {
        // the dates on a PC whose Windows is Arabic: English like the rest of Steam
        try { if ($t.lang && steamLang === 'english') O.LocalizationManager.SetPreferredLocales(['en-US', 'en']); } catch (e) { /* dates stay as they are */ }
        // the store was Arabic until now: back to Steam's own language
        try {
            if (localStorage.getItem('consoleHome.webAr')) { localStorage.removeItem('consoleHome.webAr'); run(webPages, { cookie: steamLang, parent }); }
            localStorage.removeItem('consoleHome.arCode');
        } catch (e) { /* next start */ }
    }
    if ($t.lang) { try { run(clock); } catch (e) { /* the clock stays as it is */ } }
    // A game's news list is kept on disk with every label ("Small Update") in the language of that day: say it in today's
    let labels = null;
    const getLabels = () => {
        if ($t.steam === 'ar') { const n = (O.__chAr || {}).news; if (n) put('consoleHome.arNews', JSON.stringify(n)); return n; }
        let n = {};
        try { n = JSON.parse(localStorage.getItem('consoleHome.arNews')) || {}; } catch (e) { /* never was Arabic */ }
        return Object.fromEntries(Object.entries(n).map(x => [x[1], x[0]]));
    };
    setInterval(() => {
        const list = document.querySelectorAll(':is(.PartnerEventTextOnly,.LnDxTD6L7vw-) :is(.PartnerEventType,.A7rEq-tpG-s-)');
        if (!list.length || !(labels = labels || getLabels())) return;
        list.forEach(e => { const n = e.firstChild; if (n && n.nodeType === 3 && labels[n.nodeValue]) n.nodeValue = labels[n.nodeValue]; });
    }, 1000);
})();

// Console Home – console-style Steam: library home, boot & launch animations,
// control center and a single settings page. Runs in the main Steam window;
// Steam's data comes from window.opener (SharedJSContext).
(() => {
    const $t = window.__chT;
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.19.0') return;   // a downloaded update runs instead
    if (window.__consoleHomeLoaded) return;
    window.__consoleHomeLoaded = true;

    const CDN = 'https://shared.steamstatic.com/store_item_assets/steam/apps/';
    const LOCAL = 'https://steamloopback.host/assets/';
    const SETTINGS_KEY = 'consoleHome.settings';
    const FILTERS = [
        { id: 'all', label: $t('الكل') },
        { id: 'installed', label: $t('المثبّتة') },
        { id: 'recent', label: $t('لعبتها مؤخرًا') },
    ];
    // Old accent ids (v1.2) → colour, used to carry over a saved choice.
    const ACCENTS = [
        { id: 'white', color: '#ffffff' }, { id: 'blue', color: '#4d8dff' }, { id: 'purple', color: '#a77bff' },
        { id: 'gold', color: '#ffcc4d' }, { id: 'green', color: '#3ddc84' }, { id: 'red', color: '#ff5a5f' },
    ];
    // Ready-made colour themes: background, glow/stars, accent.
    const PALETTES = [
        { id: 'gray', label: $t('رمادي'), bg: '#686f78', glow: '#c3c9d1', accent: '#ffffff' },
        { id: 'graphite', label: $t('رمادي غامق'), bg: '#1b1f27', glow: '#b8bec8', accent: '#ffffff' },
        { id: 'blue', label: $t('أزرق'), bg: '#0b1d4d', glow: '#78aaff', accent: '#ffffff' },
        { id: 'purple', label: $t('بنفسجي'), bg: '#260f4d', glow: '#b48cff', accent: '#ffffff' },
        { id: 'red', label: $t('أحمر'), bg: '#4a0b16', glow: '#ff7a8a', accent: '#ffffff' },
        { id: 'green', label: $t('أخضر'), bg: '#0a3a2a', glow: '#5ee0a0', accent: '#ffffff' },
        { id: 'gold', label: $t('ذهبي'), bg: '#1f1706', glow: '#ffcc4d', accent: '#ffcc4d' },
    ];
    const SIZES = { small: [112, 168, 146, 219], medium: [132, 198, 172, 258], large: [156, 234, 200, 300] };
    const DEFAULTS = {
        lang: '',                   // the theme: '' (not asked yet) | 'ar' | 'en'
        steamLang: '',              // Steam and its store: '' (not asked yet) | 'ar' | 'own' (Steam's own language)
        setup: 0,                   // the first-start setup: 0 = not done yet
        bootEnabled: true,
        bootImageMode: 'video',     // 'video' (the intro clip) | 'account' (my Steam picture) | 'custom' (a picture from this PC)
        bootImage: '',              // data URL for 'custom'
        bootTitle: 'CONSOLE HOME',
        bootSubtitle: 'مرحبًا بك',  // shown through $t()
        launchEnabled: true,
        sound: true,
        volume: 70,                 // 0..100
        soundOut: '',               // audio output device id ('' = Windows' default)
        soundOutLabel: '',
        colorAccent: '#ffffff',     // focus ring, highlights
        colorBg: '#686f78',         // main theme colour (darker/lighter shades are derived) – grey
        colorGlow: '#c3c9d1',       // glow, stars and particles – light grey
        view: 'row',
        tileSize: 'medium',
        showClock: true,
        showProfile: true,
        hideSpacewar: false,
        soundPack: 'classic',       // classic | crystal | soft | retro
        sndNav: true,               // move / select / back sounds
        music: false,               // background music on the home screen
        musicMood: 'calm',
        musicVolume: 45,            // 0..100 (on top of the main volume)
        trophyAlerts: true,
        trophySkinSteam: true,      // restyle Steam's own achievement notice (also in games)
        sndTrophy: true,
        trophySoundStyle: 'soft',   // soft | party
        toastCorner: 'steam',       // steam | tl | tr | bl | br  (where Steam's notices show, desktop and in games)
        toastGap: '0',              // distance from the screen edge, px
        toastScale: '1.25',         // size of Steam's achievement notice
        toastFx: 1, toastFy: 1,     // custom spot (toastCorner 'custom'): 0..1 across / down the screen
        bootSound: 'rise',          // sound when Steam starts: off | rise | soft | space
        launchSound: 'whoosh',      // sound when any game starts: off | whoosh | soft | power
        nowPlaying: 'screen',       // while a game runs: screen (when you come back to Steam) | chip | off
        dlDone: 'install',          // a download finishes: "your game is ready" screen for install (new games) | all (updates too) | off
        dlDoneOutside: true,        // Steam not in front: show that page in its own window over everything
        toastOpacity: '100',        // how solid it is, %
        trophyChip: true,
        friendsPs5: true,           // our friends list in Steam's friends window (desktop and in games)
        friendsSize: '1.15',        // its size
        inviteSkin: true,           // game invites show as an invite card, not as a plain message
        updAutoCheck: true,
        updAutoInstall: false,
    };

    // ---------- Settings storage ----------
    function readStore(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function writeStore(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
    function loadSettings() {
        let s = {};
        try { s = JSON.parse(readStore(SETTINGS_KEY) || '{}') || {}; } catch (e) { s = {}; }
        // Carry over choices saved by older versions.
        if (s.view == null && readStore('consoleHome.view')) s.view = readStore('consoleHome.view');
        if (s.sound == null && readStore('consoleHome.mute') === '1') s.sound = false;
        if (!s.colorAccent && s.accent) { const a = ACCENTS.find(x => x.id === s.accent); if (a) s.colorAccent = a.color; }
        delete s.accent;
        if (!s.bootImageMode) s.bootImageMode = s.bootImage ? 'custom' : 'duck';
        // v2: grey is the default colour; the boot picture is the user's choice again
        // (the account picture now shows in the "Logging in" window instead).
        if ((s.v || 0) < 2) {
            if (s.bootImageMode === 'account') s.bootImageMode = s.bootImage ? 'custom' : 'duck';
            if (!s.colorBg || (s.colorBg === '#0b1d4d' && s.colorGlow === '#78aaff')) {
                s.colorBg = DEFAULTS.colorBg;
                s.colorGlow = DEFAULTS.colorGlow;
                s.colorAccent = s.colorAccent || DEFAULTS.colorAccent;
            }
            s.v = 2;
        }
        // v3: grey (#686f78) is the default; a grey background with the old blue
        // glow left over gets a grey glow, so nothing stays blue.
        if (s.v < 3) {
            if (s.colorBg === '#1b1f27' && s.colorGlow === '#a9bcd8') { s.colorBg = DEFAULTS.colorBg; s.colorGlow = DEFAULTS.colorGlow; }
            if (s.colorGlow === '#78aaff' && s.colorBg !== '#0b1d4d') s.colorGlow = DEFAULTS.colorGlow;
            s.v = 3;
        }
        // v4: one boot choice: the intro video, my account picture or a picture from this PC
        // (the video used to be a separate switch; the drawn duck is no longer offered).
        if (s.v < 4) {
            if (s.bootVideo !== false) {
                s.bootPicMode = s.bootImageMode === 'custom' && s.bootImage ? 'custom' : 'account';
                s.bootImageMode = 'video';
            }
            s.v = 4;
        }
        delete s.bootVideo;
        if (s.bootImageMode === 'duck') s.bootImageMode = s.bootImage ? 'custom' : 'account';
        // one language used to stand for both: Steam keeps the one it had
        if (s.lang && !s.steamLang) s.steamLang = s.lang === 'ar' ? 'ar' : 'own';
        return Object.assign({}, DEFAULTS, s);
    }
    const CFG = loadSettings();
    function saveSettings() { return writeStore(SETTINGS_KEY, JSON.stringify(CFG)); }
    saveSettings();   // store any carried-over / upgraded settings right away

    const S = {
        games: [],
        list: [],
        index: 0,
        zone: 'tiles',      // 'tiles' | 'actions' | 'cc' | 'settings'
        action: 0,
        filter: 'all',
        mode: 'console',    // always open in the console view
        heroLayer: 0,
        sig: '',
        q: '',              // search text ('' = not searching)
        qAlt: '',           // the same keys read as English, when that is what found the games
    };

    const opener = () => { try { return window.opener; } catch (e) { return null; } };
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    // The theme's own screens read in the theme's direction, whichever way Steam's windows go
    const iso = name => '\u2068' + name + '\u2069';      // a name inside a sentence keeps its own order ("100 hidden frogs")
    const own = e => { e.dir = $t.dir; e.lang = $t.en ? 'en' : 'ar'; e.setAttribute('data-ch-own', $t.dir); return e; };

    // ---------- Your own sound files ----------
    // Kept inside Steam (IndexedDB of the Steam window), so they stay after Steam restarts
    // and need no copy in the theme folder. Keys: boot, launch, music, trophy-<tier>.
    const MY = { meta: {}, buf: {}, ready: null };
    const MY_MAX = 25 * 1024 * 1024;
    function myDb() {
        return new Promise((res, rej) => {
            const r = indexedDB.open('consoleHome.sounds', 1);
            r.onupgradeneeded = () => r.result.createObjectStore('files');
            r.onsuccess = () => res(r.result);
            r.onerror = () => rej(r.error);
        });
    }
    async function myTx(mode, fn) {
        const db = await myDb();
        return new Promise((res, rej) => {
            const tx = db.transaction('files', mode), st = tx.objectStore('files');
            const out = fn(st);
            tx.oncomplete = () => { db.close(); res(out && out.result !== undefined ? out.result : out); };
            tx.onerror = () => { db.close(); rej(tx.error); };
        });
    }
    async function myDecode(data) {
        const a = ctx(); if (!a) throw new Error('no audio');
        return await a.decodeAudioData(data.slice(0));
    }
    function myLoadAll() {
        MY.ready = MY.ready || (async () => {
            try {
                const all = {};
                await myTx('readonly', st => {
                    const r = st.openCursor();
                    r.onsuccess = () => { const c = r.result; if (c) { all[c.key] = c.value; c.continue(); } };
                });
                for (const k of Object.keys(all)) {
                    MY.meta[k] = { name: all[k].name, size: all[k].size };
                    try { MY.buf[k] = await myDecode(all[k].data); } catch (e) { MY.meta[k].broken = true; }
                }
            } catch (e) { /* no storage: generated sounds only */ }
            MY.loaded = true;
            refreshers.forEach(f => { try { f(); } catch (e) { /* ignore */ } });
        })();
        return MY.ready;
    }
    async function mySet(key, file) {
        if (file.size > MY_MAX) throw new Error($t('الملف كبير (أكثر من 25 ميغا)'));
        const data = await file.arrayBuffer();
        let decoded;
        try { decoded = await myDecode(data); } catch (e) { throw new Error($t('ما قدرت أشغّل هذا الملف. جرّب mp3 أو ogg أو wav')); }
        await myTx('readwrite', st => st.put({ name: file.name, size: file.size, data }, key));
        MY.meta[key] = { name: file.name, size: file.size };
        MY.buf[key] = decoded;
    }
    async function myDel(key) {
        try { await myTx('readwrite', st => st.delete(key)); } catch (e) { /* ignore */ }
        delete MY.meta[key]; delete MY.buf[key];
    }
    const myHas = key => !!MY.buf[key];
    // plays a file; long ones fade out after maxSec (the music loops instead)
    function myPlay(key, v, opt) {
        const a = ctx(), b = MY.buf[key];
        if (!a || !b) return null;
        opt = opt || {};
        const src = a.createBufferSource(); src.buffer = b; src.loop = !!opt.loop;
        const g = a.createGain(), t = a.currentTime;
        const level = Math.max(0.0002, (v == null ? 0.9 : v) * (CFG.volume / 100));
        g.gain.setValueAtTime(level, t);
        if (!opt.loop && opt.maxSec && b.duration > opt.maxSec) {
            g.gain.setValueAtTime(level, t + opt.maxSec - 1.2);
            g.gain.exponentialRampToValueAtTime(0.0001, t + opt.maxSec);
            src.stop(t + opt.maxSec + 0.05);
        }
        src.connect(g).connect(opt.dest || a.destination);
        src.start(t);
        return { src, gain: g };
    }
    function myPick(key, done) {
        const inp = document.createElement('input');
        inp.type = 'file';
        inp.accept = 'audio/*,.mp3,.ogg,.oga,.opus,.wav,.m4a,.aac,.flac,.webm';
        inp.style.display = 'none';
        inp.onchange = async () => {
            const f = inp.files && inp.files[0];
            inp.remove();
            if (!f) return;
            try { await mySet(key, f); toast($t('تم: ') + f.name); if (done) done(true); }
            catch (e) { toast(e.message || $t('ما قدرت أحفظ الملف')); if (done) done(false); }
            refreshers.forEach(fn => { try { fn(); } catch (er) { /* ignore */ } });
        };
        document.body.appendChild(inp);
        inp.click();
    }

    // ---------- Sound (generated in code, no audio files) ----------
    // Steam plays its own sounds from its background page (SharedJSContext), which stays awake
    // even while the Steam window is hidden behind a game. The theme's sounds play there too,
    // from one AudioContext shared by every window; this window's own is only the fallback.
    let audio = null;
    const vol = v => v * (CFG.volume / 100);
    function audioHost() { try { const o = window.opener; if (o && o.AudioContext && o.document) return o; } catch (e) { /* ignore */ } return window; }
    function newAudio() {
        const host = audioHost();
        try {
            let a = host.__chAudio;
            if (!a || a.state === 'closed') { a = new host.AudioContext({ latencyHint: 'interactive' }); host.__chAudio = a; host.__chAudioSink = ''; }
            return a;
        } catch (e) { try { return new AudioContext(); } catch (er) { return null; } }
    }
    function audioWake() {
        const a = audio;
        if (a && a.state !== 'running' && a.state !== 'closed') { try { a.resume().catch(() => {}); } catch (e) { /* ignore */ } }
    }
    function ctx() {
        try {
            if (!audio || audio.state === 'closed') { audio = newAudio(); applySoundOut(); }
            audioWake();
            return audio;
        } catch (e) { return null; }
    }
    // the speakers or headset picked in the settings ('' = Windows' default device)
    function applySoundOut(force) {
        const a = audio, host = audioHost();
        if (!a || typeof a.setSinkId !== 'function') return;
        const want = CFG.soundOut || '';
        if (!force && host.__chAudioSink === want) return;
        host.__chAudioSink = want;
        a.setSinkId(want).catch(() => { host.__chAudioSink = ''; a.setSinkId('').catch(() => {}); });
    }
    async function soundOutputs() {
        try {
            const all = await audioHost().navigator.mediaDevices.enumerateDevices();
            return all.filter(d => d.kind === 'audiooutput' && d.deviceId && d.deviceId !== 'default' && d.deviceId !== 'communications');
        } catch (e) { return []; }
    }
    // any key, click or scroll wakes the sound up if Windows or Steam paused it
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(t => window.addEventListener(t, audioWake, true));
    setInterval(() => { if (CFG.sound) audioWake(); }, 3000);
    // a headset plugged in or out: the picked device again once it is back, Windows' default meanwhile
    try {
        audioHost().navigator.mediaDevices.addEventListener('devicechange', async () => {
            if (!CFG.soundOut || !audio || typeof audio.setSinkId !== 'function') return;
            const there = (await soundOutputs()).some(d => d.deviceId === CFG.soundOut);
            if (there) applySoundOut(true);
            else { audioHost().__chAudioSink = ''; audio.setSinkId('').catch(() => {}); }
        });
    } catch (e) { /* ignore */ }
    function blip(freq, dur, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        const o = a.createOscillator(), g = a.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, a.currentTime);
        o.frequency.exponentialRampToValueAtTime(freq * 1.25, a.currentTime + dur);
        g.gain.setValueAtTime(Math.max(0.0001, vol(v)), a.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
        o.connect(g).connect(a.destination);
        o.start();
        o.stop(a.currentTime + dur + 0.02);
    }
    const sMove = () => navSound('move');
    const sSelect = () => navSound('select');
    const sBack = () => navSound('back');

    function padChord(freqs, attack, hold, release, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        const t = a.currentTime;
        const peak = Math.max(0.0002, vol(v));
        const master = a.createGain();
        master.gain.setValueAtTime(0.0001, t);
        master.gain.exponentialRampToValueAtTime(peak, t + attack);
        master.gain.setValueAtTime(peak, t + attack + hold);
        master.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
        const lp = a.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(600, t);
        lp.frequency.exponentialRampToValueAtTime(4200, t + attack + hold);
        master.connect(lp).connect(a.destination);
        freqs.forEach((f, i) => {
            ['sine', 'triangle'].forEach((type, j) => {
                const o = a.createOscillator();
                o.type = type;
                o.frequency.value = f * (j ? 1.003 : 1);
                const g = a.createGain();
                g.gain.value = (j ? 0.35 : 0.6) / freqs.length;
                o.connect(g).connect(master);
                o.start(t + i * 0.06);
                o.stop(t + attack + hold + release + 0.1);
            });
        });
    }
    function bells(notes, gap, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        notes.forEach((f, i) => {
            const t = a.currentTime + i * gap;
            const o = a.createOscillator(), g = a.createGain();
            o.type = 'sine';
            o.frequency.value = f;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol(v)), t + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
            o.connect(g).connect(a.destination);
            o.start(t);
            o.stop(t + 1.5);
        });
    }
    function whoosh(dur, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        const len = Math.floor(a.sampleRate * dur);
        const buf = a.createBuffer(1, len, a.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        const src = a.createBufferSource();
        src.buffer = buf;
        const bp = a.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.value = 0.8;
        const t = a.currentTime;
        bp.frequency.setValueAtTime(300, t);
        bp.frequency.exponentialRampToValueAtTime(5000, t + dur);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol(v)), t + dur * 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(bp).connect(g).connect(a.destination);
        src.start(t);
    }

    // ---------- Game state: the same rules as Steam's own Play button ----------
    // Steam's display_status -> what its big button does:
    //  8 syncing, 11 ready, 34/35 cloud -> Play   ·  1 launching, 4 running
    //  7 downloading, 6 updating -> Pause         ·  22/18 paused, 38/39 failed -> Resume
    //  23/24 queued / not finished -> Download    ·  19/20 update waiting / needed -> Update
    //  3 installing, 5 checking, 2 uninstalling -> busy  ·  9 -> Install  ·  10 -> Pre-load
    const ST_PLAY = { 8: 1, 11: 1, 34: 1, 35: 1 };
    const ST_RUN = { 1: 1, 4: 1, 36: 1 };
    const ST_PART = { 2: 1, 3: 1, 5: 1, 6: 1, 7: 1, 16: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1, 23: 1, 24: 1, 25: 1, 38: 1, 39: 1 };
    const PCT_DS = { 3: 1, 5: 1, 6: 1, 7: 1, 18: 1, 22: 1, 23: 1, 24: 1, 38: 1, 39: 1 };
    function stateOf(a) {
        if (!a) return 'none';
        const ds = Number(a.display_status) || 0;
        if (!ds) return a.installed ? 'ready' : 'none';           // no state from Steam: trust "installed"
        if (ST_PLAY[ds] || (ds === 28 && a.installed)) return 'ready';
        if (ST_RUN[ds]) return 'running';
        if (ST_PART[ds]) return 'partial';
        return a.installed ? 'partial' : 'none';                  // on disk, but Steam won't start it right now
    }
    const rankOf = st => (st === 'ready' || st === 'running') ? 0 : st === 'partial' ? 1 : 2;
    const GROUP_NAMES = [$t('جاهزة للعب'), $t('تحميل ما كمل'), $t('غير مثبّتة')];
    function appOv(appid) { try { return opener().appStore.GetAppOverviewByAppID(Number(appid)); } catch (e) { return null; } }
    function liveState(appid) { const a = appOv(appid); return a ? stateOf(a) : null; }
    function dlAllPaused() { try { const ov = opener().downloadsStore.LocalDownloadOverview; return !!(ov && ov.paused); } catch (e) { return false; } }
    // the same percent as the theme's download page (Steam's downloads page), else Steam's library percent
    function shownPct(appid, lib) {
        try { const p = window.__chDownloads && window.__chDownloads.pct && window.__chDownloads.pct(appid); if (p != null) return p; } catch (e) { /* ignore */ }
        return lib;
    }
    function dlClient() { try { return opener().downloadsStore.CurrentViewingRemoteClientID || '0'; } catch (e) { return '0'; } }
    // the state in words, for the info panel
    function gsLabel(g) {
        if (g.state === 'ready') return $t('جاهزة للعب ✔');
        if (g.state === 'running') return g.ds === 1 ? $t('جاري التشغيل…') : $t('شغّالة الحين ●');
        if (g.state === 'none') return $t('غير مثبّتة');
        const pct = PCT_DS[g.ds] && g.pct > 0 && g.pct < 100 ? ' — ' + g.pct + '%' : '';
        const paused = S.dlPaused;
        switch (g.ds) {
            case 7: return (paused ? $t('التحميل موقّف') : $t('يتحمّل الحين')) + pct;
            case 6: return (paused ? $t('التحديث موقّف') : $t('يتحدّث الحين')) + pct;
            case 3: return $t('جاري التثبيت') + pct;
            case 5: return $t('جاري فحص الملفات') + pct;
            case 2: return $t('جاري إلغاء التثبيت');
            case 22: return $t('التحميل موقّف') + pct;
            case 18: return $t('التحديث موقّف') + pct;
            case 23: return (paused ? $t('التحميل موقّف') : $t('بالانتظار في التنزيلات')) + pct;
            case 24: return $t('التحميل ما كمل') + pct;
            case 19: return $t('فيه تحديث بالانتظار');
            case 20: return $t('تحتاج تحديث قبل اللعب');
            case 38: return $t('التحميل وقف بسبب خطأ') + pct;
            case 39: return $t('التحديث وقف بسبب خطأ');
            case 21: case 25: return $t('التنزيل معطّل لها');
            case 16: return $t('محمّلة مسبقًا — تنتظر الإصدار');
            default: return $t('ما تقدر تشغّلها الحين');
        }
    }
    // icon + percent on the game's tile
    function gsBadge(g) {
        const p = PCT_DS[g.ds] && g.pct > 0 && g.pct < 100 ? ' ' + g.pct + '%' : '';
        const paused = S.dlPaused;
        const icon = (g.ds === 22 || g.ds === 18 || (paused && (g.ds === 7 || g.ds === 6 || g.ds === 23))) ? '⏸' :
            g.ds === 23 || g.ds === 19 || g.ds === 16 ? '⏳' :
            g.ds === 38 || g.ds === 39 ? '⚠' :
            g.ds === 20 || g.ds === 6 ? '↻' :
            g.ds === 21 || g.ds === 25 ? '⛔' : '⬇';
        return icon + p;
    }

    // ---------- Data ----------
    function loadGames(force) {
        const o = opener();
        const cs = o && o.collectionStore;
        const apps = cs && cs.allGamesCollection && cs.allGamesCollection.allApps;
        if (!apps || !apps.length) return false;
        const live = a => appOv(a.appid) || a;   // the same source as refreshStates, so the two never disagree
        const sig = apps.length + ':' + apps.map(a => a.appid + '.' + rankOf(stateOf(live(a))) + a.rt_last_time_played).join(',');
        if (sig === S.sig && !force) return true;
        S.sig = sig;
        S.dlPaused = dlAllPaused();
        S.games = apps.map(a => ({
            appid: a.appid,
            gameid: a.m_gameid || String(a.appid),
            name: a.display_name || ('App ' + a.appid),
            installed: !!a.installed,
            state: stateOf(live(a)),
            ds: Number(live(a).display_status) || 0,
            pct: shownPct(a.appid, Number(live(a).status_percentage) || 0),
            lastPlayed: a.rt_last_time_played || 0,
            minutes: a.minutes_playtime_forever || 0,
            capsule: a.library_capsule_filename || '',
            sizeOnDisk: a.size_on_disk || 0,
            raw: a,
        // Ready to play first, then unfinished downloads, then the rest; each part by last played, then name.
        })).sort((x, y) => (rankOf(x.state) - rankOf(y.state)) || (y.lastPlayed - x.lastPlayed) || x.name.localeCompare(y.name));
        applyFilter(true);
        return true;
    }

    function applyFilter(keepGame) {
        const current = S.list[S.index] && S.list[S.index].appid;
        const all = S.games.filter(g => !(CFG.hideSpacewar && g.appid === 480));
        if (S.q) S.list = searchList(all);
        else S.list = all.filter(g => S.filter === 'installed' ? rankOf(g.state) < 2 :
            S.filter === 'recent' ? g.lastPlayed > 0 : true);
        if (root) root.classList.toggle('ch-searching', !!S.q);
        fillEmpty();
        const idx = keepGame ? S.list.findIndex(g => g.appid === current) : -1;
        S.index = idx >= 0 ? idx : 0;
        renderTiles(true);
        renderTabs();
        focusGame(true);
    }

    function customUrls(fn, g) {
        try {
            const as = opener().appStore;
            const ov = as.GetAppOverviewByAppID(g.appid);
            const r = as[fn] && as[fn](ov);
            return Array.isArray(r) ? r.filter(Boolean).map(u => u.startsWith('/') ? 'https://steamloopback.host' + u : u) : [];
        } catch (e) { return []; }
    }
    function portraitUrls(g) {
        const urls = customUrls('GetCustomVerticalCapsuleURLs', g);
        if (g.capsule) urls.push(LOCAL + g.appid + '/' + g.capsule);
        urls.push(CDN + g.appid + '/library_600x900.jpg');
        return urls;
    }
    // Library art (logo, hero) now lives in hashed folders; the old flat
    // addresses (.../apps/<id>/logo.png) answer with a blank grey picture.
    // So Steam is asked for the game's details first and the addresses it
    // reports are used.
    function ensureDetails(appid) {
        return new Promise(resolve => {
            const id = Number(appid);
            let ds = null;
            try { ds = opener().appDetailsStore; } catch (e) { /* not ready */ }
            if (!id || !ds || !ds.GetAppDetails || !ds.RegisterForAppData) return resolve();
            try { if (ds.GetAppDetails(id)) return resolve(); } catch (e) { return resolve(); }
            let handle = null;
            const started = Date.now();
            const finish = () => {
                try { if (handle && handle.unregister) handle.unregister(); } catch (e) { /* ignore */ }
                resolve();
            };
            try { handle = ds.RegisterForAppData(id, () => {}); } catch (e) { return resolve(); }
            const poll = () => {
                let ok = false;
                try { ok = !!ds.GetAppDetails(id); } catch (e) { ok = true; }
                if (ok || Date.now() - started > 2000) finish(); else setTimeout(poll, 100);
            };
            poll();
        });
    }
    function libraryAssets(appid) {
        const r = { logo: [], hero: [], known: false };
        try {
            const id = Number(appid);
            const ds = opener().appDetailsStore;
            const d = ds && ds.GetAppDetails(id);
            if (!d) return r;
            r.known = true;
            try {
                const l = ds.GetLogoImagesForAppId(id);
                if (l && Array.isArray(l.rgLogoImages)) r.logo.push(...l.rgLogoImages.filter(Boolean));
            } catch (e) { /* ignore */ }
            const a = d.libraryAssets || {};
            if (a.strLogoImage) r.logo.push(LOCAL + id + '/' + a.strLogoImage, CDN + id + '/' + a.strLogoImage);
            if (a.strHeroImage) r.hero.push(LOCAL + id + '/' + a.strHeroImage, CDN + id + '/' + a.strHeroImage);
        } catch (e) { /* ignore */ }
        return r;
    }
    function heroUrls(g) {
        const urls = customUrls('GetCustomHeroImageURLs', g);
        const la = libraryAssets(g.appid);
        urls.push(...la.hero);
        if (!la.known) urls.push(CDN + g.appid + '/library_hero.jpg');
        if (g.raw.header_filename) urls.push(LOCAL + g.appid + '/' + g.raw.header_filename);
        urls.push(...portraitUrls(g));
        return urls;
    }
    // no guessed flat address here: when Steam reports no logo, the name is shown instead
    function logoUrls(g) {
        return customUrls('GetCustomLogoImageURLs', g).concat(libraryAssets(g.appid).logo);
    }
    function logoFor(g) { return ensureDetails(g.appid).then(() => firstWorking(logoUrls(g))); }
    function heroFor(g) { return ensureDetails(g.appid).then(() => firstWorking(heroUrls(g))); }
    const urlCache = {};
    function firstWorking(urls) {
        const key = urls.join('|');
        if (key in urlCache) return Promise.resolve(urlCache[key]);
        return new Promise(resolve => {
            let i = 0;
            const next = () => {
                if (i >= urls.length) { urlCache[key] = null; return resolve(null); }
                const u = urls[i++];
                const img = new Image();
                img.onload = () => { urlCache[key] = u; resolve(u); };
                img.onerror = next;
                img.src = u;
            };
            next();
        });
    }

    // ---------- Look (colours, tile size, clock, profile) ----------
    const hexToRgb = h => {
        const m = /^#?([0-9a-f]{6})$/i.exec(h || '');
        if (!m) return null;
        const n = parseInt(m[1], 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const shade = (c, k) => c.map(v => Math.max(0, Math.min(255, Math.round(v * k))));
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const rgbStr = c => c.join(', ');
    // All theme colours come from three picks; the shades are derived so any
    // colour gives a matching dark/mid/light set. CSS reads them as variables.
    function themeVars() {
        const bg = hexToRgb(CFG.colorBg) || hexToRgb(DEFAULTS.colorBg);
        const glow = hexToRgb(CFG.colorGlow) || hexToRgb(DEFAULTS.colorGlow);
        // Lighter shades are capped, so a light background does not turn white.
        const top = Math.max(1, ...bg);
        return {
            '--ch-accent': hexToRgb(CFG.colorAccent) ? CFG.colorAccent : DEFAULTS.colorAccent,
            '--ch-glow': rgbStr(glow),
            '--chx-star': rgbStr(mix(glow, [255, 255, 255], 0.55)),
            '--chx-base': rgbStr(shade(bg, 0.25)),
            '--chx-deep': rgbStr(shade(bg, 0.45)),
            '--chx-mid': rgbStr(bg),
            '--chx-soft': rgbStr(shade(bg, Math.max(1, Math.min(1.3, 150 / top)))),
            '--chx-light': rgbStr(shade(bg, Math.max(1, Math.min(2.2, 175 / top)))),
        };
    }
    window.__chVars = themeVars;      // the other Steam windows use them too
    function applyLook() {
        try { if (window.__chWindows) window.__chWindows.look(); } catch (e) { /* not started yet */ }
        if (!root) return;
        const sz = SIZES[CFG.tileSize] || SIZES.medium;
        const vars = themeVars();
        [root, document.documentElement].forEach(t => {
            Object.keys(vars).forEach(k => t.style.setProperty(k, vars[k]));
        });
        root.style.setProperty('--ch-tile-w', sz[0] + 'px');
        root.style.setProperty('--ch-tile-h', sz[1] + 'px');
        root.style.setProperty('--ch-tile-focus-w', sz[2] + 'px');
        root.style.setProperty('--ch-tile-focus-h', sz[3] + 'px');
        root.style.setProperty('--ch-grid-min', Math.round(sz[0] * 1.14) + 'px');
        root.classList.toggle('ch-no-clock', !CFG.showClock);
        root.classList.toggle('ch-no-profile', !CFG.showProfile);
    }

    // ---------- DOM ----------
    let root, row, grid, heroes, focusName, info, logoImg, titleEl, metaEl, actionsEl, tabsEl, countEl, clockEl, toastEl, returnBtn, returnSetBtn, emptyEl, viewBtn, muteBtn, profileChip, searchEl, searchInput;

    function build() {
        root = own(el('div')); root.id = 'ch-root'; root.className = 'ch-hidden';
        root.tabIndex = -1;   // can hold keyboard focus
        heroes = [el('div', 'ch-hero'), el('div', 'ch-hero')];
        heroes.forEach(h => root.appendChild(h));
        root.appendChild(el('div', 'ch-shade'));
        root.appendChild(el('div', 'ch-stars'));   // drifting stars & particles behind everything

        const top = el('div', 'ch-top');
        profileChip = el('div', 'ch-profile');
        profileChip.title = $t('ملفك الشخصي');
        profileChip.onclick = () => { sSelect(); steamUrl('steam://url/SteamIDMyProfile'); };
        top.appendChild(profileChip);
        tabsEl = el('div', 'ch-tabs');
        top.appendChild(tabsEl);
        top.appendChild(buildSearch());
        top.appendChild(el('div', 'ch-spacer'));
        countEl = el('div', 'ch-count');
        top.appendChild(countEl);
        viewBtn = iconBtn('', () => toggleView());
        top.appendChild(viewBtn);
        muteBtn = iconBtn('', () => toggleMute(), $t('الصوت (M)'));
        top.appendChild(muteBtn);
        top.appendChild(iconBtn('⌂', () => (S.zone === 'cc' ? ccClose() : ccOpen()), $t('مركز التحكم (C)')));
        // the theme's settings: a labelled button, easy to spot (it glows until you open it once)
        const setBtn = el('div', 'ch-set-pill');
        setBtn.title = $t('إعدادات الثيم (S)');
        setBtn.appendChild(el('span', 'ch-set-gear', '⚙'));
        setBtn.appendChild(el('span', 'ch-set-txt', $t('الإعدادات')));
        setBtn.onclick = () => openSettings();
        try { if (!localStorage.getItem('consoleHome.setSeen')) setBtn.classList.add('ch-set-new'); } catch (e) { /* ignore */ }
        top.appendChild(setBtn);
        top.appendChild(iconBtn('☰', () => setMode('classic'), $t('مكتبة ستيم العادية (Esc)')));
        clockEl = el('div', 'ch-clock');
        top.appendChild(clockEl);
        root.appendChild(top);

        const wrap = el('div', 'ch-row-wrap');
        row = el('div', 'ch-row');
        wrap.appendChild(row);
        focusName = el('div', 'ch-focus-name');
        wrap.appendChild(focusName);
        root.appendChild(wrap);

        grid = el('div', 'ch-grid');
        root.appendChild(grid);

        info = el('div', 'ch-info');
        logoImg = el('img', 'ch-logo');
        titleEl = el('div', 'ch-title');
        metaEl = el('div', 'ch-meta');
        actionsEl = el('div', 'ch-actions');
        info.append(logoImg, titleEl, metaEl, actionsEl);
        root.appendChild(info);

        emptyEl = el('div', 'ch-empty', $t('ما فيه ألعاب هنا'));
        emptyEl.style.display = 'none';
        root.appendChild(emptyEl);

        root.appendChild(el('div', 'ch-hint', $t('الأسهم تنقّل  •  Enter تشغيل  •  F أو اكتب اسم اللعبة للبحث  •  V العرض  •  T الكؤوس  •  C مركز التحكم  •  S الإعدادات  •  Esc المكتبة العادية')));
        toastEl = el('div', 'ch-toast');
        root.appendChild(toastEl);

        returnBtn = own(el('div', 'ch-hidden', $t('🎮 الواجهة')));
        returnBtn.id = 'ch-return';
        returnBtn.onclick = () => setMode('console');
        // in Steam's normal library too: straight to the theme's settings
        returnSetBtn = own(el('div', 'ch-hidden', $t('⚙  إعدادات الثيم')));
        returnSetBtn.id = 'ch-return-set';
        returnSetBtn.onclick = () => { setMode('console'); setTimeout(openSettings, 350); };

        document.body.appendChild(root);
        document.body.appendChild(returnBtn);
        document.body.appendChild(returnSetBtn);
        buildCC();
        applyViewClass();
        updateMuteBtn();
        applyLook();
    }
    function iconBtn(text, onClick, title) {
        const b = el('div', 'ch-icon-btn', text);
        if (title) b.title = title;
        b.onclick = onClick;
        return b;
    }

    function applyViewClass() {
        root.classList.toggle('ch-view-grid', CFG.view === 'grid');
        root.classList.toggle('ch-view-row', CFG.view !== 'grid');
        viewBtn.textContent = CFG.view === 'grid' ? '▭' : '▦';
        viewBtn.title = CFG.view === 'grid' ? $t('عرض الصف (V)') : $t('عرض كل الألعاب (V)');
    }
    function updateMuteBtn() { muteBtn.textContent = CFG.sound ? '🔊' : '🔇'; }

    function renderTabs() {
        tabsEl.textContent = '';
        FILTERS.forEach(f => {
            const t = el('div', 'ch-tab' + (f.id === S.filter ? ' ch-active' : ''), f.label);
            t.onclick = () => { if (S.q) { S.filter = f.id; closeSearch(); return; } if (S.filter !== f.id) { S.filter = f.id; sMove(); applyFilter(true); } };
            tabsEl.appendChild(t);
        });
        countEl.textContent = S.q ? ($t('النتائج: ') + S.list.length + (S.qAlt ? '  •  «' + S.qAlt + '»' : '')) : $t.n(S.list.length, 'game');
    }

    function makeTile(g, i) {
        const rk = rankOf(g.state);
        const t = el('div', 'ch-tile' + (rk === 2 ? ' ch-uninstalled' : rk === 1 ? ' ch-partial' : ''));
        t.dataset.i = i;
        t.dataset.appid = g.appid;
        const art = el('div', 'ch-art');
        const fb = el('div', 'ch-fallback', g.name);
        art.appendChild(fb);
        const img = el('img');
        img.loading = 'lazy';
        img.alt = '';
        const urls = portraitUrls(g);
        let k = 0;
        img.onerror = () => { k++; if (k < urls.length) img.src = urls[k]; else img.remove(); };
        img.onload = () => { fb.remove(); img.classList.add('ch-loaded'); };
        img.src = urls[0];
        art.appendChild(img);
        art.appendChild(rk === 0 ? el('div', 'ch-badge' + (g.state === 'running' ? ' ch-running' : '')) :
            rk === 1 ? el('div', 'ch-pbadge', gsBadge(g)) : el('div', 'ch-dl', '⬇'));
        t.appendChild(art);
        t.appendChild(el('div', 'ch-tile-label', g.name));
        t.onclick = () => {
            if (S.index === i && S.zone === 'tiles') play();
            else { S.zone = 'tiles'; S.index = i; sMove(); focusGame(); }
        };
        t.ondblclick = () => { S.index = i; play(); };
        return t;
    }

    // animate = play the staggered entrance (view change, filter change, first show)
    function renderTiles(animate) {
        row.textContent = '';
        grid.textContent = '';
        emptyEl.style.display = S.list.length ? 'none' : '';
        const target = CFG.view === 'grid' ? grid : row;
        const frag = document.createDocumentFragment();
        // Games come in groups (see loadGames): ready to play, unfinished downloads, not installed.
        // Grid: a heading for each group. Row: a divider before each new group.
        const starts = groupStarts();
        S.list.forEach((g, i) => {
            if (i in starts && CFG.view === 'grid') {
                const rk = starts[i];
                frag.appendChild(secHeader(GROUP_NAMES[rk], S.list.filter(x => rankOf(x.state) === rk).length));
            }
            const t = makeTile(g, i);
            if (CFG.view !== 'grid' && i > 0 && i in starts) t.classList.add('ch-sep-start');
            if (animate) {
                t.classList.add('ch-enter');
                t.style.animationDelay = Math.min(i, 24) * 22 + 'ms';
            }
            frag.appendChild(t);
        });
        target.appendChild(frag);
    }
    // index -> group, where each group starts
    function groupStarts() {
        const s = {};
        let last = -1;
        S.list.forEach((g, i) => { const r = rankOf(g.state); if (r !== last) { s[i] = r; last = r; } });
        return s;
    }
    function sepsBefore(idx) { let n = 0; for (const k in groupStarts()) if (+k > 0 && +k <= idx) n++; return n; }
    // keep each tile's badge and the info panel in step with Steam (no redraw unless a game changes group)
    function paintTile(g) {
        const t = (CFG.view === 'grid' ? grid : row).querySelector('.ch-tile[data-appid="' + g.appid + '"]');
        const b = t && t.querySelector('.ch-pbadge');
        if (b) b.textContent = gsBadge(g);
    }
    function refreshStates() {
        if (!S.games || !S.games.length) return;
        const cur = S.list[S.index];
        const paused = dlAllPaused();
        const pausedChanged = paused !== S.dlPaused;
        S.dlPaused = paused;
        let regroup = false, mine = false;
        S.games.forEach(g => {
            const a = appOv(g.appid);
            if (!a) return;
            const ds = Number(a.display_status) || 0, pct = shownPct(g.appid, Number(a.status_percentage) || 0), st = stateOf(a);
            if (ds === g.ds && pct === g.pct && st === g.state && !(pausedChanged && st === 'partial')) return;
            if (rankOf(st) !== rankOf(g.state)) regroup = true;
            g.ds = ds; g.pct = pct; g.state = st; g.installed = !!a.installed;
            if (cur && cur.appid === g.appid) mine = true;
            paintTile(g);
        });
        if (regroup) { loadGames(true); return; }
        if (mine && cur) {
            const b = metaEl.querySelector('.ch-meta-state b');
            if (b) b.textContent = gsLabel(cur);
            metaEl.querySelectorAll('.ch-meta-state').forEach(n => { n.className = 'ch-meta-state ch-st-' + cur.state; });
            if (primaryFor(cur).label !== S.primaryLabel) renderActions();
        }
    }
    function secHeader(label, n) {
        const h = el('div', 'ch-sec');
        h.appendChild(el('span', 'ch-sec-title', label));
        h.appendChild(el('span', 'ch-sec-count', String(n)));
        return h;
    }
    function replayEntrance() {
        const tiles = tilesEl();
        for (let i = 0; i < tiles.length; i++) {
            const t = tiles[i];
            t.classList.remove('ch-enter');
            void t.offsetWidth;
            t.style.animationDelay = Math.min(i, 24) * 22 + 'ms';
            t.classList.add('ch-enter');
        }
    }
    const rtl = () => $t.dir === 'rtl';                                 // the theme reads right to left
    const steamRtl = () => document.documentElement.dir === 'rtl';      // Steam does (Steam in Arabic)
    function tilesEl() { return (CFG.view === 'grid' ? grid : row).querySelectorAll('.ch-tile'); }

    function fmtHours(min) {
        if (!min) return $t('ما لعبتها');
        const h = min / 60;
        return h < 1 ? $t.n(min, 'min') : $t.n(h < 10 ? +h.toFixed(1) : Math.round(h), 'hour');
    }
    function fmtDate(ts) {
        if (!ts) return '—';
        const d = new Date(ts * 1000);
        const days = Math.floor((Date.now() - d) / 86400000);
        if (days <= 0) return $t('اليوم');
        if (days === 1) return $t('أمس');
        if (days < 30) return $t.ago($t.n(days, 'day'));
        return $t.date(d);
    }

    let focusToken = 0;
    function focusGame(instant) {
        const tiles = tilesEl();
        for (let i = 0; i < tiles.length; i++) tiles[i].classList.toggle('ch-focus', i === S.index && S.zone === 'tiles');
        const g = S.list[S.index];
        if (!g) { titleEl.textContent = ''; metaEl.textContent = ''; actionsEl.textContent = ''; logoImg.style.display = 'none'; focusName.textContent = ''; return; }

        if (CFG.view !== 'grid') {
            const cs = getComputedStyle(root);
            const w = parseFloat(cs.getPropertyValue('--ch-tile-w')) || 132;
            const gap = parseFloat(cs.getPropertyValue('--ch-gap')) || 14;
            const sep = parseFloat(cs.getPropertyValue('--ch-sep')) || 0;
            // left edge of the selected tile (+ the dividers between groups before it)
            const left = S.index * (w + gap) + sepsBefore(S.index) * sep;
            const shift = S.index > 0 ? left - (w + gap) : 0;
            row.style.transition = instant ? 'none' : '';
            row.style.transform = 'translateX(' + (rtl() ? shift : -shift) + 'px)';
            focusName.style.insetInlineStart = (40 + Math.min(S.index, 1) * (w + gap)) + 'px';
        } else if (tiles[S.index]) {
            tiles[S.index].scrollIntoView({ block: 'nearest', behavior: instant ? 'auto' : 'smooth' });
        }

        const token = ++focusToken;
        const fillInfo = () => {
            if (token !== focusToken) return;
            markName(focusName, g.name);
            markName(titleEl, g.name);
            metaEl.textContent = '';
            const add = (label, value) => { const s = el('span'); s.append(label + ' '); s.appendChild(el('b', null, value)); metaEl.appendChild(s); };
            add('🕹️', fmtHours(g.minutes));
            add($t('آخر مرة:'), fmtDate(g.lastPlayed));
            add('', gsLabel(g));
            metaEl.lastChild.className = 'ch-meta-state ch-st-' + g.state;
            if (g.installed && g.sizeOnDisk >= 53687091) add($t('الحجم:'), (g.sizeOnDisk / 1073741824).toFixed(1) + ' GB');
            renderActions();
            logoImg.style.display = 'none';
            titleEl.style.display = '';
            if (CFG.view !== 'grid') {
                logoFor(g).then(u => {
                    if (token !== focusToken || !u) return;
                    logoImg.src = u;
                    logoImg.style.display = '';
                    titleEl.style.display = 'none';
                });
            }
            info.classList.remove('ch-swap');
            void info.offsetWidth;
            info.classList.add('ch-swap');
        };
        // Info panel cross-fades: quick fade out, swap text, fade in.
        if (instant) fillInfo();
        else { info.classList.add('ch-fade'); setTimeout(() => { info.classList.remove('ch-fade'); fillInfo(); }, 110); }

        clearTimeout(focusGame.t);
        focusGame.t = setTimeout(() => {
            heroFor(g).then(u => {
                if (token !== focusToken || !u) return;
                const next = heroes[1 - S.heroLayer], cur = heroes[S.heroLayer];
                next.style.backgroundImage = 'url("' + u + '")';
                next.classList.add('ch-on');
                cur.classList.remove('ch-on');
                S.heroLayer = 1 - S.heroLayer;
            });
        }, instant ? 0 : 140);
    }

    // the big button: what Steam's own button does for this game's state
    function primaryFor(g) {
        if (g.state === 'ready') return { label: $t('▶  تشغيل'), run: () => launchGame(g) };
        if (g.state === 'running') return { label: $t('●  اللعبة شغّالة'), run: () => { sSelect(); npShow(g.appid); } };
        if (g.state === 'none') return { label: g.ds === 10 ? $t('⬇  تحميل مسبق') : $t('⬇  تثبيت'), run: () => installGame(g) };
        switch (g.ds) {
            case 7: case 6: return S.dlPaused ? { label: $t('▶  كمّل التحميل'), run: () => resumeDl(g) } : { label: $t('⏸  وقّف التحميل'), run: () => pauseDl(g) };
            case 22: case 18: case 23: case 24: return { label: $t('▶  كمّل التحميل'), run: () => resumeDl(g) };
            case 38: case 39: return { label: $t('↻  حاول مرة ثانية'), run: () => resumeDl(g) };
            case 19: case 20: return { label: $t('↻  حدّثها'), run: () => resumeDl(g) };
            case 3: case 5: return { label: $t('⬇  شوف التنزيل'), run: () => openDl(g) };
            default: return { label: $t('صفحة اللعبة'), run: details };   // nothing to start from here (Steam has no button either)
        }
    }
    function actionsFor(g) {
        const p = primaryFor(g);
        const list = [{ label: p.label, primary: true, run: p.run }];
        if (p.run !== details) list.push({ label: $t('صفحة اللعبة'), run: details });
        list.push({ label: $t('المتجر'), run: store }, { label: $t('🏆 الكؤوس'), run: () => openGameTrophies(g.appid) });
        return list;
    }
    function renderActions() {
        const g = S.list[S.index];
        actionsEl.textContent = '';
        S.primaryLabel = '';
        if (!g) return;
        S.primaryLabel = primaryFor(g).label;
        actionsFor(g).forEach((a, i) => {
            const b = el('div', 'ch-btn' + (a.primary ? ' ch-primary' : '') + (S.zone === 'actions' && S.action === i ? ' ch-focus' : ''), a.label);
            b.onclick = () => { S.zone = 'actions'; S.action = i; a.run(); };
            actionsEl.appendChild(b);
        });
    }

    // ---------- Actions ----------
    // sizes and scales only, no names or texts: to find out why something is too large on a friend's screen
    function screenNumbers() {
        const get = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { return {}; } };
        return JSON.stringify({ v: window.__chUpdate ? window.__chUpdate.running : '', steam: [innerWidth, innerHeight, devicePixelRatio, screen.width, screen.height], list: CFG.friendsSize, fit: get('consoleHome.frFit'), room: get('consoleHome.room'), games: get('consoleHome.screens') });
    }
    function toast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('ch-show');
        clearTimeout(toast.t);
        toast.t = setTimeout(() => toastEl.classList.remove('ch-show'), 1800);
    }
    function steamUrl(url) {
        try { opener().SteamClient.URL.ExecuteSteamURL(url); return true; } catch (e) { return false; }
    }
    // Enter / click on a game: its big button
    function play() {
        const g = S.list[S.index];
        if (g) primaryFor(g).run();
    }
    function launchGame(g) {
        sSelect();
        const id = String(g.appid);
        if (launchWait && !launchWait.ok) { toast(launchWait.appid === id ? $t('اللعبة قاعد تشتغل… لحظات') : $t('فيه لعبة ثانية قاعد تشتغل… لحظات')); return; }
        if (Object.values(launchActs).includes(id) || (recentLaunch[id] && Date.now() - recentLaunch[id] < 15000 && !npRunning().some(a => String(a.appid) === id))) {
            toast($t('اللعبة قاعد تشتغل… لحظات')); return;
        }
        const st = liveState(g.appid);
        if (st && st !== 'ready') {   // changed since the list was drawn: never start a game Steam can't run
            refreshStates();
            toast(st === 'running' ? $t('اللعبة شغّالة') : $t('مو جاهزة للتشغيل: ') + gsLabel(g));
            return;
        }
        launchFx(g.appid);
        try { opener().SteamClient.Apps.RunGame(g.gameid, '', -1, 100); }
        catch (e) { steamUrl('steam://rungameid/' + g.appid); }
    }
    function installGame(g) {
        sSelect();
        steamUrl('steam://install/' + g.appid);
        toast($t('جاري فتح التثبيت: ') + g.name);
    }
    function openDl(g, quiet) {
        if (!quiet) sSelect();
        try { if (window.__chDownloads && window.__chDownloads.open(g.appid)) return; } catch (e) { /* ignore */ }
        steamUrl('steam://open/downloads');
    }
    // the same calls as Steam's own Download / Resume / Update and Pause buttons
    function resumeDl(g) {
        sSelect();
        try {
            const D = opener().SteamClient.Downloads, client = dlClient();
            D.ResumeAppUpdate(g.appid, client);
            if (dlAllPaused()) D.EnableAllDownloads(true, client);   // the whole queue was paused: let it run again
        } catch (e) { steamUrl('steam://open/downloads'); return; }
        toast($t('⬇  رجع التحميل: ') + g.name);
        setTimeout(refreshStates, 800);
        setTimeout(() => openDl(g, true), 900);
    }
    function pauseDl(g) {
        sSelect();
        try { opener().SteamClient.Downloads.EnableAllDownloads(false, dlClient()); }
        catch (e) { steamUrl('steam://open/downloads'); return; }
        toast($t('⏸  وقّفت التحميل: ') + g.name);
        setTimeout(refreshStates, 800);
    }
    function details() {
        const g = S.list[S.index];
        if (!g) return;
        sSelect();
        S.zone = 'tiles';   // come back to the games, not the buttons
        steamUrl('steam://nav/games/details/' + g.appid);
    }
    function store() {
        const g = S.list[S.index];
        if (!g) return;
        sSelect();
        S.zone = 'tiles';
        steamUrl('steam://store/' + g.appid);
    }
    function toggleMute() {
        CFG.sound = !CFG.sound;
        saveSettings();
        updateMuteBtn();
        if (CFG.sound) sMove();
    }
    function toggleView() {
        CFG.view = CFG.view === 'grid' ? 'row' : 'grid';
        saveSettings();
        S.zone = 'tiles';
        sSelect();
        // Fade the whole content out, switch, fade back in with a staggered entrance.
        root.classList.add('ch-switching');
        setTimeout(() => {
            applyViewClass();
            renderTiles(true);
            focusGame(true);
            root.classList.remove('ch-switching');
        }, 180);
    }

    // ---------- Navigation ----------
    // Grid: the game in the next row up/down that sits closest under/over the
    // selected one (works across the section headings and short rows).
    // Returns -1 when there is no row in that direction.
    function gridStep(d) {
        const tiles = grid.querySelectorAll('.ch-tile');
        const cur = tiles[S.index];
        if (!cur) return -1;
        const cx = cur.offsetLeft + cur.offsetWidth / 2, cy = cur.offsetTop;
        let rowTop = null;
        for (let i = 0; i < tiles.length; i++) {
            const top = tiles[i].offsetTop;
            if (d > 0 ? top <= cy + 2 : top >= cy - 2) continue;
            if (rowTop === null || (d > 0 ? top < rowTop : top > rowTop)) rowTop = top;
        }
        if (rowTop === null) return -1;
        let best = -1, bestDx = Infinity;
        for (let i = 0; i < tiles.length; i++) {
            if (Math.abs(tiles[i].offsetTop - rowTop) > 2) continue;
            const dx = Math.abs(tiles[i].offsetLeft + tiles[i].offsetWidth / 2 - cx);
            if (dx < bestDx) { bestDx = dx; best = i; }
        }
        return best;
    }
    function setIndex(n) {
        n = Math.max(0, Math.min(S.list.length - 1, n));
        if (n !== S.index) { S.index = n; sMove(); focusGame(); }
    }
    function move(d) {
        if (S.zone === 'cc') {
            const n = Math.max(0, Math.min(CC_ITEMS.length - 1, ccIndex + d));
            if (n !== ccIndex) { ccIndex = n; sMove(); ccRender(); }
            return;
        }
        if (!S.list.length) return;
        if (S.zone === 'tiles') setIndex(S.index + d);
        else {
            const n = Math.max(0, Math.min(actionsFor(S.list[S.index]).length - 1, S.action + d));
            if (n !== S.action) { S.action = n; sMove(); renderActions(); }
        }
    }
    function vertical(d) {
        if (S.zone === 'cc') { if (d < 0) ccClose(); return; }
        if (!S.list.length) return;
        if (CFG.view === 'grid' && S.zone === 'tiles') {
            const n = gridStep(d);
            if (n >= 0) setIndex(n);
            else if (d > 0) { S.zone = 'actions'; S.action = 0; sMove(); focusGame(); }
            else if (searchOpen()) focusSearch();
            return;
        }
        if (d < 0 && S.zone === 'tiles' && searchOpen()) { focusSearch(); return; }
        if (d > 0 && S.zone === 'tiles') { S.zone = 'actions'; S.action = 0; sMove(); focusGame(); }
        else if (d < 0 && S.zone === 'actions') { S.zone = 'tiles'; sMove(); focusGame(); }
    }
    function confirm() {
        if (S.zone === 'cc') { ccRun(); return; }
        if (S.zone === 'tiles') play();
        else { const a = actionsFor(S.list[S.index])[S.action]; if (a) a.run(); }
    }
    function back() {
        if (S.zone === 'cc') { ccClose(); return; }
        if (S.zone === 'actions') { S.zone = 'tiles'; sBack(); focusGame(); }
        else { sBack(); setMode('classic'); }
    }
    function cycleFilter(d) {
        if (S.q) { closeSearch(); return; }
        const i = FILTERS.findIndex(f => f.id === S.filter);
        S.filter = FILTERS[(i + d + FILTERS.length) % FILTERS.length].id;
        sMove();
        applyFilter(true);
    }

    // ---------- Search ----------
    // Finds games by name across the whole library (the tab is ignored while searching), keeps the
    // groups (ready, unfinished, not installed) and puts the best match first in each.
    const MAG_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.3" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M15.4 15.4L20.5 20.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
    // Arabic keyboard keys -> the English letter on the same key, for a name typed with the wrong layout
    const AR_KEYS = { 'ض': 'q', 'ص': 'w', 'ث': 'e', 'ق': 'r', 'ف': 't', 'غ': 'y', 'ع': 'u', 'ه': 'i', 'خ': 'o', 'ح': 'p', 'ج': '[', 'د': ']',
        'ش': 'a', 'س': 's', 'ي': 'd', 'ب': 'f', 'ل': 'g', 'ا': 'h', 'أ': 'h', 'إ': 'h', 'آ': 'h', 'ت': 'j', 'ن': 'k', 'م': 'l', 'ك': ';', 'ط': "'",
        'ئ': 'z', 'ء': 'x', 'ؤ': 'c', 'ر': 'v', 'ى': 'n', 'ة': 'm', 'و': ',', 'ز': '.', 'ظ': '/', 'ذ': '`' };
    function normName(x) {
        return String(x || '').toLowerCase().normalize('NFKD')
            .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
            .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
            .replace(/[™®©:;'’‘`".,!?¡¿\-–—_()\[\]{}|\/\\&+*#~^<>=]/g, ' ')
            .replace(/\s+/g, ' ').trim();
    }
    function keysAsEnglish(q) {
        if (!/[\u0600-\u06ff]/.test(q) || /[a-z]/i.test(q)) return '';
        let o = '';
        for (const ch of q) o += AR_KEYS[ch] != null ? AR_KEYS[ch] : ch;
        return o;
    }
    function nameScore(g, q) {
        if (!q) return 0;
        if (!g._n) { g._n = normName(g.name); g._c = g._n.replace(/ /g, ''); g._i = g._n.split(' ').map(w => w[0] || '').join(''); }
        const qc = q.replace(/ /g, '');
        if (g._n === q) return 100;
        if (g._n.startsWith(q)) return 90;
        if ((' ' + g._n).includes(' ' + q)) return 80;
        if (g._n.includes(q)) return 60;
        if (qc.length > 1 && g._c.includes(qc)) return 50;
        if (qc.length > 1 && g._i.startsWith(qc)) return 45;   // gta -> Grand Theft Auto
        if (/^\d+$/.test(qc) && String(g.appid) === qc) return 40;
        return 0;
    }
    function searchList(all) {
        const q = normName(S.q);
        const alt = normName(keysAsEnglish(S.q));
        const hits = [];
        let byText = 0;
        all.forEach((g, i) => {
            const a = nameScore(g, q), b = alt ? nameScore(g, alt) - 1 : 0;
            if (a > 0) byText++;
            const sc = Math.max(a, b);
            if (sc > 0) hits.push({ g, sc, i });
        });
        S.qAlt = !byText && hits.length ? alt : '';
        hits.sort((x, y) => (rankOf(x.g.state) - rankOf(y.g.state)) || (y.sc - x.sc) || (x.i - y.i));
        return hits.map(h => h.g);
    }
    // the part of the name that matches, lit up
    function markName(node, name) {
        node.textContent = '';
        const q = (S.qAlt || S.q || '').trim();
        const i = q ? name.toLowerCase().indexOf(q.toLowerCase()) : -1;
        if (i < 0) { node.textContent = name; return; }
        node.append(name.slice(0, i), el('mark', 'ch-mark', name.slice(i, i + q.length)), name.slice(i + q.length));
    }
    function fillEmpty() {
        if (!emptyEl) return;
        emptyEl.textContent = '';
        if (!S.q) { emptyEl.textContent = $t('ما فيه ألعاب هنا'); return; }
        emptyEl.appendChild(el('div', 'ch-empty-title', $t('ما لقينا لعبة اسمها «{0}»', S.q)));
        const b = el('div', 'ch-empty-store', $t('🔎  دوّر عليها في متجر ستيم'));
        b.onclick = () => searchStore();
        emptyEl.appendChild(b);
        emptyEl.appendChild(el('div', 'ch-empty-sub', $t('Enter يفتح المتجر  •  Esc يلغي البحث')));
    }
    function searchStore() {
        if (!S.q) return;
        sSelect();
        steamUrl('steam://openurl/https://store.steampowered.com/search/?term=' + encodeURIComponent(S.q.trim()));
    }
    function buildSearch() {
        searchEl = el('div', 'ch-search');
        searchEl.title = $t('بحث (F)');
        const ico = el('div', 'ch-search-ico');
        ico.innerHTML = MAG_SVG;
        searchInput = el('input', 'ch-search-input');
        searchInput.type = 'text';
        searchInput.placeholder = $t('ابحث عن لعبة…');
        searchInput.spellcheck = false;
        searchInput.autocomplete = 'off';
        searchInput.dir = 'auto';
        const x = el('div', 'ch-search-x', '✕');
        x.title = $t('إلغاء البحث (Esc)');
        searchEl.append(ico, searchInput, x);
        searchEl.addEventListener('mousedown', e => {
            if (e.target === x || e.target === searchInput) return;
            e.preventDefault();
            if (!searchOpen()) openSearch(); else focusSearch();
        });
        x.addEventListener('mousedown', e => { e.preventDefault(); e.stopPropagation(); if (S.q) { typeSearch(''); focusSearch(); } else closeSearch(); });
        searchInput.addEventListener('input', () => typeSearch(searchInput.value, true));
        searchInput.addEventListener('keydown', e => {
            const k = e.key;
            if (k === 'Escape') { if (S.q) typeSearch(''); else closeSearch(); }
            else if (k === 'Enter') { if (S.list.length) leaveSearch(); else searchStore(); }
            else if (k === 'ArrowDown' || k === 'Tab') { if (S.list.length) leaveSearch(); }
            else return;
            e.preventDefault(); e.stopPropagation();
        });
        // clicked away with nothing typed: fold it back
        searchInput.addEventListener('blur', () => setTimeout(() => {
            if (!S.q && document.activeElement !== searchInput) { searchEl.classList.remove('ch-open'); fitTop(); }
        }, 150));
        return searchEl;
    }
    function searchOpen() { return !!(searchEl && searchEl.classList.contains('ch-open')); }
    function focusSearch() {
        if (!searchInput) return;
        searchEl.classList.add('ch-open');
        fitTop();
        searchInput.focus({ preventScroll: true });
        const n = searchInput.value.length;
        try { searchInput.setSelectionRange(n, n); } catch (e) { /* ignore */ }
        focusGame(true);
    }
    function openSearch(first) {
        if (!searchEl) return;
        if (S.zone === 'actions') S.zone = 'tiles';
        if (!searchOpen()) sMove();
        searchEl.classList.add('ch-open');
        if (first != null) typeSearch((S.q || '') + first);
        focusSearch();
    }
    // new text: show what matches, best match selected
    function typeSearch(text, fromBox) {
        if (!fromBox && searchInput) searchInput.value = text;
        if (text === S.q) return;
        S.q = text;
        S.zone = 'tiles';
        if (searchEl && text) searchEl.classList.add('ch-open');
        applyFilter(!text);
    }
    // from the box down to the games (the box keeps its text)
    function leaveSearch() {
        searchInput.blur();
        try { root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
        S.zone = 'tiles';
        S.index = 0;
        sMove();
        focusGame();
    }
    function closeSearch() {
        const had = !!S.q;
        S.q = ''; S.qAlt = '';
        if (searchInput) { searchInput.value = ''; if (document.activeElement === searchInput) searchInput.blur(); }
        if (searchEl) searchEl.classList.remove('ch-open');
        fitTop();
        try { root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
        sBack();
        if (had) applyFilter(true); else focusGame(true);
    }

    // shown: the console home is on screen. isActive: it is shown AND no Steam
    // dialog (install, change account, ...) is open on top of it.
    function shown() { return root && !root.classList.contains('ch-hidden'); }
    function modalOpen() { return !!document.querySelector('.ModalOverlayContent:is(.active,.KeQUqD1Sdrg-,._1Zkw8Hwe0PE-)'); }
    // A Steam menu drawn in this window (right-click a game): its keys (Esc, Enter, arrows), the wheel and
    // the pad belong to that menu – Esc must close it, not leave the home, and Enter must not start a game.
    function steamMenuOpen() { return !!document.querySelector('#popup_target :is(.contextMenuItem,.O19fZ13-A5w-,._76JQCA2LSJ0-)'); }
    // something of ours lies over the whole home (start screen, launching, running, downloads, download complete,
    // what's new, placing the notice): keys and pad are for it alone – Enter there must not start the game behind it
    function pageOpen() { return npOpen() || !!doneEl || !!document.querySelector('#ch-launch:not(.ch-out), #ch-boot, #ch-place, #ch-root:not(.ch-hidden) :is(#ch-dlscreen.ch-dls-show, .ch-whatsnew)'); }
    function isActive() { return shown() && !modalOpen() && !steamMenuOpen() && !trOpen() && !pageOpen() && !setupOpen(); }

    function settingsOpen() { return !!(settingsEl && settingsEl.classList.contains('ch-show')); }

    window.addEventListener('keydown', e => {
        if (pageOpen() || setupOpen()) return;      // these listen for themselves (also when they lie over the settings)
        if (settingsOpen()) {
            if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeSettings(); }
            return;
        }
        // Trophy room open: Esc / Backspace close it, the rest stays with it (scrolling).
        if (trOpen()) {
            if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); e.stopImmediatePropagation(); trClose(); }
            return;
        }
        // Account switcher carousel gets the arrows while it is open.
        if (sw && document.contains(sw.list)) {
            if (swKey(e)) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
            return;
        }
        // Any other Steam dialog: leave the keys to Steam (never launch a game behind a dialog).
        if (!isActive()) return;
        const t = e.target;
        // Only our own text boxes take typing; a stale focus left in Steam's hidden
        // library (search box, game list) must not block the console home.
        if (t && t.nodeType === 1 && root.contains(t) && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        const k = e.key;
        let handled = true;
        const printable = k.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey;
        const onGames = S.zone === 'tiles' || S.zone === 'actions';
        // Search: F, / or Ctrl+F open it; while it has text, typing (space too) keeps adding to it,
        // Backspace takes a letter off and Esc ends it.
        if (e.ctrlKey && !e.altKey && (k === 'f' || k === 'F' || k === 'ب')) openSearch();
        else if (S.q && onGames && printable) typeSearch(S.q + k);
        else if (S.q && onGames && k === 'Backspace') typeSearch(S.q.slice(0, -1));
        else if (searchOpen() && S.zone === 'tiles' && k === 'Escape') closeSearch();
        else if (onGames && (k === 'f' || k === 'F' || k === 'ب' || k === '/')) openSearch();
        else if (k === 'ArrowRight') move(rtl() ? -1 : 1);
        else if (k === 'ArrowLeft') move(rtl() ? 1 : -1);
        else if (k === 'ArrowDown') vertical(1);
        else if (k === 'ArrowUp') vertical(-1);
        else if (k === 'Enter' || k === ' ') confirm();
        else if (k === 'Escape' || k === 'Backspace') back();
        else if (k === 'Tab') cycleFilter(e.shiftKey ? -1 : 1);
        else if (k === 'Home') { S.zone = 'tiles'; setIndex(0); }
        else if (k === 'End') { S.zone = 'tiles'; setIndex(S.list.length - 1); }
        else if (k === 'v' || k === 'V' || k === 'ر') toggleView();
        else if (k === 'm' || k === 'M' || k === 'ة') toggleMute();
        else if (k === 'c' || k === 'C' || k === 'ؤ') (S.zone === 'cc' ? ccClose() : ccOpen());
        else if (k === 's' || k === 'S' || k === 'س') openSettings();
        else if (k === 't' || k === 'T' || k === 'ف') openTrophyRoom();
        // any other letter or number starts a search with it
        else if (onGames && printable && k !== ' ') openSearch(k);
        else handled = false;
        if (handled) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
    }, true);

    // Controller support (works when Steam passes the pad to the window).
    const padState = { last: null, repeatAt: {} };
    function pollPad() {
        requestAnimationFrame(pollPad);
        if (!document.hasFocus()) { padState.last = null; return; }
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        // Only pads with the standard layout: odd layouts report triggers as
        // "stick down" all the time and would push the selection by themselves.
        const p = [...pads].find(x => x && x.mapping === 'standard');
        if (!p) return;
        const ax = p.axes[0] || 0, ay = p.axes[1] || 0;
        const btn = i => !!(p.buttons[i] && p.buttons[i].pressed);
        const state = {
            left: btn(14) || ax < -0.6, right: btn(15) || ax > 0.6,
            up: btn(12) || ay < -0.6, down: btn(13) || ay > 0.6,
            a: btn(0), b: btn(1), y: btn(3), lb: btn(4), rb: btn(5), start: btn(9) || btn(16),
        };
        const page = pageOpen(), panel = !page && (settingsOpen() || trOpen()) && !modalOpen() && !steamMenuOpen();
        // A button still held down is not a new press: after coming back from a game, or when a page that
        // reads the pad itself (the setup, Steam's dialogs) has just closed.
        if (!padState.last || setupOpen() || !(page || panel || isActive())) { padState.last = state; return; }
        const now = performance.now();
        const fire = (name, fn, repeat) => {
            if (state[name] && !padState.last[name]) { fn(); padState.repeatAt[name] = now + 380; }
            else if (repeat && state[name] && now > (padState.repeatAt[name] || 0)) { fn(); padState.repeatAt[name] = now + 110; }
        };
        if (page) {      // these pages listen to keys: the pad presses them
            [['left', 'ArrowLeft'], ['right', 'ArrowRight'], ['up', 'ArrowUp'], ['down', 'ArrowDown'], ['a', 'Enter'], ['b', 'Escape']].forEach(([n, key]) =>
                fire(n, () => document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })), n !== 'a' && n !== 'b'));
            padState.last = state;
            return;
        }
        if (panel) {     // settings and trophies: scroll them, B closes them
            const box = (settingsOpen() ? settingsEl : trEl).querySelector('.ch-set-body, .ch-tr-body');
            fire('up', () => box && box.scrollBy({ top: -140, behavior: 'smooth' }), true);
            fire('down', () => box && box.scrollBy({ top: 140, behavior: 'smooth' }), true);
            fire('b', () => (settingsOpen() ? closeSettings() : trClose()));
            padState.last = state;
            return;
        }
        fire('left', () => move(rtl() ? 1 : -1), true);
        fire('right', () => move(rtl() ? -1 : 1), true);
        fire('up', () => vertical(-1), CFG.view === 'grid');
        fire('down', () => vertical(1), CFG.view === 'grid');
        fire('a', confirm);
        fire('b', back);
        fire('y', toggleView);
        fire('start', () => (S.zone === 'cc' ? ccClose() : ccOpen()));
        fire('lb', () => cycleFilter(-1));
        fire('rb', () => cycleFilter(1));
        padState.last = state;
    }

    // ---------- Emblem (built-in duck, or the picture chosen in settings) ----------
    const DUCK = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><linearGradient id="chg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9cc3ff"/></linearGradient></defs>' +
        '<circle class="ch-em-ring" cx="100" cy="100" r="88" fill="none" stroke="url(#chg)" stroke-width="5"/>' +
        '<path fill="url(#chg)" d="M78 62c16-14 42-10 50 10 4 10 2 20-4 28 14 2 30-4 40-14 4 30-18 58-56 60-30 2-52-14-54-36-1-14 8-24 20-28-6-8-6-14 4-20zM112 70a6 6 0 1 0 0.1 0z"/>' +
        '<path fill="#ffd34d" d="M128 76l22 4-20 10z"/>' +
        '</svg>';
    const RING = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle class="ch-em-ring" cx="100" cy="100" r="96" fill="none" stroke="#ffffff" stroke-width="5"/></svg>';
    // ---------- Account picture ----------
    // Steam's placeholder "?" picture, shown while the real one is loading.
    const DEFAULT_AVATAR = 'fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb';
    const AVATAR_KEY = 'consoleHome.avatars';
    function currentSteamId() { try { return opener().App.m_CurrentUser.strSteamID || ''; } catch (e) { return ''; } }
    // The real picture of the signed-in account, or '' while it is not loaded.
    function liveAvatar() {
        try {
            const p = opener().friendStore.m_FriendsUIFriendStore.m_self.m_persona;
            const hash = p && !p.m_bAvatarPending && p.m_strAvatarHash;
            if (hash && !/^0+$/.test(hash) && hash !== DEFAULT_AVATAR) return 'https://avatars.steamstatic.com/' + hash + '_full.jpg';
        } catch (e) { /* friends data not ready yet */ }
        const img = document.querySelector(':is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-) img[src*="avatars"]');
        if (img && img.src.indexOf(DEFAULT_AVATAR) < 0) return img.src.replace(/(_medium|_full)?\.jpg$/, '_full.jpg');
        return '';
    }
    // Remembered per account, so the boot screen can show it instantly next time.
    function cachedAvatar() {
        try { return (JSON.parse(readStore(AVATAR_KEY) || '{}'))[currentSteamId()] || ''; } catch (e) { return ''; }
    }
    function accountAvatar() {
        const u = liveAvatar();
        const id = currentSteamId();
        if (u && id) {
            try {
                const m = JSON.parse(readStore(AVATAR_KEY) || '{}');
                if (m[id] !== u) { m[id] = u; writeStore(AVATAR_KEY, JSON.stringify(m)); }
            } catch (e) { /* ignore */ }
        }
        return u;
    }
    function emblemInto(box) {
        box.textContent = '';
        let shown = null;
        const photo = src => {
            const img = el('img', 'ch-boot-photo');
            img.src = src;
            box.appendChild(img);
            const ring = el('div', 'ch-boot-ring');
            ring.innerHTML = RING;
            box.appendChild(ring);
            shown = img;
        };
        // the duck's shading follows the theme's glow colour
        const duck = () => DUCK.replace('#9cc3ff', 'rgb(' + themeVars()['--chx-star'] + ')');
        // 'video' only gets here when the clip could not play: show the user's own picture instead
        const pic = CFG.bootPicMode === 'custom' && CFG.bootImage ? 'custom' : 'account';
        const mode = CFG.bootImageMode === 'video' ? pic : CFG.bootImageMode;
        if (mode === 'custom' && CFG.bootImage) { photo(CFG.bootImage); return; }
        if (mode === 'account') {
            const live = accountAvatar();
            const first = live || cachedAvatar();
            if (first) photo(first); else box.innerHTML = duck();
            if (live) return;
            // Right after Steam starts the account data is still loading: keep
            // checking and swap in the real picture as soon as it arrives.
            let tries = 0;
            const wait = setInterval(() => {
                const a = accountAvatar();
                if (a || ++tries > 80 || !box.isConnected) {
                    clearInterval(wait);
                    if (!a || !box.isConnected) return;
                    if (shown) { if (shown.src !== a) shown.src = a; }
                    else { box.textContent = ''; photo(a); }
                }
            }, 100);
            return;
        }
        box.innerHTML = duck();
    }

    function videoBadge() {
        const f = document.createDocumentFragment();
        const w = el('div', 'ch-video-badge');
        w.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
        const ring = el('div', 'ch-boot-ring');
        ring.innerHTML = RING;
        f.append(w, ring);
        return f;
    }

    // ---------- Boot animation (once per Steam start) ----------
    let bootActive = false;
    function goHome() {
        try { opener().SteamUIStore.Navigate('/library/home'); }
        catch (e) { steamUrl('steam://nav/games'); }
    }
    // ---------- Boot screen: picture or logo clip ----------
    // Picture: the classic screen with the picture circle. Video: the same screen (theme
    // colours, particles, greeting) with the logo clip playing where the circle sits; the
    // clip's black background drops out with a screen blend (see .ch-boot-clip in console.css).
    // If the clip can't play, the picture is used instead.
    function showBoot() {
        if (CFG.bootImageMode === 'video') showBootClassic(loadBootClip());
        else { window.__chBootUsed = 'animation'; showBootClassic(null); }
    }
    function themeBase() {
        try {
            const u = [...document.querySelectorAll('script[src*="/v1/themes/"], link[href*="/v1/themes/"]')]
                .map(e => e.src || e.href).find(x => /\/console\.(js|css)([?#]|$)/.test(x));
            if (u) return u.replace(/[^/]*$/, '');
        } catch (e) { /* ignore */ }
        return 'https://millennium.host/v1/themes/' + encodeURIComponent('Console Home') + '/';
    }
    // Millennium serves theme files as text (a plain video arrives broken), so the clip
    // is kept as base64 text (bootlogo.webm.b64) and turned back into a video here.
    async function loadBootClip() {
        const base = themeBase();
        const info = window.__chBootInfo = { base, tried: [] };   // how the last intro went (for checking)
        const name = 'bootlogo.webm.b64', type = 'video/webm';
        try {
            if (!document.createElement('video').canPlayType(type)) { info.tried.push(name + ': cannot play'); return ''; }
            const r = await fetch(base + name, { cache: 'no-store' });
            if (!r.ok) { info.tried.push(name + ': ' + r.status); return ''; }
            const bin = atob((await r.text()).replace(/\s+/g, ''));
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            info.tried.push(name + ': ' + bytes.length + ' bytes');
            return bytes.length < 4096 ? '' : URL.createObjectURL(new Blob([bytes], { type }));
        } catch (e) { info.tried.push(name + ': ' + e.message); return ''; }
    }
    function showBootClassic(clip) {
        const boot = own(el('div')); boot.id = 'ch-boot';
        const canvas = el('canvas', 'ch-boot-canvas');
        boot.appendChild(canvas);
        const mark = el('div', 'ch-boot-mark');
        let video = null, clipUrl = '';
        if (clip) {
            // the logo clip plays where the picture circle sits, straight on the theme colours
            video = el('video', 'ch-boot-clip');
            video.playsInline = true;
            video.preload = 'auto';
            video.disablePictureInPicture = true;
            video.volume = Math.max(0, Math.min(1, (CFG.volume == null ? 70 : CFG.volume) / 100));
            video.muted = CFG.sound === false;
            boot.appendChild(video);
        } else emblemInto(mark);
        boot.appendChild(mark);
        const word = el('div', 'ch-boot-word', CFG.bootTitle || '');
        if (/[\u0590-\u08FF\uFB1D-\uFEFC]/.test(CFG.bootTitle || '')) word.classList.add('ch-rtl');   // Arabic: letters stay joined
        boot.appendChild(word);
        boot.appendChild(el('div', 'ch-boot-sub', !CFG.lang && CFG.bootSubtitle === DEFAULTS.bootSubtitle ? 'مرحبًا بك  ·  Welcome' : $t(CFG.bootSubtitle || '')));
        document.body.appendChild(boot);

        const c2 = canvas.getContext('2d');
        const starRgb = themeVars()['--chx-star'];   // particles follow the theme colours
        const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
        const parts = Array.from({ length: 140 }, () => ({
            x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + 0.4, a: Math.random() * 0.8 + 0.2,
            ring: 150 + Math.random() * 130, spin: (Math.random() < 0.5 ? -1 : 1) * (0.05 + Math.random() * 0.12),
        }));
        // With the logo clip the particles gather in a loose, slowly turning ring around it
        // instead of piling up in the middle (the logo is see-through, the pile would show).
        const cx = W / 2, cy = H / 2 - 40;
        const t0 = performance.now();
        let alive = true;
        const frame = now => {
            if (!alive) return;
            const p = Math.min(1, (now - t0) / 2600);
            const ease = 1 - Math.pow(1 - p, 3);
            c2.clearRect(0, 0, W, H);
            const secs = (now - t0) / 1000;
            parts.forEach(pt => {
                let tx, ty, alpha;
                if (clip) {
                    const ang = Math.atan2(pt.y - cy, pt.x - cx) + pt.spin * secs * ease;
                    const d0 = Math.hypot(pt.x - cx, pt.y - cy);
                    const d = d0 + (pt.ring - d0) * ease;
                    tx = cx + Math.cos(ang) * d;
                    ty = cy + Math.sin(ang) * d;
                    alpha = pt.a * (1 - p * 0.35);
                } else {
                    tx = W / 2 + (pt.x - W / 2) * (1 - ease * 0.92);
                    ty = H / 2 + (pt.y - H / 2) * (1 - ease * 0.92);
                    alpha = pt.a * (1 - p * 0.6);
                }
                c2.beginPath();
                c2.fillStyle = 'rgba(' + starRgb + ',' + alpha + ')';
                c2.arc(tx, ty, pt.r, 0, Math.PI * 2);
                c2.fill();
            });
            requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
        requestAnimationFrame(() => requestAnimationFrame(() => boot.classList.add('ch-go')));
        if (!clip) {   // the clip brings its own sound
            whoosh(1.6, 0.05);
            setTimeout(() => padChord([220, 277.18, 329.63, 440], 0.9, 1.2, 2.4, 0.09), 600);
            setTimeout(() => bells([880, 1108.73, 1318.51, 1760], 0.12, 0.05), 1500);
        }

        let finishTimer = 0;
        const finish = () => {
            if (!alive) return;
            alive = false;
            bootActive = false;
            clearTimeout(finishTimer);
            boot.classList.add('ch-out');
            window.removeEventListener('keydown', skip, true);
            if (video) {   // the clip's sound fades out with the screen
                const v = video, v0 = v.volume, f0 = performance.now();
                const fade = () => {
                    const p = Math.min(1, (performance.now() - f0) / 750);
                    v.volume = v0 * (1 - p);
                    if (p < 1) requestAnimationFrame(fade);
                };
                requestAnimationFrame(fade);
            }
            setTimeout(() => {
                if (video) video.pause();
                boot.remove();
                if (clipUrl) URL.revokeObjectURL(clipUrl);
            }, 900);
        };
        const skip = () => finish();
        boot.onclick = finish;
        window.addEventListener('keydown', skip, true);
        finishTimer = setTimeout(finish, 4600);

        if (clip) {
            const usePicture = () => {   // the clip could not play: the picture circle after all
                if (!alive || !video) return;
                window.__chBootUsed = 'animation (video failed)';
                video.remove();
                video = null;
                emblemInto(mark);
            };
            const late = setTimeout(usePicture, 2000);   // not ready in time
            clip.then(url => {
                if (!alive || !video) { if (url) URL.revokeObjectURL(url); return; }
                if (!url) { clearTimeout(late); usePicture(); return; }
                clipUrl = url;
                video.src = url;
                video.addEventListener('error', () => { clearTimeout(late); usePicture(); }, { once: true });
                // starts as the particles gather, like the picture does
                setTimeout(async () => {
                    if (!alive || !video) return;
                    const v = video;
                    try { await v.play(); }
                    catch (e) {
                        v.muted = true;   // sound before the first click can be blocked: silent rather than nothing
                        try { await v.play(); } catch (e2) { clearTimeout(late); usePicture(); return; }
                    }
                    if (!alive || video !== v) return;
                    clearTimeout(late);
                    v.classList.add('ch-on');
                    window.__chBootUsed = 'video' + (v.muted ? (CFG.sound === false ? ' (sound off)' : ' (sound blocked)') : '');
                    // the screen stays until the clip has played out (its last frame, the logo, stays up)
                    const left = Math.max(0, ((v.duration || 3.8) - v.currentTime) * 1000) + 350;
                    clearTimeout(finishTimer);
                    finishTimer = setTimeout(finish, Math.max(left, 4600 - (performance.now() - t0)));
                }, Math.max(0, 450 - (performance.now() - t0)));
            });
        }
    }
    function bootIfNeeded() {
        if (!CFG.bootEnabled) return;
        const o = opener();
        try { if (o && o.__chBootDone) return; if (o) o.__chBootDone = true; } catch (e) { /* ignore */ }
        // Steam draws the Store page on top of everything, so go to the library
        // home first; the boot screen then plays and ends on the console home.
        // Steam may still open its start page a moment later, so keep the
        // library in front until the boot screen is gone.
        const go = () => {
            bootActive = true;
            goHome();
            const keep = setInterval(() => {
                if (!bootActive) { clearInterval(keep); return; }
                if (!isHomePath(currentPath())) goHome();
            }, 200);
            setTimeout(showBoot, 120);
        };
        if (document.visibilityState === 'visible') go();
        else document.addEventListener('visibilitychange', function v() {
            if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', v); go(); }
        });
    }

    // ---------- Game launch animation ----------
    const recentLaunch = {};
    // Steam's launch steps (the same names its own "Launching…" box uses) -> our text and how far the bar is
    const LAUNCH_STAGES = {
        Starting: [$t('جاري التشغيل…'), 0.1],
        ConnectingToSteam: [$t('يتصل بستيم…'), 0.15],
        UpdatingAppInfo: [$t('يجهّز معلومات اللعبة…'), 0.2],
        UpdatingDRM: [$t('يجهّز حماية اللعبة…'), 0.25],
        SynchronizingCloud: [$t('يزامن حفظك من السحابة…'), 0.35],
        VerifyingFiles: [$t('يتحقق من ملفات اللعبة…'), 0.42],
        DownloadingDepots: [$t('يحمّل ملفات ناقصة…'), 0.45],
        DownloadingWorkshop: [$t('يحمّل إضافات الورشة…'), 0.45],
        RunningInstallScript: [$t('يثبّت متطلبات اللعبة…'), 0.5],
        ProcessingShaderCache: [$t('يجهّز الرسومات…'), 0.55],
        DelayLaunch: [$t('لحظات…'), 0.58],
        CreatingProcess: [$t('يفتح اللعبة…'), 0.68],
        WaitingGameWindow: [$t('ينتظر شاشة اللعبة…'), 0.8],
    };
    function launchFx(appid, force) {
        if (!force) {   // only for a game Steam can really start (never one still downloading or needing an update)
            const st = liveState(appid);
            if (st && st !== 'ready' && st !== 'running') return;
        }
        musicPause(90000);   // quiet while the game starts
        const now = Date.now();
        if (!force && recentLaunch[appid] && now - recentLaunch[appid] < 8000) return;
        recentLaunch[appid] = now;
        launchSound();
        if (!CFG.launchEnabled && !force) return;
        const g = S.games.find(x => String(x.appid) === String(appid));
        if (!g) return;
        const fx = own(el('div')); fx.id = 'ch-launch';
        const bg = el('div', 'ch-launch-bg');
        fx.appendChild(bg);
        fx.appendChild(el('div', 'ch-launch-vignette'));
        const center = el('div', 'ch-launch-center');
        const logo = el('img', 'ch-launch-logo');
        logo.style.display = 'none';
        const name = el('div', 'ch-launch-name', g.name);
        center.appendChild(logo);
        center.appendChild(name);
        const bar = el('div', 'ch-launch-bar');
        bar.appendChild(el('div', 'ch-launch-fill'));
        center.appendChild(bar);
        const txt = el('div', 'ch-launch-text', $t('جاري التشغيل…'));
        center.appendChild(txt);
        fx.appendChild(center);
        markWeb();
        document.body.appendChild(fx);
        heroFor(g).then(u => { if (u) bg.style.backgroundImage = 'url("' + u + '")'; });
        logoFor(g).then(u => { if (u) { logo.src = u; logo.style.display = ''; name.style.display = 'none'; } });
        requestAnimationFrame(() => requestAnimationFrame(() => fx.classList.add('ch-go')));
        whoosh(0.9, 0.06);
        setTimeout(() => padChord([261.63, 329.63, 392, 523.25], 0.25, 0.6, 1.6, 0.08), 250);
        setTimeout(() => bells([1046.5, 1318.51, 1567.98], 0.09, 0.045), 650);
        // stays until the game is really up: Steam's own launch steps drive the bar, and it ends
        // when Steam says the game's window is there (or the game takes the screen from Steam)
        let closed = false, watch = 0;
        const timers = [];
        const later = (fn, ms) => timers.push(setTimeout(fn, ms));
        const sub = el('div', 'ch-launch-sub');
        center.appendChild(sub);
        const W = { appid: String(appid), action: null, running: false, ended: false, ok: false, preview: !!force, lostAt: 0 };
        const key = e => {   // keys go to this screen only, so nothing behind it starts the game a second time
            if (closed || webFront()) return;
            e.preventDefault(); e.stopPropagation();
            if (e.key === 'Escape' || e.key === 'Backspace') done();
        };
        const done = () => {
            if (closed) return; closed = true;
            timers.forEach(clearTimeout); clearInterval(watch);
            document.removeEventListener('keydown', key, true);
            if (launchWait === W) launchWait = null;
            fx.classList.add('ch-out'); setTimeout(() => fx.remove(), 700);
        };
        document.addEventListener('keydown', key, true);
        fx.onclick = done;
        fx.classList.add('ch-wait');
        let pct = 0;
        const setPct = v => { pct = Math.max(pct, Math.min(1, v)); fx.style.setProperty('--ch-lp', (pct * 100).toFixed(1) + '%'); };
        setPct(0.06);
        const isRunning = () => npRunning().some(a => String(a.appid) === W.appid);
        W.stage = (task, details) => {
            if (closed || W.ok) return;
            const st = LAUNCH_STAGES[task];
            if (!st) return;
            const d = String(details || '').trim();
            txt.textContent = st[0] + (d && d.length < 24 && /Shader|Download/.test(task) ? '  ' + d : '');
            setPct(st[1]);
        };
        W.ready = () => {
            if (closed || W.ok) return;
            W.ok = true;
            fx.classList.remove('ch-wait'); fx.classList.add('ch-ready');
            setPct(1);
            txt.textContent = $t('اللعبة اشتغلت');
            sub.textContent = '';
            softNote(783.99, 0.9, 0.04); softNote(1174.66, 1.2, 0.035, 0.1);
            later(() => {
                done();
                if (!W.preview && CFG.nowPlaying === 'screen') setTimeout(() => npShow(W.appid, true), 350);
            }, 1300);
        };
        W.fail = msg => {
            if (closed || W.ok) return;
            W.ok = true;
            recentLaunch[W.appid] = 0;   // you can press Play again straight away
            fx.classList.remove('ch-wait'); fx.classList.add('ch-fail');
            txt.textContent = msg; sub.textContent = '';
            later(done, 3500);
        };
        W.end = () => {   // Steam finished its launch steps: the game's window is up, or the launch stopped
            if (W.ok) return;
            W.ended = true;
            if (isRunning()) { W.ready(); return; }
            txt.textContent = $t('يفتح اللعبة…'); setPct(0.9);
            later(() => { if (!W.ok) { if (isRunning()) W.ready(); else W.fail($t('ما اشتغلت اللعبة')); } }, 8000);
        };
        launchWait = W;
        if (W.preview) {   // a preview: walk through the steps without starting anything
            [['ConnectingToSteam', 400], ['SynchronizingCloud', 1300], ['CreatingProcess', 2300], ['WaitingGameWindow', 3200]]
                .forEach(([t, ms]) => later(() => W.stage(t), ms));
            later(W.ready, 4800);
        } else {
            watch = setInterval(() => {
                if (closed || W.ok) return;
                const run = isRunning();
                if (run && !W.running) {
                    W.running = true;
                    if (!W.action) { txt.textContent = $t('ينتظر شاشة اللعبة…'); setPct(0.8); }
                }
                if (!run) { W.lostAt = 0; return; }
                if (W.ended) { W.ready(); return; }
                // the game took the screen from Steam (its window is in front): it is up
                const away = document.visibilityState === 'hidden' || !document.hasFocus();
                if (away) { W.lostAt = W.lostAt || Date.now(); if (Date.now() - W.lostAt > (W.action ? 3000 : 1200)) W.ready(); }
                else W.lostAt = 0;
                if (pct < 0.95) setPct(pct + 0.003);   // creeps on while the game opens its window
            }, 500);
            later(() => { if (!W.ok) sub.textContent = $t('تقدر تسكّر هالشاشة بـ Esc، واللعبة تكمّل تشتغل'); }, 25000);
            later(() => { if (!W.ok) { if (isRunning()) W.ready(); else done(); } }, 180000);
        }
    }
    let launchWait = null;

    // ---------- while a game runs: "now playing" ----------
    // Steam keeps the list of running games; we keep when each started (also across theme reloads).
    const NP_KEY = 'consoleHome.running';
    let npStarts = (() => { try { return JSON.parse(localStorage.getItem(NP_KEY)) || {}; } catch (e) { return {}; } })();
    let npEl = null, npChip = null, npLastShown = 0, npTimer = 0;
    function npRunning() {
        if (window.__chFakeRunning) return window.__chFakeRunning;   // for previews and checks
        try {
            return (opener().SteamUIStore.RunningApps || []).map(a => ({ appid: a.appid, name: a.display_name, gameid: a.gameid || String(a.appid) })).filter(a => a.appid);
        } catch (e) { return []; }
    }
    function npOpen() { return !!(npEl && npEl.classList.contains('ch-go')); }
    function npAgo(ms) {
        const m = Math.floor(ms / 60000);
        if (m < 1) return $t('من شوي');
        if (m < 60) return $t.n(m, 'min');
        const h = Math.floor(m / 60), r = m % 60;
        return $t.n(h, 'hour') + (r ? $t(' و') + $t.n(r, 'min') : '');
    }
    function npPoll() {
        const run = npRunning(), now = Date.now(), ids = new Set(run.map(a => String(a.appid)));
        let changed = false;
        run.forEach(a => {
            if (npStarts[a.appid]) return;
            npStarts[a.appid] = now; changed = true;
            if (CFG.nowPlaying === 'screen' && !launchWait) setTimeout(() => npShow(a.appid, true), 1500);
        });
        Object.keys(npStarts).forEach(id => { if (!ids.has(id)) { delete npStarts[id]; changed = true; } });
        if (changed) { try { localStorage.setItem(NP_KEY, JSON.stringify(npStarts)); } catch (e) { /* ignore */ } }
        if (npEl && !npEl.dataset.preview && !ids.has(String(npEl.dataset.appid))) npClose();   // (also one opened while Steam was hidden)
        npRenderChip(run);
    }
    function npRenderChip(run) {
        if (!npChip) return;
        const a = (run || npRunning())[0];
        const on = a && CFG.nowPlaying !== 'off';
        npChip.style.display = on ? '' : 'none';
        if (!on) { fitTop(); return; }
        npChip.dataset.appid = a.appid;
        npChip.textContent = '';
        npChip.appendChild(el('span', 'ch-np-dot'));
        const t = el('div', 'ch-npchip-text');
        t.appendChild(el('b', null, a.name || $t('لعبة')));
        t.appendChild(el('span', null, $t('شغالة • ') + npAgo(Date.now() - (npStarts[a.appid] || Date.now()))));
        npChip.appendChild(t);
        fitTop();
    }
    function npClose() {
        if (!npEl) return;
        clearInterval(npTimer);
        const e = npEl; npEl = null;
        e.classList.remove('ch-go'); e.classList.add('ch-out');
        setTimeout(() => e.remove(), 600);
        document.removeEventListener('keydown', npKey, true);
    }
    function npKey(e) {
        if (!npOpen() || webFront()) return;
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === 'Backspace') { e.preventDefault(); e.stopPropagation(); sBack(); npClose(); npLastShown = Date.now(); }
    }
    function npShow(appid, quiet, preview) {
        const run = npRunning();
        const a = preview ? { appid: preview.appid, name: preview.name, gameid: String(preview.appid) }
            : (run.find(x => String(x.appid) === String(appid)) || run[0]);
        if (!a || npEl) return;
        const stuck = document.getElementById('ch-launch');   // a launch screen still up: the game page takes over once the game is open
        if (stuck) { if (preview || (quiet && launchWait && !launchWait.ok)) return; stuck.remove(); launchWait = null; }
        const g = S.games.find(x => String(x.appid) === String(a.appid)) || { appid: a.appid, name: a.name };
        const fx = own(el('div')); fx.id = 'ch-np'; fx.dataset.appid = a.appid;
        if (preview) fx.dataset.preview = '1';
        const bg = el('div', 'ch-launch-bg');
        fx.appendChild(bg);
        fx.appendChild(el('div', 'ch-launch-vignette'));
        const center = el('div', 'ch-launch-center');
        const logo = el('img', 'ch-launch-logo'); logo.style.display = 'none';
        const name = el('div', 'ch-launch-name', g.name || a.name);
        center.append(logo, name);
        const st = el('div', 'ch-np-state');
        st.appendChild(el('span', 'ch-np-dot'));
        st.appendChild(el('span', null, preview ? $t('اللعبة شغالة (معاينة)') : $t('اللعبة شغالة')));
        center.appendChild(st);
        const time = el('div', 'ch-launch-text');
        const tick = () => {
            if (preview) { time.textContent = $t('كذا تطلع لك الشاشة وقت ما اللعبة شغالة'); return; }
            const ms = Date.now() - (npStarts[a.appid] || Date.now()); time.textContent = ms < 60000 ? $t('بدأت من شوي') : $t('صار لها ') + npAgo(ms);
        };
        tick();
        center.appendChild(time);
        const btns = el('div', 'ch-np-btns');
        const bOk = el('div', 'ch-btn ch-primary', $t('تمام'));
        const bPage = el('div', 'ch-btn', $t('صفحة اللعبة'));
        const bStop = el('div', 'ch-btn ch-np-stop', $t('⏻ إقفال اللعبة'));
        bOk.onclick = e => { e.stopPropagation(); sBack(); npClose(); npLastShown = Date.now(); };
        bPage.onclick = e => { e.stopPropagation(); npClose(); steamUrl('steam://nav/games/details/' + a.appid); };
        let sure = 0;
        bStop.onclick = e => {
            e.stopPropagation();
            if (Date.now() - sure > 4000) { sure = Date.now(); bStop.textContent = $t('متأكد؟ اضغط مرة ثانية'); bStop.classList.add('ch-sure'); sMove(); return; }
            try { opener().SteamClient.Apps.TerminateApp(a.gameid, false); } catch (er) { /* ignore */ }
            bStop.textContent = $t('جاري الإقفال…'); sSelect();
            setTimeout(npClose, 1500);
        };
        if (preview) btns.append(bOk, bPage); else btns.append(bOk, bPage, bStop);
        center.appendChild(btns);
        fx.appendChild(center);
        markWeb();
        document.body.appendChild(fx);
        npEl = fx;
        heroFor(g).then(u => { if (u) bg.style.backgroundImage = 'url("' + u + '")'; }).catch(() => {});
        logoFor(g).then(u => { if (u) { logo.src = u; logo.style.display = ''; name.style.display = 'none'; } }).catch(() => {});
        npTimer = setInterval(tick, 20000);
        document.addEventListener('keydown', npKey, true);
        requestAnimationFrame(() => fx.classList.add('ch-go'));
        if (!quiet) softNote(659.25, 1, 0.035);
    }
    // coming back to Steam while a game runs: it is there again (if you closed it)
    function npBack() {
        if (CFG.nowPlaying !== 'screen' || !shown() || npEl || (launchWait && !launchWait.ok)) return;
        const a = npRunning()[0];
        if (!a || Date.now() - npLastShown < 3000) return;
        npShow(a.appid, true);
    }
    function startNowPlaying() {
        npChip = el('div', 'ch-npchip');
        npChip.onclick = () => npShow(npChip.dataset.appid);
        const top = root.querySelector('.ch-top');
        if (top) top.insertBefore(npChip, top.children[1] || null);
        npPoll();
        setInterval(npPoll, 2000);
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(npBack, 400); });
        window.addEventListener('focus', () => setTimeout(npBack, 400));
    }
    // ---------- Download finished: "your game is ready — play now or keep browsing?" ----------
    // Inside Steam: a full-page screen. Steam not in front: the same page in its own window on top of everything.
    const DONE_CSS = `
.ch-dn { position: fixed; inset: 0; z-index: 4100; overflow: hidden; background: rgb(var(--chx-base, 22, 24, 28)); opacity: 0; transition: opacity .5s ease;
  font-family: "Motiva Sans", "Segoe UI", Arial, sans-serif; color: #fff; user-select: none; direction: ${$t.dir}; --mx: 0; --my: 0; }
.ch-dn.ch-go { opacity: 1; }
.ch-dn.ch-out { opacity: 0; transition-duration: .45s; }
.ch-dn-par { position: absolute; inset: -6%; transform: translate(calc(var(--mx) * -1.8%), calc(var(--my) * -1.8%)); transition: transform 1s cubic-bezier(.2,.8,.2,1); }
.ch-dn-bg { position: absolute; inset: 0; background-size: cover; background-position: center; filter: blur(24px) brightness(.45) saturate(1.1); transform: scale(1.3);
  transition: transform 4.5s cubic-bezier(.1,.8,.2,1), filter 2s ease; }
.ch-dn.ch-go .ch-dn-bg { transform: scale(1.04); filter: blur(5px) brightness(.32) saturate(1.2); }
.ch-dn-rays { position: absolute; left: 50%; top: 45%; width: 200vmax; height: 200vmax; margin: -100vmax 0 0 -100vmax; opacity: 0; pointer-events: none;
  background: repeating-conic-gradient(from 0deg, rgba(var(--ch-glow, 195, 201, 209), .1) 0deg 4deg, transparent 4deg 13deg);
  -webkit-mask-image: radial-gradient(circle, #000 0%, rgba(0,0,0,.4) 18%, transparent 42%); mask-image: radial-gradient(circle, #000 0%, rgba(0,0,0,.4) 18%, transparent 42%);
  animation: ch-dn-spin 110s linear infinite; transition: opacity 2.4s ease .3s; }
.ch-dn.ch-go .ch-dn-rays { opacity: 1; }
@keyframes ch-dn-spin { to { transform: rotate(360deg); } }
.ch-dn-halo { position: absolute; left: 50%; top: 45%; width: 130vmin; height: 76vmin; margin: -38vmin 0 0 -65vmin; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, rgba(var(--ch-glow, 195, 201, 209), .3), transparent); opacity: 0; transform: scale(.5);
  transition: opacity 1.6s ease .4s, transform 2.2s cubic-bezier(.2,.8,.2,1) .4s; }
.ch-dn.ch-go .ch-dn-halo { opacity: 1; transform: none; animation: ch-dn-breathe 5s ease-in-out 2.6s infinite; }
@keyframes ch-dn-breathe { 50% { opacity: .5; transform: scale(1.06); } }
.ch-dn-vig { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(80% 80% at 50% 45%, transparent 0%, rgba(0,0,0,.82) 100%); }
canvas.ch-dn-dust { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.ch-dn-center { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; perspective: 1600px; }
.ch-dn-stage { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 4vmin;
  transform: rotateX(calc(var(--my) * -3.5deg)) rotateY(calc(var(--mx) * 4.5deg)); transition: transform .9s cubic-bezier(.2,.8,.2,1); }
.ch-dn-title { font-size: clamp(40px, 8.4vmin, 128px); font-weight: 900; line-height: 1.2; padding: 0 .25em;
  background: linear-gradient(105deg, #fff 0%, #fff 41%, rgb(var(--chx-star, 225, 230, 236)) 46%, rgb(var(--ch-glow, 195, 201, 209)) 50%, rgb(var(--chx-star, 225, 230, 236)) 54%, #fff 59%, #fff 100%);
  background-size: 300% 100%; background-position: 0% 0; -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 3.4vmin rgba(var(--ch-glow, 195, 201, 209), .5));
  clip-path: inset(${$t.en ? '-30% 106% -30% -6%' : '-30% -6% -30% 106%'}); transition: clip-path 1.15s cubic-bezier(.75,0,.2,1) .35s; }
.ch-dn.ch-go .ch-dn-title { clip-path: inset(-30% -6% -30% -6%); animation: ch-dn-shine 4s ease-in-out 1.7s infinite; }
@keyframes ch-dn-shine { 0% { background-position: 0% 0; } 50%, 100% { background-position: 100% 0; } }
.ch-dn-sub { margin-top: .6vmin; font-size: clamp(13px, 1.9vmin, 24px); color: rgba(255,255,255,.5); opacity: 0; transition: opacity .8s ease 1.3s; }
.ch-dn-line { width: min(50vmin, 64vw); height: 2px; margin: 2.2vmin 0 3.6vmin; border-radius: 2px; transform: scaleX(0);
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.9), transparent); box-shadow: 0 0 2.2vmin rgba(var(--ch-glow, 195, 201, 209), .9);
  transition: transform 1.3s cubic-bezier(.2,.8,.2,1) 1.05s; }
.ch-dn.ch-go .ch-dn-line { transform: scaleX(1); }
.ch-dn-logo-wrap { position: relative; display: inline-block; line-height: 0; opacity: 0; transform: translateY(3.5vmin) scale(.93); filter: blur(12px);
  transition: opacity 1s ease 1.25s, transform 1.4s cubic-bezier(.2,.9,.2,1) 1.25s, filter 1.1s ease 1.25s; }
.ch-dn.ch-go .ch-dn-logo-wrap { opacity: 1; transform: none; filter: blur(0); }
.ch-dn-logo { display: block; max-width: min(64vw, 1200px); max-height: 25vh; filter: drop-shadow(0 0 4vmin rgba(var(--ch-glow, 195, 201, 209), .45)); }
.ch-dn.ch-go .ch-dn-logo { animation: ch-dn-logoglow 4.2s ease-in-out 2.4s infinite; }
@keyframes ch-dn-logoglow { 0%, 100% { filter: drop-shadow(0 0 4vmin rgba(var(--ch-glow, 195, 201, 209), .45)); }
  20% { filter: drop-shadow(0 0 2vmin rgba(255,255,255,.75)) drop-shadow(0 0 7vmin rgba(var(--ch-glow, 195, 201, 209), .8)); } }
canvas.ch-dn-logo-shine { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.ch-dn-name { max-width: 90vw; font-size: clamp(40px, 8vmin, 120px); font-weight: 900; line-height: 1.1; text-shadow: 0 0 4vmin rgba(var(--ch-glow, 195, 201, 209), .6); }
.ch-dn-state { margin-top: 3.4vmin; font-size: clamp(18px, 3.2vmin, 44px); font-weight: 800; color: #ffc45c; opacity: 0; transform: translateY(1.6vmin);
  transition: opacity .7s ease 1.75s, transform 1s cubic-bezier(.2,.8,.2,1) 1.75s, color .4s; }
.ch-dn.ch-dn-ready .ch-dn-state { color: rgba(255,255,255,.94); }
.ch-dn-ask { margin-top: 1.1vmin; font-size: clamp(15px, 2.7vmin, 36px); color: rgba(255,255,255,.66); opacity: 0; transform: translateY(1.6vmin);
  transition: opacity .7s ease 1.9s, transform 1s cubic-bezier(.2,.8,.2,1) 1.9s; }
.ch-dn.ch-go .ch-dn-sub, .ch-dn.ch-go .ch-dn-state, .ch-dn.ch-go .ch-dn-ask { opacity: 1; transform: none; }
.ch-dn-btns { display: flex; gap: clamp(14px, 2.6vmin, 40px); margin-top: 4.6vmin; }
.ch-dn-btn { position: relative; overflow: hidden; min-width: clamp(200px, 30vmin, 460px); padding: clamp(16px, 2.4vmin, 34px) clamp(28px, 5vmin, 80px); border-radius: 999px; box-sizing: border-box;
  font-size: clamp(19px, 3.4vmin, 46px); font-weight: 900; cursor: pointer; color: #fff; background: rgba(20,24,31,.55);
  box-shadow: inset 0 0 0 2px rgba(255,255,255,.2); opacity: 0; translate: var(--bx, 0px) var(--by, 0px);
  transition: translate .35s cubic-bezier(.2,.8,.2,1), scale .35s cubic-bezier(.3,1.5,.5,1), box-shadow .3s, background .3s, color .3s; }
.ch-dn.ch-go .ch-dn-btn { animation: ch-dn-btnin .75s cubic-bezier(.3,1.4,.5,1) both; }
.ch-dn.ch-go .ch-dn-btn:nth-child(1) { animation-delay: 2.05s; }
.ch-dn.ch-go .ch-dn-btn:nth-child(2) { animation-delay: 2.18s; }
@keyframes ch-dn-btnin { from { opacity: 0; transform: translateY(4.5vmin) scale(.85); } to { opacity: 1; transform: none; } }
.ch-dn-btn:hover { background: rgba(60,66,76,.6); }
.ch-dn-btn.ch-focus { scale: 1.07; background: #fff; color: #0c1016; box-shadow: 0 0 0 4px rgba(255,255,255,.22), 0 1.6vmin 6vmin rgba(var(--ch-glow, 195, 201, 209), .6); }
.ch-dn-btn::after { content: ''; position: absolute; inset: 0; pointer-events: none; transform: translateX(130%);
  background: linear-gradient(105deg, transparent 30%, rgba(var(--ch-glow, 195, 201, 209), .45) 50%, transparent 70%); }
.ch-dn-btn.ch-focus::after { animation: ch-dn-glint 3.2s ease-in-out 2.9s infinite; }
@keyframes ch-dn-glint { 0% { transform: translateX(130%); } 40%, 100% { transform: translateX(-130%); } }
.ch-dn-btn.ch-off { opacity: .42 !important; cursor: default; }
.ch-dn-ripple { position: absolute; border-radius: 50%; pointer-events: none; background: rgba(255,255,255,.5); transform: scale(0); animation: ch-dn-ripple .65s ease-out forwards; }
.ch-dn-btn.ch-focus .ch-dn-ripple { background: rgba(var(--ch-glow, 195, 201, 209), .55); }
@keyframes ch-dn-ripple { to { transform: scale(2.8); opacity: 0; } }
.ch-dn-hint { margin-top: 3vmin; font-size: clamp(12px, 1.8vmin, 22px); color: rgba(255,255,255,.4); opacity: 0; transition: opacity 1s ease 2.7s; }
.ch-dn.ch-go .ch-dn-hint { opacity: 1; }
.ch-dn-x { position: absolute; top: 3vmin; inset-inline-end: 3vmin; width: clamp(42px, 6vmin, 74px); height: clamp(42px, 6vmin, 74px); border-radius: 50%; display: grid; place-items: center;
  font-size: clamp(18px, 2.8vmin, 34px); background: rgba(0,0,0,.4); box-shadow: inset 0 0 0 2px rgba(255,255,255,.22); cursor: pointer; z-index: 2;
  transition: background .25s, transform .3s cubic-bezier(.3,1.5,.5,1); }
.ch-dn-x:hover { background: rgba(255,255,255,.18); transform: rotate(90deg); }
.ch-dn-timer { position: absolute; left: 0; right: 0; bottom: 0; height: .5vmin; min-height: 4px; background: rgba(255,255,255,.06); }
.ch-dn-timer i { display: block; height: 100%; background: linear-gradient(90deg, rgba(255,255,255,.15), rgba(255,255,255,.75)); transform-origin: right; animation: ch-dn-count var(--t, 60s) linear forwards; }
@keyframes ch-dn-count { from { transform: scaleX(1); } to { transform: scaleX(0); } }
`;
    function doneStyle(doc) {
        if (doc.getElementById('ch-dn-style')) return;
        const st = doc.createElement('style'); st.id = 'ch-dn-style'; st.textContent = DONE_CSS;
        (doc.head || doc.documentElement).appendChild(st);
    }
    let doneEl = null, doneStop = null, outWin = null;
    const doneQueue = [];
    // the page waits while Steam's window is hidden (you are in a game) or another full screen is up
    function doneCanShow() { return document.visibilityState === 'visible' && !webFront() && !doneEl && !npEl && !document.getElementById('ch-launch'); }
    function doneFlush() { if (doneQueue.length && doneCanShow()) { const n = doneQueue.shift(); doneShow(n.appid, n.preview); } }
    function steamInFront() { return document.visibilityState === 'visible' && document.hasFocus(); }
    // where: 'inside' | 'outside' | undefined (decide: Steam in front -> inside, else outside, a game running -> inside later)
    function doneAdd(appid, preview, where) {
        appid = Number(appid);
        if (!appid || doneQueue.some(x => x.appid === appid) || (doneEl && Number(doneEl.dataset.appid) === appid)) return false;
        const out = where === 'outside' || (!where && CFG.dlDoneOutside !== false && !npRunning().length && (!steamInFront() || webFront()));
        if (out && doneOutside(appid, preview)) return true;
        doneQueue.push({ appid, preview: !!preview });
        doneFlush();
        return true;
    }
    function doneFanfare() {
        if (!CFG.sound) return;
        setTimeout(() => whoosh(1.1, 0.045), 250);                                   // the title sweeping in
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => softNote(f, 1.4, 0.045, 1.2 + i * 0.1));   // with the logo
        softNote(1567.98, 2, 0.028, 1.75);
    }
    // the page itself, built in any document (Steam's window, or the window outside Steam)
    function doneBuild(doc, appid, preview, outside) {
        const mk = (tag, cls, text) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
        const ov = appOv(appid);
        const g = S.games.find(x => x.appid === appid) || { appid, name: (ov && ov.display_name) || ('App ' + appid) };
        const fx = own(mk('div', 'ch-dn')); fx.id = 'ch-done'; fx.dataset.appid = appid;
        try { const tv = themeVars(); Object.keys(tv).forEach(k => fx.style.setProperty(k, tv[k])); } catch (e) { /* ignore */ }
        const par = mk('div', 'ch-dn-par'), bg = mk('div', 'ch-dn-bg');
        par.appendChild(bg);
        const dust = mk('canvas', 'ch-dn-dust');
        fx.append(par, mk('div', 'ch-dn-rays'), mk('div', 'ch-dn-halo'), mk('div', 'ch-dn-vig'), dust);
        const center = mk('div', 'ch-dn-center'), stage = mk('div', 'ch-dn-stage');
        const title = mk('div', 'ch-dn-title', $t('اكتمل التحميل'));
        const line = mk('div', 'ch-dn-line');
        const logoWrap = mk('div', 'ch-dn-logo-wrap');
        const logo = mk('img', 'ch-dn-logo'); logo.style.display = 'none';
        const shine = mk('canvas', 'ch-dn-logo-shine'); shine.style.display = 'none';
        const name = mk('div', 'ch-dn-name', g.name); name.dir = 'auto';
        logoWrap.append(logo, shine, name);
        const state = mk('div', 'ch-dn-state');
        const ask = mk('div', 'ch-dn-ask', $t('تبي تلعبها الحين ولا تكمّل تصفّح؟'));
        const btns = mk('div', 'ch-dn-btns');
        const bPlay = mk('div', 'ch-dn-btn ch-dn-play', $t('▶  العب الحين'));
        const bBrowse = mk('div', 'ch-dn-btn', $t('تصفّح'));
        btns.append(bPlay, bBrowse);
        const hint = mk('div', 'ch-dn-hint', $t('Enter تلعب  ·  ← → تتنقّل  ·  Esc ') + (outside ? $t('تقفل') : $t('تتصفّح')));
        stage.append(title);
        if (preview) stage.append(mk('div', 'ch-dn-sub', $t('(معاينة)')));
        stage.append(line, logoWrap, state, ask, btns, hint);
        center.appendChild(stage);
        fx.appendChild(center);
        let close = null, timer = null;
        if (outside) {
            close = mk('div', 'ch-dn-x', '✕'); close.title = $t('إغلاق');
            timer = mk('div', 'ch-dn-timer'); timer.appendChild(mk('i'));
            fx.append(close, timer);
        }
        heroFor(g).then(u => { if (u) bg.style.backgroundImage = 'url("' + u + '")'; }).catch(() => {});
        logoFor(g).then(u => { if (u) { logo.onload = () => { shine.style.display = ''; }; logo.src = u; logo.style.display = ''; name.style.display = 'none'; } }).catch(() => {});
        return { fx, g, ov, state, bPlay, bBrowse, close, timer, title, dust, logo, shine };
    }
    // the moving parts: drifting light, a burst when the title lands, a shine over the logo,
    // the page leaning toward the mouse, buttons that follow the cursor and ripple when pressed
    function doneFx(doc, ui) {
        const win = doc.defaultView;
        const raf = win.requestAnimationFrame.bind(win), caf = win.cancelAnimationFrame.bind(win);
        let glow = [195, 201, 209];
        try { glow = themeVars()['--ch-glow'].split(',').map(Number); } catch (e) { /* ignore */ }
        const cv = ui.dust, c = cv.getContext('2d');
        let W = 0, H = 0, dpr = 1;
        const size = () => { dpr = win.devicePixelRatio || 1; W = win.innerWidth; H = win.innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); };
        size();
        win.addEventListener('resize', size);
        const rnd = (a, b) => a + Math.random() * (b - a);
        const motes = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), z: rnd(0.25, 1), r: rnd(0.6, 2.4), v: rnd(0.006, 0.02), ph: Math.random() * 6.28 }));
        const sparks = [];
        let mx = 0, my = 0, tmx = 0, tmy = 0, start = 0, burst = false, id = 0;
        const sc = ui.shine, sctx = sc.getContext('2d');
        const frame = ts => {
            if (!start) start = ts;
            const t = (ts - start) / 1000;
            if (win.innerWidth !== W || win.innerHeight !== H) size();   // a new window gets its size a moment after it opens
            mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
            c.setTransform(dpr, 0, 0, dpr, 0, 0);
            c.clearRect(0, 0, W, H);
            const fade = Math.min(1, t / 1.5);
            for (const m of motes) {
                m.y -= m.v * m.z / 60; if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
                const x = m.x * W - mx * 40 * m.z, y = m.y * H - my * 26 * m.z;
                const a = fade * (0.25 + 0.45 * m.z) * (0.55 + 0.45 * Math.sin(t * 1.6 + m.ph));
                c.fillStyle = 'rgba(' + glow.join(',') + ',' + a.toFixed(3) + ')';
                c.beginPath(); c.arc(x, y, m.r * m.z * 1.4, 0, 6.283); c.fill();
            }
            if (!burst && t > 1.35) {   // the title has landed: a burst from its centre
                burst = true;
                const b = ui.title.getBoundingClientRect();
                const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
                for (let i = 0; i < 90; i++) {
                    const ang = Math.random() * 6.283, sp = rnd(160, 760);
                    sparks.push({ x: cx + rnd(-b.width / 2, b.width / 2), y: cy + rnd(-8, 8), vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp * 0.6, life: 0, max: rnd(1, 2), r: rnd(1.6, 4), w: Math.random() < 0.6 });
                }
            }
            for (let i = sparks.length - 1; i >= 0; i--) {
                const p = sparks[i];
                p.life += 1 / 60; if (p.life >= p.max) { sparks.splice(i, 1); continue; }
                p.vx *= 0.955; p.vy = p.vy * 0.955 + 6; p.x += p.vx / 60; p.y += p.vy / 60;
                const a = (1 - p.life / p.max);
                c.fillStyle = p.w ? 'rgba(255,255,255,' + a.toFixed(3) + ')' : 'rgba(' + glow.join(',') + ',' + a.toFixed(3) + ')';
                c.shadowColor = 'rgba(255,255,255,' + (a * 0.9).toFixed(3) + ')'; c.shadowBlur = 10;
                c.beginPath(); c.arc(p.x, p.y, p.r * (0.6 + a * 0.6), 0, 6.283); c.fill();
                c.shadowBlur = 0;
            }
            // a light band sweeping across the logo, only where the logo is drawn
            if (sc.style.display !== 'none' && ui.logo.complete && ui.logo.naturalWidth) {
                const w = ui.logo.clientWidth, h = ui.logo.clientHeight;
                if (sc.width !== Math.round(w * dpr) || sc.height !== Math.round(h * dpr)) { sc.width = Math.round(w * dpr); sc.height = Math.round(h * dpr); }
                const cyc = (t - 2.4) % 4.2;
                sctx.setTransform(1, 0, 0, 1, 0, 0); sctx.clearRect(0, 0, sc.width, sc.height);
                if (t > 2.4 && cyc < 1.6) {
                    const k = cyc / 1.6, bw = sc.width * 0.35, x = sc.width + bw - k * (sc.width + bw * 2);
                    sctx.globalCompositeOperation = 'source-over';
                    sctx.drawImage(ui.logo, 0, 0, sc.width, sc.height);
                    sctx.globalCompositeOperation = 'source-in';
                    const gr = sctx.createLinearGradient(x - bw, 0, x + bw, sc.height * 0.4);
                    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
                    sctx.fillStyle = gr; sctx.fillRect(0, 0, sc.width, sc.height);
                    sctx.globalCompositeOperation = 'source-over';
                }
            }
            id = raf(frame);
        };
        id = raf(frame);
        const move = e => {
            const cl = v => Math.max(-1, Math.min(1, v || 0));
            tmx = cl((e.clientX / (win.innerWidth || 1)) * 2 - 1); tmy = cl((e.clientY / (win.innerHeight || 1)) * 2 - 1);
            ui.fx.style.setProperty('--mx', tmx.toFixed(3)); ui.fx.style.setProperty('--my', tmy.toFixed(3));
            [ui.bPlay, ui.bBrowse].forEach(b => {
                const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                const dx = e.clientX - cx, dy = e.clientY - cy, near = Math.abs(dx) < r.width * 0.8 && Math.abs(dy) < r.height * 1.4;
                b.style.setProperty('--bx', (near ? dx * 0.16 : 0).toFixed(1) + 'px');
                b.style.setProperty('--by', (near ? dy * 0.22 : 0).toFixed(1) + 'px');
            });
        };
        const ripple = e => {
            const b = e.currentTarget, r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
            const s = doc.createElement('span'); s.className = 'ch-dn-ripple';
            s.style.width = s.style.height = d + 'px';
            s.style.left = (e.clientX - r.left - d / 2) + 'px'; s.style.top = (e.clientY - r.top - d / 2) + 'px';
            b.appendChild(s); win.setTimeout(() => s.remove(), 700);
        };
        doc.addEventListener('mousemove', move);
        [ui.bPlay, ui.bBrowse].forEach(b => b.addEventListener('pointerdown', ripple));
        return () => {
            caf(id);
            win.removeEventListener('resize', size);
            doc.removeEventListener('mousemove', move);
            [ui.bPlay, ui.bBrowse].forEach(b => b.removeEventListener('pointerdown', ripple));
        };
    }
    // buttons, keys and the wait for Steam to finish setting the game up; returns stop()
    function doneWire(doc, ui, appid, preview, h) {
        const size = Number(ui.ov && ui.ov.size_on_disk) || 0;
        const upd = () => {
            const st = preview ? 'ready' : liveState(appid);
            const ready = st === 'ready' || st === 'running';
            ui.fx.classList.toggle('ch-dn-ready', ready);
            ui.bPlay.classList.toggle('ch-off', !ready);
            ui.state.textContent = ready ? ($t('جاهزة للعب') + (size >= 52428800 ? '  ·  ' + (size / 1073741824).toFixed(1) + ' GB' : '')) : $t('تتجهّز اللعبة… لحظات');
        };
        upd();
        const t = setInterval(upd, 700);
        const fxStop = doneFx(doc, ui);
        let sel = 0;
        const list = [ui.bPlay, ui.bBrowse];
        const paint = () => list.forEach((b, i) => b.classList.toggle('ch-focus', i === sel));
        paint();
        const play = () => {
            if (ui.bPlay.classList.contains('ch-off')) { sMove(); h.notReady(); return; }
            h.play();
        };
        ui.bPlay.onclick = e => { e.stopPropagation(); sel = 0; play(); };
        ui.bBrowse.onclick = e => { e.stopPropagation(); sel = 1; h.browse(); };
        if (ui.close) ui.close.onclick = e => { e.stopPropagation(); h.close(); };
        list.forEach((b, i) => { b.onmouseenter = () => { sel = i; paint(); }; });
        const key = e => {
            const k = e.key;
            if (doc === document && webFront()) return;
            if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'Tab') { sel = 1 - sel; paint(); sMove(); }
            else if (k === 'Enter' || k === ' ') (sel === 0 ? play : h.browse)();
            else if (k === 'Escape' || k === 'Backspace') (h.esc || h.browse)();
            else return;
            e.preventDefault(); e.stopPropagation();
        };
        doc.addEventListener('keydown', key, true);
        return () => { clearInterval(t); fxStop(); doc.removeEventListener('keydown', key, true); };
    }
    function donePlay(appid, preview) {
        if (preview) { toast($t('هذي معاينة — ما راح تشتغل اللعبة')); return; }
        refreshStates();
        const gg = S.games.find(x => x.appid === appid);
        if (gg) setTimeout(() => launchGame(gg), 350);
    }
    // inside Steam
    function doneShow(appid, preview) {
        refreshStates();
        doneStyle(document);
        const ui = doneBuild(document, appid, preview, false);
        document.body.appendChild(ui.fx);
        doneEl = ui.fx;
        doneStop = doneWire(document, ui, appid, preview, {
            notReady: () => toast($t('اللعبة لسا تتجهّز… لحظات')),
            play: () => { sSelect(); doneClose(); donePlay(appid, preview); },
            browse: () => { sBack(); doneClose(); doneSelect(appid); },
        });
        requestAnimationFrame(() => requestAnimationFrame(() => ui.fx.classList.add('ch-go')));
        doneFanfare();
    }
    function doneClose() {
        if (!doneEl) return;
        const e = doneEl; doneEl = null;
        if (doneStop) { doneStop(); doneStop = null; }
        e.classList.remove('ch-go'); e.classList.add('ch-out');
        setTimeout(() => { e.remove(); doneFlush(); }, 600);
    }
    // outside Steam: the same page in a window of its own, over everything (like Steam's own notices)
    const OUT_SECONDS = 60;
    function doneOutside(appid, preview) {
        const o = opener();
        if (!o || typeof o.open !== 'function') return false;
        try { if (outWin && !outWin.closed) outWin.close(); } catch (e) { /* ignore */ }
        const L = screen.availLeft || 0, T = screen.availTop || 0, W = screen.availWidth, Hh = screen.availHeight;
        // Steam's window flags: no taskbar icon (8) | composited (256) | browser scale (4096) | always on top (8192); borderless (4)
        let p = null;
        try { p = o.open('about:blank?createflags=' + (8 | 256 | 4096 | 8192) + '&browserType=4', 'consolehome_done_' + Date.now(),
            'width=' + W + ',height=' + Hh + ',left=' + L + ',top=' + T); } catch (e) { p = null; }
        if (!p) return false;
        const doc = p.document;
        doc.open();
        doc.write('<!DOCTYPE html><html lang="' + ($t.en ? 'en' : 'ar') + '"><head><meta charset="utf-8"><title>Console Home</title></head><body style="margin:0;overflow:hidden;background:transparent"></body></html>');
        doc.close();
        doneStyle(doc);
        try { const cs = getComputedStyle(root); ['--ch-accent', '--ch-glow', '--chx-base'].forEach(v => { const x = cs.getPropertyValue(v); if (x) doc.documentElement.style.setProperty(v, x.trim()); }); } catch (e) { /* ignore */ }
        const ui = doneBuild(doc, appid, preview, true);
        ui.timer.firstChild.style.setProperty('--t', OUT_SECONDS + 's');
        doc.body.appendChild(ui.fx);
        outWin = p;
        let acted = false, gone = false;
        const shut = () => {
            if (gone) return; gone = true;
            stop(); clearTimeout(tm);
            ui.fx.classList.remove('ch-go'); ui.fx.classList.add('ch-out');
            setTimeout(() => { try { p.close(); } catch (e) { /* ignore */ } if (outWin === p) outWin = null; }, 500);
        };
        const stop = doneWire(doc, ui, appid, preview, {
            notReady: () => { ui.state.textContent = $t('اللعبة لسا تتجهّز… لحظات'); },
            play: () => { acted = true; sSelect(); shut(); donePlay(appid, preview); },
            browse: () => { acted = true; sBack(); shut(); steamUrl('steam://open/games'); doneSelect(appid); },
            close: () => { acted = true; sBack(); shut(); },
            esc: () => { acted = true; sBack(); shut(); },
        });
        // nobody there: close it, and show the page in Steam when you come back
        const tm = setTimeout(() => { if (!acted) { shut(); if (!preview) { doneQueue.push({ appid, preview: false }); } } }, OUT_SECONDS * 1000);
        try { p.SteamClient.Window.ShowWindow(); } catch (e) { /* ignore */ }
        try { p.SteamClient.Window.BringToFront(); } catch (e) { /* ignore */ }
        try { p.focus(); } catch (e) { /* ignore */ }
        requestAnimationFrame(() => requestAnimationFrame(() => ui.fx.classList.add('ch-go')));
        doneFanfare();
        return true;
    }
    // "Browse": back to the games with the new one selected
    function doneSelect(appid) {
        refreshStates();
        setTimeout(() => {
            let i = S.list.findIndex(x => x.appid === appid);
            if (i < 0 && S.filter !== 'all') { S.filter = 'all'; applyFilter(true); i = S.list.findIndex(x => x.appid === appid); }
            if (i >= 0) { S.zone = 'tiles'; S.index = i; focusGame(); }
        }, 150);
    }
    function startDone() {
        window.__chDone = (appid, preview) => doneAdd(appid, preview);   // called by the downloads part
        setInterval(doneFlush, 1500);
        document.addEventListener('visibilitychange', () => setTimeout(doneFlush, 600));
        window.addEventListener('focus', () => setTimeout(doneFlush, 600));
        window.addEventListener('pagehide', () => { try { if (outWin && !outWin.closed) outWin.close(); } catch (e) { /* ignore */ } });
    }
    const launchActs = {};   // Steam's launch action id -> appid, while Steam is starting a game
    function hookLaunches() {
        let A = null;
        try { A = opener().SteamClient.Apps; } catch (e) { return; }
        const appOf = gid => {
            const t = String(gid || '');
            if (!/^\d+$/.test(t)) return '';
            try { return BigInt(t) > 0xffffffffn ? String(BigInt(t) >> 32n) : t; } catch (e) { return t; }
        };
        const mine = (act, gid) => { const W = launchWait; return W && !W.ok && (W.action === act || W.appid === launchActs[act] || (gid && W.appid === appOf(gid))) ? W : null; };
        const on = (name, fn) => { try { if (typeof A[name] === 'function') A[name](fn); } catch (e) { /* not in this Steam */ } };
        // (action id, game id, action name, source)
        on('RegisterForGameActionStart', (...args) => {
            let act = args[0], app = appOf(args[1]), name = String(args[2] || '');
            if (typeof act !== 'number') {   // an older Steam: find the parts by shape
                name = String(args.find(a => typeof a === 'string' && /Launch/i.test(a)) || '');
                app = String(args.find(a => (typeof a === 'string' || typeof a === 'number') && /^\d{2,}$/.test(String(a)) && String(a) !== String(args[0])) || '');
                act = null;
            }
            if (!/Launch/i.test(name) || !app) return;
            if (act != null) launchActs[act] = app;
            launchFx(app);
            if (launchWait && launchWait.appid === app && act != null) launchWait.action = act;
        });
        // (action id, game id, action name, step, details): Steam's own launch steps
        on('RegisterForGameActionTaskChange', (act, gid, name, task, details) => {
            const W = mine(act, gid);
            if (!W) return;
            if (W.action == null) W.action = act;
            const t = String(task || '');
            if (t === 'Failed') W.fail($t('ما اشتغلت اللعبة'));
            else if (t === 'Completed') W.end();
            else W.stage(t, details);
        });
        // Steam needs an answer (which version to start, a cloud save conflict…): step aside so you can answer it
        const aside = act => { const W = mine(act); if (W) { W.ok = true; const f = document.getElementById('ch-launch'); if (f) f.click(); } };
        on('RegisterForGameActionUserRequest', aside);
        on('RegisterForGameActionShowUI', aside);
        on('RegisterForGameActionShowError', act => { const W = mine(act); if (W) W.fail($t('ما قدر ستيم يشغّل اللعبة')); });
        // (action id): the launch is over: the game's window is up, or it stopped
        on('RegisterForGameActionEnd', act => {
            const W = mine(act);
            delete launchActs[act];
            if (W) W.end();
        });
    }

    // ---------- Right-click a game: Steam's own game menu ----------
    // Steam builds that menu (Play, Add to Favorites, Add to, Manage, Properties…) from a component it
    // does not share. Its own game list (under the theme) opens it on right-click, so we borrow it from
    // there once, without showing anything, and then open the same menu for any game.
    let steamMenu = null;   // { type, props }
    function findSteamMenu() {
        if (steamMenu) return steamMenu;
        const O = opener();
        const API = O && O.MILLENNIUM_API, J = O && O.SP_JSX_FACTORY;
        if (!API || !J || typeof API.showContextMenu !== 'function') return null;
        let row = null, handler = null;
        for (const d of document.querySelectorAll('div')) {
            if (root && root.contains(d)) continue;
            const pk = Object.keys(d).find(k => k.startsWith('__reactProps'));
            const fn = pk && d[pk] && d[pk].onContextMenu;
            if (typeof fn === 'function' && /this\.OnClick\(e,!0|mostavailable/.test(String(fn))) { row = d; handler = fn; break; }
        }
        if (!row) return null;
        let mgr = null;
        try { const tmp = API.showContextMenu(J.jsx('div', {}), document.body, { bCreateHidden: true }); mgr = tmp.m_ContextMenuManager; try { tmp.ForceHide(); } catch (e) { /* ignore */ } } catch (e) { return null; }
        if (!mgr || typeof mgr.CreateContextMenuInstance !== 'function') return null;
        const own = Object.prototype.hasOwnProperty.call(mgr, 'CreateContextMenuInstance');
        const orig = mgr.CreateContextMenuInstance;
        let got = null;
        // for this one call, take the menu Steam asks for instead of showing it
        mgr.CreateContextMenuInstance = function (content) {
            got = content;
            return { Show() {}, Hide() {}, ForceHide() {}, SetOnHideCallback(cb) { try { cb(); } catch (e) { /* ignore */ } } };
        };
        try {
            handler({ shiftKey: false, ctrlKey: false, metaKey: false, altKey: false, button: 2, preventDefault() {}, stopPropagation() {}, currentTarget: row, target: row, clientX: 0, clientY: 0 });
        } catch (e) { /* ignore */ }
        finally { if (own) mgr.CreateContextMenuInstance = orig; else delete mgr.CreateContextMenuInstance; }
        if (got && typeof got.type === 'function' && got.props && got.props.overview) steamMenu = { type: got.type, props: got.props };
        return steamMenu;
    }
    function openSteamMenu(appid, ev) {
        const m = findSteamMenu();
        const O = opener();
        const ov = appOv(appid);
        if (!m || !ov) return false;
        try {
            const props = { ...m.props, overview: ov, includeMultiSelect: false, strCollectionId: undefined, ownerWindow: m.props.ownerWindow || window };
            O.MILLENNIUM_API.showContextMenu(O.SP_JSX_FACTORY.jsx(m.type, props), ev);
            return true;
        } catch (e) { steamMenu = null; return false; }
    }

    // ---------- Control center ----------
    const CC_ITEMS = [
        { icon: '👥', label: $t('الأصدقاء'), url: 'steam://open/friends' },
        { icon: '⬇', label: $t('التنزيلات'), url: 'steam://open/downloads' },
        { icon: '🖼', label: $t('لقطات الشاشة'), url: 'steam://open/screenshots' },
        { icon: '🛒', label: $t('المتجر'), url: 'steam://store' },
        { icon: '🎮', label: $t('الشاشة الكبيرة'), url: 'steam://open/bigpicture' },
        { icon: '⚙', label: $t('إعدادات الثيم'), run: () => openSettings() },
        { icon: '🔧', label: $t('إعدادات ستيم'), url: 'steam://open/settings' },
    ];
    let ccEl = null, ccIndex = 0;
    function buildCC() {
        ccEl = el('div', 'ch-cc');
        CC_ITEMS.forEach((it, i) => {
            const b = el('div', 'ch-cc-item');
            b.appendChild(el('div', 'ch-cc-icon', it.icon));
            b.appendChild(el('div', 'ch-cc-label', it.label));
            b.onclick = () => { ccIndex = i; ccRun(); };
            ccEl.appendChild(b);
        });
        root.appendChild(ccEl);
    }
    function ccOpen() { S.zone = 'cc'; ccIndex = 0; ccEl.classList.add('ch-show'); sSelect(); ccRender(); focusGame(true); }
    function ccClose() { ccEl.classList.remove('ch-show'); S.zone = 'tiles'; sBack(); focusGame(true); }
    function ccRender() { [...ccEl.children].forEach((c, i) => c.classList.toggle('ch-focus', i === ccIndex)); }
    function ccRun() {
        const it = CC_ITEMS[ccIndex];
        sSelect();
        ccClose();
        if (it.run) it.run(); else steamUrl(it.url);
    }

    // ---------- Languages ----------
    // The theme's and Steam's, each on its own. The work itself is done at the top of this file, so a change
    // means loading Steam's interface again: a few seconds, and a running game does not notice.
    const STEAM_NAMES = 'english=English|german=Deutsch|french=Français|italian=Italiano|spanish=Español|latam=Español (Latinoamérica)|portuguese=Português|brazilian=Português (Brasil)|' +
        'russian=Русский|ukrainian=Українська|bulgarian=Български|turkish=Türkçe|polish=Polski|dutch=Nederlands|swedish=Svenska|danish=Dansk|norwegian=Norsk|finnish=Suomi|czech=Čeština|hungarian=Magyar|' +
        'romanian=Română|greek=Ελληνικά|japanese=日本語|koreana=한국어|schinese=简体中文|tchinese=繁體中文|thai=ไทย|vietnamese=Tiếng Việt|indonesian=Bahasa Indonesia|malay=Bahasa Melayu|arabic=العربية';
    const steamOwn = (() => { try { return new URLSearchParams(opener().location.search).get('LANGUAGE') || 'english'; } catch (e) { return 'english'; } })();
    const steamOwnName = (('|' + STEAM_NAMES).split('|' + steamOwn + '=')[1] || 'Steam').split('|')[0];
    const THEME_LANGS = [{ id: 'ar', name: 'العربية' }, { id: 'en', name: 'English' }];
    // Steam's own language stays as it is; Arabic is what the theme adds
    const STEAM_LANGS = [{ id: 'own', name: steamOwnName }].concat(steamOwn === 'arabic' ? [] : [{ id: 'ar', name: 'العربية' }]);
    const langsRunning = (lang, steam) => (lang === 'en') === $t.en && (steam === 'ar') === ($t.steam === 'ar');
    function applyLanguages(lang, steam) {
        CFG.lang = lang;
        CFG.steamLang = steam;
        saveSettings();
        const w = el('div', 'ch-su-wait');
        w.dir = lang === 'en' ? 'ltr' : 'rtl';
        w.append(el('div', 'ch-su-spin'), el('div', 'ch-su-wait-text', lang === 'en' ? 'One moment, changing the language…' : 'لحظة، نغيّر اللغة…'));
        document.body.appendChild(w);
        requestAnimationFrame(() => w.classList.add('ch-show'));
        setTimeout(() => { if (UPD) UPD.restart(); else location.reload(); }, 900);
    }

    // ---------- First start: the setup ----------
    // The whole screen, one question per page, like setting up a console: with the arrows, the mouse or a
    // controller. Every choice shows its effect at once; only the languages wait for the end.
    const SETUP_VER = 1;
    let setupEl = null;
    const setupOpen = () => !!setupEl;
    const SU_ICONS = {
        lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.7 3.8 6 3.8 9s-.8 6.3-3.8 9c-3-2.7-3.8-6-3.8-9S9 5.7 12 3z"/>',
        steam: '<rect x="3" y="4.5" width="18" height="15" rx="2.6"/><path d="M3 9.3h18M6.3 6.9h.01M8.9 6.9h.01"/>',
        color: '<path d="M12 3.3c3.7 4.2 6.1 7.2 6.1 10.4a6.1 6.1 0 0 1-12.2 0c0-3.2 2.4-6.2 6.1-10.4z"/><path d="M9.2 14.2a2.9 2.9 0 0 0 2.8 2.8"/>',
        view: '<rect x="3" y="5.5" width="8.5" height="13" rx="2"/><path d="M15.5 8.5v7M20 8.5v7"/>',
        sound: '<path d="M4 9.7v4.6h3.3L12 18.3V5.7L7.3 9.7z"/><path d="M15.3 9.2a4 4 0 0 1 0 5.6M17.9 6.7a7.6 7.6 0 0 1 0 10.6"/>',
        notice: '<path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0zM7.5 5.5H4.6c0 3 1 4.7 3.2 5M16.5 5.5h2.9c0 3-1 4.7-3.2 5M12 14v3.5M8.6 20h6.8"/>',
        done: '<path d="M4.8 12.7l4.7 4.7L19.4 7"/>',
        off: '<path d="M4 9.7v4.6h3.3L12 18.3V5.7L7.3 9.7z"/><path d="M15.7 9.7l5 5M20.7 9.7l-5 5"/>',
    };
    const suIcon = (name, cls) => {
        const s = el('span', cls);
        s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + SU_ICONS[name] + '</svg>';
        return s;
    };

    function openSetup(again) {
        if (setupEl) return;
        // ----- the choices: what is on now is chosen already -----
        const pick = {
            lang: CFG.lang || (/(^|,)ar\b/i.test((navigator.languages || []).join(',')) ? 'ar' : 'en'),
            steam: STEAM_LANGS.length < 2 ? 'own' : CFG.steamLang || 'own',
        };
        const en = () => pick.lang === 'en';
        const say = (ar, e) => (en() ? e : ar);
        let texts = [], fixed = [];                 // every text in both languages: [element, Arabic, English]
        const put = (tag, cls, ar, e, list) => { const n = el(tag, cls, say(ar, e)); (list || texts).push([n, ar, e]); return n; };
        const cover = (node, i) => {
            const g = S.games[i];
            if (g) firstWorking(portraitUrls(g)).then(u => { if (u) { node.style.backgroundImage = 'url("' + u + '")'; node.classList.add('ch-has'); } });
            return node;
        };
        const art = (node, i) => {
            const g = S.games[i || 0];
            if (g) heroFor(g).then(u => { if (u) { node.style.backgroundImage = 'url("' + u + '")'; node.classList.add('ch-has'); } }).catch(() => {});
            return node;
        };
        const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

        // a small Steam window: its bar in Steam's language, the theme's home screen in the theme's
        const steamWords = id => {
            const ar = ['عرض', 'الأصدقاء', 'الألعاب', 'المتجر', 'المكتبة', 'المجتمع'], own = ['View', 'Friends', 'Games', 'Store', 'Library', 'Community'];
            if (id === 'ar') return ar;
            if ($t.steam !== 'ar' && steamOwn !== 'english') { try { const m = opener().LocalizationManager.m_mapTokens; return own.map(k => m.get('Menu_' + k) || k); } catch (e) { /* the English words */ } }
            return own;
        };
        const smallSteam = id => {
            const w = el('div', 'ch-su-win'), x = steamWords(id);
            w.dir = id === 'ar' ? 'rtl' : 'ltr';
            const bar = el('div', 'ch-su-win-bar');
            bar.append(el('b', null, 'Steam'), ...x.slice(0, 3).map(t => el('i', null, t)));
            const nav = el('div', 'ch-su-win-nav');
            nav.append(...x.slice(3).map((t, i) => el('b', i === 1 ? 'ch-on' : '', t)));
            const home = el('div', 'ch-su-win-home');
            home.dir = en() ? 'ltr' : 'rtl';
            const tabs = el('div', 'ch-su-win-tabs');
            tabs.append(el('b', 'ch-on', say('الكل', 'All')), el('i', null, say('المثبّتة', 'Installed')), el('i', null, say('لعبتها مؤخرًا', 'Recent')));
            const tiles = el('div', 'ch-su-win-tiles');
            tiles.append(...many(5, i => cover(el('span'), i)));
            home.append(tabs, tiles, el('div', 'ch-su-win-play', say('▶ تشغيل', '▶ Play')));
            w.append(bar, nav, home);
            return w;
        };
        const smallHome = view => {
            const s = el('div', 'ch-su-scr');
            if (view === 'row') {
                const g = S.games[0];
                s.append(art(el('div', 'ch-su-scr-art')), el('div', 'ch-su-scr-name', g ? g.name : ''));
                const r = el('div', 'ch-su-scr-row');
                r.append(...many(6, i => cover(el('span'), i)));
                s.appendChild(r);
            } else {
                const r = el('div', 'ch-su-scr-grid');
                r.append(...many(18, i => cover(el('span'), i)));
                s.appendChild(r);
            }
            return s;
        };

        // ----- colours -----
        const COLORS = [['gray', 'رمادي', 'Gray'], ['graphite', 'رمادي غامق', 'Graphite'], ['blue', 'أزرق', 'Blue'], ['purple', 'بنفسجي', 'Purple'], ['red', 'أحمر', 'Red'], ['green', 'أخضر', 'Green'], ['gold', 'ذهبي', 'Gold']]
            .map(([id, ar, e]) => ({ id, name: [ar, e], c: PALETTES.find(p => p.id === id) }));
        const isColor = c => c.bg === CFG.colorBg && c.glow === CFG.colorGlow && c.accent === CFG.colorAccent;
        if (!COLORS.some(o => isColor(o.c))) COLORS.unshift({ id: 'mine', name: ['لونك الحالي', 'Your color'], c: { bg: CFG.colorBg, glow: CFG.colorGlow, accent: CFG.colorAccent } });

        // ----- the place of the trophy notice: six on a small picture of the screen, or the user's own spot -----
        const SPOTS = { tl: [0, 0], tc: [0.5, 0], tr: [1, 0], bl: [0, 1], bc: [0.5, 1], br: [1, 1] };
        const spotNow = () => {
            if (CFG.toastCorner === 'steam') return 'br';
            if (CFG.toastCorner !== 'custom') return CFG.toastCorner;
            return Object.keys(SPOTS).find(k => Math.abs(SPOTS[k][0] - CFG.toastFx) < 0.02 && Math.abs(SPOTS[k][1] - CFG.toastFy) < 0.02) || '';
        };
        let chip = null;
        const moveChip = () => {
            if (!chip) return;
            const s = SPOTS[spotNow()] || [+CFG.toastFx || 0, +CFG.toastFy || 0];
            chip.style.left = 3 + s[0] * 94 + '%';
            chip.style.top = 6 + s[1] * 88 + '%';
            chip.style.transform = 'translate(' + -s[0] * 100 + '%,' + -s[1] * 100 + '%)';
        };

        // ----- the pages -----
        const PAGES = [
            { id: 'hello' },
            {
                id: 'lang', h: ['لغة الثيم', 'Theme language'], sub: ['الشاشة الرئيسية والإعدادات والكؤوس وقائمة الأصدقاء', 'The home screen, settings, trophies and friends list'],
                ltr: true,      // the two cards keep their places while the page changes direction
                opts: [{ id: 'en', name: ['English', 'English'], text: ['من اليسار لليمين', 'Left to right'], pic: () => el('div', 'ch-su-letter', 'A') },
                    { id: 'ar', name: ['العربية', 'العربية'], text: ['من اليمين لليسار', 'Right to left'], pic: () => el('div', 'ch-su-letter', 'ع') }],
                get: () => pick.lang, set: id => { pick.lang = id; translate(); },
            },
            {
                id: 'steam', h: ['لغة ستيم والمتجر', 'Steam and store language'], sub: ['القوائم والنوافذ والدردشة والمتجر. عادي تكون غير لغة الثيم', 'Menus, windows, chat and the store. It can differ from the theme’s language'],
                ltr: true, opts: STEAM_LANGS.map(l => ({
                    id: l.id, name: [l.name, l.name], pic: () => smallSteam(l.id),
                    text: l.id === 'ar' ? ['ستيم كامل بالعربي', 'All of Steam in Arabic'] : ['لغة ستيم الأصلية', 'Steam’s own language'],
                })),
                get: () => pick.steam, set: id => { pick.steam = id; },
            },
            {
                id: 'color', h: ['اختر لونك', 'Pick your color'], sub: ['يتغيّر الثيم وستيم كله معه', 'The theme and all of Steam follow it'],
                opts: COLORS.map(o => ({ id: o.id, name: o.name, pic: () => { const d = el('div', 'ch-su-ball'); d.style.setProperty('--c1', o.c.glow); d.style.setProperty('--c2', o.c.bg); return d; } })),
                get: () => (COLORS.find(o => isColor(o.c)) || COLORS[0]).id,
                set: id => {
                    const c = COLORS.find(o => o.id === id).c, old = backdrop.cloneNode();
                    const now = themeVars(); Object.keys(now).forEach(k => old.style.setProperty(k, now[k]));
                    CFG.colorBg = c.bg; CFG.colorGlow = c.glow; CFG.colorAccent = c.accent;
                    saveSettings(); applyLook();
                    backdrop.after(old);        // the old colour fades away over the new one
                    old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => old.remove();
                },
            },
            {
                id: 'view', h: ['شكل الشاشة الرئيسية', 'Home screen layout'], sub: ['تبدّل بينهم أي وقت بزر V', 'Switch between them any time with the V key'],
                opts: [{ id: 'row', name: ['صف واحد', 'One row'], text: ['لعبة كبيرة وخلفيتها تملى الشاشة', 'One big game, its art fills the screen'], pic: () => smallHome('row') },
                    { id: 'grid', name: ['كل الألعاب', 'All games'], text: ['مكتبتك كلها قدّامك', 'Your whole library at a glance'], pic: () => smallHome('grid') }],
                get: () => (CFG.view === 'grid' ? 'grid' : 'row'),
                set: id => { CFG.view = id; saveSettings(); applyViewClass(); renderTiles(false); focusGame(true); },
            },
            {
                id: 'sound', h: ['الصوت', 'Sound'], sub: ['اسمع الفرق وأنت تختار', 'Hear the difference as you choose'],
                opts: [{ id: 'all', name: ['أصوات وموسيقى', 'Sounds and music'], text: ['مع موسيقى هادية في الشاشة الرئيسية', 'With calm music on the home screen'], pic: () => { const b = el('div', 'ch-su-eq'); b.append(...many(7, () => el('i'))); return b; } },
                    { id: 'fx', name: ['أصوات بس', 'Sounds only'], text: ['التنقّل وتشغيل الألعاب والكؤوس', 'Moving around, launching games, trophies'], pic: () => suIcon('sound', 'ch-su-pic') },
                    { id: 'off', name: ['بدون صوت', 'Silent'], text: ['ولا صوت من الثيم', 'Nothing from the theme'], pic: () => suIcon('off', 'ch-su-pic') }],
                get: () => (!CFG.sound ? 'off' : CFG.music ? 'all' : 'fx'),
                set: id => { CFG.sound = id !== 'off'; CFG.music = id === 'all'; saveSettings(); updateMuteBtn(); updateMusic(); },
            },
            {
                id: 'notice', h: ['وين يطلع إشعار الكأس؟', 'Where should trophies pop up?'], sub: ['داخل الألعاب وعلى سطح المكتب', 'Inside games and on the desktop'],
                ltr: true, cols: 3, opts: Object.keys(SPOTS).map(id => ({ id })),
                get: spotNow,
                set: id => {
                    // the corner Steam uses anyway stays Steam's choice
                    if (id === 'br' && CFG.toastCorner === 'steam') return;
                    if (CORNERS[id] !== undefined) CFG.toastCorner = id; else { CFG.toastCorner = 'custom'; CFG.toastFx = SPOTS[id][0]; CFG.toastFy = SPOTS[id][1]; }
                    saveSettings(); applyToastCorner();
                },
                build: (box, page) => {
                    const scr = el('div', 'ch-su-tv');
                    scr.style.aspectRatio = Math.max(1.3, Math.min(2.5, (window.screen.width || 1920) / (window.screen.height || 1080)));
                    scr.appendChild(art(el('div', 'ch-su-scr-art')));
                    page.nodes = page.opts.map(o => { const s = el('div', 'ch-su-spot ch-su-spot-' + o.id); scr.appendChild(s); return s; });
                    chip = el('div', 'ch-su-chip');
                    chip.dir = en() ? 'ltr' : 'rtl';
                    const tx = el('div'); tx.append(put('div', 'ch-su-chip-k', 'كأس ذهبي', 'Gold trophy'), put('div', 'ch-su-chip-t', 'كذا يطلع لك', 'Pops up here'));
                    chip.append(cupSvg(2, 26), tx);
                    scr.appendChild(chip);
                    box.append(scr, put('div', 'ch-su-note', 'تبيه بمكان محدد بالضبط؟ اسحبه من ⚙ الإعدادات', 'Want it in an exact spot? Drag it there from ⚙ Settings'));
                    moveChip();
                },
            },
            {
                id: 'done', h: ['كل شي جاهز', 'You’re all set'], sub: ['تقدر تغيّر أي شي بعدين من ⚙ الإعدادات', 'You can change any of this later in ⚙ Settings'],
                build: box => {
                    const nameOf = id => { const p = PAGES.find(x => x.id === id), o = p.opts.find(x => x.id === p.get()); return o && o.name ? say(o.name[0], o.name[1]) : ''; };
                    const SPOT = { tl: ['فوق يسار', 'Top left'], tc: ['فوق بالوسط', 'Top center'], tr: ['فوق يمين', 'Top right'], bl: ['تحت يسار', 'Bottom left'], bc: ['تحت بالوسط', 'Bottom center'], br: ['تحت يمين', 'Bottom right'], '': ['مكانك الخاص', 'Your own spot'] }[spotNow()];
                    const sum = el('div', 'ch-su-sum');
                    [['lang', 'لغة الثيم', 'Theme', nameOf('lang')], ['steam', 'ستيم والمتجر', 'Steam and store', nameOf('steam')], ['color', 'اللون', 'Color', nameOf('color')],
                        ['view', 'الشاشة الرئيسية', 'Home screen', nameOf('view')], ['sound', 'الصوت', 'Sound', nameOf('sound')], ['notice', 'إشعار الكأس', 'Trophy notice', say(SPOT[0], SPOT[1])]].forEach(([id, ar, e, v]) => {
                        const c = el('div', 'ch-su-sum-one'), t = el('div');
                        const val = el('div', 'ch-su-sum-v', v); val.dir = 'auto';
                        t.append(el('div', 'ch-su-sum-k', say(ar, e)), val);
                        c.append(suIcon(id, 'ch-su-sum-i'), t);
                        c.onclick = () => { const n = PAGES.findIndex(p => p.id === id); sSelect(); show(n, -1); };
                        sum.appendChild(c);
                    });
                    const tips = el('div', 'ch-su-tips');
                    [['F', 'ابحث عن لعبة', 'Find a game'], ['T', 'كؤوسك ومستواك', 'Your trophies and level'], ['C', 'مركز التحكم', 'Control center'], ['🖱', 'كلك يمين على أي لعبة: قائمة ستيم', 'Right-click a game for Steam’s menu']].forEach(([k, ar, e]) => {
                        const t = el('div', 'ch-su-tip'); t.append(el('span', 'ch-su-key', k), el('span', null, say(ar, e))); tips.appendChild(t);
                    });
                    box.append(sum, tips);
                },
            },
        ].filter(p => p.id !== 'steam' || STEAM_LANGS.length > 1);

        // ----- the frame -----
        const wrap = own(el('div')); wrap.id = 'ch-setup'; wrap.tabIndex = -1;
        const backdrop = el('div', 'ch-su-back'), stage = el('div', 'ch-su-stage'), foot = el('div', 'ch-su-foot'), dots = el('div', 'ch-su-dots');
        backdrop.appendChild(el('div', 'ch-su-light'));
        const btn = (cls, ar, e, run) => { const b = put('div', 'ch-su-btn ' + cls, ar, e, fixed); b.setAttribute('role', 'button'); b.onclick = () => { zone = 'foot'; footAt = footList().indexOf(b); run(); }; return b; };
        const bBack = btn('ch-su-b-back', 'رجوع', 'Back', () => go(-1));
        const bSkip = btn('ch-su-b-skip', 'خلّ الباقي زي ما هو', 'Keep the rest as it is', () => { sSelect(); show(PAGES.length - 1, 1); });
        const bNext = btn('ch-su-b-next', 'التالي', 'Next', () => go(1));
        const ends = el('div', 'ch-su-ends'); ends.append(bSkip, bNext);
        const hint = el('div', 'ch-su-hint');
        [['← →', 'Ⓛ'], ['اختيار', 'Choose', 1], ['Enter', 'Ⓐ'], ['التالي', 'Next', 1], ['Esc', 'Ⓑ'], ['رجوع', 'Back', 1]].forEach(([a, b, word]) => {
            if (word) { hint.appendChild(put('span', 'ch-su-hint-w', a, b, fixed)); return; }
            const k = el('span', 'ch-su-key', a); k.dataset.pad = b; hint.appendChild(k);
        });
        const start = el('div', 'ch-su-ends-start'); start.appendChild(bBack);
        foot.append(start, hint, ends);
        dots.append(...PAGES.slice(1).map(() => el('i')));
        wrap.append(backdrop, el('div', 'ch-stars'), el('div', 'ch-su-drag'), dots, stage, foot);

        // ----- moving around -----
        let at = -1, pageEl = null, zone = 'opts', footAt = 0, busy = false, begun = false, raf = 0;
        const page = () => PAGES[at];
        const footList = () => [bBack, bSkip, bNext].filter(b => !b.classList.contains('ch-off'));
        const chosen = () => { const p = page(); return p.opts ? p.opts.findIndex(o => o.id === p.get()) : -1; };
        function draw() {
            const p = page(), i = chosen();
            (p.nodes || []).forEach((n, k) => { n.classList.toggle('ch-on', k === i); n.classList.toggle('ch-focus', k === i && zone === 'opts'); n.setAttribute('aria-checked', String(k === i)); });
            const f = footList();
            [bBack, bSkip, bNext].forEach(b => b.classList.toggle('ch-focus', zone === 'foot' && f[footAt] === b));
        }
        // the page's language changed: every text on it, where it stands
        function translate() {
            wrap.dir = en() ? 'ltr' : 'rtl'; wrap.lang = en() ? 'en' : 'ar'; wrap.setAttribute('data-ch-own', wrap.dir);
            texts.concat(fixed).forEach(([n, ar, e]) => {
                const t = say(ar, e);
                if (n.textContent === t) return;
                n.textContent = t;
                n.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
            });
        }
        function choose(i) {
            const p = page(), o = p.opts && p.opts[i];
            if (!o) return;
            const same = i === chosen();
            zone = 'opts';
            if (!same) { p.set(o.id); if (p.id === 'notice') moveChip(); }
            draw();
            if (!same) sMove();
        }
        function sideways(d) {
            const p = page();
            if (p.id === 'hello') return;
            if (zone === 'foot' || !p.opts) {
                const f = footList(), k = footAt + (en() ? d : -d);
                if (k >= 0 && k < f.length && k !== footAt) { footAt = k; sMove(); draw(); }
                return;
            }
            const step = p.ltr || en() ? d : -d, i = chosen(), n = p.opts.length;
            if (i < 0) { choose(d > 0 ? 2 : 0); return; }                               // the user's own spot: to the nearest side
            if (p.cols && Math.floor((i + step) / p.cols) !== Math.floor(i / p.cols)) return;
            if (i + step >= 0 && i + step < n) choose(i + step);
        }
        function updown(d) {
            const p = page(), i = chosen();
            if (p.id === 'hello') return;
            if (zone === 'foot') { if (d < 0 && p.opts) { zone = 'opts'; sMove(); draw(); } return; }
            if (p.cols && i >= 0 && i + d * p.cols >= 0 && i + d * p.cols < p.opts.length) { choose(i + d * p.cols); return; }
            if (d > 0) { zone = 'foot'; footAt = footList().indexOf(bNext); sMove(); draw(); }
        }
        function press() {
            const f = footList();
            if (zone === 'foot' && f[footAt] && page().id !== 'hello') f[footAt].onclick();
            else go(1);
        }
        function go(d) {
            if (busy) return;
            if (d < 0) {
                if (at <= (again ? 1 : 0)) { if (again) { sBack(); close(); } return; }
                sBack(); show(at - 1, -1);
            } else if (at === PAGES.length - 1) finish();
            else { sSelect(); show(at + 1, 1); }
        }
        const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
        function show(i, d) {
            const old = pageEl, first = at < 0;
            at = i; texts = []; chip = null; busy = true;
            const p = page();
            zone = p.opts ? 'opts' : 'foot';
            pageEl = el('div', 'ch-su-page ch-su-p-' + p.id);
            if (p.id === 'hello') hello(pageEl);
            else {
                const box = el('div', 'ch-su-cards' + (p.opts && !p.build ? ' ch-n' + p.opts.length : ''));
                pageEl.append(suIcon(p.id, 'ch-su-ico'), put('div', 'ch-su-h', p.h[0], p.h[1]), put('div', 'ch-su-sub', p.sub[0], p.sub[1]), box);
                if (p.ltr) box.dir = 'ltr';
                p.nodes = null;
                if (p.build) p.build(box, p);
                else p.nodes = p.opts.map(o => {
                    const c = el('div', 'ch-su-card'), words = el('div', 'ch-su-words');
                    words.appendChild(put('div', 'ch-su-name', o.name[0], o.name[1]));
                    if (o.text) words.appendChild(put('div', 'ch-su-text', o.text[0], o.text[1]));
                    c.append(o.pic(), words);
                    box.appendChild(c);
                    return c;
                });
                (p.nodes || []).forEach((c, k) => { c.setAttribute('role', 'radio'); c.onclick = () => choose(k); c.ondblclick = () => { if (chosen() === k) go(1); }; });
            }
            stage.appendChild(pageEl);
            // forward: from the side where the text ends
            const x = (en() ? 1 : -1) * d * 7;
            if (old) old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + -x + 'vw)' }], { duration: 240, easing: 'ease-in', fill: 'forwards' }).onfinish = () => old.remove();
            pageEl.animate([{ opacity: 0, transform: first ? 'scale(0.96)' : 'translateX(' + x + 'vw)' }, { opacity: 1, transform: 'none' }], { duration: first ? 900 : 460, delay: old ? 150 : 0, easing: EASE, fill: 'backwards' });
            Array.from(pageEl.querySelectorAll('.ch-su-card, .ch-su-tv, .ch-su-sum-one, .ch-su-tip')).forEach((c, k) => c.animate([{ opacity: 0, transform: 'translateY(28px) scale(0.96)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 230 + k * 45, easing: EASE, fill: 'backwards' }));
            setTimeout(() => { busy = false; }, old ? 260 : 60);
            // the frame around it
            const last = i === PAGES.length - 1;
            wrap.classList.toggle('ch-hello', p.id === 'hello');
            [...dots.children].forEach((n, k) => { n.classList.toggle('ch-on', k === i - 1); n.classList.toggle('ch-past', k < i - 1); });
            bSkip.classList.toggle('ch-off', last || i < PAGES.findIndex(x => x.id === 'color'));
            relabel(bNext, last ? (langsRunning(pick.lang, pick.steam) ? ['ادخل', 'Let’s go'] : ['طبّق وادخل', 'Apply and go in']) : ['التالي', 'Next']);
            relabel(bBack, again && i === 1 ? ['إلغاء', 'Cancel'] : ['رجوع', 'Back']);
            footAt = footList().indexOf(bNext);
            draw();
        }
        const relabel = (b, t) => { const r = fixed.find(x => x[0] === b); r[1] = t[0]; r[2] = t[1]; b.textContent = say(t[0], t[1]); };
        // the first page speaks both languages until one is chosen
        function hello(box) {
            const pic = accountAvatar() || cachedAvatar(), em = el('div', 'ch-su-em');
            if (pic) { const i = el('img'); i.src = pic; i.alt = ''; em.appendChild(i); } else em.innerHTML = DUCK.replace('#9cc3ff', 'rgb(' + themeVars()['--chx-star'] + ')');
            const chipName = profileChip && profileChip.querySelector('.ch-profile-name'), who = chipName && pic ? chipName.textContent : '';
            const hi = el('div', 'ch-su-hi');
            (CFG.lang ? [CFG.lang] : ['ar', 'en']).forEach(l => {
                const e = l === 'en', one = el('div', 'ch-su-hi-one'), big = el('div', 'ch-su-hi-big', e ? 'Welcome' : 'مرحبًا');
                one.dir = e ? 'ltr' : 'rtl'; one.lang = l;
                if (who) big.append(e ? ', ' : ' ', el('bdi', null, who));
                big.style.setProperty('--len', big.textContent.length);
                one.append(big, el('div', 'ch-su-hi-sub', e ? 'Let’s set up Steam the way you like it. It takes a minute.' : 'خلّنا نجهّز ستيم على ذوقك، كلها دقيقة'));
                hi.appendChild(one);
            });
            if (hi.children.length > 1) hi.classList.add('ch-both');
            const go1 = el('div', 'ch-su-btn ch-su-b-next ch-su-b-start', !CFG.lang ? 'ابدأ  ·  Start' : CFG.lang === 'en' ? 'Start' : 'ابدأ');
            go1.onclick = () => go(1);
            box.append(em, hi, go1);
        }

        // ----- keys, wheel, controller -----
        const mine = () => begun && setupEl === wrap && !webFront();
        const key = e => {
            if (!mine() || e.ctrlKey || e.altKey || e.metaKey) return;
            const k = e.key;
            if (k === 'Enter' || k === ' ') { if (!e.repeat) press(); } else if (k === 'Escape' || k === 'Backspace') { if (!e.repeat) go(-1); }
            else if (k === 'ArrowRight') sideways(1); else if (k === 'ArrowLeft') sideways(-1);
            else if (k === 'ArrowDown') updown(1); else if (k === 'ArrowUp') updown(-1);
            else if (k.length > 1 && k !== 'Tab') return;        // F-keys and the like stay Steam's
            e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        };
        const wheel = wheelStepper(60, 170);
        wrap.addEventListener('wheel', e => { e.preventDefault(); const d = mine() && zone === 'opts' ? wheel(e) : 0; if (d) sideways(page().ltr || en() ? d : -d); }, { passive: false });
        wrap.addEventListener('contextmenu', e => e.preventDefault());
        let last = null, held = 0;                // null: a button still held down from before is not a new press
        const pad = () => {
            raf = requestAnimationFrame(pad);
            const p = mine() && document.hasFocus() && [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(x => x && x.mapping === 'standard');
            if (!p) { last = null; return; }
            const b = n => !!(p.buttons[n] && p.buttons[n].pressed), ax = p.axes[0] || 0, ay = p.axes[1] || 0, now = performance.now();
            const s = { l: b(14) || ax < -0.6, r: b(15) || ax > 0.6, u: b(12) || ay < -0.6, d: b(13) || ay > 0.6, a: b(0) || b(9), b: b(1) };
            if (Object.values(s).some(Boolean)) wrap.classList.add('ch-pad');
            if (!last) { last = s; return; }
            const hit = (n, again2) => s[n] && (!last[n] ? (held = now + 400, true) : again2 && now > held ? (held = now + 150, true) : false);
            if (hit('l', 1)) sideways(-1); if (hit('r', 1)) sideways(1); if (hit('u')) updown(-1); if (hit('d')) updown(1);
            if (hit('a')) press(); if (hit('b')) go(-1);
            last = s;
        };

        // ----- the end -----
        function close() {
            window.removeEventListener('keydown', key, true);
            cancelAnimationFrame(raf);
            document.documentElement.classList.remove('ch-setup-on');
            setupEl = null;
            wrap.classList.add('ch-out');
            setTimeout(() => wrap.remove(), 750);
            renderTiles(true); focusGame(true);
            takeFocus();
        }
        function finish() {
            if (busy) return;
            busy = true;
            CFG.setup = SETUP_VER;
            CFG.lang = pick.lang; CFG.steamLang = pick.steam;
            if (UPD) CFG.updLastRun = UPD.running;       // the setup has just shown what is new
            saveSettings();
            [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { if (CFG.sound) bell(f, 1.3, 0.045, i * 0.09); });
            padChord([261.63, 392, 523.25], 0.1, 0.5, 1.6, 0.04);
            if (langsRunning(pick.lang, pick.steam)) close(); else applyLanguages(pick.lang, pick.steam);
        }

        setupEl = wrap;
        window.addEventListener('keydown', key, true);
        document.body.appendChild(wrap);
        // behind the start screen it waits, already in place, until that one is gone
        const begin = () => {
            if (setupEl !== wrap) return;
            if (document.getElementById('ch-boot')) { setTimeout(begin, 60); return; }
            begun = true;
            translate();
            show(again ? 1 : 0, 1);
            try { wrap.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
            raf = requestAnimationFrame(pad);
            padChord([261.63, 392, 523.25, 659.25], 0.25, 0.7, 2.2, 0.035);
            setTimeout(() => { if (setupEl === wrap) document.documentElement.classList.add('ch-setup-on'); }, 800);
        };
        if (document.getElementById('ch-boot')) wrap.classList.add('ch-show', 'ch-now');
        else requestAnimationFrame(() => wrap.classList.add('ch-show'));
        begin();
    }
    // By itself only once: on the home screen, straight from the start screen, never over a game or a store page.
    function setupIfNeeded() {
        if (CFG.setup >= SETUP_VER) return;
        const t0 = Date.now();
        const t = setInterval(() => {
            let games = 0; try { games = (opener().SteamUIStore.RunningApps || []).length; } catch (e) { /* not ready */ }
            if (Date.now() - t0 < 500 || games || webFront() || document.visibilityState !== 'visible' || !shown() || modalOpen()) return;
            if (bootActive && !document.getElementById('ch-boot')) return;
            clearInterval(t);
            openSetup(false);
        }, 150);
    }

    // ---------- Settings page ----------
    let settingsEl = null;
    function openSettings() {
        try { localStorage.setItem('consoleHome.setSeen', '1'); } catch (e) { /* ignore */ }
        document.querySelectorAll('#ch-root .ch-set-new').forEach(n => n.classList.remove('ch-set-new'));
        if (!settingsEl) buildSettings();
        refreshSettings();
        settingsEl.classList.add('ch-show');
        sSelect();
    }
    function closeSettings() {
        myPrevStop();
        settingsEl.classList.remove('ch-show');
        sBack();
    }
    function section(parent, title) {
        const s = el('div', 'ch-set-section');
        s.appendChild(el('div', 'ch-set-title', title));
        parent.appendChild(s);
        return s;
    }
    function rowEl(parent, label, control, hint) {
        const r = el('div', 'ch-set-row');
        const l = el('div', 'ch-set-label');
        l.appendChild(el('div', null, label));
        if (hint) l.appendChild(el('div', 'ch-set-hint', hint));
        r.appendChild(l);
        r.appendChild(control);
        parent.appendChild(r);
        return r;
    }
    const refreshers = [];
    function toggle(key, onChange) {
        const t = el('div', 'ch-switch');
        t.appendChild(el('div', 'ch-switch-knob'));
        t.onclick = () => { CFG[key] = !CFG[key]; saveSettings(); sMove(); refresh(); if (onChange) onChange(); };
        const refresh = () => t.classList.toggle('ch-on', !!CFG[key]);
        refreshers.push(refresh);
        return t;
    }
    function choices(key, options, onChange) {
        const box = el('div', 'ch-choices');
        options.forEach(o => {
            const b = el('div', 'ch-choice', o.label);
            if (o.color) { b.classList.add('ch-swatch'); b.style.setProperty('--sw', o.color); b.textContent = ''; b.title = o.label; }
            b.onclick = () => { CFG[key] = o.id; saveSettings(); sMove(); refresh(); if (onChange) onChange(); };
            b.dataset.id = o.id;
            box.appendChild(b);
        });
        const refresh = () => [...box.children].forEach(c => c.classList.toggle('ch-active', c.dataset.id === CFG[key]));
        refreshers.push(refresh);
        return box;
    }
    // Sound output: Windows' default, or one device (filled in when the settings open)
    function soundOutPicker() {
        const box = el('div', 'ch-choices ch-outs');
        const fill = async () => {
            const list = await soundOutputs();
            box.textContent = '';
            const opts = [{ id: '', label: $t('تلقائي (ويندوز)') }].concat(list.map(d => ({ id: d.deviceId, label: (d.label || $t('جهاز صوت')).replace(/\s*\([^)]*\)\s*$/, '') || d.label })));
            if (CFG.soundOut && !list.some(d => d.deviceId === CFG.soundOut)) opts.push({ id: CFG.soundOut, label: (CFG.soundOutLabel || $t('الجهاز المختار')) + $t(' (مو موصول)') });
            opts.forEach(o => {
                const b = el('div', 'ch-choice', o.label);
                b.title = o.label;
                b.classList.toggle('ch-active', (CFG.soundOut || '') === o.id);
                b.onclick = () => {
                    CFG.soundOut = o.id; CFG.soundOutLabel = o.id ? o.label : '';
                    saveSettings(); ctx(); applySoundOut(true);
                    [...box.children].forEach(c => c.classList.toggle('ch-active', c === b));
                    setTimeout(() => softNote(880, 0.5, 0.05), 250);
                };
                box.appendChild(b);
            });
        };
        refreshers.push(fill);
        return box;
    }
    function soundTest(btn) {
        const a = ctx();
        if (!a) { toast($t('✗ الصوت مو متاح في ستيم عندك')); return; }
        if (!CFG.sound) { CFG.sound = true; saveSettings(); refreshSettings(); updateMuteBtn(); }
        btn.textContent = '…';
        setTimeout(() => {
            const okRun = a.state === 'running';
            softNote(659.25, 0.7, 0.07); softNote(880, 0.9, 0.06, 0.18); softNote(1318.5, 1.1, 0.045, 0.36);
            const where = CFG.soundOut ? (CFG.soundOutLabel || $t('الجهاز المختار')) : $t('جهاز ويندوز التلقائي');
            btn.textContent = $t('🔊 جرّب الصوت');
            if (!okRun) toast($t('✗ ويندوز أو ستيم موقف الصوت (') + a.state + $t(') — اضغط أي زر وجرّب مرة ثانية'));
            else if (CFG.volume < 10) toast($t('🔈 الصوت واطي جداً — ارفع "مستوى الصوت"'));
            else toast($t('🔊 طلع الصوت على: ') + where + $t(' — إذا ما سمعته اختر جهاز ثاني فوق'));
        }, 350);
    }
    function textInput(key, placeholder) {
        const i = el('input', 'ch-input');
        i.type = 'text';
        i.placeholder = placeholder;
        i.maxLength = 40;
        i.oninput = () => { CFG[key] = i.value; saveSettings(); };
        refreshers.push(() => { if (document.activeElement !== i) i.value = $t(CFG[key] || ''); });
        return i;
    }
    // Colour setting: colour picker + "#RRGGBB" code box (both stay in sync) + reset.
    function colorRow(parent, label, key, hint) {
        const box = el('div', 'ch-color');
        const picker = el('input', 'ch-color-pick');
        picker.type = 'color';
        const hex = el('input', 'ch-input ch-hex');
        hex.type = 'text';
        hex.maxLength = 7;
        hex.spellcheck = false;
        hex.placeholder = DEFAULTS[key];
        const reset = el('div', 'ch-icon-btn ch-color-reset', '↺');
        reset.title = $t('اللون الافتراضي');
        const apply = (v, from) => {
            if (!/^#[0-9a-f]{6}$/i.test(v)) return false;
            CFG[key] = v.toLowerCase();
            saveSettings();
            applyLook();
            if (from !== picker) picker.value = CFG[key];
            if (from !== hex) hex.value = CFG[key];
            return true;
        };
        picker.oninput = () => apply(picker.value, picker);
        hex.oninput = () => {
            let v = hex.value.trim();
            if (v && v[0] !== '#') v = '#' + v;
            if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + v.slice(1).split('').map(c => c + c).join('');
            const ok = apply(v, hex);
            hex.classList.toggle('ch-bad', !ok && hex.value.trim().length > 0);
        };
        hex.onblur = () => { hex.value = CFG[key]; hex.classList.remove('ch-bad'); };
        reset.onclick = () => { apply(DEFAULTS[key]); sMove(); };
        refreshers.push(() => {
            picker.value = CFG[key];
            if (document.activeElement !== hex) { hex.value = CFG[key]; hex.classList.remove('ch-bad'); }
        });
        box.append(picker, hex, reset);
        rowEl(parent, label, box, hint);
    }
    function refreshSettings() { refreshers.forEach(f => f()); }

    function buildSettings() {
        settingsEl = el('div', 'ch-settings');
        const panel = el('div', 'ch-set-panel');
        const head = el('div', 'ch-set-head');
        head.appendChild(el('div', 'ch-set-h1', $t('⚙ إعدادات الثيم')));
        const close = el('div', 'ch-icon-btn', '✕');
        close.onclick = closeSettings;
        head.appendChild(close);
        panel.appendChild(head);
        const body = el('div', 'ch-set-body');
        panel.appendChild(body);

        // Languages: first thing on the page, readable in both. The theme's and Steam's, each on its own;
        // they are put in place together, with one press.
        const want = { lang: CFG.lang, steam: CFG.steamLang };
        const sLang = section(body, 'اللغة · Language');
        const langChoices = (list, key) => {
            const box = el('div', 'ch-choices ch-keep');
            list.forEach(l => {
                const b = el('div', 'ch-choice', l.name);
                b.dataset.id = l.id;
                b.onclick = () => { if (want[key] === l.id) return; want[key] = l.id; sMove(); langDraw(); };
                box.appendChild(b);
            });
            return box;
        };
        const themeBox = langChoices(THEME_LANGS, 'lang'), steamBox = langChoices(STEAM_LANGS.slice().reverse(), 'steam');       // Arabic first in both
        rowEl(sLang, $t('لغة الثيم'), themeBox, $t('الشاشة الرئيسية، الإعدادات، الكؤوس وقائمة الأصدقاء'));
        const steamRow = rowEl(sLang, $t('لغة ستيم والمتجر'), steamBox, ' ');
        const langGo = el('div', 'ch-btn ch-primary ch-small', $t('تطبيق'));
        langGo.onclick = () => { sSelect(); applyLanguages(want.lang || 'ar', want.steam || 'own'); };
        const goRow = rowEl(sLang, $t('طبّق اللغة الجديدة'), langGo, $t('واجهة ستيم تعيد تشغيل نفسها لحظات'));
        const langDraw = () => {
            [[themeBox, want.lang], [steamBox, want.steam]].forEach(([box, id]) => [...box.children].forEach(c => c.classList.toggle('ch-active', c.dataset.id === id)));
            goRow.style.display = want.lang === CFG.lang && want.steam === CFG.steamLang ? 'none' : '';
        };
        refreshers.push(() => {
            want.lang = CFG.lang; want.steam = CFG.steamLang;
            let a = null; try { a = opener().__chAr; } catch (e) { /* no Steam around */ }
            steamRow.querySelector('.ch-set-hint').textContent = $t.steam === 'ar' && !(a && a.step === 'ok')
                ? $t('ما قدرنا نعرّب ستيم (غالبًا بعد تحديث له)، فهو بلغته الأصلية للحين')
                : $t('القوائم والنوافذ والدردشة والمتجر. ممكن تكون غير لغة الثيم');
            langDraw();
        });
        const again = el('div', 'ch-btn ch-small', $t('شغّل الإعداد'));
        again.onclick = () => { sSelect(); closeSettings(); setTimeout(() => openSetup(true), 250); };
        rowEl(sLang, $t('الإعداد من جديد'), again, $t('اللغة واللون والشكل والأصوات، خطوة خطوة'));

        // Boot
        const sBoot = section(body, $t('شاشة البداية'));
        rowEl(sBoot, $t('تشغيل شاشة البداية'), toggle('bootEnabled'), $t('تطلع أول ما تفتح ستيم'));
        const picRow = el('div', 'ch-pic');
        const preview = el('div', 'ch-pic-preview');
        const file = el('input');
        file.type = 'file';
        file.accept = 'image/*';
        file.style.display = 'none';
        const pick = el('div', 'ch-btn ch-small', $t('اختيار صورة من جهازي'));
        pick.onclick = () => file.click();
        file.onchange = () => {
            const f = file.files && file.files[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    // Square-crop and shrink to 320px so it fits in settings storage.
                    const size = 320, cv = document.createElement('canvas');
                    cv.width = cv.height = size;
                    const s = Math.min(img.width, img.height);
                    cv.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
                    CFG.bootImage = cv.toDataURL('image/jpeg', 0.88);
                    CFG.bootImageMode = CFG.bootPicMode = 'custom';
                    if (!saveSettings()) { CFG.bootImage = ''; CFG.bootImageMode = CFG.bootPicMode = 'account'; toast($t('الصورة كبيرة، جرّب صورة ثانية')); }
                    else toast($t('تم حفظ الصورة ✔'));
                    refreshSettings();
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(f);
            file.value = '';
        };
        refreshers.push(() => {
            const video = CFG.bootImageMode === 'video';
            if (video) { preview.textContent = ''; preview.appendChild(videoBadge()); }
            else emblemInto(preview);
            pick.style.display = CFG.bootImageMode === 'custom' ? '' : 'none';
        });
        const modes = choices('bootImageMode', [
            { id: 'account', label: $t('صورة حسابي') },
            { id: 'custom', label: $t('صورة من الجهاز') },
            { id: 'video', label: $t('مقدمة الفيديو') },
        ], () => {
            if (CFG.bootImageMode !== 'video') { CFG.bootPicMode = CFG.bootImageMode; saveSettings(); }
            refreshSettings();
            if (CFG.bootImageMode === 'custom' && !CFG.bootImage) file.click();
        });
        // the intro clip is optional (bootlogo.webm.b64 next to the theme files): offer it only when it is there
        loadBootClip().then(url => {
            if (url) { URL.revokeObjectURL(url); return; }
            const v = modes.querySelector('[data-id="video"]');
            if (v) v.style.display = 'none';
            if (CFG.bootImageMode === 'video') {
                CFG.bootImageMode = CFG.bootPicMode === 'custom' && CFG.bootImage ? 'custom' : 'account';
                saveSettings();
                refreshSettings();
            }
        });
        const picBtns = el('div', 'ch-pic-btns');
        picBtns.append(modes, pick, file);
        picRow.append(preview, picBtns);
        rowEl(sBoot, $t('شكل البداية'), picRow, $t('صورة بدائرة في وسط الشاشة، أو شعار الفيديو مكانها'));
        rowEl(sBoot, $t('العنوان'), textInput('bootTitle', 'CONSOLE HOME'));
        rowEl(sBoot, $t('رسالة الترحيب'), textInput('bootSubtitle', $t('مرحبًا بك')));
        const prevBoot = el('div', 'ch-btn ch-small', $t('▶ معاينة'));
        prevBoot.onclick = () => { closeSettings(); setTimeout(showBoot, 250); };
        rowEl(sBoot, $t('معاينة شاشة البداية'), prevBoot);

        // Launch
        const sLaunch = section(body, $t('تشغيل الألعاب'));
        rowEl(sLaunch, $t('أنيميشن التشغيل'), toggle('launchEnabled'), $t('شعار اللعبة وصوت لما تشغّل أي لعبة، ويبقى لين تشتغل اللعبة'));
        rowEl(sLaunch, $t('وقت ما اللعبة شغالة'), choices('nowPlaying', [
            { id: 'screen', label: $t('شاشة ثابتة') }, { id: 'chip', label: $t('شارة فوق بس') }, { id: 'off', label: $t('بدون') }], () => npRenderChip()),
            $t('شاشة ثابتة: تطلع أول ما تشتغل اللعبة وتبقى لين تقفلها، وترجع لما ترجع لستيم'));
        const bNp = el('div', 'ch-btn ch-small', $t('شوف الشاشة'));
        bNp.onclick = () => {
            closeSettings();
            npClose(true);
            const run = npRunning();
            if (run.length) setTimeout(() => npShow(run[0].appid), 300);
            else { const g = S.list[S.index] || S.games[0]; if (g) setTimeout(() => npShow(g.appid, false, g), 300); }
        };
        rowEl(sLaunch, $t('تجربة'), bNp, $t('لو ما فيه لعبة شغالة تطلع معاينة باللعبة المختارة'));
        rowEl(sLaunch, $t('لما يخلص تحميل لعبة'), choices('dlDone', [
            { id: 'install', label: $t('الألعاب الجديدة') }, { id: 'all', label: $t('حتى التحديثات') }, { id: 'off', label: $t('بدون') }]),
            $t('شاشة "لعبتك جاهزة" فيها: العب الحين أو كمّل تصفّح'));
        rowEl(sLaunch, $t('خارج ستيم'), toggle('dlDoneOutside'), $t('لو ستيم مو قدامك، تطلع نفس الصفحة فوق كل البرامج (مو وقت اللعب)'));
        const bDone = el('div', 'ch-btn ch-small', $t('داخل ستيم'));
        bDone.onclick = () => { const g = S.list[S.index] || S.games[0]; if (g) { closeSettings(); setTimeout(() => doneAdd(g.appid, true, 'inside'), 300); } };
        const bDoneOut = el('div', 'ch-btn ch-small', $t('خارج ستيم'));
        bDoneOut.onclick = () => { const g = S.list[S.index] || S.games[0]; if (g) { closeSettings(); setTimeout(() => doneAdd(g.appid, true, 'outside'), 300); } };
        const doneBtns = el('div', 'ch-pic-btns'); doneBtns.append(bDone, bDoneOut);
        rowEl(sLaunch, $t('تجربة شاشة اكتمال التحميل'), doneBtns, $t('معاينة باللعبة المختارة'));
        const prevLaunch = el('div', 'ch-btn ch-small', $t('▶ معاينة'));
        prevLaunch.onclick = () => { const g = S.list[S.index]; if (g) { closeSettings(); setTimeout(() => launchFx(g.appid, true), 250); } };
        rowEl(sLaunch, $t('معاينة (بدون تشغيل اللعبة)'), prevLaunch);

        // Friends
        const sFr = section(body, $t('الأصدقاء'));
        const frAgain = () => { if (window.__chFriends) window.__chFriends.refresh(); };
        rowEl(sFr, $t('قائمة الأصدقاء بشكل PS5'), toggle('friendsPs5', frAgain), $t('في ستيم وداخل اللعبة (Shift+Tab): دخول اللعبة ودعوات بضغطة'));
        rowEl(sFr, $t('حجم القائمة'), choices('friendsSize', [
            { id: '1', label: $t('عادي') }, { id: '1.15', label: $t('أكبر') }, { id: '1.3', label: $t('كبير') }], frAgain));
        // on a screen of another size or scale: put it back, or copy the numbers that tell what Steam sees there
        const frFix = el('div', 'ch-pic-btns'), bPut = el('div', 'ch-btn ch-small', $t('↺ رجّع الحجم والمكان')), bNums = el('div', 'ch-btn ch-small', $t('📋 انسخ أرقام الشاشة'));
        bPut.onclick = () => { if (window.__chFriends) window.__chFriends.resetPlaces(); toast($t('رجع حجم القائمة ومكانها')); };
        bNums.onclick = () => navigator.clipboard.writeText(screenNumbers()).then(() => toast($t('انتسخت أرقام الشاشة')), () => toast($t('ما قدرت أنسخها، جرّب مرة ثانية')));
        frFix.append(bPut, bNums);
        rowEl(sFr, $t('القائمة كبيرة أو مقصوصة؟'), frFix, $t('يرجّع حجمها ومكانها. وإذا ما زانت عند خويك، خله ينسخ أرقام الشاشة ويرسلها لك'));
        rowEl(sFr, $t('إشعار الدعوات'), toggle('inviteSkin'), $t('دعوة اللعب تطلع لك بصورة صديقك واللعبة، بمكان وحجم إشعار الكأس'));
        const frBtns = el('div', 'ch-pic-btns');
        [[$t('👥 افتح القائمة'), () => window.__chFriends && window.__chFriends.open()], [$t('🎮 دعوة'), () => window.__chFriends && window.__chFriends.preview('invite')], [$t('🙋 طلب دخول'), () => window.__chFriends && window.__chFriends.preview('ask')]]
            .forEach(([t, fn]) => { const b = el('div', 'ch-btn ch-small', t); b.onclick = fn; frBtns.appendChild(b); });
        rowEl(sFr, $t('تجربة'), frBtns, $t('معاينة بس، ما ينرسل شي لأحد'));

        // Sound
        const sSound = section(body, $t('الأصوات'));
        rowEl(sSound, $t('الأصوات'), toggle('sound', updateMuteBtn));
        const range = el('input', 'ch-range');
        range.type = 'range';
        range.min = 0; range.max = 100; range.step = 5;
        range.oninput = () => { CFG.volume = +range.value; saveSettings(); };
        range.onchange = () => sSelect();
        refreshers.push(() => { range.value = CFG.volume; });
        rowEl(sSound, $t('مستوى الصوت'), range);
        rowEl(sSound, $t('مخرج الصوت'), soundOutPicker(), $t('وين تطلع أصوات الثيم: سماعة الراس أو السماعات. إذا ما تسمع شي جرّب جهاز ثاني'));
        const bTest = el('div', 'ch-btn ch-small', $t('🔊 جرّب الصوت'));
        bTest.onclick = () => soundTest(bTest);
        rowEl(sSound, $t('تجربة الصوت'), bTest, $t('يشغّل نغمة قصيرة ويقول لك وين طلعت'));
        buildSoundSettings(sSound);
        buildTrophySettings(body);

        // Colours
        const sColor = section(body, $t('الألوان'));
        const pal = el('div', 'ch-choices');
        PALETTES.forEach(p => {
            const b = el('div', 'ch-choice ch-palette', p.label);
            b.style.setProperty('--p-bg', p.bg);
            b.style.setProperty('--p-glow', p.glow);
            b.onclick = () => {
                CFG.colorBg = p.bg; CFG.colorGlow = p.glow; CFG.colorAccent = p.accent;
                saveSettings(); applyLook(); refreshSettings(); sSelect();
            };
            pal.appendChild(b);
        });
        rowEl(sColor, $t('ألوان جاهزة'), pal, $t('تغيّر الألوان الثلاثة تحت مرة وحدة'));
        colorRow(sColor, $t('لون التمييز'), 'colorAccent', $t('الإطار حول البطاقة المختارة والأزرار'));
        colorRow(sColor, $t('لون الخلفية'), 'colorBg', $t('لون الثيم كله: الواجهة، النوافذ، ستيم'));
        colorRow(sColor, $t('لون الإضاءة والنجوم'), 'colorGlow', $t('اللمعة حول الأشياء والنجوم والجزيئات'));

        // Look
        const sLook = section(body, $t('الشكل'));
        rowEl(sLook, $t('طريقة العرض'), choices('view', [{ id: 'row', label: $t('صف') }, { id: 'grid', label: $t('كل الألعاب') }], () => { applyViewClass(); renderTiles(true); focusGame(true); }));
        rowEl(sLook, $t('حجم البطاقات'), choices('tileSize', [{ id: 'small', label: $t('صغير') }, { id: 'medium', label: $t('متوسط') }, { id: 'large', label: $t('كبير') }], () => { applyLook(); focusGame(true); }));
        rowEl(sLook, $t('الساعة'), toggle('showClock', applyLook));
        rowEl(sLook, $t('صورتك واسمك فوق'), toggle('showProfile', applyLook));
        rowEl(sLook, $t('إخفاء Spacewar'), toggle('hideSpacewar', () => applyFilter(true)), $t('اسم ألعاب الكراك في ستيم'));

        buildUpdatesSection(body);

        // Reset
        const sReset = section(body, $t('إعادة الضبط'));
        const resetAll = el('div', 'ch-btn ch-small', $t('رجّع كل الإعدادات الافتراضية'));
        resetAll.onclick = () => {
            const keep = {};
            ['v', 'lang', 'steamLang', 'setup', 'updLastRun'].forEach(k => { if (CFG[k] !== undefined) keep[k] = CFG[k]; });
            Object.keys(CFG).forEach(k => delete CFG[k]);
            Object.assign(CFG, DEFAULTS, keep);
            saveSettings();
            applyLook(); applyViewClass(); updateMuteBtn(); applyFilter(true); refreshSettings();
            toast($t('رجعت الإعدادات الافتراضية'));
        };
        rowEl(sReset, $t('كل الإعدادات'), resetAll);

        settingsEl.appendChild(panel);
        settingsEl.onclick = e => { if (e.target === settingsEl) closeSettings(); };
        root.appendChild(settingsEl);
    }



    // =====================================================================
    // ---------- Sound packs (all made in code: no audio files) ----------
    // =====================================================================
    function tone(type, freq, dur, v, slide, lp) {
        const a = ctx(); if (!a) return;
        const t = a.currentTime;
        const o = a.createOscillator(), g = a.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, t);
        if (slide && slide !== 1) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
        g.gain.setValueAtTime(Math.max(0.0001, vol(v)), t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        let out = g;
        if (lp) { const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; g.connect(f); out = f; }
        o.connect(g);
        out.connect(a.destination);
        o.start(t);
        o.stop(t + dur + 0.03);
    }
    // a bell: a tone plus a quiet, slightly out-of-tune overtone that dies fast
    function bell(freq, dur, v, at) {
        const a = ctx(); if (!a) return;
        const t = a.currentTime + (at || 0);
        [[1, 1], [2.756, 0.35], [5.4, 0.12]].forEach(([m, k], i) => {
            const o = a.createOscillator(), g = a.createGain();
            o.type = 'sine';
            o.frequency.value = freq * m;
            const d = dur / (1 + i * 1.6);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol(v * k)), t + 0.006);
            g.gain.exponentialRampToValueAtTime(0.0001, t + d);
            o.connect(g).connect(a.destination);
            o.start(t);
            o.stop(t + d + 0.05);
        });
    }
    function arp(type, notes, step, v, lp) { notes.forEach((f, i) => setTimeout(() => tone(type, f, step * 1.6, v, 1, lp), i * step * 1000)); }
    const PACKS = [
        {
            id: 'classic', label: $t('كلاسيك'),
            move: () => tone('sine', 880, 0.06, 0.035, 1.25),
            select: () => { tone('sine', 660, 0.09, 0.06, 1.25); setTimeout(() => tone('sine', 990, 0.12, 0.05, 1.25), 70); },
            back: () => tone('sine', 520, 0.08, 0.04, 1.25),
        },
        {
            id: 'crystal', label: $t('كريستال'),
            move: () => bell(1567.98, 0.22, 0.03),
            select: () => { bell(1318.51, 0.35, 0.045); bell(1975.53, 0.5, 0.04, 0.06); },
            back: () => bell(1046.5, 0.3, 0.035),
        },
        {
            id: 'soft', label: $t('ناعم'),
            move: () => tone('triangle', 440, 0.08, 0.06, 0.92, 1300),
            select: () => { tone('triangle', 392, 0.12, 0.08, 1, 1500); setTimeout(() => tone('triangle', 587.33, 0.18, 0.07, 1, 1500), 80); },
            back: () => tone('triangle', 329.63, 0.12, 0.06, 0.85, 1100),
        },
        {
            id: 'retro', label: $t('ريترو'),
            move: () => tone('square', 1046.5, 0.035, 0.014),
            select: () => arp('square', [523.25, 659.25, 783.99, 1046.5], 0.035, 0.014),
            back: () => arp('square', [659.25, 440], 0.045, 0.014),
        },
    ];
    function navSound(kind) {
        if (!CFG.sound || !CFG.sndNav) return;
        const p = PACKS.find(x => x.id === CFG.soundPack) || PACKS[0];
        try { p[kind](); } catch (e) { /* no audio */ }
    }

    // ---------- Background music: made up live, never the same twice ----------
    const MOODS = [
        { id: 'calm', label: $t('هادئ'), beat: 1.0, chords: [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 392]], notes: [523.25, 587.33, 659.25, 783.99, 880, 1046.5] },
        { id: 'space', label: $t('فضاء'), beat: 1.25, chords: [[146.83, 220, 293.66, 349.23], [130.81, 196, 261.63, 329.63], [116.54, 174.61, 233.08, 293.66], [130.81, 196, 246.94, 329.63]], notes: [587.33, 698.46, 880, 1046.5, 1174.66] },
        { id: 'warm', label: $t('دافئ'), beat: 0.85, chords: [[220, 277.18, 329.63, 415.3], [185, 233.08, 277.18, 369.99], [146.83, 185, 220, 277.18], [164.81, 207.65, 246.94, 329.63]], notes: [554.37, 659.25, 739.99, 830.61, 987.77] },
    ];
    const music = { on: false, bus: null, timer: 0, next: 0, bar: 0, step: 0 };
    function musicLevel() { return 0.5 * (CFG.musicVolume / 100) * (CFG.volume / 100); }
    const myMusic = () => CFG.musicMood === 'custom' && myHas('music');
    // the music of a copy of the theme that was reloaded (update, restart) is cut off
    function musicCutOld() {
        const host = audioHost(), old = host.__chMusic;
        host.__chMusic = null;
        if (!old) return;
        try { if (old.src) old.src.stop(); } catch (e) { /* ignore */ }
        try { old.bus.disconnect(); (old.parts || []).forEach(p => p.disconnect()); } catch (e) { /* ignore */ }
    }
    window.addEventListener('pagehide', () => { if (audioHost().__chMusic && audioHost().__chMusic.owner === window) musicCutOld(); });
    function musicStart() {
        const a = ctx(); if (!a || music.on) return;
        musicCutOld();
        music.on = true;
        if (myMusic()) {   // your own track, on a loop, with a slow fade in
            const bus = a.createGain();
            bus.gain.setValueAtTime(0.0001, a.currentTime);
            bus.gain.exponentialRampToValueAtTime(Math.max(0.0002, musicLevel() * 1.2), a.currentTime + 3);
            bus.connect(a.destination);
            const p = myPlay('music', 1, { loop: true, dest: bus });
            music.bus = bus; music.parts = p ? [p.gain] : []; music.src = p && p.src; music.own = true;
            audioHost().__chMusic = { owner: window, bus, parts: music.parts, src: music.src };
            music.timer = setInterval(musicTick, 400);
            return;
        }
        music.own = false;
        const bus = a.createGain();
        bus.gain.setValueAtTime(0.0001, a.currentTime);
        bus.gain.exponentialRampToValueAtTime(Math.max(0.0002, musicLevel()), a.currentTime + 4);
        const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
        // a soft echo
        const dl = a.createDelay(2), fb = a.createGain(), wet = a.createGain();
        dl.delayTime.value = 0.42; fb.gain.value = 0.38; wet.gain.value = 0.35;
        bus.connect(lp);
        lp.connect(a.destination);
        lp.connect(dl); dl.connect(fb).connect(dl); dl.connect(wet).connect(a.destination);
        music.bus = bus; music.parts = [lp, dl, fb, wet];
        audioHost().__chMusic = { owner: window, bus, parts: music.parts, src: null };
        music.next = a.currentTime + 0.1; music.bar = 0; music.step = 0;
        music.timer = setInterval(musicTick, 200);
        musicTick();
    }
    function musicStop(fast) {
        if (!music.on) return;
        music.on = false;
        clearInterval(music.timer);
        const a = ctx(), bus = music.bus, parts = music.parts;
        if (!a || !bus) return;
        const t = a.currentTime, len = fast ? 0.4 : 2.2;
        try { bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), t); bus.gain.exponentialRampToValueAtTime(0.0001, t + len); } catch (e) { /* ignore */ }
        const src = music.src; music.src = null;
        const host = audioHost(); if (host.__chMusic && host.__chMusic.bus === bus) host.__chMusic = null;
        setTimeout(() => { try { if (src) src.stop(); bus.disconnect(); parts.forEach(p => p.disconnect()); } catch (e) { /* ignore */ } }, len * 1000 + (src ? 100 : 6000));
    }
    function musicTick() {
        const a = ctx(); if (!a || !music.on) return;
        if (music.own) { try { music.bus.gain.setTargetAtTime(Math.max(0.0002, musicLevel() * 1.2), a.currentTime, 0.5); } catch (e) { /* ignore */ } return; }
        const mood = MOODS.find(m => m.id === CFG.musicMood && m.chords) || MOODS[0];
        const beat = mood.beat;
        try { music.bus.gain.setTargetAtTime(Math.max(0.0002, musicLevel()), a.currentTime, 0.5); } catch (e) { /* ignore */ }
        while (music.next < a.currentTime + 1.2) {
            const t = music.next;
            const chord = mood.chords[music.bar % mood.chords.length];
            if (music.step === 0) {   // a new chord every 8 beats: slow pad
                const len = beat * 8;
                chord.forEach((f, i) => ['sine', 'triangle'].forEach((type, j) => {
                    const o = a.createOscillator(), g = a.createGain();
                    o.type = type;
                    o.frequency.value = f * (j ? 1.004 : 0.998);
                    g.gain.setValueAtTime(0.0001, t);
                    g.gain.exponentialRampToValueAtTime((j ? 0.05 : 0.09) / chord.length * 4 * 0.25, t + len * 0.35);
                    g.gain.exponentialRampToValueAtTime(0.0001, t + len * 1.25);
                    o.connect(g).connect(music.bus);
                    o.start(t + i * 0.08);
                    o.stop(t + len * 1.3);
                }));
                // a low note under it
                const o = a.createOscillator(), g = a.createGain();
                o.type = 'sine'; o.frequency.value = chord[0] / 2;
                g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 1.5); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
                o.connect(g).connect(music.bus); o.start(t); o.stop(t + len + 0.1);
            }
            // a few soft bell notes on top, picked at random
            if (Math.random() < (music.step % 2 ? 0.25 : 0.55)) {
                const f = mood.notes[Math.floor(Math.random() * mood.notes.length)] * (Math.random() < 0.2 ? 0.5 : 1);
                const o = a.createOscillator(), g = a.createGain();
                o.type = 'sine'; o.frequency.value = f;
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(0.045 + Math.random() * 0.03, t + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t + beat * 2.5);
                o.connect(g).connect(music.bus); o.start(t); o.stop(t + beat * 2.6);
            }
            music.next += beat;
            music.step = (music.step + 1) % 8;
            if (music.step === 0) music.bar++;
        }
    }
    // Plays only while the home screen is in front and Steam has the focus.
    function updateMusic() {
        // your own track: wait until it is loaded (a big file takes a few seconds), don't start the made-up music meanwhile
        if (CFG.musicMood === 'custom' && !MY.loaded) { myLoadAll(); return; }
        // the music playing is not the one chosen (the file came in later, or was removed): switch
        if (music.on && !!music.own !== myMusic()) { musicStop(true); return; }
        const want = CFG.sound && CFG.music && shown() && !modalOpen() && document.visibilityState === 'visible' && document.hasFocus() && !(S.musicHoldUntil > Date.now());
        if (want && !music.on) musicStart();
        else if (!want && music.on) musicStop();
    }
    function musicPause(ms) { S.musicHoldUntil = Date.now() + ms; musicStop(true); }

    // =====================================================================
    // ---------- Trophies (Steam achievements, console style) ----------
    // =====================================================================
    // Tier by how many players have it: rarer = better. A game finished 100% gives a platinum.
    const TIERS = [
        { id: 'bronze', label: $t('برونزي'), pts: 15, c1: '#f0b27a', c2: '#8a4b1f' },
        { id: 'silver', label: $t('فضي'), pts: 30, c1: '#f4f7fb', c2: '#8792a2' },
        { id: 'gold', label: $t('ذهبي'), pts: 90, c1: '#fff0a8', c2: '#c98a12' },
        { id: 'platinum', label: $t('بلاتيني'), pts: 180, c1: '#ffffff', c2: '#7fa6e6' },
    ];
    const PLAT_MIN = 5;              // games with fewer achievements give no platinum
    const TR_KEY = 'consoleHome.trophies.v1';
    function tierOf(pct) {
        if (pct == null || isNaN(pct)) return 0;
        return pct < 10 ? 2 : pct < 30 ? 1 : 0;
    }
    let trCupId = 0;
    function cupSvg(tier, size) {
        const s = el('span', 'ch-cup ch-cup-' + (TIERS[tier] || TIERS[0]).id);
        s.innerHTML = cupHtml(tier, size);
        return s;
    }
    function cupHtml(tier, size) {
        const t = TIERS[tier] || TIERS[0], id = 'chcup' + (++trCupId) + '_' + Date.now().toString(36);
        return '<svg viewBox="0 0 32 32" width="' + (size || 22) + '" height="' + (size || 22) + '"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t.c1 + '"/><stop offset="1" stop-color="' + t.c2 + '"/></linearGradient></defs>' +
            '<path fill="url(#' + id + ')" d="M9 4h14v3h5v3c0 4-3 7-6.6 7.5A7 7 0 0 1 17.5 21v3H21v4H11v-4h3.5v-3a7 7 0 0 1-3.9-3.5C7 17 4 14 4 10V7h5zm0 6V9.5H7.2V10c0 2.2 1.1 3.9 2.6 4.6A9 9 0 0 1 9 10zm14 0a9 9 0 0 1-.8 4.6c1.5-.7 2.6-2.4 2.6-4.6v-.5H23z"/>' +
            (tier === 3 ? '<path fill="#fff" opacity=".9" d="M16 7.5l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.5-2.5 1.5.6-2.8-2.1-1.9 2.8-.3z"/>' : '<path fill="#fff" opacity=".35" d="M11 6h2.2v8.5c-1.3-1.4-2.2-3.4-2.2-6z"/>') + '</svg>';
    }

    // ----- reading achievements from Steam (several ways, newest first) -----
    function num(v) { const n = parseFloat(v); return isNaN(n) ? null : n; }
    function achImg(appid, v) {
        if (!v) return '';
        if (/^https?:/.test(v)) return v;
        return 'https://cdn.akamai.steamstatic.com/steamcommunity/public/images/apps/' + appid + '/' + v.replace(/^\/+/, '') + (/\.\w{3,4}$/.test(v) ? '' : '.jpg');
    }
    function normAch(appid, a) {
        if (!a) return null;
        const id = a.strID || a.apiname || a.id || a.strName || a.name;
        if (!id) return null;
        return {
            id: String(id),
            name: a.strName || a.displayName || a.name || String(id),
            desc: a.strDescription || a.description || '',
            img: achImg(appid, a.strImage || a.icon || a.strIcon || ''),
            achieved: !!(a.bAchieved || a.achieved),
            time: a.rtUnlocked || a.unlocktime || a.unlock_time || 0,
            pct: num(a.flAchieved != null ? a.flAchieved : a.percent != null ? a.percent : a.flGlobalPercent),
            hidden: !!(a.bHidden || a.hidden),
        };
    }
    async function fetchAchievements(appid) {
        const o = opener();
        let list = null;
        try {
            const api = o.SteamClient.Apps;
            if (api && api.GetMyAchievementsForApp) {
                let r = await api.GetMyAchievementsForApp(String(appid));
                if (typeof r === 'string') r = JSON.parse(r);
                const d = r && (r.data || r);
                if (d) {
                    list = d.rgAchievements || d.achievements ||
                        (d.achieved || d.unachieved || d.hidden ? [].concat(Object.values(d.achieved || {}), Object.values(d.unachieved || {}), Object.values(d.hidden || {})) : null);
                }
            }
        } catch (e) { list = null; }
        if (!list || !list.length) {
            try {
                await ensureDetails(appid);
                const s = o.appDetailsStore.GetAchievements(appid);
                if (s) {
                    const seen = new Set();
                    list = [].concat(s.vecHighlight || [], s.vecAchievedHidden || [], s.vecUnachieved || [])
                        .filter(x => { const k = x && (x.strID || x.strName); if (!k || seen.has(k)) return false; seen.add(k); return true; });
                }
            } catch (e) { list = null; }
        }
        if (!list || !list.length) return null;
        const out = list.map(a => normAch(appid, a)).filter(Boolean);
        const by = new Map(); out.forEach(a => by.set(a.id, a));   // one per id
        return [...by.values()];
    }
    // achievement count per game from Steam's own cache (fast, no details)
    function progressMap() {
        try {
            const c = opener().appAchievementProgressCache;
            const m = c && c.m_achievementProgress && c.m_achievementProgress.mapCache;
            return m && typeof m.get === 'function' ? m : null;
        } catch (e) { return null; }
    }
    function progressOf(appid) {
        const m = progressMap();
        const p = m && m.get(Number(appid));
        return p ? { got: p.unlocked || 0, total: p.total || 0 } : null;
    }
    function summarize(list) {
        const t = [0, 0, 0], e = [0, 0, 0];
        let last = 0;
        list.forEach(a => { const k = tierOf(a.pct); t[k]++; if (a.achieved) { e[k]++; last = Math.max(last, a.time || 0); } });
        const got = e[0] + e[1] + e[2];
        const plat = list.length >= PLAT_MIN && got === list.length ? 1 : 0;
        return { t, e, p: plat, n: list.length, got, last };
    }

    // ----- the trophy cabinet: per-game totals kept between starts -----
    const TR = { apps: {}, lists: new Map(), seen: new Set(), scanning: false, ready: false };
    try { TR.apps = (JSON.parse(localStorage.getItem(TR_KEY) || '{}') || {}).apps || {}; } catch (e) { TR.apps = {}; }
    function trSave() { try { localStorage.setItem(TR_KEY, JSON.stringify({ apps: TR.apps })); } catch (e) { /* full: totals rebuild next start */ } }
    async function gameTrophies(appid, fresh) {
        if (!fresh && TR.lists.has(appid)) return TR.lists.get(appid);
        const list = await fetchAchievements(appid);
        if (list) {
            TR.lists.set(appid, list);
            const sum = summarize(list);
            const pr = progressOf(appid);
            sum.sig = pr ? pr.got : sum.got;
            TR.apps[appid] = sum;
            trSave();
            list.forEach(a => { if (a.achieved) TR.seen.add(appid + ':' + a.id); });
        }
        return list;
    }
    function trTotals() {
        const e = [0, 0, 0, 0];
        let games = 0;
        Object.values(TR.apps).forEach(s => { if (!s || !s.n) return; games++; e[0] += s.e[0]; e[1] += s.e[1]; e[2] += s.e[2]; e[3] += s.p || 0; });
        const pts = e.reduce((a, n, i) => a + n * TIERS[i].pts, 0);
        const need = L => Math.round(60 * Math.pow(L - 1, 1.5));
        let level = 1;
        while (need(level + 1) <= pts) level++;
        const lo = need(level), hi = need(level + 1);
        return { e, pts, level, progress: (pts - lo) / Math.max(1, hi - lo), games, total: e[0] + e[1] + e[2] + e[3] };
    }
    // Goes through the games quietly, a little at a time.
    async function trScan() {
        if (TR.scanning) return;
        TR.scanning = true;
        try {
            const m = progressMap();
            let ids;
            if (m) ids = S.games.filter(g => { const p = m.get(g.appid); return p && p.total > 0 && (!TR.apps[g.appid] || TR.apps[g.appid].sig !== p.unlocked); }).map(g => g.appid);
            else ids = S.games.filter(g => g.minutes > 0 && !TR.apps[g.appid]).slice(0, 300).map(g => g.appid);
            for (const id of ids) {
                await gameTrophies(id, true);
                await new Promise(r => setTimeout(r, 350));
            }
        } finally { TR.scanning = false; TR.ready = true; renderTrophyChip(); }
    }

    // ----- new trophy: sound + notice -----
    // soft: a couple of gentle, rounded notes – quiet enough for the middle of a game
    function softNote(freq, dur, v, at) {
        const a = ctx(); if (!a) return;
        const t = a.currentTime + (at || 0);
        const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.Q.value = 0.3;
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol(v)), t + 0.035);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        [['sine', 1, 1], ['triangle', 2, 0.18], ['sine', 0.5, 0.25]].forEach(([type, m, k]) => {
            const o = a.createOscillator(), og = a.createGain();
            o.type = type; o.frequency.value = freq * m; og.gain.value = k;
            o.connect(og).connect(g);
            o.start(t); o.stop(t + dur + 0.05);
        });
        g.connect(lp).connect(a.destination);
    }
    function trophySound(tier) {
        if (!CFG.sound || !CFG.sndTrophy) return;
        const own = 'trophy-' + (TIERS[tier] || TIERS[0]).id;
        if (CFG.trophySoundStyle === 'custom' && myHas(own)) { myPlay(own, 0.9, { maxSec: 10 }); return; }
        if (CFG.trophySoundStyle !== 'party') {
            const notes = [[659.25, 987.77], [698.46, 1046.5], [783.99, 1174.66, 1567.98], [523.25, 783.99, 1046.5, 1567.98]][tier] || [659.25, 987.77];
            notes.forEach((f, i) => softNote(f, 1.5 + i * 0.25, 0.06 - i * 0.008, i * 0.12));
            return;
        }
        if (tier === 3) {
            padChord([261.63, 329.63, 392, 523.25], 0.25, 0.8, 1.8, 0.07);
            [1046.5, 1318.51, 1567.98, 2093, 2637.02].forEach((f, i) => bell(f, 1.4, 0.05, 0.25 + i * 0.09));
        } else if (tier === 2) {
            [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => bell(f, 1.1, 0.055, i * 0.08));
            bell(2349.32, 1.6, 0.03, 0.4);
        } else if (tier === 1) {
            [880, 1108.73, 1318.51].forEach((f, i) => bell(f, 0.9, 0.05, i * 0.09));
        } else {
            bell(987.77, 0.7, 0.05); bell(1318.51, 0.9, 0.045, 0.09);
        }
    }
    const trQueue = [];
    let trShowing = false, trInbox = [];
    function trophyEarned(appid, a, quiet) {
        const tier = a.platinum ? 3 : tierOf(a.pct);
        trophySound(tier);
        if (!CFG.trophyAlerts) return;
        if (CFG.trophySkinSteam && !quiet) { renderTrophyChip(); return; }   // Steam's own notice shows it, in our style
        const item = { appid, a, tier };
        if (document.visibilityState !== 'visible' && !quiet) trInbox.push(item);   // shown when Steam is back in front
        trQueue.push(item);
        trNext();
    }
    function trNext() {
        if (trShowing || !trQueue.length || document.visibilityState !== 'visible') return;
        trShowing = true;
        const { appid, a, tier } = trQueue.shift();
        const pop = own(el('div', 'ch-trophy-pop ch-tier-' + TIERS[tier].id));
        const pic = el('div', 'ch-trophy-pic');
        if (a.img) { const i = el('img'); i.src = a.img; i.onerror = () => i.remove(); pic.appendChild(i); }
        pic.appendChild(cupSvg(tier, 26));
        const txt = el('div', 'ch-trophy-text');
        txt.appendChild(el('div', 'ch-trophy-kind', (tier === 3 ? $t('كأس بلاتيني!') : $t('حصلت على كأس {0}', TIERS[tier].label))));
        txt.appendChild(el('div', 'ch-trophy-name', a.name));
        const g = S.games.find(x => x.appid === appid);
        if (g) txt.appendChild(el('div', 'ch-trophy-game', g.name));
        pop.append(pic, txt);
        pop.onclick = () => { pop.classList.remove('ch-show'); openGameTrophies(appid); };
        document.body.appendChild(pop);
        requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.add('ch-show')));
        setTimeout(() => {
            pop.classList.remove('ch-show');
            setTimeout(() => { pop.remove(); trShowing = false; trNext(); }, 500);
        }, tier === 3 ? 6500 : 4800);
        renderTrophyChip();
    }
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState !== 'visible') return;
        if (trInbox.length > 1) toast($t('كسبت {0} وأنت تلعب 🏆', $t.n(trInbox.length, 'cup')));
        trInbox = [];
        trNext();
    });
    // Compare a game's achievements with what we knew: anything new is announced.
    async function trCheckApp(appid) {
        const known = TR.lists.get(appid);
        const before = known ? new Set(known.filter(a => a.achieved).map(a => a.id)) : null;
        const hadPlat = TR.apps[appid] && TR.apps[appid].p;
        const list = await gameTrophies(appid, true);
        if (!list || !before) return;
        const fresh = list.filter(a => a.achieved && !before.has(a.id) && !TR.seen.has(appid + ':' + a.id + '!'));
        fresh.forEach(a => { TR.seen.add(appid + ':' + a.id + '!'); trophyEarned(appid, a); });
        if (fresh.length && !hadPlat && TR.apps[appid] && TR.apps[appid].p) {
            const g = S.games.find(x => x.appid === appid);
            setTimeout(() => trophyEarned(appid, { name: $t('أنهيت {0} 100%', g ? iso(g.name) : $t('اللعبة')), platinum: true, img: '' }), 900);
        }
    }
    function runningApps() {
        try {
            const r = opener().SteamUIStore.RunningApps || [];
            return r.map(x => Number(x.appid || x.unAppID || x)).filter(Boolean);
        } catch (e) { return []; }
    }
    let trHook = null;
    function trWatch() {
        // 1) Steam tells us right away (when this Steam has it)
        try {
            const gs = opener().SteamClient.GameSessions;
            if (gs && gs.RegisterForAchievementNotification) {
                trHook = gs.RegisterForAchievementNotification(n => {
                    const appid = Number(n && (n.unAppID || n.appid || n.nAppID));
                    if (!appid) return;
                    applyToastCorner();
                    const raw = n.achievement;
                    const done = raw && (raw.bAchieved || (n.nMaxProgress > 0 && n.nCurrentProgress >= n.nMaxProgress));
                    if (done) steamTrophy(appid, normAch(appid, raw));
                    setTimeout(() => trCheckApp(appid), 1500);
                });
            }
        } catch (e) { trHook = null; }
        // 2) and we look ourselves now and then, for the games that are running
        const knownFor = new Set();
        setInterval(() => {
            runningApps().forEach(id => {
                if (!knownFor.has(id)) { knownFor.add(id); gameTrophies(id, true); return; }   // first look: just remember
                trCheckApp(id);
            });
        }, 15000);
        // 3) and a full pass now and then (counts that changed)
        setTimeout(trScan, 20000);
        setInterval(trScan, 10 * 60 * 1000);
    }

    // ----- Steam's own trophy notice: which trophy it is about, and our sound -----
    // Steam's sound is swapped for ours by loading its silent sound file instead, for a moment only.
    let lastAch = null;     // the trophy Steam is about to show: {img, pct, platinum, at, any}
    const recentAch = [];   // the last few, so two trophies at once both get their tier
    function noteAch(a) { lastAch = a; recentAch.push(a); while (recentAch.length > 8) recentAch.shift(); }
    function steamTrophy(appid, a) {
        if (!a) return;
        const key = appid + ':' + a.id + '!';
        if (TR.seen.has(key)) return;
        TR.seen.add(key);
        noteAch({ img: a.img, pct: a.pct, platinum: !!a.platinum, at: Date.now() });
        if (CFG.trophySkinSteam) muteSteamToast();
        trophyEarned(appid, a);
    }
    function hookSteamSound() {
        const o = opener();
        if (!o || o.__chSoundHook) return;
        try {
            const P = o.XMLHttpRequest.prototype, open = P.open;
            o.__chSoundHook = { until: 0 };
            P.open = function (method, url) {
                try {
                    if (o.__chSoundHook.until > Date.now() && /\/sounds\/(desktop_toast_default|deck_ui_achievement_toast|deck_ui_toast)\.wav/.test(String(url))) {
                        o.__chSoundHook.until = 0;
                        arguments[1] = String(url).replace(/[^/]+\.wav.*$/, 'silence.wav');
                    }
                } catch (e) { /* leave it */ }
                return open.apply(this, arguments);
            };
        } catch (e) { /* no hook: Steam's sound stays */ }
    }
    function muteSteamToast() {
        if (!CFG.sound || !CFG.sndTrophy) return;   // our sound is off: keep Steam's
        try { opener().__chSoundHook.until = Date.now() + 2500; } catch (e) { /* ignore */ }
    }
    // ----- Steam's notices, console style -----
    // Steam draws each notice (a trophy, a friend, a download, "press Shift+Tab") in a small window of its own:
    // body > div > (the card). It scrambles and redraws its class names, so the look never hangs on them: the parts
    // are found by their shape and marked with attributes, which Steam leaves alone.
    // The window is a bit bigger than the card: room for a real shadow, and it never sticks to the screen's edge.
    // Steam slides the window in from the edge. Ours is in its place from the start and the card opens by itself:
    // the picture pops up, the card grows out of it, then the words come. It closes the same way.
    const NOTE_PAD = 14, NOTE_GAP = 10;      // room around the card; between two notices
    const NOTE_SIZE = { start: [336, 80], invite: [356, 80], trophy: [308, 74], plain: [308, 74], foot: [308, 92] };
    const NOTE_LOOK = `
html[data-ch-look], html[data-ch-look] body { width: 100% !important; height: 100% !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: transparent !important; }
html[data-ch-look="wait"] body { opacity: 0 !important; }
html[data-ch-look] body > div { position: fixed !important; inset: ${NOTE_PAD}px !important; filter: drop-shadow(0 2px 4.5px rgba(0,0,0,.5)); }
[data-ch-p="card"] { position: absolute; top: 0; bottom: 0; left: 0; right: 0; width: auto !important; height: auto !important; box-sizing: border-box; border-radius: 22px !important; overflow: hidden !important; color: #fff;
  font-family: "Motiva Sans", "Segoe UI", Tahoma, sans-serif; letter-spacing: 0; text-transform: none; text-shadow: none; box-shadow: none !important;
  background: radial-gradient(70% 170% at var(--chn-side, 0%) 0%, rgba(var(--ch-glow, 195, 201, 209), .22), rgba(var(--ch-glow, 195, 201, 209), 0) 70%), linear-gradient(180deg, rgba(255,255,255,.075), rgba(255,255,255,.02)), linear-gradient(180deg, rgb(var(--chx-deep, 47, 50, 54)), rgb(var(--chx-base, 26, 28, 30))) !important; }
[data-ch-p="card"]::before { display: none !important; }
[data-ch-p="card"]::after { content: "" !important; display: block !important; position: absolute; inset: 0; z-index: 8; border-radius: inherit; pointer-events: none; box-shadow: inset 0 0 0 1px rgba(255,255,255,.17), inset 0 1px 0 rgba(255,255,255,.2); transition: box-shadow .15s; }
[data-ch-p="card"]:hover::after { box-shadow: inset 0 0 0 2px #fff; }
[data-ch-p="hide"] { display: none !important; }
[data-ch-p="panel"] { position: static !important; height: 100% !important; margin: 0 !important; padding: 0 !important; background: none !important; }
[data-ch-p="row"], .ch-n-own { position: absolute !important; top: 0; bottom: 0; inset-inline-start: 0; width: var(--chn-w, 100%) !important; height: auto !important; box-sizing: border-box !important; margin: 0 !important; padding: 0 !important; padding-inline: 13px 20px !important;
  display: flex !important; flex-direction: row !important; align-items: center !important; gap: 13px; background: none !important; transform: none !important; animation: none !important; }
html[data-ch-note="foot"] [data-ch-p="row"] { bottom: 22px; }
[data-ch-p="pic"], .ch-n-pic { position: relative; flex: none !important; width: 48px !important; height: 48px !important; margin: 0 !important; padding: 0 !important; border-radius: 13px !important; display: grid !important; place-items: center; overflow: visible !important; background: linear-gradient(145deg, rgba(255,255,255,.24), rgba(255,255,255,.08)) !important; box-shadow: 0 2px 7px rgba(0,0,0,.35), inset 0 0 0 1px rgba(255,255,255,.14) !important; }
[data-ch-p="pic"] div { background: none !important; opacity: 1 !important; }
[data-ch-p="pic"] svg { width: 27px; height: 27px; color: #fff; }
[data-ch-p="pic"] > div:not(.ch-trs-cup):has(> svg) { display: grid !important; place-items: center; width: 100%; height: 100%; } [data-ch-p="pic"] > div:not(.ch-trs-cup) > svg { color: #fff !important; }
[data-ch-p="pic"] img, .ch-n-pic img { position: absolute; inset: 0; width: 100% !important; height: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important; border: 0 !important; object-fit: cover !important; border-radius: inherit !important; box-shadow: none !important; filter: none; }
[data-ch-p="pic"] div:has(img) { position: static !important; width: auto; height: auto; border-radius: inherit; overflow: visible !important; }
[data-ch-p="pic"][data-ch-face] { border-radius: 50% !important; background: none !important; box-shadow: 0 0 0 2px rgba(255,255,255,.92), 0 3px 9px rgba(0,0,0,.4) !important; }
[data-ch-p="state"] { position: absolute !important; z-index: 3; inset-inline-start: 49px; top: 50%; width: 11px !important; height: 11px !important; margin: 12px 0 0 !important; border: 0 !important; border-radius: 50% !important; box-shadow: 0 0 0 3px rgb(var(--chx-deep, 47, 50, 54)) !important; -webkit-mask: none !important; mask: none !important; }
[data-ch-p="text"], .ch-n-text { position: relative; flex: 1 1 0 !important; min-width: 0 !important; width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important; display: block !important; text-align: start; overflow: visible !important; }
[data-ch-p="box"] { display: block !important; margin: 0 !important; padding: 0 !important; height: auto !important; min-width: 0 !important; overflow: visible !important; font-size: 12px !important; line-height: 15px !important; color: rgba(255,255,255,.78) !important; }
[data-ch-p="label"] { display: flex !important; align-items: center !important; gap: 5px; height: auto !important; margin: 0 0 2px !important; font-size: 11px !important; font-weight: 700 !important; line-height: 14px !important; letter-spacing: 0 !important; color: rgba(255,255,255,.66) !important; }
[data-ch-p="label"] * { margin: 0 !important; font: inherit !important; letter-spacing: 0 !important; color: inherit !important; } [data-ch-p="label"] svg { width: 12px !important; height: 12px !important; } [data-ch-p="label"] > div:has(> svg) { width: 12px !important; height: 12px !important; flex: none; display: flex; }
[data-ch-p="main"] { display: -webkit-box !important; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden !important; white-space: normal !important; margin: 0 !important; font-size: 14px !important; font-weight: 800 !important; line-height: 17px !important; letter-spacing: 0 !important; color: #fff !important; }
[data-ch-p="main"][data-ch-long] { font-size: 12.5px !important; font-weight: 600 !important; line-height: 16px !important; }
[data-ch-p="sub"] { display: -webkit-box !important; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden !important; white-space: normal !important; margin: 1px 0 0 !important; font-size: 12px !important; font-weight: 500 !important; line-height: 15px !important; letter-spacing: 0 !important; color: rgba(255,255,255,.78) !important; }
[data-ch-p="main"] ~ [data-ch-p="sub"] ~ [data-ch-p="sub"] { -webkit-line-clamp: 1; } [data-ch-p="label"] ~ [data-ch-p="main"]:not(:last-child) { -webkit-line-clamp: 1; } [data-ch-p="label"] ~ [data-ch-p="sub"] { -webkit-line-clamp: 1; }
[data-ch-p="sub"] svg { width: 12px !important; height: 12px !important; vertical-align: -2px; margin-inline-end: 4px; color: rgba(255,255,255,.6) !important; }
[data-ch-p="bar"] { margin: 5px 0 0 !important; } [data-ch-p="bar"] [role="progressbar"], [data-ch-p="bar"][role="progressbar"] { height: 5px !important; border-radius: 3px !important; overflow: hidden; background: rgba(255,255,255,.18) !important; } [data-ch-p="bar"] [role="progressbar"] > div { height: 100% !important; border-radius: 3px !important; background: linear-gradient(90deg, rgb(var(--ch-glow, 195, 201, 209)), #fff) !important; }
[data-ch-p="foot"] { position: absolute !important; left: 0; right: 0; bottom: 0; height: 22px !important; box-sizing: border-box; padding: 0 16px !important; border-top: 1px solid rgba(255,255,255,.12) !important; background: rgba(255,255,255,.05) !important; font-size: 11px !important; font-weight: 600 !important; line-height: 21px !important; letter-spacing: 0 !important; text-align: center; color: rgba(255,255,255,.74) !important; }
[data-ch-p="battery"] { position: absolute !important; top: 0; bottom: 0; inset-inline-start: 0; width: var(--chn-w, 100%) !important; height: auto !important; box-sizing: border-box !important; padding: 0 20px !important; display: flex !important; align-items: center !important; gap: 13px !important; background: none !important; color: #fff !important; text-transform: none !important; letter-spacing: 0 !important; font: 800 14px/18px "Motiva Sans", "Segoe UI", Tahoma, sans-serif !important; } [data-ch-p="battery"] > * { font-size: 14px !important; } [data-ch-p="battery"] svg { height: 44px !important; width: auto !important; flex: none; } [data-ch-p="battery"] svg * { fill: #ffc93c !important; } [data-ch-p="battery"] > div:first-of-type { flex: 1; }

/* a trophy: the frame and the light take the colour of its metal */
html[data-ch-note="trophy"] { --t1: 240,178,122; --t2: 122,64,22; } html[data-ch-tier="silver"] { --t1: 232,238,247; --t2: 96,108,126; } html[data-ch-tier="gold"] { --t1: 255,214,102; --t2: 150,98,10; } html[data-ch-tier="platinum"] { --t1: 205,224,255; --t2: 74,112,178; }
html[data-ch-note="trophy"] [data-ch-p="card"] { background: radial-gradient(75% 190% at var(--chn-side, 0%) 0%, rgba(var(--t2),.62), rgba(var(--t2),0) 72%), linear-gradient(180deg, rgb(40,43,50), rgb(15,16,20)) !important; }
html[data-ch-note="trophy"] [data-ch-p="card"]::after { box-shadow: inset 0 0 0 1.5px rgba(var(--t1),.85), inset 0 0 20px rgba(var(--t1),.16); }
html[data-ch-note="trophy"] [data-ch-p="pic"] { border-radius: 50% !important; box-shadow: 0 0 0 2px rgba(var(--t1),.85), 0 0 15px rgba(var(--t1),.35) !important; }
html[data-ch-note="trophy"] [data-ch-p="text"] div { background: none !important; margin-inline: 0 !important; }
[data-ch-p="pic"] > .ch-trs-cup { position: absolute !important; inset-inline-end: -6px; bottom: -6px; width: 23px; height: 23px; border-radius: 50%; background: #15171b !important; display: grid; place-items: center; box-shadow: 0 0 0 1.5px rgba(var(--t1),.75), 0 2px 6px rgba(0,0,0,.6) !important; z-index: 2; } .ch-trs-cup svg { width: 15px !important; height: 15px !important; }
.ch-trs-kind { display: block; margin: 0 0 1px; font-size: 11px; font-weight: 800; letter-spacing: 0; line-height: 14px; color: rgb(var(--t1)); direction: ${$t.dir}; text-align: ${$t.steam === 'ar' ? 'right' : 'left'}; }
.ch-trs-kind + div { color: #fff !important; font-size: 14px !important; font-weight: 800 !important; line-height: 17px !important; } .ch-trs-kind + div + div { color: rgba(255,255,255,.72) !important; font-size: 12px !important; font-weight: 500 !important; line-height: 15px !important; }

/* a game has started: our own card in place of Steam's two sentences */
html[data-ch-note="start"] [data-ch-p="card"] > :not(.ch-n-own, .ch-n-shine) { opacity: 0 !important; }
.ch-n-own { pointer-events: none; z-index: 4; padding-inline: 13px 22px !important; }
.ch-n-art { position: absolute; top: 0; height: 100%; inset-inline-end: 0; width: 66%; object-fit: cover; object-position: 50% 30%; opacity: 0; transition: opacity .5s; }
.ch-n-own[dir="ltr"] .ch-n-art { -webkit-mask-image: linear-gradient(270deg, #000 0%, rgba(0,0,0,.55) 45%, transparent 96%); mask-image: linear-gradient(270deg, #000 0%, rgba(0,0,0,.55) 45%, transparent 96%); } .ch-n-own[dir="rtl"] .ch-n-art { -webkit-mask-image: linear-gradient(90deg, #000 0%, rgba(0,0,0,.55) 45%, transparent 96%); mask-image: linear-gradient(90deg, #000 0%, rgba(0,0,0,.55) 45%, transparent 96%); }
.ch-n-art.ch-n-on { opacity: .5; }
.ch-n-own .ch-n-pic { width: 54px !important; height: 54px !important; border-radius: 14px !important; } .ch-n-pic img { object-position: 50% 24%; opacity: 0; transition: opacity .2s; } .ch-n-pic img.ch-n-on { opacity: 1; } .ch-n-pic svg { width: 26px; height: 26px; fill: rgba(255,255,255,.85); }
.ch-n-k { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; line-height: 14px; color: rgba(255,255,255,.72); } .ch-n-k i { width: 6px; height: 6px; border-radius: 50%; background: #fff; box-shadow: 0 0 7px 1px rgba(var(--ch-glow, 195, 201, 209), .95); }
.ch-n-n { font-size: 15.5px; font-weight: 800; line-height: 20px; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 1px 6px rgba(0,0,0,.55); }
.ch-n-own[dir="rtl"] .ch-n-n { text-align: right; } .ch-n-own[dir="ltr"] .ch-n-n { text-align: left; }
.ch-n-m { display: flex; align-items: center; gap: 7px; margin-top: 2px; font-size: 11.5px; font-weight: 600; line-height: 18px; color: rgba(255,255,255,.86); white-space: nowrap; text-shadow: 0 1px 4px rgba(0,0,0,.55); }
.ch-n-keys { display: inline-flex; align-items: center; gap: 4px; direction: ltr; text-shadow: none; } .ch-n-keys i { font-style: normal; font-size: 10px; opacity: .75; }
.ch-n-key { display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; min-width: 18px; height: 18px; padding: 0 6px 1px; border-radius: 5.5px; font: 800 10.5px/1 "Motiva Sans", "Segoe UI", sans-serif; color: #fff; background: rgba(255,255,255,.17); box-shadow: inset 0 0 0 1px rgba(255,255,255,.5), inset 0 -2.5px 0 rgba(255,255,255,.3); }

/* the way it opens and closes */
@keyframes ch-n-in { 0% { left: var(--chn-l, 0px); right: var(--chn-r, 0px); transform: scale(.2); opacity: 0; animation-timing-function: cubic-bezier(.2,.8,.3,1); } 25% { left: var(--chn-l, 0px); right: var(--chn-r, 0px); transform: scale(1.09); opacity: 1; animation-timing-function: ease-in-out; } 38% { left: var(--chn-l, 0px); right: var(--chn-r, 0px); transform: scale(1); animation-timing-function: cubic-bezier(.22,.9,.2,1); } 100% { left: 0px; right: 0px; transform: scale(1); } }
@keyframes ch-n-out { 0% { left: 0px; right: 0px; transform: scale(1); opacity: 1; animation-timing-function: cubic-bezier(.4,0,.3,1); } 64% { left: var(--chn-l, 0px); right: var(--chn-r, 0px); transform: scale(1); opacity: 1; animation-timing-function: ease-in; } 100% { left: var(--chn-l, 0px); right: var(--chn-r, 0px); transform: scale(.35); opacity: 0; } }
@keyframes ch-n-word { 0% { opacity: 0; transform: translateX(calc(var(--chn-s, 1) * -14px)); } 100% { opacity: 1; transform: none; } } @keyframes ch-n-gone { to { opacity: 0; } }
@keyframes ch-n-shine { 0% { transform: translateX(calc(var(--chn-s, 1) * -130%)); } 100% { transform: translateX(calc(var(--chn-s, 1) * 130%)); } }
@keyframes ch-n-hold { 0%, 8% { transform: none; background: rgba(255,255,255,.17); color: #fff; } 18%, 62% { transform: translateY(1.5px); background: #fff; color: #15171a; } 74%, 100% { transform: none; background: rgba(255,255,255,.17); color: #fff; } }
@keyframes ch-n-tap { 0%, 30% { transform: none; background: rgba(255,255,255,.17); color: #fff; } 40%, 58% { transform: translateY(1.5px); background: #fff; color: #15171a; } 70%, 100% { transform: none; background: rgba(255,255,255,.17); color: #fff; } }
html[data-ch-go="in"] [data-ch-p="card"] { animation: ch-n-in .74s both; }
html[data-ch-go="in"] :is([data-ch-p="text"], .ch-n-text) > * { animation: ch-n-word .38s .36s cubic-bezier(.2,.8,.2,1) both; } html[data-ch-go="in"] :is([data-ch-p="text"], .ch-n-text) > :nth-child(2) { animation-delay: .42s; } html[data-ch-go="in"] :is([data-ch-p="text"], .ch-n-text) > :nth-child(3) { animation-delay: .48s; }
html[data-ch-go="in"] :is([data-ch-p="foot"], [data-ch-p="state"], [data-ch-p="battery"] > div) { animation: ch-n-word .3s .5s both; }
.ch-n-shine { position: absolute; inset: 0; z-index: 7; pointer-events: none; background: linear-gradient(105deg, transparent 32%, rgba(255,255,255,.2) 50%, transparent 68%); transform: translateX(calc(var(--chn-s, 1) * -130%)); } html[data-ch-go="in"] .ch-n-shine { animation: ch-n-shine 1.1s .62s ease-out forwards; }
html[data-ch-go="in"] .ch-n-key { animation: ch-n-tap 1.7s 1.15s ease-in-out 2; } html[data-ch-go="in"] .ch-n-key:not(:last-child) { animation-name: ch-n-hold; }
html[data-ch-go="out"] [data-ch-p="card"] { animation: ch-n-out .26s both; } html[data-ch-go="out"] :is([data-ch-p="text"], .ch-n-text, [data-ch-p="foot"], .ch-n-art) { animation: ch-n-gone .09s both; }
@media (prefers-reduced-motion: reduce) { html[data-ch-go] [data-ch-p="card"], html[data-ch-go] [data-ch-p="card"] * { animation: none !important; } }
`;
    // Steam draws each notice from a record {eType, data}: find it behind the drawn card
    const NOTE_ACH = 5, NOTE_START = 33;     // Steam's numbers: an achievement; "press Shift+Tab" when a game starts
    const noteCard = d => { const r = d && d.body && d.body.firstElementChild; return (r && r.firstElementChild) || null; };
    function noteOf(d) {
        try {
            const card = noteCard(d);
            const key = Object.keys(card).find(k => k.startsWith('__reactFiber$'));
            for (let f = card[key], i = 0; f && i < 40; f = f.return, i++) {
                const n = f.memoizedProps && f.memoizedProps.notification;
                if (n && n.eType !== undefined) return n;
            }
        } catch (e) { /* not drawn yet */ }
        return null;
    }
    function noteGet(n, k) { try { return typeof n.data[k] === 'function' ? n.data[k]() : n.data[k]; } catch (e) { return undefined; } }
    // another kind of notice, or only progress towards a trophy (3 of 10)
    function notTrophy(n) { return !!n && (n.eType !== NOTE_ACH || (!!n.data && noteGet(n, 'achieved') === false)); }
    // the trophy this notice is about: {img, pct, platinum}, or null
    function trophyOf(d, n) {
        if (notTrophy(n)) return null;
        const now = Date.now();
        const preview = recentAch.find(a => a.any && !a.used && now - a.at < 15000);
        if (preview) return preview;   // the test buttons: Steam's test notice always says 10%
        const seen = achFor(d);
        if (!n || !n.data) return seen;
        const pct = num(noteGet(n, 'global_achieved_pct'));   // 0 = Steam did not say
        return { img: achImg(noteGet(n, 'appid'), noteGet(n, 'image_url') || ''), pct: pct > 0 ? pct : (seen ? seen.pct : null), platinum: !!(seen && seen.platinum), at: now };
    }
    const sameImg = (a, b) => !!a && !!b && a.split('/').pop().split('?')[0] === b.split('/').pop().split('?')[0];
    // which trophy this notice is: by its picture, else a preview, else one that just landed
    function achFor(d) {
        const now = Date.now();
        const list = recentAch.filter(a => now - a.at < 15000);
        if (!list.length) return null;
        const img = d.body && d.body.querySelector('img');
        const src = img && img.src;
        return (src && list.find(a => a.img && sameImg(src, a.img))) ||
            list.find(a => a.any && !a.used) ||            // previews: one each, in order
            list.filter(a => !a.img && !a.used && now - a.at < 5000)[0] ||
            list.filter(a => now - a.at < 5000).pop() || null;
    }
    // Names the parts of a drawn notice, by shape: card > (panel >) row [picture, (state), text] + (foot).
    // null = nothing drawn yet, or a shape we don't know (then Steam's own look stays).
    const part = (e, v) => { if (e.getAttribute('data-ch-p') !== v) e.setAttribute('data-ch-p', v); };
    const isSvg = e => !!e && e.tagName.toLowerCase() === 'svg';
    const isIcon = e => !!e && e.childElementCount === 1 && isSvg(e.firstElementChild) && !e.textContent.trim();
    const steamKids = e => Array.from(e.children).filter(c => !/^ch-/.test(c.getAttribute('class') || ''));
    function noteParts(d) {
        const card = noteCard(d);
        if (!card) return null;
        const kids = steamKids(card), panel = kids[kids.length - 1];
        if (!panel || isIcon(panel) || !panel.firstElementChild || !panel.textContent.trim()) return null;
        const first = panel.firstElementChild;
        const inner = first.tagName === 'DIV' && first.childElementCount > 1 && !first.firstElementChild.textContent.trim() && !!first.lastElementChild.textContent.trim();
        const row = inner ? first : panel, r = steamKids(row), pic = r[0], text = r[r.length - 1];
        const bare = isSvg(pic);                               // a low battery: an icon and two words, nothing else
        if (!bare && (r.length < 2 || pic.tagName !== 'DIV' || pic.textContent.trim())) return null;
        part(card, 'card');
        kids.slice(0, -1).forEach(k => part(k, 'hide'));      // Steam's big faint logo
        if (inner) { part(panel, 'panel'); steamKids(panel).slice(1).forEach(x => part(x, 'foot')); }
        if (bare) { part(row, 'battery'); return { card, row, pic: null, text: null, foot: false }; }
        part(row, 'row');
        part(pic, 'pic');
        part(text, 'text');
        const imgs = Array.from(pic.querySelectorAll('img'));
        imgs.slice(0, -1).forEach(i => part(i.parentElement === pic ? i : i.parentElement, 'hide'));   // a blurred copy
        const state = r.slice(1, -1).find(x => !x.childElementCount && !x.textContent.trim());
        if (state) part(state, 'state');
        if (state && imgs.length && imgs[0].parentElement === pic) pic.setAttribute('data-ch-face', '');
        return { card, row, pic, text, foot: inner && steamKids(panel).length > 1 };
    }
    // the words of a plain notice: a small label (icon and title), the main line, what comes after it
    function noteWords(text) {
        let main = false;
        const walk = box => Array.from(box.children).forEach(e => {
            if (/^ch-/.test(e.getAttribute('class') || '')) return;
            if (!e.textContent.trim()) { part(e, e.getAttribute('role') === 'progressbar' || e.querySelector('[role="progressbar"]') ? 'bar' : 'hide'); return; }
            if (e.childElementCount > 1 && isIcon(e.firstElementChild)) { part(e, 'label'); return; }
            if (Array.from(e.children).some(c => c.tagName === 'DIV')) { part(e, 'box'); walk(e); return; }
            part(e, main ? 'sub' : 'main');
            if (!main) e.toggleAttribute('data-ch-long', e.textContent.trim().length > 32);
            main = true;
        });
        walk(text);
    }
    // the box with a trophy's name and description
    function trophyNames(text) {
        for (const x of [text, ...text.querySelectorAll('div')]) {
            const kids = Array.from(x.children).filter(c => !c.classList.contains('ch-trs-kind'));
            if (kids.length && kids.every(c => c.tagName === 'DIV' && !c.firstElementChild) && kids.some(c => c.textContent.trim())) return x;
        }
        return null;
    }
    const noteShine = (d, card) => { if (!card.querySelector(':scope > .ch-n-shine')) { const s = d.createElement('div'); s.className = 'ch-n-shine'; card.appendChild(s); } };
    // a trophy: which metal, and its cup on the picture
    function dressTrophy(d, parts, tier) {
        const names = parts.text && trophyNames(parts.text);
        if (!names) return false;
        d.documentElement.setAttribute('data-ch-tier', TIERS[tier].id);
        if (!names.querySelector(':scope > .ch-trs-kind')) {
            const kind = d.createElement('div');
            kind.className = 'ch-trs-kind';
            kind.dataset.tier = TIERS[tier].id;
            kind.textContent = $t('كأس {0}', TIERS[tier].label);
            names.insertBefore(kind, names.firstChild);
        }
        if (!parts.pic.querySelector('.ch-trs-cup')) {
            const cup = d.createElement('div');
            cup.className = 'ch-trs-cup';
            cup.innerHTML = cupHtml(tier, 15);
            parts.pic.appendChild(cup);
        }
        noteShine(d, parts.card);
        return true;
    }
    // the first picture that loads, in a notice window
    function notePic(d, cls, urls, then) {
        const img = d.createElement('img');
        let i = 0;
        img.className = cls;
        img.alt = '';
        img.draggable = false;
        img.onload = () => { img.classList.add('ch-n-on'); if (then) then(); };
        img.onerror = () => { if (++i < urls.length) img.src = urls[i]; else { img.remove(); if (then) then(); } };
        if (urls.length) img.src = urls[0]; else if (then) then();
        return img;
    }
    // the game's wide picture behind a card. Steam looks it up only when asked: the card opens without
    // waiting, and the picture fades in when Steam has it. g.art() = its addresses so far
    function noteArt(d, box, cls, g) {
        let n = 0;
        const look = () => {
            const urls = g.art();
            if (urls.length) { if (!box.querySelector(':scope > .' + cls)) box.insertBefore(notePic(d, cls, urls), box.firstChild); }
            else if (++n < 16) d.defaultView.setTimeout(look, 250);
        };
        look();
    }
    const PAD_SVG = '<svg viewBox="0 0 24 24"><path d="M7.2 6h9.6a5 5 0 0 1 4.9 4.1l1 5.3a2.9 2.9 0 0 1-5 2.5L15.4 15H8.6l-2.3 2.9a2.9 2.9 0 0 1-5-2.5l1-5.3A5 5 0 0 1 7.2 6zM8 8.5v1.7H6.3v1.6H8v1.7h1.6v-1.7h1.7v-1.6H9.6V8.5zm8.7.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm-2 2.7a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/></svg>';
    // the keys that open Steam over a game, and how they are drawn: as real keys, always left to right
    function overlayKeys() {
        try { return String(opener().settingsStore.clientSettings.overlay_key.display_name || '').split('+').map(x => x.trim()).filter(Boolean); } catch (e) { return ['Shift', 'Tab']; }
    }
    function noteKeys(d, keys) {
        const mk = (tag, cls, text) => { const e = d.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
        const box = mk('span', 'ch-n-keys');
        keys.forEach((x, i) => { if (i) box.appendChild(mk('i', '', '+')); box.appendChild(mk('span', 'ch-n-key', x)); });
        return box;
    }
    // "press Shift+Tab" when a game starts: the game's picture and name, and the keys.
    // g = {name, tile: [urls], art: () => [urls], keys: ['Shift', 'Tab']}; ready() when its picture is there
    function dressStart(d, card, g, ready) {
        if (card.querySelector(':scope > .ch-n-own')) return;
        const mk = (cls, text, tag) => { const e = d.createElement(tag || 'div'); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
        const box = own(mk('ch-n-own')), pic = mk('ch-n-pic'), words = mk('ch-n-text');
        pic.innerHTML = PAD_SVG;
        pic.appendChild(notePic(d, '', g.tile, ready));
        const k = mk('ch-n-k');
        k.append(mk('', null, 'i'), g.name ? $t('تلعب الحين') : $t('ستيم معك'));
        const n = mk('ch-n-n', g.name || $t('استمتع باللعب'));
        n.dir = 'auto';
        words.append(k, n);
        if (g.keys.length) {
            const m = mk('ch-n-m');
            m.append(noteKeys(d, g.keys), mk('', $t('يفتح ستيم'), 'span'));
            words.appendChild(m);
        }
        box.append(pic, words);
        noteArt(d, box, 'ch-n-art', g);
        card.appendChild(box);
        noteShine(d, card);
    }
    // that card is as wide as the game's name needs
    function startWidth(d, g) {
        let t = 180;
        try {
            const c = d.createElement('canvas').getContext('2d');
            const long = (font, x) => { c.font = font + ' "Motiva Sans", "Segoe UI", Tahoma, sans-serif'; return c.measureText(x).width; };
            t = Math.max(long('800 15.5px', g.name || ''), g.keys.reduce((a, k) => a + Math.max(18, long('800 10.5px', k) + 12) + 16, 0) + long('600 11.5px', $t('يفتح ستيم')));
        } catch (e) { /* the usual width */ }
        return Math.max(300, Math.min(430, Math.ceil(t * 1.04) + 104));
    }
    // the card's size, and the side it opens from: 0 left, 0.5 the middle, 1 right
    function noteOpen(d, w, h, from, rtl) {
        const s = d.documentElement.style, l = Math.round(from * (w - h));
        s.setProperty('--chn-w', w + 'px');
        s.setProperty('--chn-l', l + 'px');
        s.setProperty('--chn-r', (w - h - l) + 'px');
        s.setProperty('--chn-s', rtl ? -1 : 1);
        s.setProperty('--chn-side', rtl ? '100%' : '0%');
    }

    // ----- the notice windows: we take hold of each one as Steam makes it, for its place, size and moments -----
    function hookToastWindows(n) {
        const o = opener();
        if (!o || !o.g_PopupManager || !o.g_PopupManager.AddPopupCreatedCallback) { if (!(n > 60)) setTimeout(() => hookToastWindows((n || 0) + 1), 1000); return; }
        readDesk();
        try { if (o.__chToastHook && o.__chToastHook.Unregister) o.__chToastHook.Unregister(); } catch (e) { /* old one is gone */ }
        try { o.__chToastHook = o.g_PopupManager.AddPopupCreatedCallback(p => { try { takeToast(p); } catch (e) { /* leave Steam's */ } }); } catch (e) { /* no hook */ }
    }
    // the screen without the taskbar, counted the way Steam counts it (Windows can enlarge everything to 125%…)
    let desk = null;
    function readDesk() {
        try {
            opener().SteamClient.Window.GetDefaultMonitorDimensions().then(m => {
                const kx = Number(m.flHorizontalScale) || 1, ky = Number(m.flVerticalScale) || 1;
                if (!(m.nUsableWidth > 0)) return;
                const L = Math.round(m.nUsableLeft / kx), T = Math.round(m.nUsableTop / ky);
                desk = { L, T, R: L + Math.ceil(m.nUsableWidth / kx), B: T + Math.ceil(m.nUsableHeight / ky) };
            }).catch(() => {});
        } catch (e) { /* the notice's own screen will do */ }
    }
    // inside a game Steam lays the notices out over the game's own screen; we ask Steam its size
    const overlayInfo = {};
    function refreshOverlayInfo(done) {
        try {
            opener().SteamClient.Overlay.GetOverlayBrowserInfo().then(list => {
                (list || []).forEach(b => { if (b && b.appID) overlayInfo[String(b.appID)] = { w: Number(b.nScreenWidth) || 0, h: Number(b.nScreenHeight) || 0 }; });
                if (done) done();
            }).catch(() => {});
        } catch (e) { /* ignore */ }
    }
    // Steam's record of where a notice belongs: the game's own screen, or the desktop
    function noteHome(game, pid) {
        try {
            const ws = opener().SteamUIStore.WindowStore;
            if (!game) return ws.MainWindowInstance || null;
            const list = Array.from(ws.OverlayWindows || []).filter(x => x.params && String(x.params.appid) === String(game));
            return list.find(x => x.params.browserInfo && Number(x.params.browserInfo.m_unPID) === pid) || list[0] || null;
        } catch (e) { return null; }
    }
    // the game's own screen (right away, and kept up to date)
    function gameScreen(game, pid) {
        const g = (noteHome(game, pid) || {}).params;
        return g && Number(g.nScreenWidth) > 0 ? { w: Number(g.nScreenWidth), h: Number(g.nScreenHeight) } : null;
    }
    // what the start card says about a game: its name, its pictures, and the keys that open Steam over it
    function startInfo(id) {
        const g = { name: '', tile: [], art: () => (id ? [CDN + id + '/library_hero.jpg'] : []), keys: overlayKeys() };
        let x = S.games.find(a => String(a.appid) === String(id));
        if (!x) {
            try { const ov = opener().appStore.GetAppOverviewByAppID(Number(id)); if (ov) x = { appid: ov.appid, name: ov.display_name, capsule: ov.library_capsule_filename || '', raw: ov }; } catch (e) { /* not in the library */ }
        }
        if (!x) return g;
        const head = x.raw && x.raw.header_filename ? [LOCAL + x.appid + '/' + x.raw.header_filename] : [];
        g.name = x.name || '';
        g.tile = portraitUrls(x).concat(head);
        try { ensureDetails(x.appid); } catch (e) { /* without it: no wide picture */ }
        g.art = () => customUrls('GetCustomHeroImageURLs', x).concat(libraryAssets(x.appid).hero);
        return g;
    }
    const notesUp = [];      // the notices on screen, the oldest first
    const notesLog = window.__chNotes = [];      // where the last 20 went and when (numbers only, no names or texts), to find out what a game did
    function takeToast(p) {
        const name = p.GetName ? p.GetName() : '';
        // "notificationtoasts_12_desktop", or inside a game "notificationtoasts_uid<game>-12_uid<process>"
        const m = /^notificationtoasts_(?:uid(\d+)-[^_]*(?:_uid(\d+))?|.*_desktop)$/.exec(name);
        if (!m) return;
        const game = m[1] && m[1] !== '0' ? m[1] : '';   // the game's id when it shows inside a game
        const pid = Number(m[2]) || 0;
        const w = p.window, SW = w && w.SteamClient && w.SteamClient.Window;
        if (!SW || !SW.MoveTo || SW.__chTaken) return;
        SW.__chTaken = true;
        // this window's own timers: the Steam window behind a game is slowed down, this one is not
        const later = (fn, ms) => { try { return w.setTimeout(fn, ms); } catch (e) { return setTimeout(fn, ms); } };
        const move = SW.MoveTo.bind(SW), resize = SW.ResizeTo ? SW.ResizeTo.bind(SW) : null, show = SW.ShowWindow ? SW.ShowWindow.bind(SW) : null;
        const dim = (p.m_rgParams && p.m_rgParams.dimensions) || {};
        const sw = Number(dim.width) || 283, sh = Number(dim.height) || 70;      // the size Steam gives it
        const scale = Math.max(1, Math.min(2.5, parseFloat(CFG.toastScale) || 1));
        const clamp01 = v => Math.max(0, Math.min(1, +v || 0));
        let skin = !!CFG.trophySkinSteam && !!show && !!resize;
        // mine: at your spot and in your size (everything inside a game; on the desktop trophies and invites)
        const st = { win: w, game, sh, w: sw, h: sh, pad: 0, sc: game ? scale : 1, mine: !!game, last: null, off: 0, t0: 0, dur: 0, shown: false, kind: '', ready: false, go: 0, from: 0, rtl: false, sent: '', sized: '' };
        const gone = () => { const i = notesUp.indexOf(st); if (i >= 0) notesUp.splice(i, 1); log.gone = log.gone || Date.now() - born; };
        const born = Date.now(), log = { at: born, game, pid, kind: '', area: null, asked: null, put: null, size: null, shown: 0, open: 0, close: 0, gone: 0 };
        notesLog.push(log);
        while (notesLog.length > 20) notesLog.shift();
        for (let i = notesUp.length; i--;) { if (notesUp[i].win.closed) notesUp.splice(i, 1); }
        notesUp.push(st);
        if (game) { try { ensureDetails(Number(game)); } catch (e) { /* its other pictures will do */ } } else readDesk();

        // the area Steam lays the notices out in, in Steam's own units
        const area = () => {
            const s = w.screen;
            if (game) { const g = gameScreen(game, pid) || overlayInfo[game]; return g && g.w ? { L: 0, T: 0, R: g.w, B: g.h } : { L: 0, T: 0, R: s.width, B: s.height }; }
            return desk || { L: s.availLeft || 0, T: s.availTop || 0, R: (s.availLeft || 0) + s.availWidth, B: (s.availTop || 0) + s.availHeight };
        };
        // the part of it you can see: the same, unless Windows' display scale confused Steam (see __chRoom)
        const seen = a => {
            let r = null;
            try { r = game && window.__chRoom.told(pid); } catch (e) { /* all of it */ }
            return r ? { L: 0, T: 0, R: Math.min(a.R, r.w / r.s), B: Math.min(a.B, r.h / r.s) } : a;
        };
        const insetY = a => { const n = (noteHome(game, pid) || {}).NotificationPosition; return n && n.verticalInset > 0 ? Math.min(n.verticalInset, (a.B - a.T) / 4) : 0; };
        // Steam counts every newer notice with its own height; ours have theirs, and only those at the same spot matter
        const push = off => {
            const newer = notesUp.slice(notesUp.indexOf(st) + 1).filter(n => n.game === game && n.t0 && !n.win.closed);
            const all = newer.reduce((a, n) => a + n.sh, 0);
            if (!all) return off * st.sc;
            return Math.min(1, off / all) * newer.reduce((a, n) => a + (CFG.toastCorner === 'custom' && n.mine !== st.mine ? 0 : (n.h + (n.pad ? NOTE_GAP : 0)) * n.sc), 0);
        };
        const over = () => !!st.dur && !!st.t0 && Date.now() - st.t0 >= 300 + st.dur;     // Steam starts to take it away
        const place = (x, y, dpi) => {
            if (!skin && !st.mine) return move(x, y, dpi);                                // Steam's look, at Steam's place
            const a = area(), v = seen(a), W = (st.w + 2 * st.pad) * st.sc, H = (st.h + 2 * st.pad) * st.sc;
            // the corner Steam is using right now (a game can pick its own), and how far from the edge
            const right = x + sw / 2 > (a.L + a.R) / 2, low = y + sh / 2 > (a.T + a.B) / 2;
            const gx = Math.max(0, right ? a.R - sw - x : x - a.L), gy = insetY(a);
            const spot = st.mine && CFG.toastCorner === 'custom';
            const left = spot ? v.L + clamp01(CFG.toastFx) * (v.R - v.L - W) : right ? v.R - gx - W : v.L + gx;
            const top = spot ? v.T + clamp01(CFG.toastFy) * (v.B - v.T - H) : low ? v.B - gy - H : v.T + gy;
            st.from = spot ? clamp01(CFG.toastFx) : right ? 1 : 0;
            // how far it stands from the edge: newer notices push it away, Steam's own slide in and out is below zero
            let off = low ? a.B - gy - sh - y : y - (a.T + gy);
            if (skin) {
                if ((over() || off < -1.5) && Date.now() - st.t0 > 450) leave();
                off = over() || st.go === 2 ? st.off : (st.off = Math.max(0, off));        // no slide: the card opens by itself
            }
            off = off > 0 ? push(off) : off * st.sc;
            const up = spot ? clamp01(CFG.toastFy) >= .5 : low;                           // away from the edge it is nearest to
            const X = Math.round(left), Y = Math.round(top + (up ? -off : off)), key = X + ',' + Y + ',' + dpi;
            if (key === st.sent) return undefined;
            st.sent = key;
            log.put = [X, Y, dpi]; log.area = [v.L, v.T, v.R, v.B];
            return move(X, Y, dpi);
        };
        const size = dpi => {
            const W = Math.round((st.w + 2 * st.pad) * st.sc), H = Math.round((st.h + 2 * st.pad) * st.sc), key = W + 'x' + H + '@' + dpi;
            if (key === st.sized) return undefined;
            st.sized = key;
            log.size = [W, H];
            return resize(W, H, dpi);
        };
        const again = () => { if (!st.last) return; place(st.last[0], st.last[1], st.last[2]); if (resize && (skin || st.mine || st.sized)) size(st.last[2]); };
        // it opens once Steam shows the window and the card is drawn, and closes when Steam takes it away
        const enter = () => {
            if (!skin || !st.shown || !st.ready || st.go) return;
            const go = () => {
                if (st.go) return;
                st.go = 1;
                log.open = Date.now() - born;
                const h = w.document.documentElement;
                noteOpen(w.document, st.w, st.h, st.from, st.rtl);
                h.setAttribute('data-ch-look', 'on');
                h.setAttribute('data-ch-go', 'in');
                if (st.dur) later(leave, Math.max(900, st.t0 + 300 + st.dur - Date.now()));
            };
            try { w.requestAnimationFrame(go); } catch (e) { /* the timer does it */ }
            later(go, 90);
        };
        const leave = () => { if (st.go !== 1) return; st.go = 2; log.close = Date.now() - born; try { w.document.documentElement.setAttribute('data-ch-go', 'out'); } catch (e) { /* closed already */ } };
        try {
            SW.MoveTo = function (x, y, dpi) { st.last = log.asked = [x, y, dpi]; if (!st.t0) st.t0 = Date.now(); return place(x, y, dpi); };
            // Steam sets the size back each time it moves the notice: keep ours
            if (resize) SW.ResizeTo = function (rw, rh, dpi) { return skin || st.mine ? size(dpi) : resize(rw, rh, dpi); };
            if (show) SW.ShowWindow = function () { const r = show.apply(null, arguments); st.shown = true; log.shown = Date.now() - born; enter(); return r; };
            if (SW.HideWindow) { const hide = SW.HideWindow.bind(SW); SW.HideWindow = function () { gone(); return hide.apply(null, arguments); }; }
        } catch (e) { gone(); return; }
        if (game) refreshOverlayInfo(again);

        const wear = d => {                  // our look, hidden until the card is ready
            skin = true;
            [st.w, st.h] = NOTE_SIZE.plain;
            st.pad = NOTE_PAD;
            const css = d.createElement('style');
            css.id = 'ch-note-look';
            css.textContent = NOTE_LOOK;
            (d.head || d.documentElement).appendChild(css);
            d.documentElement.setAttribute('data-ch-look', 'wait');
        };
        if (skin) wear(w.document);
        const seeThrough = d => {
            const op = Math.max(0.2, Math.min(1, (parseInt(CFG.toastOpacity, 10) || 100) / 100));
            if (op < 1) d.documentElement.style.opacity = op;
        };
        // your size, but never more than half of a small screen
        const mySize = () => { const a = area(); return Math.min(scale, Math.max(1, (a.R - a.L) / 2 / (st.w + 2 * st.pad))); };
        // Steam's own look: only your size, spot and see-through
        const bare = d => {
            skin = false;
            st.kind = log.kind = 'steam';
            st.w = sw; st.h = sh; st.pad = 0;
            d.documentElement.removeAttribute('data-ch-look');
            d.querySelectorAll('#ch-note-look, .ch-n-own, .ch-n-shine').forEach(e => e.remove());
            if (!st.mine) { again(); return; }
            st.sc = scale;
            seeThrough(d);
            if (st.sc !== 1) d.documentElement.style.zoom = st.sc;
            again();
        };
        let timer = 0;
        const dress = () => {
            if (st.kind) return;
            try { dressIt(); } catch (e) { try { bare(w.document); } catch (e2) { /* closed already */ } }
        };
        const dressIt = () => {
            const d = w.document, card = d && d.head && noteCard(d), age = Date.now() - born;
            const wait = () => {
                if (skin && st.t0 && Date.now() - st.t0 > 700 && d && d.body && (d.body.textContent.trim() || age > 2500)) { bare(d); return; }   // a card we don't know
                if (!timer && age < 6000) timer = later(() => { timer = 0; dress(); }, 30);
            };
            if (!card) { wait(); return; }
            const note = noteOf(d), fr = window.__chFriends;
            const inv = note && fr && fr.noteInvite(note);
            if (inv && !skin && show && resize) wear(d);
            const parts = noteParts(d);
            if (!parts) { wait(); return; }
            let kind = '', ach = null;
            if (inv) kind = 'invite';
            else if (note && note.eType === NOTE_START) kind = 'start';
            else if (notTrophy(note)) kind = 'plain';
            else {   // a trophy, once we know which; without Steam's record its message may still be on its way
                ach = trophyOf(d, note);
                kind = ach ? 'trophy' : note || age > (skin ? 450 : 4000) ? 'plain' : '';
            }
            if (!kind) { wait(); return; }
            st.mine = !!game || kind !== 'plain';
            if (!skin) { bare(d); return; }

            st.kind = log.kind = kind;
            st.dur = Number(note && note.nToastDurationMS) || 0;
            const long = kind === 'plain' && parts.foot, h = d.documentElement;
            [st.w, st.h] = NOTE_SIZE[long ? 'foot' : kind];
            const ready = () => { if (!st.ready) { st.ready = true; enter(); } };
            let keep = q => { if (q.text) noteWords(q.text); };
            if (kind === 'start') {
                const g = startInfo(game || (S.list[S.index] || S.games[0] || {}).appid);     // on the desktop: the test button
                st.w = startWidth(d, g);
                keep = q => dressStart(d, q.card, g, ready);
            } else if (kind === 'trophy') {
                ach.used = true;
                const tier = ach.platinum ? 3 : tierOf(ach.pct);
                keep = q => dressTrophy(d, q, tier);
            } else if (kind === 'invite') {
                const keys = game ? overlayKeys() : [];                    // in a game you answer from Steam's screen
                const g = startInfo(inv.id);
                keep = q => { fr.dressInvite(d, q.card, inv, !!game, keys.length ? noteKeys(d, keys) : null, c => noteArt(d, c, 'g', g)); noteShine(d, q.card); };
            }
            keep(parts);
            st.rtl = kind === 'start' || kind === 'invite' ? $t.dir === 'rtl' : w.getComputedStyle(parts.row).direction === 'rtl';
            if (st.mine) st.sc = mySize();
            h.setAttribute('data-ch-note', long ? 'foot' : kind);
            if (st.sc !== 1) h.style.zoom = st.sc;
            seeThrough(d);
            again();
            // Steam draws parts of it again (a picture that came late, another notice next to it): name them again
            try { new w.MutationObserver(() => { const q = noteParts(d); if (q) keep(q); }).observe(d.body, { childList: true, subtree: true }); } catch (e) { /* once is fine */ }
            if (kind === 'start') later(ready, 260); else ready();
            // whatever happens, it never stays invisible
            later(() => { if (!st.go) { st.shown = st.ready = true; enter(); } }, 1200);
        };
        dress();
        // drawn a moment later: at once, not at the next look
        try { if (!st.kind) { const see = new w.MutationObserver(() => { if (st.kind) see.disconnect(); else dress(); }); see.observe(w.document.body || w.document.documentElement, { childList: true, subtree: true }); } } catch (e) { /* the timer looks too */ }
    }

    // ----- where the notice shows: Steam keeps a corner and a gap for every window
    // (the desktop one and the one inside each game); we set ours on all of them -----
    const CORNERS = { tl: 0, tr: 1, bl: 2, br: 3 };
    let cornerSetByUs = false;
    function applyToastCorner() {
        let ws;
        try { ws = opener().SteamUIStore.WindowStore; } catch (e) { return; }
        if (!ws) return;
        let pos = CORNERS[CFG.toastCorner];
        let gap = Math.max(0, Math.min(400, parseInt(CFG.toastGap, 10) || 0));
        if (CFG.toastCorner === 'custom') {
            const r = (+CFG.toastFx || 0) >= 0.5, b = (+CFG.toastFy || 0) >= 0.5;
            pos = b ? (r ? 3 : 2) : (r ? 1 : 0);
            gap = 0;
        }
        const wins = [];
        try { (ws.SteamUIWindows || []).forEach(w => wins.push(w)); } catch (e) { /* ignore */ }
        try { Array.from(ws.OverlayWindows || []).forEach(w => { if (!wins.includes(w)) wins.push(w); }); } catch (e) { /* ignore */ }
        if (pos === undefined) {
            // back to Steam's own choice: only undo what we changed
            if (!cornerSetByUs) return;
            cornerSetByUs = false;
            try { ws.MainWindowInstance.SetNotificationPosition(3, 0, 0); } catch (e) { /* ignore */ }
            return;
        }
        cornerSetByUs = true;
        wins.forEach(w => {
            try {
                const cur = w.NotificationPosition || {};
                if (cur.position !== pos || cur.horizontalInset !== gap || cur.verticalInset !== gap) w.SetNotificationPosition(pos, gap, gap);
            } catch (e) { /* that window has no notices */ }
        });
        // a game window opened later starts from this list
        try {
            const m = ws.m_mapAppOverlayPosition;
            if (m && m.forEach) m.forEach((v, k) => m.set(k, { position: pos, horizontalInset: gap, verticalInset: gap }));
        } catch (e) { /* ignore */ }
    }

    // ----- put the notice anywhere: a small copy of the screen, drag the notice, save -----
    function openPlacer() {
        if (document.getElementById('ch-place')) return;
        const old = { c: CFG.toastCorner, x: CFG.toastFx, y: CFG.toastFy };
        const scr = window.screen, aw = scr.availWidth || 1920, ah = scr.availHeight || 1080;
        const look = CFG.trophySkinSteam, room = look ? NOTE_PAD : 0;
        const base = look ? { W: NOTE_SIZE.trophy[0], H: NOTE_SIZE.trophy[1] } : { W: 283, H: 70 };
        const sc = Math.max(1, parseFloat(CFG.toastScale) || 1);
        let fx = CFG.toastCorner === 'custom' ? +CFG.toastFx : 1, fy = CFG.toastCorner === 'custom' ? +CFG.toastFy : 1;
        const wrap = own(el('div')); wrap.id = 'ch-place';
        const box = el('div', 'ch-place-box');
        box.appendChild(el('div', 'ch-place-title', $t('حدّد مكان إشعار الكأس')));
        box.appendChild(el('div', 'ch-place-hint', $t('اسحب الإشعار لأي مكان بالشاشة، أو حرّكه بالأسهم، وبعدين اعتمد')));
        const screenEl = el('div', 'ch-place-screen');
        const maxW = Math.min(window.innerWidth * 0.8, 1100), maxH = window.innerHeight * 0.55;
        const k = Math.min(maxW / aw, maxH / ah), m = room * sc * k;
        screenEl.style.width = Math.round(aw * k) + 'px';
        screenEl.style.height = Math.round(ah * k) + 'px';
        const t = el('div', 'ch-place-toast');
        t.style.width = Math.round(base.W * sc * k) + 'px';
        t.style.height = Math.round(base.H * sc * k) + 'px';
        const cup = el('div', 'ch-place-cup'); cup.appendChild(cupSvg(2, Math.max(10, Math.round(26 * sc * k))));
        t.appendChild(cup);
        const tx = el('div', 'ch-place-text');
        tx.appendChild(el('div', 'ch-place-kind', $t('كأس ذهبي')));
        tx.appendChild(el('div', 'ch-place-name', $t('اسم الإنجاز')));
        t.appendChild(tx);
        t.style.fontSize = Math.max(6, 12 * sc * k * 1.6) + 'px';
        screenEl.appendChild(t);
        ['tl', 'tr', 'bl', 'br'].forEach(c => screenEl.appendChild(el('div', 'ch-place-corner ch-place-' + c)));
        box.appendChild(screenEl);
        const pos = el('div', 'ch-place-pos');
        box.appendChild(pos);
        const free = () => ({ w: screenEl.clientWidth - t.offsetWidth - 2 * m, h: screenEl.clientHeight - t.offsetHeight - 2 * m });
        const draw = () => {
            const f = free();
            t.style.left = Math.round(m + fx * f.w) + 'px';
            t.style.top = Math.round(m + fy * f.h) + 'px';
            pos.textContent = Math.round(fx * 100) + $t('% من اليسار  •  ') + Math.round(fy * 100) + $t('% من فوق');
        };
        let drag = null;
        t.addEventListener('pointerdown', e => {
            e.preventDefault();
            t.setPointerCapture(e.pointerId);
            drag = { x: e.clientX - t.offsetLeft, y: e.clientY - t.offsetTop };
            t.classList.add('ch-drag');
        });
        t.addEventListener('pointermove', e => {
            if (!drag) return;
            const f = free();
            fx = f.w > 0 ? Math.max(0, Math.min(1, (e.clientX - drag.x - m) / f.w)) : 0;
            fy = f.h > 0 ? Math.max(0, Math.min(1, (e.clientY - drag.y - m) / f.h)) : 0;
            // a little pull to the edges and the middle
            [0, 0.5, 1].forEach(v => { if (Math.abs(fx - v) < 0.015) fx = v; if (Math.abs(fy - v) < 0.02) fy = v; });
            draw();
        });
        const end = () => { if (drag) { drag = null; t.classList.remove('ch-drag'); sMove(); } };
        t.addEventListener('pointerup', end);
        t.addEventListener('pointercancel', end);
        const btns = el('div', 'ch-place-btns');
        const use = (c, x, y) => { CFG.toastCorner = c; CFG.toastFx = x; CFG.toastFy = y; };
        const bOk = el('div', 'ch-btn ch-primary', $t('اعتمد ✓'));
        const bTry = el('div', 'ch-btn', $t('جرّب الحين'));
        const bNo = el('div', 'ch-btn', $t('إلغاء'));
        // the try keeps the spot until you save or cancel (Steam places the notice a moment later)
        bTry.onclick = () => { use('custom', fx, fy); applyToastCorner(); previewSteamTrophy(2); };
        const close = () => { document.removeEventListener('keydown', key, true); wrap.classList.remove('ch-show'); setTimeout(() => wrap.remove(), 300); };
        bOk.onclick = () => { use('custom', fx, fy); saveSettings(); applyToastCorner(); refreshers.forEach(f => f()); sSelect(); close(); previewSteamTrophy(2); };
        bNo.onclick = () => { use(old.c, old.x, old.y); saveSettings(); applyToastCorner(); sBack(); close(); };
        btns.appendChild(bOk); btns.appendChild(bTry); btns.appendChild(bNo);
        box.appendChild(btns);
        wrap.appendChild(box);
        const key = e => {
            const step = e.shiftKey ? 0.1 : 0.01;
            const m = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
            if (m) { fx = Math.max(0, Math.min(1, fx + m[0])); fy = Math.max(0, Math.min(1, fy + m[1])); draw(); }
            else if (e.key === 'Enter') bOk.onclick();
            else if (e.key === 'Escape') bNo.onclick();
            else return;
            e.preventDefault(); e.stopPropagation();
        };
        document.addEventListener('keydown', key, true);
        document.body.appendChild(wrap);
        requestAnimationFrame(() => { draw(); wrap.classList.add('ch-show'); });
    }

    // ----- sounds when Steam starts and when a game starts (all made here, no files) -----
    function noiseSweep(f1, f2, dur, v, at) {
        const a = ctx(); if (!a) return;
        const t = a.currentTime + (at || 0);
        const len = Math.ceil(a.sampleRate * (dur + 0.1));
        const buf = a.createBuffer(1, len, a.sampleRate), data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        const src = a.createBufferSource(); src.buffer = buf;
        const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
        bp.frequency.setValueAtTime(f1, t); bp.frequency.exponentialRampToValueAtTime(f2, t + dur);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol(v)), t + dur * 0.7);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(bp).connect(g).connect(a.destination);
        src.start(t); src.stop(t + dur + 0.05);
    }
    function subThump(freq, dur, v, at) {
        const a = ctx(); if (!a) return;
        const t = a.currentTime + (at || 0);
        const o = a.createOscillator(), g = a.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq * 2, t); o.frequency.exponentialRampToValueAtTime(freq, t + 0.12);
        g.gain.setValueAtTime(Math.max(0.0002, vol(v)), t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(a.destination);
        o.start(t); o.stop(t + dur + 0.05);
    }
    const BOOT_SOUNDS = {
        rise: () => {   // a warm chord that opens up, with a sparkle on top
            padChord([130.81, 196, 261.63, 329.63, 392], 0.9, 0.9, 2.2, 0.07);
            [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => softNote(f, 1.8, 0.035, 0.7 + i * 0.11));
            subThump(55, 1.4, 0.1, 0.05);
        },
        soft: () => { [392, 587.33, 783.99].forEach((f, i) => softNote(f, 1.8, 0.05, i * 0.22)); },
        space: () => {
            noiseSweep(200, 3000, 1.4, 0.05);
            padChord([110, 164.81, 220, 277.18, 329.63], 1.1, 0.8, 2.6, 0.06);
            [880, 1108.73, 1318.51, 1760].forEach((f, i) => bell(f, 1.6, 0.03, 1.2 + i * 0.14));
        }
    };
    const LAUNCH_SOUNDS = {
        whoosh: () => {   // a rush upward and a bright landing
            noiseSweep(300, 5000, 0.75, 0.07);
            subThump(48, 0.9, 0.12, 0.7);
            padChord([196, 293.66, 392, 587.33], 0.04, 0.35, 1.2, 0.06);
        },
        soft: () => { softNote(523.25, 1.2, 0.05); softNote(783.99, 1.5, 0.05, 0.14); },
        power: () => {
            subThump(41, 1.2, 0.14);
            [261.63, 392, 523.25, 783.99].forEach((f, i) => tone('sawtooth', f, 0.5, 0.02, 1, 1800 + i * 600));
            noiseSweep(1500, 300, 0.6, 0.04, 0.05);
            [1046.5, 1567.98].forEach((f, i) => bell(f, 1.2, 0.035, 0.35 + i * 0.12));
        }
    };
    function bootSound(force) {
        if (!CFG.sound || CFG.bootSound === 'off') return;
        const o = opener();
        if (!force && o) { if (o.__chBootSoundDone) return; o.__chBootSoundDone = 1; }   // once per Steam start
        if (CFG.bootSound === 'custom') {
            myLoadAll().then(() => { if (myHas('boot')) myPlay('boot', 0.9, { maxSec: 20 }); else BOOT_SOUNDS.rise(); });
            return;
        }
        (BOOT_SOUNDS[CFG.bootSound] || BOOT_SOUNDS.rise)();
    }
    function launchSound() {
        if (!CFG.sound || CFG.launchSound === 'off') return;
        if (CFG.launchSound === 'custom' && myHas('launch')) { myPlay('launch', 0.9, { maxSec: 15 }); return; }
        (LAUNCH_SOUNDS[CFG.launchSound] || LAUNCH_SOUNDS.whoosh)();
    }

    // Preview: Steam shows its own test notice, in our style and with our sound.
    function previewSteamTrophy(tier) {
        let appid = 0;
        try {
            const m = progressMap();
            if (m) for (const [k, v] of m) { if (v.total > 0 && v.unlocked > 0) { appid = k; break; } }
        } catch (e) { appid = 0; }
        const ns = (() => { try { return opener().NotificationStore; } catch (e) { return null; } })();
        if (!appid || !ns || !ns.TestAchievement) { trophyEarned(0, { name: $t('كأس {0} تجريبي', TIERS[tier].label), pct: [50, 20, 3, 0][tier], platinum: tier === 3, img: '' }, true); return; }
        noteAch({ any: true, pct: [50, 20, 3, 0][tier], platinum: tier === 3, at: Date.now() });
        if (CFG.trophySkinSteam) muteSteamToast();
        trophySound(tier);
        applyToastCorner();
        try { ns.TestAchievement(appid); } catch (e) { /* ignore */ }
    }
    // Preview: the notice of a game that starts, with the game you are on
    function previewStart() {
        const o = opener(), ns = o && o.NotificationStore;
        applyToastCorner();
        try { ns.OnNotification(ns.m_nNextTestNotificationID++, NOTE_START, new o.Uint8Array(0)); } catch (e) { /* not in this Steam */ }
    }

    // ----- home: the trophy level chip -----
    let trChip = null;
    function renderTrophyChip() {
        if (!trChip) return;
        trChip.style.display = CFG.trophyChip ? '' : 'none';
        const t = trTotals();
        trChip.textContent = '';
        const ring = el('div', 'ch-trchip-ring');
        ring.style.setProperty('--p', Math.round(t.progress * 100));
        ring.appendChild(el('span', null, String(t.level)));
        const box = el('div', 'ch-trchip-text');
        box.appendChild(el('b', null, t.total ? $t.n(t.total, 'cup') : $t('الكؤوس')));
        const tiers = el('div', 'ch-trchip-tiers');
        [3, 2, 1, 0].forEach(i => { const s = el('span'); s.appendChild(cupSvg(i, 12)); s.append(String(t.e[i])); tiers.appendChild(s); });
        box.appendChild(tiers);
        trChip.append(ring, box);
        trChip.title = $t('مستوى الكؤوس ') + t.level + ' (T)';
        fitTop();
    }

    // ----- the trophy room (all games) and one game's trophies -----
    let trEl = null;
    function trOpen() { return !!(trEl && trEl.classList.contains('ch-show')); }
    function trClose() { if (!trEl) return; trEl.classList.remove('ch-show'); sBack(); }
    function trShell(title) {
        if (!trEl) {
            trEl = el('div', 'ch-tr');
            trEl.onclick = e => { if (e.target === trEl) trClose(); };
            root.appendChild(trEl);
        }
        trEl.textContent = '';
        const panel = el('div', 'ch-tr-panel');
        const head = el('div', 'ch-set-head');
        head.appendChild(el('div', 'ch-set-h1', title));
        const close = el('div', 'ch-icon-btn', '✕');
        close.onclick = trClose;
        head.appendChild(close);
        const body = el('div', 'ch-tr-body');
        panel.append(head, body);
        trEl.appendChild(panel);
        trEl.classList.add('ch-show');
        sSelect();
        return { panel, head, body };
    }
    function openTrophyRoom() {
        const { body } = trShell($t('🏆 الكؤوس'));
        const t = trTotals();
        const top = el('div', 'ch-tr-level');
        const ring = el('div', 'ch-tr-ring');
        ring.style.setProperty('--p', Math.round(t.progress * 100));
        ring.appendChild(el('div', 'ch-tr-ring-num', String(t.level)));
        ring.appendChild(el('div', 'ch-tr-ring-label', $t('المستوى')));
        const side = el('div', 'ch-tr-side');
        side.appendChild(el('div', 'ch-tr-next', Math.round(t.progress * 100) + $t('% للمستوى ') + (t.level + 1)));
        const tiers = el('div', 'ch-tr-tiers');
        [3, 2, 1, 0].forEach(i => {
            const c = el('div', 'ch-tr-tier');
            c.appendChild(cupSvg(i, 34));
            c.appendChild(el('b', null, String(t.e[i])));
            c.appendChild(el('span', null, TIERS[i].label));
            tiers.appendChild(c);
        });
        side.appendChild(tiers);
        top.append(ring, side);
        body.appendChild(top);
        if (!TR.ready || TR.scanning) body.appendChild(el('div', 'ch-set-hint ch-tr-note', $t('⏳ نجمع كؤوسك من ألعابك… الأرقام تكمل لحالها')));

        const games = S.games.map(g => ({ g, s: TR.apps[g.appid] })).filter(x => x.s && x.s.n)
            .sort((a, b) => (b.s.last || 0) - (a.s.last || 0) || (b.g.lastPlayed - a.g.lastPlayed));
        if (!games.length) { body.appendChild(el('div', 'ch-empty-note', $t('ما لقينا كؤوس للحين. العب لعبة فيها إنجازات وارجع هنا!'))); return; }
        const list = el('div', 'ch-tr-games');
        games.forEach(({ g, s }) => {
            const r = el('div', 'ch-tr-game');
            const art = el('div', 'ch-tr-game-art');
            firstWorking(portraitUrls(g)).then(u => { if (u) art.style.backgroundImage = 'url("' + u + '")'; });
            const mid = el('div', 'ch-tr-game-mid');
            mid.appendChild(el('div', 'ch-tr-game-name', g.name));
            const bar = el('div', 'ch-tr-bar');
            const fill = el('div', 'ch-tr-bar-fill');
            fill.style.width = Math.round(100 * s.got / s.n) + '%';
            bar.appendChild(fill);
            mid.appendChild(bar);
            const cnt = el('div', 'ch-tr-game-cnt');
            if (s.p) { const p = el('span'); p.appendChild(cupSvg(3, 14)); cnt.appendChild(p); }
            [2, 1, 0].forEach(i => { const sp = el('span'); sp.appendChild(cupSvg(i, 14)); sp.append(s.e[i] + '/' + s.t[i]); cnt.appendChild(sp); });
            mid.appendChild(cnt);
            r.append(art, mid, el('div', 'ch-tr-game-pct', Math.round(100 * s.got / s.n) + '%'));
            r.onclick = () => openGameTrophies(g.appid);
            list.appendChild(r);
        });
        body.appendChild(list);
    }
    async function openGameTrophies(appid) {
        const g = S.games.find(x => x.appid === appid) || { appid, name: 'App ' + appid };
        const { body, head } = trShell('🏆 ' + iso(g.name));
        {
            const backBtn = el('div', 'ch-icon-btn', '‹');
            backBtn.title = $t('كل الكؤوس');
            backBtn.onclick = openTrophyRoom;
            head.insertBefore(backBtn, head.firstChild);
        }
        const wait = el('div', 'ch-tr-wait');
        wait.appendChild(el('div', 'ch-upd-spin'));
        body.appendChild(wait);
        const list = await gameTrophies(appid, true);
        if (!trOpen()) return;
        wait.remove();
        if (!list || !list.length) { body.appendChild(el('div', 'ch-empty-note', $t('هذي اللعبة ما فيها كؤوس (إنجازات ستيم)'))); return; }
        const s = summarize(list);
        const top = el('div', 'ch-tr-gtop');
        heroFor(g).then(u => { if (u) top.style.backgroundImage = 'linear-gradient(' + ($t.dir === 'rtl' ? 90 : 270) + 'deg, rgba(0,0,0,.25), rgba(0,0,0,.82) 72%), url("' + u + '")';   /* dark behind the text */ });
        const pct = Math.round(100 * s.got / s.n);
        top.appendChild(el('div', 'ch-tr-gpct', pct + '%'));
        const gl = el('div', 'ch-tr-gline');
        gl.appendChild(el('div', null, $t('{0} من {1}', s.got, $t.n(s.n, 'cup'))));
        const cnt = el('div', 'ch-tr-game-cnt');
        const plat = el('span', s.p ? '' : 'ch-dim'); plat.appendChild(cupSvg(3, 18)); cnt.appendChild(plat);
        [2, 1, 0].forEach(i => { const sp = el('span'); sp.appendChild(cupSvg(i, 18)); sp.append(s.e[i] + '/' + s.t[i]); cnt.appendChild(sp); });
        gl.appendChild(cnt);
        top.appendChild(gl);
        body.appendChild(top);

        const tabs = el('div', 'ch-choices ch-tr-tabs');
        const listEl = el('div', 'ch-tr-list');
        const draw = which => {
            [...tabs.children].forEach(c => c.classList.toggle('ch-active', c.dataset.id === which));
            listEl.textContent = '';
            list.filter(a => which === 'all' || (which === 'got' ? a.achieved : !a.achieved))
                .sort((x, y) => (y.achieved - x.achieved) || (y.time - x.time) || ((x.pct == null ? 100 : x.pct) - (y.pct == null ? 100 : y.pct)))
                .forEach(a => {
                    const tier = tierOf(a.pct);
                    const r = el('div', 'ch-tr-item' + (a.achieved ? ' ch-got' : ''));
                    const pic = el('div', 'ch-tr-item-pic');
                    if (a.img && !(a.hidden && !a.achieved)) { const i = el('img'); i.src = a.img; i.onerror = () => i.remove(); pic.appendChild(i); }
                    else pic.appendChild(el('span', null, '?'));
                    const mid = el('div', 'ch-tr-item-mid');
                    const secret = a.hidden && !a.achieved;
                    mid.appendChild(el('div', 'ch-tr-item-name', secret ? $t('كأس مخفي') : a.name));
                    mid.appendChild(el('div', 'ch-tr-item-desc', secret ? $t('العب أكثر عشان تعرف وش هو') : a.desc));
                    const meta = el('div', 'ch-tr-item-meta');
                    if (a.pct != null) meta.appendChild(el('span', null, a.pct.toFixed(1) + $t('% من اللاعبين')));
                    if (a.achieved && a.time) meta.appendChild(el('span', null, '✔ ' + $t.date(new Date(a.time * 1000))));
                    mid.appendChild(meta);
                    r.append(pic, mid, cupSvg(tier, 30));
                    listEl.appendChild(r);
                });
            if (!listEl.children.length) listEl.appendChild(el('div', 'ch-empty-note', which === 'got' ? $t('ما كسبت كؤوس فيها للحين') : $t('كسبتها كلها! 🎉')));
        };
        [['all', $t('الكل')], ['got', $t('المكتسبة')], ['left', $t('الباقية')]].forEach(([id, label]) => {
            const b = el('div', 'ch-choice', label);
            b.dataset.id = id;
            b.onclick = () => { sMove(); draw(id); };
            tabs.appendChild(b);
        });
        body.append(tabs, listEl);
        draw('all');
        renderTrophyChip();
    }
    function startTrophies() {
        trChip = el('div', 'ch-trchip');
        trChip.onclick = () => openTrophyRoom();
        const top = root.querySelector('.ch-top');
        if (top) top.insertBefore(trChip, top.children[1] || null);
        renderTrophyChip();
        startNowPlaying();
        startDone();
        hookSteamSound();
        hookToastWindows();
        myLoadAll();
        setTimeout(() => bootSound(), 700);
        trWatch();
        applyToastCorner();
        setInterval(applyToastCorner, 2000);   // games open their own window: keep our corner there too
        setInterval(() => { if (npRunning().length) refreshOverlayInfo(); }, 5000);
        setInterval(updateMusic, 1000);
        window.addEventListener('focus', updateMusic);
        window.addEventListener('blur', updateMusic);
        document.addEventListener('visibilitychange', updateMusic);
        window.__chDemo = Object.assign(window.__chDemo || {}, {
            steamTrophy: tier => previewSteamTrophy(typeof tier === 'string' ? Math.max(0, TIERS.findIndex(t => t.id === tier)) : (tier || 0)),
            steamStart: () => previewStart(),
            placer: () => openPlacer(),
            musicState: () => ({ on: music.on, own: !!music.own, loaded: !!MY.loaded, hasFile: myHas('music'), src: !!music.src }),
            nowPlaying: id => npShow(id),
            done: (id, where) => doneAdd(id || (S.list[S.index] && S.list[S.index].appid), true, where || 'inside'),
            running: () => npRunning(),
            mySound: { set: mySet, del: myDel, has: myHas, play: myPlay, meta: () => MY.meta, load: myLoadAll },
            bootSound: () => bootSound(true),
            launchSound: () => launchSound(),
            trophy: tier => trophyEarned(0, { name: $t('كأس تجريبي'), pct: [50, 20, 3, 0][tier || 0], platinum: tier === 3, img: '' }, true),
            trophies: () => openTrophyRoom(),
            gameTrophies: id => openGameTrophies(Number(id) || (S.list[S.index] && S.list[S.index].appid)),
            music: on => { CFG.music = on !== false; saveSettings(); updateMusic(); },
        });
    }

    // ----- settings rows for sounds and trophies -----
    // listening to a file in the settings: one at a time, the button shows play / stop
    let myPrev = null;
    function myPrevStop() {
        const p = myPrev; myPrev = null;
        if (!p) return;
        try {
            const a = ctx(), t = a.currentTime;
            p.node.gain.gain.cancelScheduledValues(t);
            p.node.gain.gain.setValueAtTime(Math.max(0.0001, p.node.gain.gain.value), t);
            p.node.gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
            p.node.src.stop(t + 0.3);
        } catch (e) { /* already done */ }
        p.btn.classList.remove('ch-playing');
        p.btn.textContent = '▶︎';
        p.btn.title = $t('اسمع');
        if (p.key === 'music') S.musicHoldUntil = 0;
    }
    function myPrevToggle(key, btn) {
        const same = myPrev && myPrev.key === key;
        myPrevStop();
        if (same) { sBack(); return; }
        if (key === 'music') musicPause(10 * 60000);   // the background music waits while you listen
        const node = myPlay(key, 0.9, key === 'music' ? {} : { maxSec: 20 });
        if (!node) return;
        myPrev = { key, btn, node };
        btn.classList.add('ch-playing');
        btn.textContent = '■';
        btn.title = $t('وقّف');
        node.src.onended = () => { if (myPrev && myPrev.node === node) myPrevStop(); };
    }
    // a row for your own file: its name, pick, play, remove
    function myRow(sec, key, label, choose, test) {
        const box = el('div', 'ch-my');
        const name = el('div', 'ch-my-name');
        const pick = el('div', 'ch-btn ch-small', $t('📁 اختر ملف'));
        const play = el('div', 'ch-btn ch-small ch-my-icon', '▶︎');
        const del = el('div', 'ch-btn ch-small ch-my-icon', '✕');
        play.title = $t('اسمع'); del.title = $t('احذف الملف');
        pick.onclick = () => myPick(key, ok => { if (ok) { choose(); saveSettings(); refreshers.forEach(f => f()); if (!myPrev || myPrev.key !== key) myPrevToggle(key, play); } });
        play.onclick = () => myPrevToggle(key, play);
        del.onclick = async () => { if (myPrev && myPrev.key === key) myPrevStop(); await myDel(key); refreshers.forEach(f => f()); sBack(); };
        box.appendChild(name); box.appendChild(pick); box.appendChild(play); box.appendChild(del);
        refreshers.push(() => {
            const m = MY.meta[key];
            name.textContent = m ? (m.broken ? '⚠ ' : '🎵 ') + m.name : $t('ما اخترت ملف');
            name.classList.toggle('ch-dim', !m);
            play.style.display = del.style.display = m ? '' : 'none';
        });
        rowEl(sec, label, box);
    }
    // picking "من عندي" with no file yet opens the file picker
    function ownChoice(key, cfgKey, fallback, then) {
        return () => {
            if (CFG[cfgKey] !== 'custom') { if (then) then(); return; }
            if (myHas(key)) { if (then) then(); return; }
            myPick(key, ok => { if (!ok) { CFG[cfgKey] = fallback; saveSettings(); refreshers.forEach(f => f()); } else if (then) then(); });
        };
    }
    function buildSoundSettings(sSound) {
        myLoadAll();
        rowEl(sSound, $t('نوع الأصوات'), choices('soundPack', PACKS.map(p => ({ id: p.id, label: p.label })), () => { const p = PACKS.find(x => x.id === CFG.soundPack); if (CFG.sound && p) p.select(); }), $t('اختر وتسمع على طول'));
        rowEl(sSound, $t('أصوات التنقّل'), toggle('sndNav'), $t('لما تتحرك بين الألعاب والأزرار'));
        rowEl(sSound, $t('صوت تشغيل ستيم'), choices('bootSound', [
            { id: 'off', label: $t('بدون') }, { id: 'rise', label: $t('دافي') }, { id: 'soft', label: $t('ناعم') }, { id: 'space', label: $t('فضائي') }, { id: 'custom', label: $t('🎵 من عندي') }],
            ownChoice('boot', 'bootSound', 'rise', () => bootSound(true))),
            $t('مرة وحدة كل ما يشتغل ستيم'));
        myRow(sSound, 'boot', $t('ملف تشغيل ستيم'), () => { CFG.bootSound = 'custom'; });
        rowEl(sSound, $t('صوت تشغيل لعبة'), choices('launchSound', [
            { id: 'off', label: $t('بدون') }, { id: 'whoosh', label: $t('انطلاق') }, { id: 'soft', label: $t('ناعم') }, { id: 'power', label: $t('قوي') }, { id: 'custom', label: $t('🎵 من عندي') }],
            ownChoice('launch', 'launchSound', 'whoosh', () => launchSound())),
            $t('لما تشغّل أي لعبة، من الثيم أو من ستيم'));
        myRow(sSound, 'launch', $t('ملف تشغيل لعبة'), () => { CFG.launchSound = 'custom'; });
        rowEl(sSound, $t('موسيقى الخلفية'), toggle('music', updateMusic), $t('موسيقى هادئة تتألّف لحالها في الشاشة الرئيسية، وتوقف لما تطلع منها'));
        const restartMusic = () => { if (music.on) { musicStop(true); setTimeout(updateMusic, 500); } };
        rowEl(sSound, $t('جو الموسيقى'), choices('musicMood', MOODS.map(m => ({ id: m.id, label: m.label })).concat([{ id: 'custom', label: $t('🎵 من عندي') }]),
            ownChoice('music', 'musicMood', 'calm', restartMusic)));
        myRow(sSound, 'music', $t('موسيقى من عندك'), () => { CFG.musicMood = 'custom'; CFG.music = true; restartMusic(); setTimeout(updateMusic, 600); }, () => {});
        const mr = el('input', 'ch-range');
        mr.type = 'range'; mr.min = 0; mr.max = 100; mr.step = 5;
        mr.oninput = () => { CFG.musicVolume = +mr.value; saveSettings(); };
        refreshers.push(() => { mr.value = CFG.musicVolume; });
        rowEl(sSound, $t('صوت الموسيقى'), mr);
    }
    function buildTrophySettings(body) {
        const sec = section(body, $t('الكؤوس والإشعارات'));
        rowEl(sec, $t('إشعار الكأس'), toggle('trophyAlerts'), $t('لما تفتح إنجاز في أي لعبة'));
        rowEl(sec, $t('إشعارات ستيم بشكل الثيم'), toggle('trophySkinSteam'), $t('الكؤوس، وبداية اللعبة، والرسائل والتحميل: بسطح المكتب وداخل اللعبة'));
        rowEl(sec, $t('صوت الكأس'), toggle('sndTrophy'), $t('يطلع حتى وأنت داخل اللعبة'));
        rowEl(sec, $t('مكان الإشعار'), choices('toastCorner', [
            { id: 'steam', label: $t('مثل ستيم') }, { id: 'tl', label: $t('↖ فوق يسار') }, { id: 'tr', label: $t('↗ فوق يمين') },
            { id: 'bl', label: $t('↙ تحت يسار') }, { id: 'br', label: $t('↘ تحت يمين') }, { id: 'custom', label: $t('✋ مكاني') }],
            () => { if (CFG.toastCorner === 'custom') openPlacer(); else { applyToastCorner(); previewSteamTrophy(1); } }),
            $t('بسطح المكتب وداخل اللعبة. يطلع لك إشعار تجريبي بالمكان اللي تختاره'));
        const bPlace = el('div', 'ch-btn', $t('✋ اسحبه لأي مكان'));
        bPlace.onclick = () => openPlacer();
        rowEl(sec, $t('مكان بنفسك'), bPlace, $t('تسحب الإشعار على صورة شاشتك وتعتمد المكان'));
        rowEl(sec, $t('البعد عن الحافة'), choices('toastGap', [
            { id: '0', label: $t('لاصق') }, { id: '30', label: $t('قريب') }, { id: '80', label: $t('وسط') }, { id: '160', label: $t('بعيد') }], () => { applyToastCorner(); previewSteamTrophy(1); }));
        rowEl(sec, $t('حجم الإشعار'), choices('toastScale', [
            { id: '1', label: $t('عادي') }, { id: '1.25', label: $t('أكبر') }, { id: '1.5', label: $t('كبير') }, { id: '2', label: $t('كبير جداً') }], () => previewSteamTrophy(1)));
        rowEl(sec, $t('الشفافية'), choices('toastOpacity', [
            { id: '100', label: $t('بدون') }, { id: '85', label: $t('خفيفة') }, { id: '65', label: $t('وسط') }, { id: '45', label: $t('شفاف') }], () => previewSteamTrophy(1)));
        myLoadAll();
        rowEl(sec, $t('نوع صوت الكأس'), choices('trophySoundStyle', [{ id: 'soft', label: $t('ناعم وخفيف') }, { id: 'party', label: $t('احتفالي') }, { id: 'custom', label: $t('🎵 من عندي') }],
            ownChoice('trophy-bronze', 'trophySoundStyle', 'soft', () => trophySound(1))),
            $t('من عندي: تختار ملف لكل نوع كأس. النوع اللي ما له ملف يطلع بالصوت الناعم'));
        TIERS.forEach((t, i) => myRow(sec, 'trophy-' + t.id, $t('صوت الكأس ال{0}', t.label), () => { CFG.trophySoundStyle = 'custom'; }, () => trophySound(i)));
        rowEl(sec, $t('مستوى الكؤوس فوق'), toggle('trophyChip', renderTrophyChip));
        const prev = el('div', 'ch-choices');
        TIERS.forEach((t, i) => {
            const b = el('div', 'ch-choice');
            b.appendChild(cupSvg(i, 16));
            b.append(' ' + t.label);
            b.onclick = () => previewSteamTrophy(i);
            prev.appendChild(b);
        });
        const bStart = el('div', 'ch-choice', $t('🎮 بداية لعبة'));
        bStart.onclick = () => previewStart();
        prev.appendChild(bStart);
        rowEl(sec, $t('تجربة'), prev, $t('يطلع لك إشعار تجريبي على الشاشة'));
        const open = el('div', 'ch-btn ch-small', $t('🏆 افتح الكؤوس'));
        open.onclick = () => { closeSettings(); setTimeout(openTrophyRoom, 250); };
        rowEl(sec, $t('كل كؤوسك'), open, $t('أو اضغط T في الشاشة الرئيسية'));
    }

    // ---------- Updates (settings section, notice, "what's new") ----------
    const UPD = window.__chUpdate || null;
    const AUTO_EVERY = 6 * 3600 * 1000;
    function fmtAgo(ts) {
        if (!ts) return $t('ما تحقّق للحين');
        const m = Math.round((Date.now() - ts) / 60000);
        if (m < 1) return $t('قبل شوي');
        if (m < 60) return $t.ago($t.n(m, 'min'));
        const h = Math.round(m / 60);
        if (h < 24) return $t.ago($t.n(h, 'hour'));
        return $t.ago($t.n(Math.round(h / 24), 'day'));
    }
    const notesOf = m => ($t.en && m && m.notesEn && m.notesEn.length ? m.notesEn : (m && m.notes) || []);
    function notesList(notes) {
        const ul = el('ul', 'ch-upd-notes');
        (notes && notes.length ? notes : [$t('تحسينات وإصلاحات')]).forEach(n => ul.appendChild(el('li', null, n)));
        return ul;
    }
    // A ring that fills while the update downloads.
    function ring() {
        const box = el('div', 'ch-upd-ring');
        box.innerHTML = '<svg viewBox="0 0 44 44"><circle class="ch-upd-ring-bg" cx="22" cy="22" r="19"/><circle class="ch-upd-ring-fg" cx="22" cy="22" r="19"/></svg><span></span>';
        const fg = box.querySelector('.ch-upd-ring-fg'), label = box.querySelector('span');
        const C = 2 * Math.PI * 19;
        fg.style.strokeDasharray = C;
        box.set = p => { fg.style.strokeDashoffset = C * (1 - p); label.textContent = Math.round(p * 100) + '%'; };
        box.set(0);
        return box;
    }
    async function runInstall(m, ui) {
        const r = ring();
        if (ui) { ui.textContent = ''; ui.appendChild(r); }
        try {
            await UPD.install(m, p => r.set(p));
            r.set(1);
            bells([1046.5, 1318.51, 1567.98, 2093], 0.11, 0.045);
            return true;
        } catch (e) {
            toast($t('ما تم التحديث: ') + e.message);
            sBack();
            return false;
        } finally { renderUpdates(); }
    }

    // The settings section.
    let updBox = null;
    function buildUpdatesSection(body) {
        const sec = section(body, $t('التحديثات'));
        updBox = el('div', 'ch-upd');
        sec.appendChild(updBox);
        rowEl(sec, $t('يتحقق لحاله'), toggle('updAutoCheck'), $t('أول ما تفتح ستيم، وكل ٦ ساعات'));
        rowEl(sec, $t('ينزّل التحديث لحاله'), toggle('updAutoInstall'), $t('ينزل ويتجهّز بالخلفية، ويشتغل مع تشغيل ستيم الجاي'));
        refreshers.push(renderUpdates);
        if (UPD) UPD.on(renderUpdates);
    }
    function renderUpdates() {
        if (!updBox) return;
        updBox.textContent = '';
        if (!UPD) { updBox.appendChild(el('div', 'ch-set-hint', $t('التحديثات مو متوفرة بهذي النسخة'))); return; }
        const st = UPD.state();

        // Version card
        const card = el('div', 'ch-upd-card');
        const left = el('div', 'ch-upd-ver');
        left.appendChild(el('div', 'ch-upd-ver-label', $t('الإصدار الحالي')));
        const v = el('div', 'ch-upd-ver-num', st.running);
        if (st.live) v.appendChild(el('span', 'ch-upd-badge', $t('تحديث مباشر')));
        left.appendChild(v);
        left.appendChild(el('div', 'ch-set-hint', st.live ? $t('المثبّت بالجهاز ') + st.base + $t(' · فحص ') + fmtAgo(st.lastCheck) : $t('آخر فحص: ') + fmtAgo(st.lastCheck)));
        card.appendChild(left);
        const act = el('div', 'ch-upd-act');
        if (st.busy === 'check') act.appendChild(el('div', 'ch-upd-spin'));
        else if (st.busy !== 'install') {
            const b = el('div', 'ch-btn ch-small', $t('⟳ تحقق من التحديثات'));
            b.onclick = () => manualCheck();
            if (!st.configured) b.classList.add('ch-disabled');
            act.appendChild(b);
        }
        card.appendChild(act);
        updBox.appendChild(card);

        if (!st.configured) {
            updBox.appendChild(el('div', 'ch-set-hint ch-upd-msg', $t('مصدر التحديثات مو مضبوط بهذي النسخة. (للمطوّر: شغّل publish.bat مرة وحدة)')));
            return;
        }
        if (st.failed) {
            const f = el('div', 'ch-upd-alert');
            f.appendChild(el('div', null, $t('⚠ التحديث ') + st.failed.version + $t(' ما اشتغل، ورجعنا للنسخة المثبّتة.')));
            f.appendChild(el('div', 'ch-set-hint', st.failed.bad));
            const x = el('div', 'ch-btn ch-small', $t('تمام'));
            x.onclick = () => { UPD.forgetFailure(); sMove(); };
            f.appendChild(x);
            updBox.appendChild(f);
        }
        if (st.downloaded) {
            const d = el('div', 'ch-upd-new ch-upd-ready');
            d.appendChild(el('div', 'ch-upd-new-head', $t('✔ التحديث ') + st.downloaded.version + $t(' جاهز')));
            d.appendChild(notesList(notesOf(st.downloaded)));
            const row = el('div', 'ch-upd-btns');
            const go = el('div', 'ch-btn ch-small ch-primary', $t('شغّله الحين'));
            go.onclick = () => { sSelect(); toast($t('جاري إعادة تحميل الواجهة…')); setTimeout(() => UPD.restart(), 600); };
            const later = el('div', 'ch-set-hint', $t('أو يشتغل لحاله مع تشغيل ستيم الجاي'));
            row.append(go, later);
            d.appendChild(row);
            updBox.appendChild(d);
        } else if (st.available) {
            const m = st.available;
            const d = el('div', 'ch-upd-new');
            const head = el('div', 'ch-upd-new-head', $t('★ فيه تحديث جديد: ') + m.version);
            if (m.date) head.appendChild(el('span', 'ch-upd-date', m.date));
            d.appendChild(head);
            d.appendChild(notesList(notesOf(m)));
            const row = el('div', 'ch-upd-btns');
            const slot = el('div', 'ch-upd-slot');
            const go = el('div', 'ch-btn ch-small ch-primary', $t('⬇ حدّث الحين'));
            go.onclick = () => { sSelect(); runInstall(m, slot); };
            slot.appendChild(go);
            row.appendChild(slot);
            if (m.zip) {
                const full = el('div', 'ch-btn ch-small', $t('النسخة الكاملة (zip)'));
                full.title = $t('للمتجر وصفحة البروفايل: تحتاج تركيب يدوي');
                full.onclick = () => { sMove(); UPD.openExternal(m.zip); };
                row.appendChild(full);
            }
            d.appendChild(row);
            updBox.appendChild(d);
        } else if (st.lastCheck && !st.busy) {
            updBox.appendChild(el('div', 'ch-set-hint ch-upd-msg', $t('✔ عندك أحدث نسخة')));
        }
        if (st.live) {
            const r = el('div', 'ch-btn ch-small ch-ghost', $t('رجوع للنسخة المثبّتة (') + st.base + ')');
            r.onclick = () => {
                if (r.dataset.sure !== '1') { r.dataset.sure = '1'; r.textContent = $t('متأكد؟ اضغط مرة ثانية'); sMove(); return; }
                UPD.rollback(); sBack();
                toast($t('رجعنا للنسخة المثبّتة — يطبّق بعد إعادة التحميل'));
                setTimeout(() => UPD.restart(), 1200);
            };
            const wrap = el('div', 'ch-upd-foot');
            wrap.appendChild(r);
            updBox.appendChild(wrap);
        }
    }
    async function manualCheck() {
        sSelect();
        try {
            const m = await UPD.check();
            if (m) { bells([783.99, 1046.5], 0.12, 0.04); toast($t('فيه تحديث جديد: ') + m.version); }
            else toast($t('عندك أحدث نسخة ✔'));
        } catch (e) { toast(e.message); sBack(); }
        renderUpdates();
    }

    // A small notice that slides in on the home screen.
    function updNotice(m, ready) {
        const old = root.querySelector('.ch-upd-pop');
        if (old) old.remove();
        const pop = el('div', 'ch-upd-pop');
        const icon = el('div', 'ch-upd-pop-icon', ready ? '✔' : '★');
        const txt = el('div', 'ch-upd-pop-text');
        txt.appendChild(el('b', null, ready ? $t('التحديث ') + m.version + $t(' جاهز') : $t('تحديث جديد ') + m.version));
        txt.appendChild(el('div', null, ready ? $t('يشتغل مع تشغيل ستيم الجاي') : notesOf(m)[0] || $t('تحسينات وإصلاحات')));
        const btn = el('div', 'ch-btn ch-small ch-primary', ready ? $t('شغّله الحين') : $t('التفاصيل'));
        btn.onclick = e => {
            e.stopPropagation();
            pop.classList.remove('ch-show');
            if (ready) { toast($t('جاري إعادة تحميل الواجهة…')); setTimeout(() => UPD.restart(), 600); }
            else openSettings();
        };
        const x = el('div', 'ch-upd-pop-x', '✕');
        x.onclick = e => { e.stopPropagation(); pop.classList.remove('ch-show'); };
        pop.append(icon, txt, btn, x);
        root.appendChild(pop);
        requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.add('ch-show')));
        bells([783.99, 1046.5, 1318.51], 0.1, 0.035);
        setTimeout(() => pop.classList.remove('ch-show'), 14000);
    }
    async function autoUpdate(force) {
        if (!UPD || !UPD.configured || !CFG.updAutoCheck) return;
        const st = UPD.state();
        if (!force && Date.now() - st.lastCheck < AUTO_EVERY) {
            if (st.available && !st.downloaded && CFG.updSeenNotice !== st.available.version) { CFG.updSeenNotice = st.available.version; saveSettings(); updNotice(st.available, false); }
            return;
        }
        let m = null;
        try { m = await UPD.check(); } catch (e) { return; }   // quiet: no internet, server down …
        if (!m) return;
        const now = UPD.state();
        if (now.downloaded && now.downloaded.version === m.version) return;
        if (CFG.updAutoInstall) {
            try { await UPD.install(m); updNotice(m, true); } catch (e) { /* tried quietly: shows in settings */ }
        } else if (CFG.updSeenNotice !== m.version) {
            CFG.updSeenNotice = m.version; saveSettings();
            updNotice(m, false);
        }
        renderUpdates();
    }
    // "What's new": once, the first time a new version runs.
    function whatsNew() {
        if (!UPD || CFG.setup < SETUP_VER) return;      // the setup comes first
        const ver = UPD.running;
        if (!CFG.updLastRun) { CFG.updLastRun = ver; saveSettings(); return; }   // first install: nothing to show
        if (UPD.cmp(ver, CFG.updLastRun) <= 0) return;
        CFG.updLastRun = ver; saveSettings();
        let notes = null;
        try { const st = JSON.parse(localStorage.getItem('consoleHome.ota') || 'null'); if (st && st.version === ver) notes = notesOf(st); } catch (e) { /* ignore */ }
        if (!notes) { try { const c = JSON.parse(localStorage.getItem('consoleHome.ota.check') || 'null'); if (c && c.manifest && c.manifest.version === ver) notes = notesOf(c.manifest); } catch (e) { /* ignore */ } }
        const wn = el('div', 'ch-whatsnew');
        const card = el('div', 'ch-whatsnew-card');
        card.appendChild(el('div', 'ch-whatsnew-tag', $t('تم التحديث')));
        card.appendChild(el('div', 'ch-whatsnew-ver', ver));
        card.appendChild(el('div', 'ch-whatsnew-title', $t('وش الجديد')));
        card.appendChild(notesList(notes));
        const ok = el('div', 'ch-btn ch-primary', $t('يلا نبدأ'));
        const close = () => { wn.classList.remove('ch-show'); sSelect(); setTimeout(() => wn.remove(), 500); document.removeEventListener('keydown', key, true); };
        const key = e => { if (shown() && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); e.stopPropagation(); close(); } };
        ok.onclick = close;
        wn.onclick = e => { if (e.target === wn) close(); };
        card.appendChild(ok);
        wn.appendChild(card);
        root.appendChild(wn);
        document.addEventListener('keydown', key, true);
        setTimeout(() => { wn.classList.add('ch-show'); padChord([523.25, 659.25, 783.99], 0.05, 0.4, 1.2, 0.035); }, 400);
    }
    function startUpdates() {
        if (!UPD) return;
        // after the boot screen, so the notice is not hidden behind it
        setTimeout(whatsNew, 2500);
        setTimeout(() => autoUpdate(false), 12000);
        setInterval(() => autoUpdate(false), 30 * 60 * 1000);
        window.__chDemo = Object.assign(window.__chDemo || {}, {
            updateNotice: ready => updNotice({ version: '9.9.9', notes: [$t('معاينة الإشعار')] }, !!ready),
            whatsNew: () => { CFG.updLastRun = '0.0.1'; whatsNew(); },
            checkUpdates: () => autoUpdate(true),
        });
    }

    // ---------- Profile chip (from Steam's own title bar) ----------
    function updateProfile() {
        const img = document.querySelector(':is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-) img[src*="avatar"], :is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-) img[src*="akamai"], :is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-) img[src*="steamstatic"]');
        let name = '';
        document.querySelectorAll(':is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-) .tool-tip-source *').forEach(e => {
            if (!name && e.children.length === 0 && e.textContent.trim() && !/\d+[.,]\d{2}/.test(e.textContent)) name = e.textContent.trim();
        });
        profileChip.textContent = '';
        const pic = accountAvatar() || (img && img.src);   // also remembers it for the boot screen
        if (pic) { const a = el('img', 'ch-profile-img'); a.src = pic; profileChip.appendChild(a); }
        profileChip.appendChild(el('div', 'ch-profile-name', name || $t('اللاعب')));
    }

    // ---------- Visibility & smooth page changes ----------
    function currentPath() {
        try {
            const w = opener().SteamUIStore.WindowStore.SteamUIWindows[0];
            const p = w && w.m_history && w.m_history.location && w.m_history.location.pathname;
            return typeof p === 'string' ? p : null;
        } catch (e) { return null; }
    }
    const isHomePath = p => p === '/library' || (p || '').startsWith('/library/home');
    // Store, community and profile pages are drawn by Steam on top of everything in this window. A full-screen
    // page of ours would only show its edges there, over Steam's top and bottom bars, so it waits (see data-ch-web).
    const webFront = () => (currentPath() || '').startsWith('/browser');
    function markWeb() {
        const on = webFront(), h = document.documentElement;
        if (on !== (h.dataset.chWeb === '1')) { if (on) h.dataset.chWeb = '1'; else delete h.dataset.chWeb; }
    }
    function libraryVisible() {
        const p = currentPath();
        if (p !== null) return isHomePath(p);
        return !!document.querySelector(':is(.LibraryHome,.-Jz-lDb1AVM-)');
    }
    function placeBelowTitleBar() {
        let h = 0;
        document.querySelectorAll(':is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-), :is(.SuperNavBar,.AvYYV-KXj-0-), :is(.SuperNav,.TeJUR2Ktcfk-), :is(.TopBar,.d6lC1DgobB8-,.t5AnaNViXok-,.uVbQMvjJKCo-)').forEach(e => {
            const r = e.getBoundingClientRect();
            if (r.height > 0 && r.top < 140) h = Math.max(h, Math.round(r.bottom));
        });
        root.style.setProperty('--ch-top', (h > 0 ? h : 46) + 'px');
    }
    // The top bar always fits: on a narrow window, or with a running game's chip, a download or a long name in it, its least
    // important parts step aside one after another (.ch-t1 … in console.css). The clock and the buttons never leave the screen.
    const TOP_STEPS = 6;
    let topKey = '';
    function fitTop(again) {
        const top = root && root.querySelector('.ch-top');
        if (!top || !top.clientWidth) return;
        const over = () => top.scrollWidth > top.clientWidth + 1;
        const key = top.clientWidth + '|' + Array.from(top.children).map(c => (c.classList.contains('ch-open') ? 'open' : '') + c.style.display + c.textContent).join('|');
        if (again !== true && key === topKey && (top.classList.contains('ch-t' + TOP_STEPS) || !over())) return;
        topKey = key;
        for (let i = 1; i <= TOP_STEPS; i++) top.classList.remove('ch-t' + i);
        for (let i = 1; i <= TOP_STEPS && over(); i++) top.classList.add('ch-t' + i);
    }
    window.__chFitTop = fitTop;
    function setMode(m) {
        S.mode = m;
        if (m === 'console') { sSelect(); loadGames(); S.zone = 'tiles'; S.index = 0; }
        updateVisibility();
        if (m === 'console') { focusGame(true); replayEntrance(); }
    }
    function updateVisibility() {
        const lib = libraryVisible();
        const show = lib && S.mode === 'console';
        const wasShown = shown();
        if (lib) placeBelowTitleBar();
        root.classList.toggle('ch-hidden', !show);
        returnBtn.classList.toggle('ch-hidden', !(lib && S.mode === 'classic'));
        if (returnSetBtn) returnSetBtn.classList.toggle('ch-hidden', !(lib && S.mode === 'classic'));
        if (show && !wasShown) {
            // Coming back to the home: selection always starts on the games.
            if (S.zone !== 'cc') S.zone = 'tiles';
            takeFocus();
            focusGame(true);
            replayEntrance();
        }
    }
    // Pull keyboard focus away from Steam's hidden library (game list, search box).
    function takeFocus() {
        if (!root) return;
        const a = document.activeElement;
        if (a && root.contains(a) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return;
        try { window.focus(); root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    // Fade/slide Steam's own page content in whenever the page changes.
    function animateSteamPage() {
        const target = document.querySelector(':is(.LocalContentContainer,.HlxcAb-IEBU-)') || document.querySelector(':is(.ContentFrame,.XE0-5ReyAJc-)');
        if (!target || !target.animate) return;
        target.animate(
            [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
            { duration: 380, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
        );
    }
    let lastPath = null;
    function watchRoute() {
        markWeb();
        const p = currentPath();
        if (p === lastPath) return;
        const wasHome = lastPath !== null && isHomePath(lastPath);
        const first = lastPath === null;
        lastPath = p;
        if (wasHome && S.mode === 'classic') S.mode = 'console';
        updateVisibility();
        if (shown()) focusGame(true);
        else if (!first) animateSteamPage();
    }

    function tick() {
        clockEl.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    }

    // Turns wheel events into single steps (+1 / -1). A mouse notch is one step;
    // a touchpad has to scroll `threshold` pixels for one step, and steps are at
    // least `gapMs` apart, so momentum scrolling cannot run away.
    function wheelStepper(threshold, gapMs) {
        let acc = 0, lastEvent = 0, lastStep = 0;
        return e => {
            const now = performance.now();
            if (now - lastEvent > 280) acc = 0;   // a new wheel gesture
            lastEvent = now;
            const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
            acc += (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * unit;
            if (Math.abs(acc) < threshold || now - lastStep < gapMs) return 0;
            const d = acc > 0 ? 1 : -1;
            acc = 0;
            lastStep = now;
            return d;
        };
    }

    // ---------- Change account: one account at a time (carousel) ----------
    let sw = null;
    function swUsers() { return sw ? [...sw.list.querySelectorAll(':is(.User,.NYFwsUw3zBw-)')] : []; }
    function enhanceSwitcher() {
        const list = document.querySelector(':is(.CachedUsers,.J2EqT-H6LPA-) :is(.UserList,.ruLM1Brl32M-,.JP-uQ9bgt4Q-)');
        if (!list) { sw = null; return; }
        if (!sw || sw.list !== list) {
            sw = { list, idx: 0 };
            list.dataset.chSw = '1';   // data attribute: Steam re-renders and resets class names
            // Spans, not divs: Steam's list styles target its own div wrappers.
            const prev = el('span', 'ch-sw-ui ch-sw-arrow ch-sw-prev', '‹');
            const next = el('span', 'ch-sw-ui ch-sw-arrow ch-sw-next', '›');
            const dots = el('span', 'ch-sw-ui ch-sw-dots');
            const hint = el('span', 'ch-sw-ui ch-sw-hint', $t.inSteam('عجلة الماوس أو ← →  للتنقل   •   Enter أو اضغط الصورة للدخول'));
            prev.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); swMove(-1); });
            next.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); swMove(1); });
            list.append(prev, next, dots, hint);
            sw.prev = prev; sw.next = next; sw.dots = dots;
            // Steam's own keyboard/controller focus moves the carousel too.
            list.addEventListener('focusin', e => {
                const u = e.target.closest && e.target.closest(':is(.User,.NYFwsUw3zBw-)');
                const i = swUsers().indexOf(u);
                if (i >= 0 && i !== sw.idx) { sw.idx = i; swRender(); }
            });
            whoosh(0.5, 0.03);
        }
        swRender();
    }
    function swRender() {
        const us = swUsers();
        if (!us.length) return;
        sw.idx = Math.max(0, Math.min(us.length - 1, sw.idx));
        us.forEach((u, i) => { u.dataset.chPos = String(Math.max(-2, Math.min(2, i - sw.idx))); });
        sw.prev.classList.toggle('ch-off', sw.idx === 0);
        sw.next.classList.toggle('ch-off', sw.idx === us.length - 1);
        if (sw.dots.childElementCount !== us.length) {
            sw.dots.textContent = '';
            us.forEach((_, i) => {
                const d = el('span', 'ch-sw-dot');
                d.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); sw.idx = i; sMove(); swRender(); });
                sw.dots.appendChild(d);
            });
        }
        [...sw.dots.children].forEach((d, i) => d.classList.toggle('ch-on', i === sw.idx));
    }
    function swMove(d) {
        const n = Math.max(0, Math.min(swUsers().length - 1, sw.idx + d));
        if (n !== sw.idx) { sw.idx = n; sMove(); swRender(); }
    }
    function swChoose() {
        const u = swUsers()[sw.idx];
        if (!u) return;
        sSelect();
        (u.querySelector(':is(.Icon,.JYjG3daoLWk-,._6lzaHtGEaQw-,.uXHcrpEW11k-,.wvKhIhLaouI-,.aRYsvwVJVEc-,.AakIQ0cVviA-,.WuSZk-JnVII-,.JrCZ1--JHic-,.ve8pNw-6x4Y-,.X7vR4UwyQ10-,.Wz850XinrRA-,.JWXZwNncFjE-,.hRuF7XXiT3w-,.Ac-2wb-zQP8-,.wgcVdagL2Lo-,.Vg1FuQv-4QM-,.sdeMxVWllWw-,.A5B3PzNv4zs-,._2iatSSpNwsg-,.-ZZ6miFxqwU-,.M5uk9njggcI-,.CpZizjFgqhQ-,._9HkA8d7x9kg-,._--5KpRHHy9Y-,.QtKgegVoULY-,.-H-CbOmskAk-,.ZME2AWtXl20-,.DxWrLxb9UKA-,.FfQ-scdYDUo-,.zxdpjCqJYFQ-,.-qiP0m4W5k0-,.vVqBNMQeOEM-,._84KqymsKuuM-,.DPUYf3XM-3s-,._2ZUBilNUoo8-,.V7Q0Y3Q9KsE-,._2QEuHNVPcnQ-,._-155nN83owM-,.pZ7wJQB1-nA-,.MJNLzLeql3U-,.ABwOYJ-0s1c-,.CK7wluN09Eo-,.dkeB0hs-n7s-,.PELWznr4paE-,._3goi7KFbrx8-,.BLyVTG-Mvqw-,.QK6Ecv3B4Is-,.dUV1cgz2A7A-)') || u).click();   // same as clicking the picture
    }
    function swKey(e) {
        const k = e.key;
        if (k === 'ArrowLeft') { swMove(steamRtl() ? 1 : -1); return true; }
        if (k === 'ArrowRight') { swMove(steamRtl() ? -1 : 1); return true; }
        if (k === 'Enter') {
            const a = document.activeElement;
            if (a && a.closest && a.closest(':is(.Toggle,.afIqIzaVohw-,.QSsiXA-DiE8-,.gmWqe4ObyO8-,.AZmUeQj5Llg-)')) return false;   // Enter on the switch flips it
            swChoose();
            return true;
        }
        return false;   // Escape and the rest stay with Steam
    }

    // ---------- Install dialog: the game's art behind the bar ----------
    function enhanceInstall() {
        const dlg = document.querySelector(':is(.InstallRequestModal,.JZOtoRuE4jA-)');
        if (!dlg || dlg.dataset.chArt) return;
        dlg.dataset.chArt = '1';
        const img = dlg.querySelector(':is(.AppToInstall,.QMK6C-VoOIY-) img');
        const src = (img && img.src) || '';
        const m = /\/(?:assets|apps)\/(\d+)\//.exec(src);
        const id = m ? m[1] : null;
        const g = id && S.games.find(x => String(x.appid) === id);
        ensureDetails(id).then(() => {
            const la = id ? libraryAssets(id) : { logo: [], hero: [], known: false };
            const urls = [];
            if (g) urls.push(...customUrls('GetCustomHeroImageURLs', g));
            urls.push(...la.hero);
            if (id && !la.known) urls.push(CDN + id + '/library_hero.jpg');
            if (src) urls.push(src);
            firstWorking(urls).then(u => { if (u) dlg.style.setProperty('--ch-art', 'url("' + u + '")'); });
            // Game logo for the full-screen install page (falls back to the name).
            const logos = g ? logoUrls(g) : la.logo;
            firstWorking(logos).then(u => {
                if (!u) return;
                dlg.style.setProperty('--ch-logo', 'url("' + u + '")');
                dlg.dataset.chHasLogo = '1';
            });
        });
        whoosh(0.6, 0.035);
    }

    // ---------- Start ----------
    function start() {
        build();
        updateProfile();
        // Steam's title bar (avatar + name) loads a bit after us; retry early.
        [1500, 4000, 8000].forEach(ms => setTimeout(updateProfile, ms));
        setInterval(updateProfile, 20000);
        tick();
        setInterval(tick, 10000);
        bootIfNeeded();
        hookLaunches();
        const waitData = setInterval(() => { if (loadGames()) clearInterval(waitData); }, 500);
        setInterval(() => { loadGames(); }, 15000);
        setInterval(() => { if (S.games && S.games.length) refreshStates(); }, 2000);
        updateVisibility();
        new MutationObserver(() => {
            clearTimeout(start.v);
            start.v = setTimeout(() => { updateVisibility(); enhanceSwitcher(); enhanceInstall(); }, 80);
        }).observe(document.body, { childList: true, subtree: true });

        // Mouse wheel anywhere on the home switches games. The selection only ever
        // follows the wheel, the keys or a click – never the mouse position – so
        // wheel and mouse cannot fight each other.
        const wheelStep = wheelStepper(60, 130);
        root.addEventListener('wheel', e => {
            if (!isActive()) return;
            if ((settingsEl && settingsEl.contains(e.target)) || (ccEl && ccEl.contains(e.target))) return;
            if (CFG.view === 'grid') {
                // "All games": the wheel scrolls the page up and down like a normal
                // page, from anywhere on the screen. Selection stays (click / keys).
                if (grid.contains(e.target)) return;   // over the games: native smooth scroll
                e.preventDefault();
                const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
                grid.scrollBy({ top: e.deltaY * unit, behavior: 'smooth' });
                return;
            }
            // Row view: the wheel moves between games.
            e.preventDefault();
            const d = wheelStep(e);
            if (!d) return;
            const before = S.index, zoneChanged = S.zone !== 'tiles';
            S.zone = 'tiles';
            setIndex(S.index + d);
            if (S.index === before && zoneChanged) focusGame();
        }, { passive: false });
        // Change account: the wheel (anywhere on screen) moves between accounts.
        const swWheelStep = wheelStepper(60, 230);
        window.addEventListener('wheel', e => {
            if (!(sw && document.contains(sw.list))) return;
            e.preventDefault();
            e.stopPropagation();
            const d = swWheelStep(e);
            if (d) swMove(d);
        }, { passive: false, capture: true });
        root.addEventListener('pointerdown', e => {
            if (!(e.target.closest && e.target.closest('input, textarea'))) takeFocus();
        });
        // Right-click: on a game, Steam's own game menu; anywhere else, no browser menu (Reload / Print)
        root.addEventListener('contextmenu', e => {
            if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
            const t = e.target.closest && e.target.closest('.ch-tile[data-appid]');
            if (t) {
                const i = S.list.findIndex(x => String(x.appid) === t.dataset.appid);
                // in "all games" the clicked game is selected too (the row view would slide, so it stays put there)
                if (CFG.view === 'grid' && i >= 0 && (S.zone !== 'tiles' || S.index !== i)) { S.zone = 'tiles'; S.index = i; focusGame(); }
                if (openSteamMenu(t.dataset.appid, e)) return;
            }
            e.preventDefault();
        });
        setInterval(watchRoute, 300);
        window.addEventListener('resize', () => { if (isActive()) { placeBelowTitleBar(); fitTop(); focusGame(true); } });
        try { document.fonts.ready.then(() => fitTop(true)); } catch (e) { /* measured again on the next change */ }
        requestAnimationFrame(pollPad);
        // Replay helpers (handy for testing from the developer console).
        window.__chDemo = {
            boot: () => showBoot(),
            launch: id => launchFx(id || (S.list[S.index] && S.list[S.index].appid), true),
            launchIfReady: id => launchFx(id),   // what happens when Steam starts a game (skipped unless it is ready)
            settings: () => openSettings(),
            setup: again => openSetup(!!again),
        };
        setupIfNeeded();
        startUpdates();
        startTrophies();
    }

    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
})();

// ---------- Downloads: console-style download screen ----------
// When a game starts installing, a full-screen download page opens in the
// library (game art, logo, glowing progress bar, size, speed, time left).
// Updates only show as a bar on the game's tile and a pill in the top bar.
// Self-contained: needs only the library's #ch-root and Steam's own stores,
// so it can also be started on a Steam that is already running.
(() => {
    const $t = window.__chT;
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.19.0') return;   // a downloaded update runs instead
    if (window.__chDownloadsLoaded) return;
    window.__chDownloadsLoaded = true;
    const VER = '5';
    const listeners = [];
    const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); listeners.push([target, type, fn, opts]); };

    const LOCAL = 'https://steamloopback.host/assets/';
    const CDN = 'https://shared.steamstatic.com/store_item_assets/steam/apps/';
    const opener = () => { try { return window.opener; } catch (e) { return null; } };
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    const settings = () => { try { return JSON.parse(localStorage.getItem('consoleHome.settings') || '{}') || {}; } catch (e) { return {}; } };
    const steamUrl = url => { try { opener().SteamClient.URL.ExecuteSteamURL(url); } catch (e) { /* ignore */ } };

    // --- sounds, generated like the rest of the theme ---
    let actx = null;
    function tone(freq, start, dur, v) {
        const s = settings();
        if (s.sound === false) return;
        try {
            let host = null; try { host = opener(); } catch (er) { /* ignore */ }
            actx = (host && host.__chAudio && host.__chAudio.state !== 'closed') ? host.__chAudio : (actx || new AudioContext());
            if (actx.state !== 'running') actx.resume().catch(() => {});
            const vol = (s.volume == null ? 70 : s.volume) / 100;
            const o = actx.createOscillator(), g = actx.createGain();
            o.type = 'sine';
            o.frequency.value = freq;
            const t = actx.currentTime + start;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(Math.max(0.0001, v * vol), t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g).connect(actx.destination);
            o.start(t);
            o.stop(t + dur + 0.05);
        } catch (e) { /* no audio */ }
    }
    const soundOpen = () => { tone(392, 0, 0.6, 0.05); tone(587.33, 0.09, 0.7, 0.04); tone(783.99, 0.18, 0.8, 0.03); };
    const soundDone = () => [1046.5, 1318.51, 1567.98, 2093].forEach((f, i) => tone(f, i * 0.11, 0.9, 0.045));
    const soundMove = () => tone(880, 0, 0.07, 0.03);

    // --- game names and art ---
    function overviewOf(appid) { try { return opener().appStore.GetAppOverviewByAppID(Number(appid)); } catch (e) { return null; } }
    function libPct(appid) { const ov = overviewOf(appid); return Math.max(0, Math.min(100, Math.trunc(Number(ov && ov.status_percentage) || 0))); }
    // ready to play by Steam's own rule (see the main part's ST_PLAY)
    function isInstalled(appid) {
        const ov = overviewOf(appid);
        if (!ov) return false;
        const ds = Number(ov.display_status) || 0;
        return ds ? !!({ 1: 1, 4: 1, 8: 1, 11: 1, 34: 1, 35: 1 })[ds] || (ds === 28 && !!ov.installed) : !!ov.installed;
    }
    function nameOf(appid) { const ov = overviewOf(appid); return (ov && ov.display_name) || ('App ' + appid); }
    let nameMap = null, nameMapAt = 0;
    function idByName(name) {
        if (!name) return 0;
        if (!nameMap || Date.now() - nameMapAt > 30000) {
            nameMap = {};
            nameMapAt = Date.now();
            try { opener().collectionStore.allGamesCollection.allApps.forEach(a => { nameMap[a.display_name] = a.appid; }); } catch (e) { /* not ready */ }
        }
        return nameMap[name.trim()] || 0;
    }
    function ensureDetails(appid) {
        return new Promise(resolve => {
            const id = Number(appid);
            let ds = null;
            try { ds = opener().appDetailsStore; } catch (e) { /* ignore */ }
            if (!id || !ds || !ds.GetAppDetails || !ds.RegisterForAppData) return resolve();
            try { if (ds.GetAppDetails(id)) return resolve(); } catch (e) { return resolve(); }
            let handle = null;
            const started = Date.now();
            try { handle = ds.RegisterForAppData(id, () => {}); } catch (e) { return resolve(); }
            const poll = () => {
                let ok = false;
                try { ok = !!ds.GetAppDetails(id); } catch (e) { ok = true; }
                if (ok || Date.now() - started > 2000) {
                    try { if (handle && handle.unregister) handle.unregister(); } catch (e) { /* ignore */ }
                    resolve();
                } else setTimeout(poll, 100);
            };
            poll();
        });
    }
    function custom(fn, appid) {
        try {
            const as = opener().appStore;
            const r = as[fn] && as[fn](as.GetAppOverviewByAppID(Number(appid)));
            return Array.isArray(r) ? r.filter(Boolean).map(u => u.startsWith('/') ? 'https://steamloopback.host' + u : u) : [];
        } catch (e) { return []; }
    }
    function artUrls(appid) {
        const id = Number(appid);
        const r = { logo: custom('GetCustomLogoImageURLs', id), hero: custom('GetCustomHeroImageURLs', id) };
        try {
            const ds = opener().appDetailsStore;
            const d = ds && ds.GetAppDetails(id);
            if (d) {
                try { const l = ds.GetLogoImagesForAppId(id); if (l && Array.isArray(l.rgLogoImages)) r.logo.push(...l.rgLogoImages.filter(Boolean)); } catch (e) { /* ignore */ }
                const a = d.libraryAssets || {};
                if (a.strLogoImage) r.logo.push(LOCAL + id + '/' + a.strLogoImage, CDN + id + '/' + a.strLogoImage);
                if (a.strHeroImage) r.hero.push(LOCAL + id + '/' + a.strHeroImage, CDN + id + '/' + a.strHeroImage);
            } else {
                r.hero.push(CDN + id + '/library_hero.jpg');
            }
        } catch (e) { /* ignore */ }
        const ov = overviewOf(id);
        if (ov && ov.header_filename) r.hero.push(LOCAL + id + '/' + ov.header_filename, CDN + id + '/' + ov.header_filename);
        return r;
    }
    // is a logo mostly dark? (average brightness of its visible pixels)
    const darkCache = {};
    function isDarkLogo(u) {
        if (u in darkCache) return Promise.resolve(darkCache[u]);
        return new Promise(resolve => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                let dark = false;
                try {
                    const c = document.createElement('canvas');
                    c.width = 64;
                    c.height = 36;
                    const g = c.getContext('2d');
                    g.drawImage(img, 0, 0, 64, 36);
                    const d = g.getImageData(0, 0, 64, 36).data;
                    let sum = 0, n = 0;
                    for (let i = 0; i < d.length; i += 4) {
                        if (d[i + 3] > 128) { sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; n++; }
                    }
                    dark = n > 0 && sum / n < 0.4;
                } catch (e) { dark = false; }
                darkCache[u] = dark;
                resolve(dark);
            };
            img.onerror = () => { darkCache[u] = false; resolve(false); };
            img.src = u;
        });
    }
    const urlCache = {};
    function firstWorking(urls) {
        const key = urls.join('|');
        if (key in urlCache) return Promise.resolve(urlCache[key]);
        return new Promise(resolve => {
            let i = 0;
            const next = () => {
                if (i >= urls.length) { urlCache[key] = null; return resolve(null); }
                const u = urls[i++];
                const img = new Image();
                img.onload = () => { urlCache[key] = u; resolve(u); };
                img.onerror = next;
                img.src = u;
            };
            next();
        });
    }

    // --- what Steam is downloading right now ---
    const DL = { snap: null, view: 0, following: 0, autoShown: {}, finished: {}, leaving: {}, lastPct: {}, installSeen: {}, moved: {}, demo: null, demoFinished: 0, btnSig: '', btnIndex: 0 };
    function store() { try { return opener().downloadsStore; } catch (e) { return null; } }
    function overview() {
        const ds = store();
        if (!ds) return null;
        try { return ds.LocalDownloadOverview || (ds.m_DownloadOverview && ds.m_DownloadOverview.get && ds.m_DownloadOverview.get('0')) || null; } catch (e) { return null; }
    }
    function queued() { const ds = store(); try { return (ds && ds.QueuedTransfers) || []; } catch (e) { return []; } }
    function completed() { const ds = store(); try { return (ds && ds.RecentlyCompleted) || []; } catch (e) { return []; } }
    // Steam's update phases: 0 verify installed, 1 reserve disk space, 2 DOWNLOAD,
    // 3 staging, 4 verify staged, 5 copying, 6 committing
    const PHASE_DOWNLOAD = 2;
    // Steam's downloads page: which bars each state shows (network = downloading, disk = writing)
    const NET_STATES = { Preallocating: 1, Downloading: 1, Updating: 1, Preloading: 1, Patching: 1, Unpacking: 1, Installing: 1, Verifying: 1, Stopping: 1, Transferring: 1 };
    const DISK_STATES = { Validating: $t('فحص الملفات'), Preallocating: $t('حجز المساحة'), Downloading: $t('التثبيت'), Updating: $t('التحديث'), Patching: $t('التحديث'), Unpacking: $t('فك الضغط'), Installing: $t('التثبيت'), Verifying: $t('التحقق'), Transferring: $t('النقل') };
    // the same rounding as Steam: whole percent, cut down, at least 1% once anything arrived
    const pctOf = (d, t) => t > 0 ? Math.max(d > 0 ? 1 : 0, Math.min(100, Math.trunc(d * 100 / t))) : 0;
    // did Steam move any data for it? Steam's start-up check of an app that changes nothing
    // (Wallpaper Engine at every start: "0 updated, 0 moved, 0 deleted files") passes through the list with none
    function anyBytes(progress) { return (progress || []).some(p => p && Number(p.bytes_total) > 0); }
    function recMoved(r) { return (r.update_type_info || []).some(u => u && u.has_update !== false && anyBytes(u.progress)); }
    function itemBytes(item) {
        let done = 0, total = 0;
        (item.update_type_info || []).forEach(u => {
            const p = (u.progress || [])[PHASE_DOWNLOAD];
            if (p && Number(p.bytes_total)) { done += Number(p.bytes_in_progress) || 0; total += Number(p.bytes_total) || 0; }
        });
        return { done, total };
    }
    function snapshot() {
        if (DL.demo) return demoSnapshot();
        const ov = overview();
        const allPaused = !!(ov && ov.paused);   // the pause button on Steam's downloads page pauses everything
        const items = {};
        queued().forEach(it => {
            const b = itemBytes(it);
            // waiting / paused games carry no byte figures: then Steam's library percent
            const pct = b.total ? pctOf(b.done, b.total) : libPct(it.appid);
            items[Number(it.appid)] = { pct, done: b.done, total: b.total, paused: !!it.paused || allPaused, selfPaused: !!it.paused, moved: recMoved(it) };
        });
        let cur = null;
        if (ov && Number(ov.update_appid) && ov.update_state && ov.update_state !== 'None' &&
            !ov.update_is_upload && !ov.update_is_workshop && !ov.update_is_shader) {
            const dlp = (ov.progress || [])[PHASE_DOWNLOAD] || {};
            cur = finishCur({
                appid: Number(ov.update_appid),
                state: String(ov.update_state),
                paused: allPaused,
                install: !!ov.update_is_install,
                overall: Math.max(0, Math.min(100, Math.trunc(Number(ov.overall_percent_complete) || 0))),
                speed: Number(ov.update_network_bytes_per_second) || 0,
                peak: Number(ov.update_peak_network_bytes_per_second) || 0,
                disk: Number(ov.update_disc_bytes_per_second) || 0,
                eta: Number(ov.overall_estimated_time_remaining_sec),
                done: Number(dlp.bytes_in_progress) || 0,
                total: Number(dlp.bytes_total) || 0,
                moved: anyBytes(ov.progress),
            });
            items[cur.appid] = Object.assign({ selfPaused: false }, items[cur.appid], { pct: cur.pct, paused: cur.paused });
        }
        return { cur, items, allPaused };
    }
    // the two bars and the big number, from the raw figures
    function finishCur(c) {
        c.netPct = pctOf(c.done, c.total);
        c.showNet = !!NET_STATES[c.state] && c.total > 0;
        c.diskName = DISK_STATES[c.state] || '';
        c.showDisk = !!c.diskName && c.overall > 0;
        c.pct = c.showNet && c.netPct < 100 ? c.netPct : (c.showDisk ? c.overall : (c.showNet ? c.netPct : c.overall));
        return c;
    }
    function demoSnapshot() {
        const d = DL.demo, now = Date.now();
        if (d.paused && !d.pausedAt) d.pausedAt = now;
        if (!d.paused && d.pausedAt) { d.pausedFor += now - d.pausedAt; d.pausedAt = 0; }
        const t = ((d.paused ? d.pausedAt : now) - d.t0 - d.pausedFor) / d.dur;
        if (t >= 1) { DL.demo = null; DL.demoFinished = d.appid; return { cur: null, items: {} }; }
        const tt = Math.max(0, t), netDone = Math.min(1, tt / 0.85);
        const speed = d.paused || netDone >= 1 ? 0 : (36 + 7 * Math.sin(now / 650)) * 1e6;
        const cur = finishCur({
            appid: d.appid, state: 'Downloading', paused: d.paused, install: true,
            overall: Math.trunc(tt * 100), speed, peak: 44e6, disk: d.paused ? 0 : (netDone >= 1 ? 140e6 : 60e6 + 20e6 * Math.sin(now / 900)),
            eta: d.paused ? -1 : (1 - tt) * 1260, done: d.total * netDone, total: d.total,
        });
        return { cur, items: { [d.appid]: { pct: cur.pct, paused: d.paused } } };
    }

    // --- formatting ---
    function fmtBytes(b) {
        b = Number(b) || 0;
        if (b >= 1e12) return (b / 1e12).toFixed(2) + ' TB';
        if (b >= 1e9) return (b / 1e9).toFixed(2) + ' GB';
        if (b >= 1e6) return (b / 1e6).toFixed(1) + ' MB';
        return Math.round(b / 1e3) + ' KB';
    }
    function speedInBits() {
        try { const v = opener().settingsStore.GetClientSetting('download_rate_bits_per_s'); return !!(Array.isArray(v) ? v[0] : v); } catch (e) { return false; }
    }
    function fmtSpeed(bps) {
        bps = Number(bps) || 0;
        if (speedInBits()) {
            const b = bps * 8;
            return b >= 1e9 ? (b / 1e9).toFixed(1) + ' Gbps' : b >= 1e6 ? (b / 1e6).toFixed(1) + ' Mbps' : Math.round(b / 1e3) + ' Kbps';
        }
        return bps >= 1e9 ? (bps / 1e9).toFixed(1) + ' GB/s' : bps >= 1e6 ? (bps / 1e6).toFixed(1) + ' MB/s' : Math.round(bps / 1e3) + ' KB/s';
    }
    function fmtEta(sec) {
        if (!(sec >= 0) || !isFinite(sec)) return '';
        sec = Math.round(sec);
        const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
        if (h) return h + $t(' س ') + m + $t(' د');
        if (m) return m + $t(' د ') + s + $t(' ث');
        return s + $t(' ث');
    }
    function stateText(c) {
        if (c.paused) return $t('متوقف مؤقتاً');
        const s = c.state.toLowerCase();
        if (c.showNet && c.netPct >= 100 && c.showDisk) return $t('جاري ') + c.diskName + '…';
        if (/download/.test(s)) return $t('جاري التنزيل…');
        if (/verif|valid/.test(s)) return $t('جاري فحص الملفات…');
        if (/stag|commit|install|reconfig|alloc|disk|decompress/.test(s)) return $t('جاري التثبيت…');
        if (/queue|wait|start|prepar|update/.test(s)) return $t('جاري التجهيز…');
        return $t('جاري التحميل…');
    }

    // --- the full-screen download page ---
    let screen = null;
    const ui = {};
    function rootEl() { return document.getElementById('ch-root'); }
    function rootVisible() { const r = rootEl(); return !!r && !r.classList.contains('ch-hidden'); }
    function shown() { return !!screen && screen.classList.contains('ch-dls-show'); }
    function build() {
        screen = el('div'); screen.id = 'ch-dlscreen';
        screen.dataset.chV = VER;
        ui.art = el('div', 'ch-dls-art');
        screen.appendChild(ui.art);
        screen.appendChild(el('div', 'ch-dls-shade'));
        const body = el('div', 'ch-dls-body');
        ui.kicker = el('div', 'ch-dls-kicker', $t('التنزيلات'));
        ui.logo = el('img', 'ch-dls-logo');
        ui.logo.alt = '';
        ui.name = el('div', 'ch-dls-name');
        ui.status = el('div', 'ch-dls-status');
        ui.status.append(el('span', 'ch-dls-orb'), ui.stateTx = el('span', 'ch-dls-state'));
        ui.stateTx.dir = $t.dir;
        ui.pct = el('div', 'ch-dls-pct');
        ui.netLbl = el('div', 'ch-dls-lbl');
        const bar = el('div', 'ch-dls-bar');
        ui.fill = el('div', 'ch-dls-fill');
        bar.appendChild(ui.fill);
        ui.net = el('div', 'ch-dls-row');
        ui.net.append(ui.netLbl, bar);
        ui.diskLbl = el('div', 'ch-dls-lbl');
        const dbar = el('div', 'ch-dls-bar ch-dls-bar2');
        ui.diskFill = el('div', 'ch-dls-fill');
        dbar.appendChild(ui.diskFill);
        ui.disk = el('div', 'ch-dls-row ch-dls-diskrow');
        ui.disk.append(ui.diskLbl, dbar);
        ui.graph = el('canvas', 'ch-dls-graph');
        ui.graph.width = 1320; ui.graph.height = 140;
        ui.facts = el('div', 'ch-dls-facts');
        ui.actions = el('div', 'ch-dls-actions');
        ui.hint = el('div', 'ch-dls-hint', $t('تقدر ترجع لها بعدين من زر ⬇ فوق، أو من غلاف اللعبة'));
        body.append(ui.kicker, ui.logo, ui.name, ui.status, ui.pct, ui.net, ui.disk, ui.graph, ui.facts, ui.actions, ui.hint);
        screen.appendChild(body);
        screen.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
        screen.addEventListener('click', () => closeMenu());   // a click anywhere else closes the menu
    }
    function open(appid) {
        const root = rootEl();
        if (!root || !appid) return false;
        if (!screen) build();
        if (screen.parentNode !== root) root.appendChild(screen);
        closeMenu();
        DL.view = Number(appid);
        DL.btnSig = '';
        DL.btnIndex = 0;
        ui.name.textContent = nameOf(appid);
        ui.name.style.display = '';
        ui.logo.style.display = 'none';
        ui.art.style.backgroundImage = '';
        ensureDetails(appid).then(() => {
            const a = artUrls(appid);
            firstWorking(a.hero).then(u => { if (u && DL.view === Number(appid)) ui.art.style.backgroundImage = 'url("' + u + '")'; });
            firstWorking(a.logo).then(u => {
                if (!u || DL.view !== Number(appid)) return;
                isDarkLogo(u).then(dark => {
                    if (DL.view !== Number(appid)) return;
                    ui.logo.classList.toggle('ch-dls-logo-white', dark);   // dark logos are shown in white
                    ui.logo.src = u;
                    ui.logo.style.display = '';
                    ui.name.style.display = 'none';
                });
            });
        });
        render();
        screen.classList.add('ch-dls-show');
        soundOpen();
        return true;
    }
    function hide() {
        if (!shown()) return;
        closeMenu();
        const s = DL.snap;
        const stillGoing = !!(s && DL.view && ((s.cur && s.cur.appid === DL.view) || s.items[DL.view]));
        screen.classList.remove('ch-dls-show');
        DL.view = 0;
        soundMove();
        if (stillGoing) showNote($t('⬇  التحميل مستمر في الخلفية — ارجع له من الزر اللي فوق'));
    }
    // Same calls as the pause button on Steam's own downloads page:
    // EnableAllDownloads(false, client) pauses, (true, client) resumes.
    function pauseResume(paused) {
        if (DL.demo) { DL.demo.paused = !DL.demo.paused; return; }
        try {
            const ds = store();
            const client = (ds && ds.CurrentViewingRemoteClientID) || '0';
            const D = opener().SteamClient.Downloads;
            D.EnableAllDownloads(!!paused, client);
            // a game that was paused on its own (moved out of the queue) is put back as well
            const it = DL.snap && DL.snap.items[DL.view];
            if (paused && it && it.selfPaused) D.ResumeAppUpdate(DL.view, client);
        } catch (e) { steamUrl('steam://open/downloads'); }
    }
    function playGame(appid) {
        hide();
        try { opener().SteamClient.Apps.RunGame(String(appid), '', -1, 100); }
        catch (e) { steamUrl('steam://rungameid/' + appid); }
    }

    // --- options menu: the same choices as Steam's own download menu, in the theme's look ---
    // (calls copied from Steam's downloads page: SetLaunchOnUpdateComplete, collectionStore,
    //  OpenAppSettingsDialog, CreateDesktopShortcutForApp, RemoveFromDownloadList, OpenUninstallWizard)
    // small line icons, drawn here so they look the same everywhere (no emoji fonts)
    const ICONS = {
        pause: '<rect x="6.5" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
        play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
        bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
        library: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
        star: '<path d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6L12 17l-5.38 2.85 1.03-6L3.3 9.6l6-.9z"/>',
        add: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/>',
        manage: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
        props: '<rect x="4.5" y="3" width="15" height="18" rx="3"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
        shortcut: '<path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>',
        remove: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/>',
        trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/>',
        folder: '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
        more: '<circle cx="5.5" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="2" fill="currentColor" stroke="none"/>',
        deeper: '<path d="M14.5 6l-6 6 6 6"/>',   // right-to-left menu: "open" points left
        back: '<path d="M9.5 6l6 6-6 6"/>',
    };
    function svgIcon(name) {
        const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('viewBox', '0 0 24 24');
        s.setAttribute('fill', 'none');
        s.setAttribute('stroke', 'currentColor');
        s.setAttribute('stroke-width', '1.9');
        s.setAttribute('stroke-linecap', 'round');
        s.setAttribute('stroke-linejoin', 'round');
        s.innerHTML = ICONS[name] || '';
        return s;
    }
    let menu = null, menuRows = [], menuIndex = 0, menuStack = [];
    const clientId = () => { const ds = store(); return (ds && ds.CurrentViewingRemoteClientID) || '0'; };
    const queueItem = appid => { try { return queued().find(it => Number(it.appid) === Number(appid)) || null; } catch (e) { return null; } };
    const cstore = () => { try { return opener().collectionStore; } catch (e) { return null; } };
    const isFav = appid => { try { return !!cstore().BIsFavorite(Number(appid)); } catch (e) { return false; } };
    const userCollections = () => { try { return (cstore().userCollections || []).filter(c => c.bAllowsDragAndDrop && c.id !== 'favorite'); } catch (e) { return []; } };
    const inCollection = (c, appid) => { try { return !!(c.apps && c.apps.has(Number(appid))); } catch (e) { return false; } };
    function toggleCollection(c, appid) {
        try {
            const ov = overviewOf(appid), dd = c.AsDragDropCollection();
            if (!ov || !dd) return;
            if (inCollection(c, appid)) dd.RemoveApps([ov]); else dd.AddApps([ov]);
        } catch (e) { /* ignore */ }
    }
    // In a preview (demo) nothing real is changed: ticks flip only on screen,
    // and the other choices just say they work with a real download.
    const previewOnly = () => { closeMenu(); showNote($t('معاينة فقط — هذا الخيار يشتغل مع التحميل الحقيقي')); };
    function mainMenu() {
        const id = DL.view, demo = DL.demo && DL.demo.appid === id ? DL.demo : null;
        const it = queueItem(id);
        const st = DL.snap && DL.snap.items[id];
        const paused = !!(st && st.paused);
        const list = [];
        if (st) list.push({ icon: paused ? 'play' : 'pause', label: paused ? $t('استئناف') : $t('إيقاف مؤقت'), run: () => { closeMenu(); pauseResume(paused); } });
        // Steam offers this only for the game at the top of the queue
        if (demo || (it && it.queue_index === 0)) {
            const launch = demo ? !!demo.launch : !!it.launch_on_completion;
            list.push({
                icon: 'bolt', label: $t('تشغيل عند اكتمال التحميل'), check: launch,
                run: () => {
                    if (demo) demo.launch = !launch;
                    else try { opener().SteamClient.Downloads.SetLaunchOnUpdateComplete(launch ? 0 : id); } catch (e) { /* ignore */ }
                    setTimeout(renderMenu, 320);
                },
            });
        }
        if (list.length) list.push({ sep: true });
        list.push({ icon: 'library', label: $t('عرض في المكتبة'), run: () => { if (demo) return previewOnly(); closeMenu(); hide(); steamUrl('steam://nav/games/details/' + id); } });
        const fav = demo ? !!demo.fav : isFav(id);
        list.push({
            icon: 'star', label: $t('المفضلة'), check: fav,
            run: () => {
                if (demo) demo.fav = !fav;
                else try { cstore().SetAppsAsFavorite([id], !fav); } catch (e) { /* ignore */ }
                setTimeout(renderMenu, 320);
            },
        });
        if (userCollections().length) list.push({ icon: 'add', label: $t('إضافة إلى'), sub: collectionsMenu });
        list.push({ icon: 'manage', label: $t('إدارة'), sub: manageMenu });
        list.push({ sep: true });
        list.push({ icon: 'props', label: $t('الخصائص…'), run: () => { if (demo) return previewOnly(); closeMenu(); try { opener().SteamClient.Apps.OpenAppSettingsDialog(id, ''); } catch (e) { /* ignore */ } } });
        return list;
    }
    function collectionsMenu() {
        const id = DL.view, demo = DL.demo && DL.demo.appid === id ? DL.demo : null;
        if (demo && !demo.cols) demo.cols = {};
        return userCollections().map(c => {
            const has = demo ? !!demo.cols[c.id] : inCollection(c, id);
            return {
                icon: 'folder', label: c.displayName, check: has,
                run: () => {
                    if (demo) demo.cols[c.id] = !has;
                    else toggleCollection(c, id);
                    setTimeout(renderMenu, 320);
                },
            };
        });
    }
    function manageMenu() {
        const id = DL.view, demo = DL.demo && DL.demo.appid === id ? DL.demo : null;
        const it = queueItem(id);
        const list = [{
            icon: 'shortcut', label: $t('إنشاء اختصار على سطح المكتب'),
            run: () => {
                if (demo) return previewOnly();
                closeMenu();
                try { const p = opener().SteamClient.Apps.CreateDesktopShortcutForApp(id); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
                showNote($t('✓  تم إنشاء اختصار على سطح المكتب'));
            },
        }];
        if (demo || it) list.push({
            icon: 'remove', label: $t('إزالة من قائمة التنزيلات'),
            run: () => {
                if (demo) return previewOnly();
                closeMenu();
                try {
                    const D = opener().SteamClient.Downloads, ov = overview();
                    D.RemoveFromDownloadList(id, clientId());
                    if (it.queue_index === 0 && ov && ov.paused) D.EnableAllDownloads(true, clientId());   // as Steam does
                } catch (e) { /* ignore */ }
                hide();
            },
        });
        list.push({
            icon: 'trash', label: $t('إلغاء التثبيت…'), danger: true,
            run: () => {
                if (demo) return previewOnly();
                closeMenu();
                hide();
                try { opener().SteamClient.Installs.OpenUninstallWizard([id], clientId(), true); } catch (e) { /* ignore */ }
            },
        });
        return list;
    }
    const menuOpen = () => !!menu && menu.classList.contains('ch-open');
    function openMenu(anchor) {
        if (!screen) return;
        if (!menu) {
            menu = el('div', 'ch-dls-menu');
            menu.dataset.chV = VER;
            menu.addEventListener('click', e => e.stopPropagation());
            screen.appendChild(menu);
        }
        menuStack = [{ build: mainMenu, title: $t('خيارات') }];
        renderMenu();
        // sits just above the ⋯ button
        const s = screen.getBoundingClientRect(), b = (anchor || ui.actions).getBoundingClientRect();
        menu.style.left = Math.max(16, Math.min(b.left - s.left, s.width - 340)) + 'px';
        menu.style.bottom = (s.bottom - b.top + 12) + 'px';
        menu.style.maxHeight = Math.max(160, b.top - s.top - 36) + 'px';   // never runs off the top of a short window
        menu.classList.add('ch-open');
        soundMove();
    }
    function closeMenu() { if (menu) menu.classList.remove('ch-open'); }
    function renderMenu() {
        if (!menu || !menuStack.length) return;
        const lvl = menuStack[menuStack.length - 1];
        const list = lvl.build();
        const keep = menuIndex;
        menu.textContent = '';
        const nested = menuStack.length > 1;
        const head = el('div', 'ch-dls-menu-head' + (nested ? ' ch-back' : ''));
        if (nested) { head.appendChild(svgIcon('back')); head.onclick = () => menuBack(); }
        head.appendChild(el('span', null, lvl.title));
        if (!nested) head.appendChild(el('span', 'ch-dls-menu-game', nameOf(DL.view)));
        menu.appendChild(head);
        menuRows = [];
        list.forEach(item => {
            if (item.sep) { menu.appendChild(el('div', 'ch-dls-menu-sep')); return; }
            const row = el('div', 'ch-dls-menu-item' + (item.danger ? ' ch-danger' : ''));
            const ic = el('span', 'ch-ic');
            ic.appendChild(svgIcon(item.icon));
            row.appendChild(ic);
            row.appendChild(el('span', 'ch-lb', item.label));
            if (item.check != null) {   // on/off switch, same look as the theme's settings
                const sw = el('span', 'ch-dls-sw' + (item.check ? ' ch-on' : ''));
                sw.appendChild(el('i'));
                row.appendChild(sw);
            }
            if (item.sub) { const ar = el('span', 'ch-ar'); ar.appendChild(svgIcon('deeper')); row.appendChild(ar); }
            const idx = menuRows.length;
            row.onclick = () => menuActivate(idx);
            row.onmouseenter = () => menuFocus(idx, true);
            menuRows.push({ row, item });
            menu.appendChild(row);
        });
        menuFocus(Math.min(keep, menuRows.length - 1), true);
    }
    function menuFocus(i, silent) {
        if (!menuRows.length) return;
        menuIndex = (i + menuRows.length) % menuRows.length;
        menuRows.forEach((r, k) => r.row.classList.toggle('ch-focus', k === menuIndex));
        if (!silent) soundMove();
    }
    function menuActivate(i) {
        const r = menuRows[i];
        if (!r) return;
        soundMove();
        if (r.item.sub) { menuStack.push({ build: r.item.sub, title: r.item.label }); menuIndex = 0; renderMenu(); return; }
        // a switch flips at once; the menu is redrawn from Steam's real state a moment later
        const sw = r.row.querySelector('.ch-dls-sw');
        if (sw) sw.classList.toggle('ch-on');
        r.item.run();
    }
    function menuBack() {
        if (menuStack.length > 1) { menuStack.pop(); menuIndex = 0; renderMenu(); soundMove(); }
        else closeMenu();
    }
    function render() {
        if (!screen || !DL.view) return;
        const snap = DL.snap || { cur: null, items: {} };
        const c = snap.cur && snap.cur.appid === DL.view ? snap.cur : null;
        const item = snap.items[DL.view];
        const done = !c && !item && DL.finished[DL.view];
        let pct = 0, state = $t('في قائمة الانتظار'), facts = [];
        let net = null, disk = null;   // {label, pct}
        if (done) {
            pct = 100;
            state = $t('اكتمل التحميل ✓');
            facts = [['', $t('جاهزة للتشغيل')]];
            net = { label: $t('اكتمل'), value: '100%', pct: 100 };
        } else if (c) {
            pct = c.pct;
            state = stateText(c);
            if (c.showNet) net = { label: c.netPct >= 100 ? $t('اكتمل التنزيل ✓') : $t('التنزيل'), value: fmtBytes(c.done) + ' / ' + fmtBytes(c.total) + '   ' + c.netPct + '%', pct: c.netPct };
            if (c.showDisk) disk = { label: c.diskName, value: c.overall + '%', pct: c.overall };
            if (!net && !disk) net = { label: state, value: '', pct: c.pct };
            if (!c.paused) {
                if (c.showNet && c.netPct < 100) facts.push([$t('السرعة'), fmtSpeed(c.speed)]);
                if (c.peak && c.showNet) facts.push([$t('أعلى سرعة'), fmtSpeed(c.peak)]);
                if (c.disk) facts.push([$t('الكتابة على القرص'), fmtSpeed(c.disk)]);
                const eta = fmtEta(c.eta);
                if (eta) facts.push([$t('الوقت الباقي'), eta]);
            }
        } else if (!item && DL.leaving[DL.view]) {
            pct = DL.lastPct[DL.view] || 100;
            state = $t('يخلّص التثبيت…');
            net = { label: state, value: '', pct };
        } else if (item) {
            pct = item.pct;
            state = item.paused ? $t('متوقف مؤقتاً') : $t('في قائمة الانتظار');
            net = { label: state, value: item.total ? fmtBytes(item.done) + ' / ' + fmtBytes(item.total) + '   ' + item.pct + '%' : '', pct: item.pct };
        }
        ui.pct.textContent = Math.floor(pct) + '%';
        ui.net.style.display = net ? '' : 'none';
        const lbl = (box, o) => {
            box.textContent = '';
            const k = el('span', 'ch-dls-k', o.label); k.dir = $t.dir;
            const v = el('span', 'ch-dls-v', o.value); v.dir = 'ltr';
            box.append(k, v);
        };
        if (net) { lbl(ui.netLbl, net); ui.fill.style.width = net.pct + '%'; }
        ui.disk.style.display = disk ? '' : 'none';
        if (disk) { lbl(ui.diskLbl, disk); ui.diskFill.style.width = disk.pct + '%'; }
        ui.stateTx.textContent = state;
        drawGraph(c && !done ? c : null);
        const paused = !!((c && c.paused) || (!c && item && item.paused));
        screen.classList.toggle('ch-dls-paused', paused);
        screen.classList.toggle('ch-dls-done', !!done);
        ui.facts.textContent = '';
        facts.forEach(([k, v]) => {
            const f = el('span', 'ch-dls-fact');
            if (k) f.appendChild(el('i', null, k));
            const b = el('b', null, v);
            b.dir = /[\u0600-\u06FF]/.test(v) ? 'rtl' : 'ltr';
            f.appendChild(b);
            ui.facts.appendChild(f);
        });
        // buttons (rebuilt only when they change, so the keyboard focus stays put)
        const btns = done
            ? [{ label: $t('▶  تشغيل'), primary: true, run: () => playGame(DL.view) }, { label: $t('إغلاق'), run: hide }]
            : [{ label: $t('التحميل في الخلفية'), primary: true, run: hide },
               { label: paused ? $t('▶  استئناف') : $t('❚❚  إيقاف مؤقت'), run: () => pauseResume(paused) },
               { label: $t('⬇  كل التنزيلات'), run: () => { hide(); steamUrl('steam://open/downloads'); } }];
        // "Play" only for a game Steam really has installed (never for a preview or a cancelled download)
        if (done && !isInstalled(DL.view)) btns.shift();
        // ⋯ opens the options menu
        btns.push({ label: '⋯', more: true, title: $t('خيارات'), run: d => (menuOpen() ? closeMenu() : openMenu(d)) });
        const sig = btns.map(b => b.label).join('|');
        if (sig !== DL.btnSig) {
            DL.btnSig = sig;
            closeMenu();   // the buttons changed (paused, finished…): the menu would be out of date
            DL.btnIndex = Math.min(DL.btnIndex, btns.length - 1);
            ui.actions.textContent = '';
            btns.forEach((b, i) => {
                const d = el('div', 'ch-btn' + (b.primary ? ' ch-primary' : '') + (b.more ? ' ch-dls-more' : '') + (i === DL.btnIndex ? ' ch-focus' : ''), b.more ? null : b.label);
                if (b.more) d.appendChild(svgIcon('more'));
                if (b.title) d.title = b.title;
                d.onclick = e => {
                    e.stopPropagation();
                    if (!b.more) closeMenu();
                    DL.btnIndex = i;
                    ui.actions.querySelectorAll('.ch-btn').forEach((x, k) => x.classList.toggle('ch-focus', k === i));
                    b.run(d);
                };
                ui.actions.appendChild(d);
            });
        }
    }
    // the last two minutes of speed, drawn like the graph on Steam's downloads page
    const HIST_MAX = 120;
    function histPush(c) {
        if (!c) return;
        if (DL.histApp !== c.appid) { DL.histApp = c.appid; DL.hist = []; }
        DL.hist.push({ n: c.paused ? 0 : c.speed, d: c.paused ? 0 : c.disk });
        if (DL.hist.length > HIST_MAX) DL.hist.shift();
    }
    function drawGraph(c) {
        const cv = ui.graph;
        const h = c && DL.histApp === c.appid ? DL.hist : [];
        cv.style.display = h.length > 1 ? '' : 'none';
        if (h.length < 2) return;
        const g = cv.getContext('2d'), W = cv.width, H = cv.height;
        g.clearRect(0, 0, W, H);
        const top = Math.max(1, (c.peak || 0), ...h.map(p => Math.max(p.n, p.d))) * 1.12;
        const span = Math.max(30, h.length) - 1;   // stretched while it fills up, then it scrolls
        const x = i => W - (h.length - 1 - i) * (W / span);
        const y = v => H - 4 - (v / top) * (H - 10);
        // grid
        g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 1;
        [0.25, 0.5, 0.75].forEach(f => { g.beginPath(); g.moveTo(0, Math.round(H * f) + 0.5); g.lineTo(W, Math.round(H * f) + 0.5); g.stroke(); });
        // network: filled area
        const glow = getComputedStyle(document.documentElement).getPropertyValue('--ch-glow').trim() || '195, 201, 209';
        const grad = g.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, 'rgba(' + glow + ',0.55)'); grad.addColorStop(1, 'rgba(' + glow + ',0.02)');
        g.beginPath(); g.moveTo(x(0), H);
        h.forEach((p, i) => g.lineTo(x(i), y(p.n)));
        g.lineTo(x(h.length - 1), H); g.closePath(); g.fillStyle = grad; g.fill();
        g.beginPath(); h.forEach((p, i) => (i ? g.lineTo : g.moveTo).call(g, x(i), y(p.n)));
        g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 3; g.stroke();
        // disk: a dashed line
        if (h.some(p => p.d > 0)) {
            g.beginPath(); h.forEach((p, i) => (i ? g.lineTo : g.moveTo).call(g, x(i), y(p.d)));
            g.setLineDash([8, 7]); g.strokeStyle = 'rgba(120, 220, 255, 0.85)'; g.lineWidth = 2.5; g.stroke(); g.setLineDash([]);
        }
    }
    function moveFocus(dir) {
        const list = ui.actions.querySelectorAll('.ch-btn');
        if (!list.length) return;
        DL.btnIndex = (DL.btnIndex + dir + list.length) % list.length;
        list.forEach((b, i) => b.classList.toggle('ch-focus', i === DL.btnIndex));
        soundMove();
    }
    // while the page is open it owns the keyboard (nothing behind it moves or starts)
    on(window, 'keydown', e => {
        if (!shown() || !rootVisible()) return;
        const k = e.key;
        if (menuOpen()) {
            if (k === 'ArrowDown' || k === 'Tab') menuFocus(menuIndex + 1);
            else if (k === 'ArrowUp') menuFocus(menuIndex - 1);
            else if (k === 'Enter' || k === ' ') menuActivate(menuIndex);
            else if (k === ($t.en ? 'ArrowRight' : 'ArrowLeft')) { const r = menuRows[menuIndex]; if (r && r.item.sub) menuActivate(menuIndex); }
            else if (k === 'Escape' || k === 'Backspace' || k === ($t.en ? 'ArrowLeft' : 'ArrowRight')) menuBack();
            e.preventDefault();
            e.stopImmediatePropagation();
            return;
        }
        if (k === 'Escape' || k === 'Backspace') hide();
        else if (k === 'ArrowDown' || k === 'Tab') moveFocus(1);
        else if (k === 'ArrowUp') moveFocus(-1);
        else if (k === 'ArrowRight' || k === 'ArrowLeft') moveFocus((k === 'ArrowRight') === ($t.dir !== 'rtl') ? 1 : -1);
        else if (k === 'Enter' || k === ' ') { const b = ui.actions.querySelectorAll('.ch-btn')[DL.btnIndex]; if (b) b.click(); }
        e.preventDefault();
        e.stopImmediatePropagation();
    }, true);

    // --- progress on the game tiles, a pill in the top bar, a note when done ---
    let pill = null, note = null;
    function updateTiles(snap) {
        const root = rootEl();
        if (!root) return;
        root.querySelectorAll('.ch-tile').forEach(t => {
            let id = Number(t.dataset.appid || 0);
            if (!id) {
                const lab = t.querySelector('.ch-tile-label');
                id = idByName(lab && lab.textContent);
                if (id) t.dataset.appid = id;
            }
            const it = id && snap.items[id];
            let bar = t.querySelector('.ch-dl-track');
            if (it) {
                if (!bar) {
                    bar = el('div', 'ch-dl-track');
                    bar.appendChild(el('i'));
                    (t.querySelector('.ch-art') || t).appendChild(bar);
                }
                bar.style.setProperty('--p', it.pct.toFixed(1) + '%');
                t.classList.add('ch-dl-on');
                t.classList.toggle('ch-dl-on-paused', !!it.paused);
            } else if (bar || t.classList.contains('ch-dl-on')) {
                if (bar) bar.remove();
                t.classList.remove('ch-dl-on', 'ch-dl-on-paused');
            }
        });
    }
    function updatePill(snap) {
        const top = document.querySelector('#ch-root .ch-top');
        if (!top) return;
        if (!pill || !pill.isConnected) {
            pill = el('div', 'ch-dl-pill');
            pill.dataset.chV = VER;
            pill.title = $t('التنزيلات');
            pill.onclick = () => {
                const s = DL.snap || { cur: null, items: {} };
                const id = s.cur ? s.cur.appid : Number(Object.keys(s.items)[0] || 0);
                if (id) open(id); else steamUrl('steam://open/downloads');
            };
            top.insertBefore(pill, top.querySelector('.ch-clock'));
        }
        const c = snap.cur, n = Object.keys(snap.items).length;
        if (c || n) {
            pill.style.display = '';
            pill.textContent = '⬇ ' + (c ? Math.floor(c.pct) + '%' : n);
            pill.classList.toggle('ch-paused', !!(c && c.paused));
        } else pill.style.display = 'none';
        if (window.__chFitTop) window.__chFitTop();
    }
    function showNote(text) {
        const root = rootEl();
        if (!root) return;
        if (!note || !note.isConnected) { note = el('div', 'ch-dl-note'); note.dataset.chV = VER; root.appendChild(note); }
        note.textContent = text;
        note.classList.add('ch-show');
        clearTimeout(showNote.t);
        showNote.t = setTimeout(() => note.classList.remove('ch-show'), 5000);
    }

    // ways back to the page: the ⬇ pill, the game's tile (click or Enter), its info panel
    const tileId = t => (t && t.classList.contains('ch-dl-on') ? Number(t.dataset.appid || 0) : 0);
    on(document, 'click', e => {
        if (shown()) return;
        const t = e.target.closest && e.target.closest('#ch-root .ch-tile.ch-dl-on.ch-focus');
        const id = tileId(t);
        if (id) { e.preventDefault(); e.stopPropagation(); open(id); }
    }, true);
    on(document, 'dblclick', e => {
        const t = e.target.closest && e.target.closest('#ch-root .ch-tile.ch-dl-on');
        const id = tileId(t);
        if (id) { e.preventDefault(); e.stopPropagation(); if (!shown()) open(id); }
    }, true);
    on(window, 'keydown', e => {
        if (shown() || e.key !== 'Enter' || !rootVisible()) return;
        if (document.querySelector('.ModalOverlayContent:is(.active,.KeQUqD1Sdrg-,._1Zkw8Hwe0PE-)')) return;
        const id = tileId(document.querySelector('#ch-root .ch-tile.ch-dl-on.ch-focus'));
        if (id) { e.preventDefault(); e.stopImmediatePropagation(); open(id); }
    }, true);
    function updateInfoButton(snap) {
        const actions = document.querySelector('#ch-root .ch-info .ch-actions');
        const title = document.querySelector('#ch-root .ch-info .ch-title');
        if (!actions || !title) return;
        const id = idByName(title.textContent);
        const it = id && snap.items[id];
        let b = actions.querySelector('.ch-dl-open[data-ch-v="' + VER + '"]');   // only this copy's button
        if (it) {
            if (!b) {
                b = el('div', 'ch-btn ch-dl-open');
                b.dataset.chV = VER;
                b.onclick = e => { e.stopPropagation(); open(Number(b.dataset.appid)); };
                actions.insertBefore(b, actions.firstChild);
            }
            b.dataset.appid = id;
            b.textContent = $t('⬇  التحميل ') + Math.floor(it.pct) + '%';
        } else if (b) b.remove();
    }

    // a download finished: the big "your game is ready" page (new games; updates too if chosen), else the small note
    function finishGame(id, wasDemo) {
        if (DL.finished[id] && Date.now() - DL.finished[id] < 60000) return;   // already told
        DL.finished[id] = Date.now();
        delete DL.moved[id];
        const mode = settings().dlDone || 'install';
        const big = mode !== 'off' && (mode === 'all' || DL.installSeen[id] || wasDemo) && typeof window.__chDone === 'function';
        delete DL.installSeen[id];
        if (big) {
            if (DL.view === id) hide();
            window.__chDone(id, wasDemo);
        } else {
            soundDone();
            if (DL.view !== id) showNote($t('✓  اكتمل تحميل ') + nameOf(id));
        }
    }
    function poll() {
        let snap;
        try { snap = snapshot(); } catch (e) { return; }
        DL.snap = snap;
        const c = snap.cur;
        histPush(c);
        // last figures seen for each game in the list (the page keeps them while a finished game settles)
        if (c) DL.lastPct[c.appid] = c.pct;
        Object.keys(snap.items).forEach(k => { DL.lastPct[k] = snap.items[k].pct; });
        // only a real transfer counts: data was (or is being) moved for it
        if (c && (c.moved || c.total > 0)) DL.moved[c.appid] = true;
        Object.keys(snap.items).forEach(k => { if (snap.items[k].moved || snap.items[k].total > 0) DL.moved[k] = true; });
        if (c && c.install && DL.moved[c.appid]) DL.installSeen[c.appid] = true;   // a new game, not an update
        // the game being followed left the queue: finished (Steam lists it as completed) or removed
        if (DL.following && (!c || c.appid !== DL.following) && !snap.items[DL.following]) {
            const id = DL.following;
            DL.following = 0;
            // finished = Steam lists it as completed after we started following it
            const since = (DL.followSince || 0) - 5;
            const wasDemo = DL.demoFinished === id;
            const ok = wasDemo ||
                completed().some(r => Number(r.appid) === id && r.completed && Number(r.completed_time || 0) >= since && (DL.moved[id] || recMoved(r)));
            DL.demoFinished = 0;
            if (ok) finishGame(id, wasDemo);
            // Steam does not always list a finished game as completed (a new game finished straight from the
            // queue was missing there): watch it for a moment instead – ready to play means it finished
            else if (!DL.finished[id] && DL.moved[id]) DL.leaving[id] = Date.now();
            if (!ok && !DL.moved[id] && DL.view === id) hide();   // nothing was downloaded: not a finished download
        }
        // the page shows a game that is no longer in the list and we did not see finish: watch it the same way
        if (DL.view && !DL.demo && !DL.finished[DL.view] && !DL.leaving[DL.view] && !(c && c.appid === DL.view) && !snap.items[DL.view]) DL.leaving[DL.view] = Date.now();
        Object.keys(DL.leaving).forEach(k => {
            const id = Number(k);
            if ((c && c.appid === id) || snap.items[id]) { delete DL.leaving[k]; return; }   // back in the list
            if (isInstalled(id)) { delete DL.leaving[k]; if (DL.moved[id]) finishGame(id, false); else if (DL.view === id) hide(); }
            else if (Date.now() - DL.leaving[k] > 25000) {   // still not playable: it was taken out of the list
                delete DL.leaving[k];
                if (DL.view === id) hide();
            }
        });
        if (c && c.appid !== DL.following) { DL.following = c.appid; DL.followSince = Math.floor(Date.now() / 1000); }
        // a new install opens the page once; updates stay on the tiles
        if (c && c.install && DL.moved[c.appid] && !DL.autoShown[c.appid] && settings().dlScreen !== false && rootVisible() && !shown()) {
            DL.autoShown[c.appid] = true;
            open(c.appid);
        }
        render();
        updateTiles(snap);
        updatePill(snap);
        updateInfoButton(snap);
    }
    const pollId = setInterval(poll, 1000);

    // preview without a real download:  __chDownloads.demo()  or  .demo(appid, seconds)
    window.__chDownloads = {
        ver: VER,
        open: id => open(id),
        hide,
        // the percent this page shows for a game (null when it is not in the download list)
        pct: id => { const it = DL.snap && DL.snap.items[Number(id)]; return it ? Math.floor(it.pct) : null; },
        menu: () => { if (shown()) openMenu(ui.actions.querySelector('.ch-dls-more')); },
        // take everything out again (used when a newer copy is loaded into a running Steam)
        stop: () => {
            clearInterval(pollId);
            listeners.forEach(([t, type, fn, opts]) => t.removeEventListener(type, fn, opts));
            [screen, pill, note].forEach(n => { if (n) n.remove(); });
            document.querySelectorAll('#ch-root .ch-dl-track, #ch-root .ch-dl-open').forEach(n => n.remove());
            document.querySelectorAll('#ch-root .ch-dl-on').forEach(t => t.classList.remove('ch-dl-on', 'ch-dl-on-paused'));
            window.__chDownloadsLoaded = false;
        },
        demo: (appid, seconds) => {
            let id = Number(appid) || 0;
            if (!id) {
                try { const a = opener().collectionStore.allGamesCollection.allApps.find(x => !x.installed && x.appid !== 480); id = a ? a.appid : 0; } catch (e) { /* ignore */ }
            }
            if (!id) return 'no game to preview';
            DL.demo = { appid: id, t0: Date.now(), dur: (seconds || 16) * 1000, total: 24.6 * 1073741824, paused: false, pausedAt: 0, pausedFor: 0 };
            DL.autoShown[id] = false;
            delete DL.finished[id];
            poll();
            return 'preview: ' + nameOf(id);
        },
    };
})();

// ============================================================================
// The room a game really has. Steam counts a game's screen in units: its pixels divided by Windows' display scale.
// A 2560x1440 screen at 200% and a game at 1280x720 are both "1280x720" to it. When a game changes from one to the
// other, Steam sees no change, and its Shift+Tab screen stays twice as large as the game (or half as large).
// This works out the part you can see: the Shift+Tab screen, the friends list and the notices keep to it.
// ============================================================================
(() => {
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.19.0') return;   // a downloaded update runs instead
    if (window.__chRoom && window.__chRoom.stop) { try { window.__chRoom.stop(); } catch (e) { /* old copy */ } }

    const O = () => { try { return window.opener; } catch (e) { return null; } };
    const load = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
    const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* full */ } };
    const popup = name => { try { return Array.from(O().g_PopupManager.GetPopups()).find(p => p.GetName && p.GetName() === name) || null; } catch (e) { return null; } };
    const pageOf = pid => popup('desktopoverlay_uid' + pid);

    // what Steam was told about the game with this process number
    function info(pid) {
        try {
            return Array.from(O().SteamUIStore.WindowStore.OverlayWindows || []).map(x => x.params)
                .find(x => x && x.browserInfo && Number(x.browserInfo.m_unPID) === Number(pid)) || null;
        } catch (e) { return null; }
    }
    // What the mouse showed, for each screen size with a scale: 'full' (it went further than the unscaled size, so
    // Steam is right) or 'small' (it stops at the edge of the unscaled size: the game shows no more than that)
    const seen = load('consoleHome.room');
    const mouse = new Map();
    function told(pid) {
        const g = info(pid), nw = g ? Number(g.nScreenWidth) : 0, nh = g ? Number(g.nScreenHeight) : 0;
        if (!(nw >= 320 && nh >= 200)) return null;
        const s = Number(g.flDisplayScale) > 0 ? Number(g.flDisplayScale) : 1, key = nw + 'x' + nh + '@' + Math.round(s * 100) / 100;
        const k = seen[key] === 'small' ? 1 : s;
        return { w: nw * k, h: nh * k, s, k, key, n: [nw, nh], app: Number(g.appid) || 0 };      // k: the scale that counts
    }
    // the part of the game's screen you can see, in the screen's own pixels (s: Steam's scale for it)
    function real(pid) {
        const r = told(pid);
        if (!r) return null;
        try {   // the Shift+Tab screen covers all of the game: never more than that
            const w = pageOf(pid).window, d = w.devicePixelRatio || 1;
            if (w.innerWidth >= 320 && w.innerHeight >= 200) { r.w = Math.min(r.w, w.innerWidth * d); r.h = Math.min(r.h, w.innerHeight * d); }
        } catch (e) { /* not there yet */ }
        return r;
    }

    // the last few games' numbers (sizes only, no names or texts): "Copy screen numbers" in the settings
    function note(pid, more) {
        try {
            const r = told(pid), all = load('consoleHome.screens');
            if (!r) return;
            const one = all[r.app] || {}, m = mouse.get(pid);
            Object.assign(one, { at: Date.now(), told: r.n.concat(r.s), seen: seen[r.key] || '' }, more);
            if (m) one.mouse = [m.x, m.y];
            try { const w = pageOf(pid).window; one.page = [w.innerWidth, w.innerHeight, w.devicePixelRatio, w.screen.width, w.screen.height]; } catch (e) { /* no page */ }
            all[r.app] = one;
            Object.keys(all).sort((a, b) => all[b].at - all[a].at).slice(6).forEach(k => delete all[k]);
            save('consoleHome.screens', all);
        } catch (e) { /* only for finding faults */ }
    }

    // Gives a window a size in its own pixels. The scale is named, as Steam does for its notices in games. Should it
    // come out wrong by just that scale, it is asked once more. (Only the newest wish counts, and never at 100%.)
    function size(w, W, H, s) {
        const d = w.devicePixelRatio || 1, me = w.__chAsk = {};
        w.SteamClient.Window.ResizeTo(W, H, d);
        if (Math.abs(d - 1) < .02 && Math.abs((s || 1) - 1) < .02) return;
        w.setTimeout(() => {
            try {
                if (w.__chAsk !== me || Math.abs((w.devicePixelRatio || 1) - d) > .01) return;
                const q = w.innerWidth / W, p = w.innerHeight / H;              // q * d: the scale it was counted with
                if (Math.abs(q - 1) < .04 || Math.abs(q / p - 1) > .05 || ![1, s || 1].some(x => Math.abs(q * d / x - 1) < .04)) return;
                w.SteamClient.Window.ResizeTo(Math.round(W / q), Math.round(H / q), d);
            } catch (e) { /* closed */ }
        }, 350);
    }

    // The Shift+Tab screen itself, left at an older scale: too large for the game, or in one corner of it (then it
    // still has the size in Steam's units). Once corrected it follows the game's size. A healthy one is never touched.
    function fitPage(pid) {
        try {
            const w = pageOf(pid).window, r = told(pid), d = w.devicePixelRatio || 1;
            if (!r || w.innerWidth < 200) return false;
            const W = w.innerWidth * d, H = w.innerHeight * d, now = Date.now(), f = w.__chFit;
            const large = W > r.w * 1.04 + 2 && H > r.h * 1.04 + 2, old = d < r.k * .98 && Math.abs(w.innerWidth - r.n[0]) < 3 && Math.abs(w.innerHeight - r.n[1]) < 3;
            const small = (!!f || old) && W < r.w * .96 - 2 && H < r.h * .96 - 2;
            if (!large && !small) return false;
            w.__chFit = f && now - f.at < 60000 ? f : { at: now, n: 0 };
            if (++w.__chFit.n > 6) return false;                                // Steam insists: leave it
            if (large || !f) note(pid, { was: [w.innerWidth, w.innerHeight, d] });
            size(w, Math.round(r.w / d), Math.round(r.h / d), r.s);
            return true;
        } catch (e) { return false; }
    }
    const calls = new Set();
    const changed = pid => { fitPage(pid); calls.forEach(f => { try { f(pid); } catch (e) { /* closed */ } }); };

    // Only with a display scale: where does the mouse stop? Two visits to the unscaled edge without ever passing it.
    function watch(w, pid) {
        const r0 = told(pid);
        if (!r0 || r0.s < 1.02 || seen[r0.key] === 'full' || w.__chMouse) return;
        const on = e => {
            const r = told(pid);
            if (!r || r.s < 1.02 || seen[r.key] === 'full') { stop(); return; }
            const d = w.devicePixelRatio || 1, x = Math.round((w.screenX + e.clientX) * d), y = Math.round((w.screenY + e.clientY) * d);
            let m = mouse.get(pid);
            if (!m || m.key !== r.key) mouse.set(pid, m = { key: r.key, x: 0, y: 0, hits: 0, away: true });
            m.x = Math.max(m.x, x); m.y = Math.max(m.y, y);
            if (x > r.n[0] + 4 || y > r.n[1] + 4) { seen[r.key] = 'full'; save('consoleHome.room', seen); note(pid); stop(); changed(pid); return; }
            const edge = x >= r.n[0] - 3 || y >= r.n[1] - 3;
            if (edge && m.away) { m.hits++; m.away = false; } else if (x < r.n[0] - 40 && y < r.n[1] - 40) m.away = true;
            if (m.hits >= 2 && seen[r.key] !== 'small') { seen[r.key] = 'small'; save('consoleHome.room', seen); note(pid); changed(pid); }
        };
        const stop = () => { try { w.removeEventListener('pointermove', on, true); w.__chMouse = null; } catch (e) { /* closed */ } };
        w.__chMouse = stop;
        w.addEventListener('pointermove', on, { capture: true, passive: true });
        offs.add(stop);
    }
    const offs = new Set();

    // every window inside a game comes past here once (see the last part of this file)
    function take(p) {
        const m = /^(desktopoverlay|friendslist)_uid(\d+)$/.exec(p.GetName ? p.GetName() : '');
        if (!m) return;
        const w = p.window, pid = Number(m[2]);
        watch(w, pid);
        if (m[1] !== 'desktopoverlay' || w.__chRoomOn) return;
        let t = 0;
        const soon = () => { try { w.clearTimeout(t); t = w.setTimeout(() => { watch(w, pid); if (!fitPage(pid)) note(pid); }, 250); } catch (e) { /* closed */ } };
        const shown = () => { try { if (!w.document.hidden) fitPage(pid); } catch (e) { /* closed */ } soon(); };   // you pressed Shift+Tab: at once
        const open = w.setInterval(() => { try { if (!w.document.hidden) fitPage(pid); } catch (e) { /* closed */ } }, 2000);        // the game changed its screen while it is open
        w.__chRoomOn = () => { try { w.clearTimeout(t); w.clearInterval(open); w.removeEventListener('resize', soon); w.document.removeEventListener('visibilitychange', shown); w.__chRoomOn = null; } catch (e) { /* closed */ } };
        offs.add(w.__chRoomOn);
        w.addEventListener('resize', soon);
        w.document.addEventListener('visibilitychange', shown);
        soon();
    }

    window.__chRoom = {
        real, told, take, note, fitPage, size,
        on: f => { calls.add(f); return () => calls.delete(f); },
        stop: () => { offs.forEach(f => f()); offs.clear(); calls.clear(); },
        _t: { seen, mouse, watch, changed, info },
    };
})();

// ============================================================================
// Friends: a PS5-style friends list (on the desktop and inside games), Join Game,
// invites that really reach the friend, and the invite notice.
// Self-contained like the downloads part: needs only Steam's own stores.
// ============================================================================
(() => {
    const $t = window.__chT;
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.19.0') return;   // a downloaded update runs instead
    if (window.__chFriends && window.__chFriends.stop) { try { window.__chFriends.stop(); } catch (e) { /* old copy */ } }

    const LOCAL = 'https://steamloopback.host/assets/';
    const CDN = 'https://shared.steamstatic.com/store_item_assets/steam/apps/';
    const O = () => { try { return window.opener; } catch (e) { return null; } };
    const FS = () => O().g_FriendsUIApp.FriendStore;
    const CS = () => O().g_FriendsUIApp.ChatStore;
    const settings = () => {
        let s = {};
        try { s = JSON.parse(localStorage.getItem('consoleHome.settings') || '{}') || {}; } catch (e) { /* defaults */ }
        return Object.assign({ friendsPs5: true, friendsSize: '1.15', inviteSkin: true }, s);
    };
    const load = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
    const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* full */ } };
    const el = (d, tag, cls, text) => { const e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

    // ---------- games ----------
    const overview = id => { try { return O().appStore.GetAppOverviewByAppID(Number(id)) || null; } catch (e) { return null; } };
    function gameName(id) {
        const ov = overview(id);
        if (ov && ov.display_name) return ov.display_name;
        try { return O().g_FriendsUIApp.AppInfoStore.GetAppInfo(Number(id)).name || ''; } catch (e) { return ''; }
    }
    function gameArt(id) {
        if (!id) return [];
        const ov = overview(id), r = [];
        if (ov && ov.header_filename) r.push(LOCAL + id + '/' + ov.header_filename, CDN + id + '/' + ov.header_filename);
        r.push(CDN + id + '/header.jpg');
        try { const i = O().g_FriendsUIApp.AppInfoStore.GetAppInfo(Number(id)).icon_url; if (i) r.push(i); } catch (e) { /* no icon */ }
        return r;
    }
    // the first picture that loads; none = no picture at all (never a broken one)
    function picture(d, cls, urls) {
        const img = el(d, 'img', cls);
        let i = 0;
        img.alt = '';
        img.draggable = false;
        img.onload = () => img.classList.add('on');
        img.onerror = () => { if (++i < urls.length) img.src = urls[i]; else img.remove(); };
        if (urls.length) img.src = urls[0];
        return img;
    }
    const READY = { 1: 1, 4: 1, 8: 1, 11: 1, 34: 1, 35: 1 };
    function owned(id) { const ov = overview(id); return ov ? { ready: !!(READY[Number(ov.display_status) || 0] || (!ov.display_status && ov.installed)) } : null; }

    // ---------- people ----------
    const sid64 = f => { try { return f.persona.m_steamid.ConvertTo64BitString(); } catch (e) { return String(f.steamid64 || ''); } };
    const lobbyOf = p => { const l = String(p.m_game_lobby_id || ''); return l && l !== '0' ? l : ''; };
    // Steam's own rule for "Join Game", plus the join text a game can publish
    const canJoin = f => { const p = f.persona; return !!p.is_ingame && !!(lobbyOf(p) || p.has_joinable_game_flag || p.has_server_ip || p.connect_string); };
    const friendBySid = sid => { try { return Array.from(FS().all_friends).find(f => sid64(f) === String(sid)) || null; } catch (e) { return null; } };
    // the game I am in right now
    function myGame() {
        let id = 0, name = '';
        try { const p = FS().self.persona; id = Number(p.m_unGamePlayedAppID) || 0; name = p.is_ingame ? (p.GetCurrentGameName() || '') : ''; } catch (e) { /* offline */ }
        try {
            const run = Array.from(O().SteamUIStore.RunningApps || [])[0];
            if (run && !id) { id = Number(run.appid) || 0; name = run.display_name || ''; }
        } catch (e) { /* none */ }
        // a game that is not from Steam has a made-up number: only its name means something to a friend
        const steam = id > 0 && id < 0x7fffffff;
        name = (steam && gameName(id)) || name;
        return name ? { id: steam ? id : 0, name } : null;
    }

    // ---------- join ----------
    const openUrl = (url, pid) => { try { O().SteamClient.WebChat.OpenURLInClient(url, Number(pid) || 0, false); return true; } catch (e) { return false; } };
    function joinUrl(f) {
        const p = f.persona, app = p.m_unGamePlayedAppID, l = lobbyOf(p);
        if (l) return 'steam://joinlobby/' + app + '/' + l + '/' + sid64(f);
        const c = p.connect_string;
        return 'steam://rungame/' + app + '/' + sid64(f) + (c !== undefined && c !== '' ? '/' + encodeURIComponent(c) : '');
    }
    // Some games tell Steam "you can join" first and the address a moment later: wait for it, like Steam does
    async function join(f, pid, later) {
        const p = f.persona;
        if (!lobbyOf(p) && p.has_joinable_game_flag && !p.connect_string) {
            for (let i = 0; i < 40 && !p.connect_string && !lobbyOf(p); i++) await new Promise(r => later(r, 500));
            if (!p.connect_string && !lobbyOf(p)) return { ok: false, text: $t('اللعبة ما عطت ستيم طريق الدخول. اطلب منه دعوة') };
        }
        return openUrl(joinUrl(f), pid) ? { ok: true, text: $t('داخل مع ') + f.display_name + '…' } : { ok: false, text: $t('ستيم ما قدر يدخلك') };
    }

    // ---------- invite ----------
    // Steam can only send its own game invite when the game gave it a lobby or a join address.
    // When it did not, the invite goes as a normal Steam message, which always reaches the friend
    // (also on the phone, and when they come online); this theme shows it on their side as an invite.
    const MSG = [{ i: '🎮 Come play with me: ', a: '🙋 Can I join you in ', z: '? Send me an invite' },
        { i: '🎮 تعال العب معي ', a: '🙋 أبي أدخل معك في ', z: '، أرسل لي دعوة' }], MINE = MSG[$t.en ? 0 : 1];   /*AR*/
    const clean = s => String(s).replace(/[\[\]\\\n™®©]/g, ' ').replace(/\s+/g, ' ').trim();
    const inviteText = g => MINE.i + clean(g.name) + (g.id ? '\nhttps://store.steampowered.com/app/' + g.id : '');
    const askText = name => MINE.a + clean(name || $t('اللعبة')) + MINE.z;
    function readText(msg) {
        const raw = String(msg || '');
        let kind = '', rest = '';
        MSG.forEach(m => [['invite', m.i], ['ask', m.a]].forEach(x => { const at = raw.indexOf(x[1]); if (!kind && at >= 0) { kind = x[0]; rest = raw.slice(at + x[1].length); } }));
        if (!kind) return null;
        const id = Number((/\/app\/(\d+)/.exec(rest) || [])[1]) || 0;
        const name = rest.split(kind === 'invite' ? /\n|\[|https?:/ : /،|\? Send me|\n|\[/)[0].trim().slice(0, 80);
        return name || id ? { kind, id, name: name || gameName(id) } : null;
    }
    async function say(f, text) {
        const chat = CS().GetFriendChat(f.accountid);
        if (!chat) return { ok: false, text: $t('ما قدرت أفتح المحادثة معه') };
        const t0 = Date.now() - 5;
        try { await chat.SendChatMessage(text); } catch (e) { return { ok: false, text: $t('ما انرسلت، جرّب مرة ثانية') }; }
        let bad = false;
        try { bad = Array.from(chat.m_MessageSendQueue.m_queue).some(q => q.message === text && q.timestamp >= t0 && q.eError); } catch (e) { /* no queue to read */ }
        return bad ? { ok: false, text: $t('ما انرسلت، جرّب مرة ثانية') } : { ok: true, how: 'msg' };
    }
    async function privateJoin(id) {
        try { return (id && await O().SteamClient.WebChat.GetPrivateConnectString(id)) || ''; } catch (e) { return ''; }
    }
    // which way an invite to my game would go: lobby, join address, or a message
    async function inviteWay(g) {
        const me = FS().self.persona;
        if (!g.id || Number(me.m_unGamePlayedAppID) !== g.id) return { way: 'msg' };
        const l = lobbyOf(me);
        if (l) return { way: 'lobby', v: l };
        const c = (await privateJoin(g.id)) || me.connect_string || '';
        return c ? { way: 'connect', v: c } : { way: 'msg' };
    }
    const sent = {};   // friend → when, so a double click never sends two
    const justSent = (f, kind) => Date.now() - (sent[kind + f.accountid] || 0) < 20000;
    const isOff = f => !f.persona.is_online;
    async function invite(f, game, later) {
        const g = game || myGame();
        if (!g) return { ok: false, text: $t('افتح لعبة أول، أو اختر لعبة للدعوة') };
        if (justSent(f, 'i')) return { ok: true, text: $t('توّك مرسل له دعوة ✓'), again: true };
        sent['i' + f.accountid] = Date.now();
        const w = await inviteWay(g);
        if (w.way !== 'msg') {
            const chat = CS().GetFriendChat(f.accountid);
            const count = () => { try { return Array.from(chat.chat_messages || chat.m_rgChatMessages).filter(m => /\[(game|lobby)invite/.test(m.strMessage || '')).length; } catch (e) { return -1; } };
            const before = count();
            if (w.way === 'lobby') FS().InviteToLobby(f, g.id, w.v); else FS().InviteToGame(f, g.id, w.v);
            // Steam writes the invite in the chat once it went out: that is our proof
            for (let i = 0; i < 12 && before >= 0; i++) {
                await new Promise(r => later(r, 400));
                if (count() > before) return { ok: true, how: 'steam', text: $t('انرسلت دعوتك لـ ') + f.display_name + ' ✓' };
            }
            return { ok: true, how: 'steam', unsure: true, game: g, text: $t('أرسلتها لستيم، بس ما جاني تأكيد') };
        }
        const r = await say(f, inviteText(g));
        if (!r.ok) { delete sent['i' + f.accountid]; return r; }
        return { ok: true, how: 'msg', text: isOff(f) ? $t('انرسلت لـ ') + f.display_name + $t('، توصله لما يفتح ستيم') : $t('انرسلت دعوتك لـ ') + f.display_name + ' ✓' };
    }
    async function ask(f) {
        if (justSent(f, 'a')) return { ok: true, text: $t('توّك طلبت منه ✓'), again: true };
        sent['a' + f.accountid] = Date.now();
        const r = await say(f, askText(f.persona.GetCurrentGameName()));
        if (!r.ok) { delete sent['a' + f.accountid]; return r; }
        return { ok: true, text: $t('انرسل طلبك لـ ') + f.display_name + ' ✓' };
    }

    // ---------- invites that arrive ----------
    const GONE = 'consoleHome.invitesDone';
    const pend = {};   // friend → {kind, id, name, rt}
    function heard(from, rt, msg) {
        const self = FS().self;
        if (!from || (self && from === self.accountid)) return;
        const x = readText(msg);
        if (!x || Date.now() / 1000 - rt > 2 * 3600) return;
        if ((load(GONE)[from] || 0) >= rt) return;
        if (pend[from] && pend[from].rt > rt) return;
        pend[from] = Object.assign({ rt }, x);
        drawAll();
    }
    function hookInvites() {
        const o = O();
        try { if (o.__chInviteHook) o.__chInviteHook(); } catch (e) { /* old one is gone */ }
        const store = CS().GameInviteStore, proto = Object.getPrototypeOf(store).RegisterGameInvitesInMessage;
        store.RegisterGameInvitesInMessage = function (from, rt, msg) {
            try { heard(from, rt, msg); } catch (e) { /* never in Steam's way */ }
            return proto.apply(this, arguments);
        };
        o.__chInviteHook = () => { delete store.RegisterGameInvitesInMessage; };
    }
    function waiting() {
        const list = [], seen = {};
        try {
            CS().GameInviteStore.GetPendingInvites(() => true).forEach(i => {
                const f = FS().GetFriendIfCached ? FS().GetPlayerIfCached(i.unAccountIDInviter) : null;
                if (f) { seen[i.unAccountIDInviter] = 1; list.push({ f, kind: 'invite', id: i.appID, name: gameName(i.appID), rt: i.rtTimestamp, steam: i }); }
            });
        } catch (e) { /* none */ }
        Object.keys(pend).forEach(k => {
            const x = pend[k];
            if (seen[k] || Date.now() / 1000 - x.rt > 2 * 3600) return;
            const f = FS().GetPlayerIfCached(Number(k));
            if (f) list.push({ f, kind: x.kind, id: x.id, name: x.name, rt: x.rt });
        });
        return list.sort((a, b) => b.rt - a.rt);
    }
    function dismiss(x) {
        if (x.steam) { try { x.steam.DismissInvite(); } catch (e) { /* gone */ } }
        const id = x.f.accountid, g = load(GONE);
        delete pend[id];
        g[id] = Math.max(g[id] || 0, x.rt);
        save(GONE, g);
    }
    async function accept(x, pid, later) {
        if (x.kind === 'ask') { const r = await invite(x.f, null, later); if (r.ok) dismiss(x); return r; }
        if (x.steam) { x.steam.AcceptGameInvite(); return { ok: true, text: $t('داخل مع ') + x.f.display_name + '…' }; }
        const p = x.f.persona;
        if (canJoin(x.f) && (!x.id || Number(p.m_unGamePlayedAppID) === x.id)) { dismiss(x); return join(x.f, pid, later); }
        const g = myGame();
        if (g && x.id && g.id === x.id) { dismiss(x); chat(x.f, pid ? { m_unPID: pid } : null); return { ok: true, text: $t('أنت باللعبة، كلّمه يدخلك معه') }; }
        if (!x.id) { dismiss(x); return { ok: true, text: $t('شغّل ') + x.name + $t(' وادخل معه') }; }
        const own = owned(x.id);
        dismiss(x);
        openUrl(own ? 'steam://run/' + x.id : 'steam://store/' + x.id, pid);
        return { ok: true, text: own ? $t('أشغّل ') + x.name + '…' : x.name + $t(' مو عندك، فتحت لك صفحتها') };
    }

    // ---------- other things you can do with a friend ----------
    const wins = new Map();   // Steam's window → our panel in it
    const ctxOf = pid => { for (const x of wins.values()) if (x.pid === pid && x.p.browser_info) return x.p.browser_info; return O().g_FriendsUIApp.GetDefaultBrowserContext(); };
    function chat(f, c) { try { f.OpenChatDialog(c && c.m_nBrowserID !== undefined ? c : ctxOf(c ? c.m_unPID : 0)); } catch (e) { /* no chat */ } }
    const call = (f, c) => { try { O().g_FriendsUIApp.UIStore.ShowFriendChatDialogAndStartVoice(c, f.accountid); } catch (e) { /* no voice */ } };
    const profile = (f, c) => { try { O().g_FriendsUIApp.OpenURLInBrowser(f.GetCommunityProfileURL(), c); } catch (e) { /* no page */ } };

    // ---------- the panel ----------
    // Millennium swaps class names it takes for Steam's own (".back" was one) in every script it loads:
    // ours are written with § so it leaves them alone
    const CSS = `
#chf { --g: var(--ch-glow, 195, 201, 209); --b: var(--chx-base, 26, 28, 30); --p: var(--chx-deep, 47, 50, 54);
  position: absolute; inset: 0; z-index: 40; display: flex; flex-direction: column; direction: ${$t.dir}; overflow: hidden;
  font-family: "Motiva Sans", "Segoe UI", Tahoma, Arial, sans-serif; color: #fff; user-select: none; letter-spacing: 0;
  background: radial-gradient(120% 60% at ${$t.en ? 15 : 85}% -8%, rgba(var(--g), .20), transparent 60%), radial-gradient(90% 50% at 0% 108%, rgba(var(--g), .10), transparent 60%), linear-gradient(180deg, rgb(var(--p)), rgb(var(--b)) 62%); }
#chf * { box-sizing: border-box; letter-spacing: 0; }
#chf §bar { height: 36px; flex: none; }
#chf §in { flex: 1; min-height: 0; display: flex; flex-direction: column; }
#chf §head { display: flex; align-items: center; gap: 10px; padding: 0 18px 12px; flex: none; }
#chf §head h1 { margin: 0; font-size: 25px; font-weight: 300; line-height: 1.2; flex: 1; min-width: 0; white-space: nowrap; }
#chf §head h1 small { font-size: 12.5px; font-weight: 600; color: rgba(255,255,255,.6); margin-inline-start: 8px; }
#chf §ic { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.09); cursor: pointer; font-size: 17px; flex: none; transition: background .15s, transform .15s; border: 0; color: #fff; padding: 0; font-family: inherit; }
#chf §ic:hover { background: rgba(255,255,255,.2); transform: scale(1.06); }
#chf §find { margin: 0 18px 12px; flex: none; }
#chf §find input { width: 100%; height: 40px; border-radius: 20px; border: 1px solid rgba(255,255,255,.12); background: rgba(0,0,0,.24); color: #fff; padding: 0 18px; font: 500 14px/1 "Motiva Sans", "Segoe UI", sans-serif; outline: none; direction: ${$t.dir}; transition: border-color .15s, box-shadow .15s; }
#chf §find input:focus { border-color: #fff; box-shadow: 0 0 18px rgba(var(--g), .35); }
#chf §find input::placeholder { color: rgba(255,255,255,.5); font-style: normal; }
#chf §mine { width: 40px; height: 40px; cursor: pointer; flex: none; transition: transform .15s; } #chf §mine:hover { transform: scale(1.06); } #chf §mine i { width: 13px; height: 13px; border-width: 2px; }
#chf §mine[data-s="online"] i { background: #4da3ff; } #chf §mine[data-s="game"] i { background: #59d98c; } #chf §mine[data-s="away"] i { background: #f2b84b; }
#chf §list { flex: 1; min-height: 0; overflow: hidden auto; padding: 4px 18px 22px; }
#chf §list::-webkit-scrollbar { width: 8px; } #chf §list::-webkit-scrollbar-thumb { background: rgba(255,255,255,.18); border-radius: 8px; } #chf §list::-webkit-scrollbar-track { background: transparent; }
#chf §sec { font-size: 12.5px; font-weight: 700; color: rgba(255,255,255,.58); margin: 18px 4px 9px; display: flex; gap: 7px; }
#chf §sec:first-child { margin-top: 4px; }
#chf §sec b { color: #fff; }
/* my game */
#chf §me { position: relative; border-radius: 20px; overflow: hidden; min-height: 92px; padding: 16px 18px; display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); }
#chf §art { position: absolute; inset: 0 ${$t.en ? '0 0 auto' : 'auto 0 0'}; width: 70%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .5s; -webkit-mask-image: linear-gradient(${$t.en ? 270 : 90}deg, #000 20%, transparent); mask-image: linear-gradient(${$t.en ? 270 : 90}deg, #000 20%, transparent); pointer-events: none; }
#chf §art§on { opacity: .42; }
#chf §me §tx { position: relative; flex: 1; min-width: 0; }
#chf §me §tx span { font-size: 12px; font-weight: 600; color: rgba(255,255,255,.7); }
#chf §me §tx strong { display: block; font-size: 18px; font-weight: 700; margin-top: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* a person */
#chf §c { position: relative; border-radius: 18px; margin-bottom: 9px; background: rgba(255,255,255,.055); overflow: hidden; outline: none; transition: background .16s, transform .16s, box-shadow .16s; cursor: pointer; }
#chf §c:hover, #chf §c:focus-visible, #chf §c§open { background: rgba(255,255,255,.115); }
#chf §c:hover, #chf §c:focus-visible { box-shadow: inset 0 0 0 2px rgba(255,255,255,.92), 0 6px 26px rgba(var(--g), .16); }
#chf §c§go { background: rgba(255,255,255,.09); }
#chf §row { position: relative; display: flex; align-items: center; gap: 13px; padding: 11px 13px; min-height: 74px; }
#chf §av { position: relative; width: 52px; height: 52px; flex: none; }
#chf §av img { width: 100%; height: 100%; border-radius: 50%; display: block; object-fit: cover; box-shadow: 0 0 0 2px rgba(255,255,255,.14); }
#chf §av i { position: absolute; right: -1px; bottom: -1px; width: 16px; height: 16px; border-radius: 50%; border: 3px solid rgb(var(--b)); background: #7d828a; }
#chf [data-s="online"] §av i { background: #4da3ff; } #chf [data-s="game"] §av i { background: #59d98c; } #chf [data-s="away"] §av i { background: #f2b84b; }
#chf §c[data-s="off"] §av img { filter: grayscale(.75) brightness(.72); }
#chf §c[data-s="off"] §nm { color: rgba(255,255,255,.72); }
#chf §tx2 { flex: 1; min-width: 0; }
#chf §nm { font-size: 16px; font-weight: 700; line-height: 1.3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: ${$t.en ? 'left' : 'right'}; }
#chf §st { font-size: 12.5px; color: rgba(255,255,255,.62); line-height: 1.4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: ${$t.en ? 'left' : 'right'}; }
#chf §c[data-s="game"] §st { color: #b9f0cf; }
#chf §bts { display: flex; gap: 7px; flex: none; }
#chf button§b { border: 0; font: 700 13px/1 "Motiva Sans", "Segoe UI", sans-serif; height: 36px; padding: 0 16px; border-radius: 18px; background: rgba(255,255,255,.14); color: #fff; cursor: pointer; white-space: nowrap; transition: background .15s, transform .15s, box-shadow .15s; position: relative; }
#chf button§b:hover, #chf button§b:focus-visible { background: rgba(255,255,255,.27); transform: translateY(-1px); outline: none; }
#chf button§b§w { background: #fff; color: #111318; }
#chf button§b§w:hover, #chf button§b§w:focus-visible { background: #fff; box-shadow: 0 0 0 3px rgba(255,255,255,.28), 0 0 22px rgba(var(--g), .6); }
#chf button§b§j { animation: chf-ring 2.4s ease-in-out infinite; }
#chf §row button§b:not(§w), #chf §inv button§b:not(§w) { background: rgba(22,24,28,.72); box-shadow: inset 0 0 0 1px rgba(255,255,255,.24); }
#chf §row button§b:not(§w):hover, #chf §inv button§b:not(§w):hover { background: rgba(60,64,72,.95); }
#chf button§b§ok { background: rgba(255,255,255,.08); color: rgba(255,255,255,.75); pointer-events: none; }
#chf button§b§wait { opacity: .6; pointer-events: none; }
#chf §more { position: relative; display: none; flex-wrap: wrap; gap: 7px; padding: 2px 13px 13px; }
#chf §c§open §more { display: flex; animation: chf-in .22s ease-out; }
#chf §more button§b { flex: 1 1 auto; }
/* an invite that is waiting */
#chf §inv { position: relative; border-radius: 20px; overflow: hidden; margin-bottom: 10px; padding: 14px; background: linear-gradient(120deg, rgba(255,255,255,.17), rgba(255,255,255,.06)); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.5), 0 8px 30px rgba(var(--g), .2); animation: chf-pop .45s cubic-bezier(.2, 1.3, .4, 1); }
#chf §inv §row { padding: 0 0 12px; min-height: 0; }
#chf §inv §st { color: rgba(255,255,255,.85); white-space: normal; }
#chf §inv §bts { position: relative; } #chf §inv §bts §b { flex: 1; height: 40px; border-radius: 20px; font-size: 14px; }
/* choosing several friends */
#chf §tick { width: 26px; height: 26px; border-radius: 50%; flex: none; box-shadow: inset 0 0 0 2px rgba(255,255,255,.45); display: grid; place-items: center; font-size: 14px; font-weight: 800; color: transparent; transition: all .15s; }
#chf §c§on { background: rgba(255,255,255,.16); } #chf §c§on §tick { background: #fff; color: #111318; box-shadow: none; }
#chf §foot { flex: none; padding: 12px 18px 16px; display: flex; gap: 9px; background: linear-gradient(180deg, transparent, rgba(0,0,0,.35)); }
#chf §foot §b { height: 46px; border-radius: 23px; font-size: 15px; flex: 1; } #chf §foot §b§x { flex: 0 0 96px; }
/* choosing a game */
#chf §games { display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 10px; }
#chf §gm { position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 460/215; background: rgba(255,255,255,.08); cursor: pointer; display: grid; place-items: center; font-size: 12px; font-weight: 700; text-align: center; padding: 6px; transition: transform .15s, box-shadow .15s; }
#chf §gm img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
#chf §gm:hover { transform: scale(1.04); box-shadow: 0 0 0 3px #fff, 0 0 24px rgba(var(--g), .5); }
#chf §none { text-align: center; padding: 34px 14px; color: rgba(255,255,255,.55); font-size: 14px; line-height: 1.7; }
#chf §say { position: absolute; left: 18px; right: 18px; bottom: 18px; z-index: 5; border-radius: 16px; background: #fff; color: #111318; font-size: 13.5px; font-weight: 700; padding: 13px 17px; display: flex; align-items: center; gap: 10px; box-shadow: 0 14px 40px rgba(0,0,0,.5); animation: chf-pop .35s cubic-bezier(.2, 1.3, .4, 1); }
#chf:has(§foot:not([style*="none"])) §say { bottom: 96px; } #chf §say§bad { background: #ffd9d4; } #chf §say span { flex: 1; } #chf §say button§b { background: #111318; color: #fff; height: 32px; flex: none; }
#chf§first §c, #chf§first §me { animation: chf-in .4s cubic-bezier(.2, .8, .2, 1) backwards; animation-delay: calc(min(var(--i, 0), 12) * 32ms); }
#chf§nar §head { padding: 0 12px 10px; } #chf§nar §head h1 { font-size: 20px; overflow: hidden; text-overflow: ellipsis; } #chf§nar §head h1 small { display: none; } #chf§nar §find { margin: 0 12px 10px; } #chf§nar §list { padding: 2px 12px 16px; }
#chf§nar §row { flex-wrap: wrap; gap: 10px; } #chf§nar §row §bts { flex: 1 1 100%; } #chf§nar §row §bts §b { flex: 1; } #chf§nar §av { width: 44px; height: 44px; } #chf§nar §me { flex-wrap: wrap; }
@keyframes chf-in { from { opacity: 0; transform: translateY(12px); } }
@keyframes chf-pop { from { opacity: 0; transform: scale(.94) translateY(10px); } }
@keyframes chf-ring { 0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,.4); } 50% { box-shadow: 0 0 0 6px rgba(255,255,255,0); } }
/* Steam's window buttons stay on top; its own list stays underneath, for the friend menu */
.friendsListContainer:has(> #chf) { position: relative; }
.friendsListContainer:has(> #chf:not(§away)) :is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-) { z-index: 60 !important; height: 34px !important; background: transparent !important; }
.friendsListContainer:has(> #chf:not(§away)) .title-area-highlight,
.friendsListContainer:has(> #chf:not(§away)) > .friendlist > :not(.friendListHeaderContainer),
.friendsListContainer:has(> #chf:not(§away)) .friendListHeaderContainer > :not(:is(.TitleBar,.oLRWSnXHl10-,.LI4smeXdjg4-)) { visibility: hidden !important; }
.friendsListContainer:has(> #chf:not(§away)) .currentUserContainer * { visibility: hidden !important; }
#chf§away { inset: auto 0 0 0; height: 46px; background: rgba(12, 13, 16, .94); } #chf§away > * { display: none; }
#chf §back { display: none; } #chf§away §back { display: flex; align-items: center; justify-content: center; height: 46px; font-size: 14px; font-weight: 700; cursor: pointer; } #chf§away §back:hover { background: rgba(255,255,255,.12); }
@media (prefers-reduced-motion: reduce) { #chf *, #chf { animation: none !important; } }
`.replace(/§/g, '.');

    function themeInto(node) {
        try {
            const cs = getComputedStyle(document.getElementById('ch-root') || document.documentElement);
            ['--ch-glow', '--chx-base', '--chx-deep'].forEach(v => { const x = cs.getPropertyValue(v).trim(); if (x) node.style.setProperty(v, x); });
        } catch (e) { /* the greys in the styles */ }
    }
    const stateOf = f => { const p = f.persona; return !p.is_online ? 'off' : p.is_ingame ? 'game' : p.is_awayOrSnooze ? 'away' : 'online'; };
    function lastSeen(at) {
        if (!at) return $t('غير متصل');
        const m = Math.floor((Date.now() / 1000 - at) / 60), d = Math.floor(m / 1440);
        if (m < 1) return $t('كان هنا قبل لحظات');
        return $t('آخر ظهور {0}', $t.ago(m < 60 ? $t.n(m, 'min') : m < 1440 ? $t.n(Math.floor(m / 60), 'hour') : d < 60 ? $t.n(d, 'day') : d < 730 ? $t.n(Math.floor(d / 30.4), 'month') : $t.n(Math.floor(d / 365), 'year')));
    }
    function lineOf(f, s) {
        const p = f.persona;
        if (s === 'game') { const rich = f.current_game_rich_presence; return p.GetCurrentGameName() + (rich ? ' · ' + rich : ''); }
        if (s === 'off') return lastSeen(Number(p.last_seen_online) || 0);
        return s === 'away' ? $t('بعيد عن الجهاز') : Number(p.m_ePersonaState) === 2 ? $t('مشغول') : $t('متصل الحين');
    }
    function people(q) {
        const rank = { game: 0, online: 1, away: 2, off: 3 };
        const list = Array.from(FS().all_friends).filter(f => f.is_friend).map(f => ({ f, s: stateOf(f), j: canJoin(f) }));
        const k = q.trim().toLowerCase();
        return list.filter(x => !k || (x.f.display_name + ' ' + (x.f.secondary_display_name || '') + ' ' + (x.s === 'game' ? x.f.persona.GetCurrentGameName() : '')).toLowerCase().includes(k))
            .sort((a, b) => rank[a.s] - rank[b.s] || (b.j - a.j) || (a.s === 'off' ? (b.f.persona.last_seen_online || 0) - (a.f.persona.last_seen_online || 0) : 0) || a.f.display_name.localeCompare(b.f.display_name));
    }
    function recentGames() {
        try {
            return Array.from(O().appStore.allApps).filter(a => a.app_type === 1 && a.rt_last_time_played && Number(a.appid) < 0x7fffffff)
                .sort((a, b) => b.rt_last_time_played - a.rt_last_time_played).slice(0, 12).map(a => ({ id: a.appid, name: a.display_name }));
        } catch (e) { return []; }
    }

    class Panel {
        constructor(p, pid) {
            this.p = p; this.pid = pid; this.w = p.window; this.d = p.window.document;
            this.q = ''; this.openId = 0; this.pick = null; this.game = null; this.sig = '';
            this.later = (fn, ms) => { try { return this.w.setTimeout(fn, ms); } catch (e) { return setTimeout(fn, ms); } };
        }
        get ctx() { return this.p.browser_info || { m_unPID: this.pid, m_nBrowserID: -1 }; }
        mount(box) {
            const d = this.d;
            d.querySelectorAll('#chf, #chf-style').forEach(n => n.remove());
            const st = el(d, 'style'); st.id = 'chf-style'; st.textContent = CSS; d.head.appendChild(st);
            const r = this.r = el(d, 'div', 'first'); r.id = 'chf';
            themeInto(r);
            r.appendChild(el(d, 'div', 'bar'));
            const inn = this.inn = el(d, 'div', 'in');
            this.zoom(room(this));
            const head = el(d, 'div', 'head');
            this.h1 = el(d, 'h1', null, $t('الأصدقاء'));
            const btn = (t, title, fn) => { const b = el(d, 'button', 'ic', t); b.title = title; b.onclick = fn; return b; };
            // my own picture: Steam's own status menu (online, invisible, my name…)
            this.mine = el(d, 'div', 'av mine'); this.mine.title = $t('حالتي');
            this.mine.onclick = () => { const b = d.querySelector('.currentUserContainer .ContextMenuButton') || d.querySelector('.currentUserContainer .labelHolder'); if (b) b.click(); };
            head.append(this.mine, this.h1,
                btn('＋', $t('أضف صديق'), () => { try { O().g_FriendsUIApp.OpenURLInBrowser(FS().self.GetCommunityProfileURL().replace(/\/$/, '') + '/friends/add', this.ctx); } catch (e) { /* no page */ } }),
                btn('☰', $t('قائمة ستيم والمجموعات'), () => r.classList.add('away')));
            const find = el(d, 'div', 'find'), inp = this.inp = el(d, 'input');
            inp.placeholder = $t('دوّر على صديق أو لعبة');
            inp.oninput = () => { this.q = inp.value; this.draw(true); };
            find.appendChild(inp);
            this.list = el(d, 'div', 'list');
            this.foot = el(d, 'div', 'foot'); this.foot.style.display = 'none';
            inn.append(head, find, this.list, this.foot);
            const back = el(d, 'div', 'back', $t('🎮 رجوع لقائمة الثيم'));
            back.onclick = () => r.classList.remove('away');
            r.append(inn, back);
            // typing here must not reach Steam's own search in the same window
            ['keydown', 'keyup', 'keypress'].forEach(t => r.addEventListener(t, e => { if (t === 'keydown') this.key(e); e.stopPropagation(); }));
            box.appendChild(r);
            this.box = box;
            this.draw(true);
            this.later(() => r.classList.remove('first'), 1200);
            try { this.w.clearInterval(this.w.__chfTimer); } catch (e) { /* none */ }
            this.w.__chfTimer = this.w.setInterval(() => {
                if (!r.isConnected) { const b = this.d.querySelector('.friendsListContainer'); if (b) b.appendChild(r); return; }
                this.draw();
                this.look();
            }, 1000);
            // you (or Steam) changed its size: once it has settled, is it still inside?
            let t = 0;
            this.sized = () => { this.wide(); try { this.w.clearTimeout(t); } catch (e) { /* closed */ } t = this.later(() => place(this, 'sized'), 900); };
            this.w.addEventListener('resize', this.sized);
            // Shift+Tab: in its place from the first moment
            this.seen = () => { if (d.hidden) this.hid = true; else this.look(); };
            d.addEventListener('visibilitychange', this.seen);
        }
        // how large everything in it is drawn: your choice, less where there is little room, more in a 4K game
        zoom(r) {
            // in Steam's units, so it comes out equally large on the screen whatever scale this window was left at
            const own = parseFloat(settings().friendsSize) || 1, k = r.k || 1, h = r.h / k, w = r.w / k;
            this.z = Math.round(own * clamp(Math.min(h / 820, w / 1120), .4, 1) * (this.pid && h > 1700 ? 1.4 : 1) * k * 1000) / 1000;
            if (this.inn && this.inn.style.zoom !== String(this.z)) this.inn.style.zoom = this.z;
            this.wide();
            return this.z;
        }
        wide() { try { this.r.classList.toggle('nar', (this.r.clientWidth || this.w.innerWidth) / (this.z || 1) < 360); } catch (e) { /* not drawn yet */ } }
        // once a second: did the game's screen or Windows' scale change, or was the list opened again?
        look() {
            if (this.d.hidden) { this.hid = true; return; }
            this.wide();
            const r = room(this), sig = [Math.round(r.w), Math.round(r.h), this.w.devicePixelRatio, docked(this)].join();
            if (sig !== this.sig2) { this.sig2 = sig; this.hid = false; place(this, 'new'); } else if (this.hid) { this.hid = false; place(this, 'shown'); }
        }
        remove() {
            try { this.w.clearInterval(this.w.__chfTimer); this.w.removeEventListener('resize', this.sized); this.d.removeEventListener('visibilitychange', this.seen); } catch (e) { /* closed */ }
            try { this.d.querySelectorAll('#chf, #chf-style').forEach(n => n.remove()); } catch (e) { /* closed */ }
        }
        key(e) {
            const cards = Array.from(this.list.getElementsByClassName('c')), a = this.d.activeElement, i = cards.indexOf(a);
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                const n = cards[i < 0 ? 0 : Math.max(0, Math.min(cards.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))];
                if (n) { n.focus(); n.scrollIntoView({ block: 'nearest' }); e.preventDefault(); }
            } else if (e.key === 'Enter' && i >= 0) { a.click(); e.preventDefault(); }
            else if (e.key === 'Escape' && (this.pick || this.q)) { this.endPick(); this.q = this.inp.value = ''; this.draw(true); e.preventDefault(); }
        }
        say(r) {
            const d = this.d;
            Array.from(this.r.getElementsByClassName('say')).forEach(n => n.remove());
            if (!r || !r.text) return;
            const s = el(d, 'div', 'say' + (r.ok ? '' : ' bad')); s.appendChild(el(d, 'span', null, r.text));
            if (r.unsure && r.f) {
                const b = el(d, 'button', 'b', $t('أرسلها كرسالة'));
                b.onclick = async () => { s.remove(); const m = await say(r.f, inviteText(r.game)); this.say(m.ok ? { ok: true, text: $t('انرسلت له رسالة ✓') } : m); };
                s.appendChild(b);
            }
            this.r.appendChild(s);
            this.later(() => s.remove(), r.unsure ? 9000 : 3800);
        }
        // run something from a button: the button waits, then we say what happened
        async run(b, fn, f) {
            if (b) b.classList.add('wait');
            let r;
            try { r = await fn(); } catch (e) { r = { ok: false, text: $t('ما زبطت، جرّب مرة ثانية') }; }
            if (b) b.classList.remove('wait');
            if (r && f) r.f = f;
            this.say(r);
            this.draw(true);
            return r;
        }
        btn(text, cls, fn) { const b = el(this.d, 'button', 'b ' + (cls || ''), text); b.onclick = e => { e.stopPropagation(); fn(b); }; return b; }
        startPick(game) { this.pick = new Set(); this.game = game; this.openId = 0; this.draw(true); this.list.scrollTop = 0; }
        endPick() { this.pick = null; this.game = null; this.choosing = false; }
        async sendPicked(b) {
            const ids = Array.from(this.pick), g = this.game;
            b.classList.add('wait');
            let ok = 0, last = null;
            for (const id of ids) {
                const f = FS().GetPlayerIfCached(id);
                if (!f) continue;
                try { last = await invite(f, g, this.later); if (last.ok) ok++; } catch (e) { /* count it as not sent */ }
            }
            this.endPick();
            this.draw(true);
            this.say(ids.length === 1 && last ? last : { ok: ok === ids.length, text: ok === ids.length ? $t('انرسلت الدعوة لـ {0} ✓', $t.n(ok, 'friend')) : $t('انرسلت لـ {0} من {1}', ok, ids.length) });
        }
        // Steam's own menu for this friend. Steam opens it from a row of its list underneath; when this
        // friend has no row there (a closed group), another row opens it for them.
        steamMenu(f, e) {
            let any = null, own = null;
            for (const n of this.d.querySelectorAll('.friendlist .labelHolder')) {
                const k = Object.keys(n).find(x => x.startsWith('__reactFiber$'));
                for (let q = n[k], i = 0; q && i < 16; q = q.return, i++) {
                    const c = q.stateNode;
                    if (!c || !c.OnShowContextMenu || !c.props || !c.props.friend) continue;
                    any = any || { n, c };
                    if (c.props.friend.accountid === f.accountid) own = { n, c };
                    break;
                }
                if (own) break;
            }
            const r = own || any;
            if (!r) return false;
            if (!O().__chFriendMenu) { again = () => this.steamMenu(f, e); againAt = Date.now(); }
            const props = r.c.props;
            try {
                if (!own) r.c.props = Object.assign({}, props, { friend: f });
                r.n.dispatchEvent(new this.w.MouseEvent('contextmenu', { bubbles: true, cancelable: true, view: this.w, clientX: e.clientX, clientY: e.clientY, screenX: e.screenX, screenY: e.screenY, button: 2 }));
            } finally { r.c.props = props; }
            return true;
        }
        draw(force) {
            if (!this.r || (!force && this.r.classList.contains('away'))) return;
            let ppl, inv, me;
            try { ppl = people(this.q); inv = waiting(); me = myGame(); } catch (e) { return; }
            const sig = JSON.stringify([stateOf(FS().self), FS().self.persona.avatar_url_medium, ppl.map(x => [x.f.accountid, x.f.display_name, x.s, x.j, lineOf(x.f, x.s), x.f.persona.avatar_url_medium, justSent(x.f, 'i'), justSent(x.f, 'a')]), inv.map(x => [x.f.accountid, x.rt]), me, this.openId, this.pick && Array.from(this.pick), this.q, this.choosing]);
            if (sig === this.sig) return;
            this.sig = sig;
            const d = this.d, top = this.list.scrollTop, foc = d.activeElement && d.activeElement.dataset && d.activeElement.dataset.id;
            const on = ppl.filter(x => x.s !== 'off').length;
            const self = FS().self, pic = self.persona.avatar_url_medium;
            this.mine.dataset.s = stateOf(self);
            if (this.minePic !== pic) { this.minePic = pic; this.mine.replaceChildren(picture(d, '', [pic]), el(d, 'i')); }
            this.h1.textContent = this.choosing ? $t('اختر اللعبة') : this.pick ? $t('مين تدعي؟') : $t('الأصدقاء');
            if (!this.pick && !this.choosing) this.h1.appendChild(el(d, 'small', null, on ? on + $t(' متصل') : $t('ما فيه أحد متصل')));
            const out = [];
            if (this.choosing) out.push(this.gamesGrid());
            else {
                if (!this.pick && inv.length) { out.push(el(d, 'div', 'sec', $t('دعوات'))); inv.forEach(x => out.push(this.inviteCard(x))); }
                if (!this.q || this.pick) out.push(this.meCard(me));
                [['game', $t('في لعبة')], ['online', $t('متصلين')], ['away', $t('بعيدين')], ['off', $t('غير متصلين')]].forEach(([s, label]) => {
                    const l = ppl.filter(x => x.s === s);
                    if (!l.length) return;
                    const h = el(d, 'div', 'sec', label); h.appendChild(el(d, 'b', null, String(l.length))); out.push(h);
                    l.forEach(x => out.push(this.card(x, me)));
                });
                if (!ppl.length) out.push(el(d, 'div', 'none', this.q ? $t('ما لقيت أحد بهالاسم') : $t('قائمة أصدقائك فاضية')));
            }
            out.forEach((n, i) => { if (n) n.style.setProperty('--i', i); });
            this.list.replaceChildren(...out.filter(Boolean));
            this.list.scrollTop = top;
            if (foc) { const n = this.list.querySelector('[data-id="' + foc + '"]'); if (n) n.focus({ preventScroll: true }); }
            this.foot.style.display = this.pick || this.choosing ? '' : 'none';
            if (this.pick || this.choosing) {
                const go = this.pick ? this.btn(this.pick.size ? $t('أرسل الدعوة (') + this.pick.size + ')' : $t('اختر أخوياك'), this.pick.size ? 'w' : 'ok', b => this.sendPicked(b)) : null;
                this.foot.replaceChildren(...[go, this.btn($t('رجوع'), 'x', () => { this.endPick(); this.draw(true); })].filter(Boolean));
            }
        }
        gamesGrid() {
            const d = this.d, g = el(d, 'div', 'games');
            recentGames().forEach(x => {
                const t = el(d, 'div', 'gm'); t.appendChild(el(d, 'span', null, x.name)); t.title = x.name;
                t.appendChild(picture(d, '', gameArt(x.id).slice(0, 3)));
                t.onclick = () => { this.choosing = false; this.startPick(x); };
                g.appendChild(t);
            });
            return g.children.length ? g : el(d, 'div', 'none', $t('ما لعبت شي للحين'));
        }
        meCard(me) {
            const d = this.d, g = this.pick ? this.game : me, c = el(d, 'div', 'me');
            if (g && g.id) c.appendChild(picture(d, 'art', gameArt(g.id)));
            const t = el(d, 'div', 'tx');
            t.append(el(d, 'span', null, this.pick ? $t('الدعوة على') : g ? $t('تلعب الحين') : $t('ما تلعب شي الحين')), el(d, 'strong', null, g ? g.name : $t('اختر لعبة')));
            t.lastChild.dir = 'auto'; t.lastChild.style.textAlign = $t.en ? 'left' : 'right';
            c.appendChild(t);
            if (!this.pick) c.appendChild(this.btn($t('ادعُ أخوياك'), 'w', () => { if (me) this.startPick(me); else { this.choosing = true; this.draw(true); } }));
            return c;
        }
        face(f) { const d = this.d, a = el(d, 'div', 'av'); a.append(picture(d, '', [f.persona.avatar_url_full, f.persona.avatar_url_medium].filter(Boolean)), el(d, 'i')); return a; }
        names(f, line) {
            const d = this.d, t = el(d, 'div', 'tx2'), n = el(d, 'div', 'nm', f.display_name), s = el(d, 'div', 'st', line);
            n.dir = 'auto'; s.dir = 'auto'; n.title = f.display_name; s.title = line;
            t.append(n, s);
            return t;
        }
        inviteCard(x) {
            const d = this.d, c = el(d, 'div', 'inv'), r = el(d, 'div', 'row'), b = el(d, 'div', 'bts');
            c.dataset.s = stateOf(x.f);
            if (x.id) c.appendChild(picture(d, 'art', gameArt(x.id)));
            r.append(this.face(x.f), this.names(x.f, (x.kind === 'ask' ? $t('يبي يدخل معك في ') : $t('يدعوك تلعب معه ')) + x.name));
            b.append(this.btn(x.kind === 'ask' ? $t('أرسل له دعوة') : $t('انضم للعبة'), 'w j', n => this.run(n, () => accept(x, this.pid, this.later), x.f)),
                this.btn($t('لاحقاً'), '', () => { dismiss(x); this.draw(true); }));
            c.append(r, b);
            return c;
        }
        card(x, me) {
            const d = this.d, { f, s, j } = x, c = el(d, 'div', 'c'), r = el(d, 'div', 'row');
            c.dataset.id = f.accountid; c.dataset.s = s; c.tabIndex = 0;
            if (s === 'game') { c.classList.add('go'); const g = Number(f.persona.m_unGamePlayedAppID); if (g) c.appendChild(picture(d, 'art', gameArt(g))); }
            r.append(this.face(f), this.names(f, lineOf(f, s)));
            c.appendChild(r);
            if (this.pick) {
                c.classList.toggle('on', this.pick.has(f.accountid));
                r.appendChild(el(d, 'div', 'tick', '✓'));
                c.onclick = () => { if (!this.pick.delete(f.accountid)) this.pick.add(f.accountid); this.draw(true); };
                return c;
            }
            const b = el(d, 'div', 'bts');
            if (j) b.appendChild(this.btn($t('انضم للعبة'), 'w j', n => this.run(n, () => join(f, this.pid, this.later), f)));
            else if (s === 'game') b.appendChild(justSent(f, 'a') ? this.btn($t('✓ طلبت'), 'ok', () => {}) : this.btn($t('اطلب الدخول'), '', n => this.run(n, () => ask(f), f)));
            if (me && !j) b.appendChild(justSent(f, 'i') ? this.btn($t('✓ انرسلت'), 'ok', () => {}) : this.btn($t('ادعُه'), s === 'game' ? '' : 'w', n => this.run(n, () => invite(f, me, this.later), f)));
            if (b.children.length) r.appendChild(b);
            const m = el(d, 'div', 'more');
            if (me && j) m.appendChild(this.btn($t('ادعُه'), '', n => this.run(n, () => invite(f, me, this.later), f)));
            if (!me) m.appendChild(this.btn($t('ادعُه للعبة'), '', () => { this.choosing = true; this.draw(true); }));
            m.append(this.btn($t('💬 رسالة'), '', () => chat(f, this.ctx)), this.btn($t('📞 مكالمة'), '', () => call(f, this.ctx)), this.btn($t('👤 ملفه'), '', () => profile(f, this.ctx)));
            const dots = this.btn($t('⋯ المزيد'), '', () => {});
            dots.onclick = e => { e.stopPropagation(); if (!this.steamMenu(f, e)) this.say({ ok: false, text: $t('افتح قائمة ستيم ☰ لباقي الخيارات') }); };
            m.appendChild(dots);
            c.appendChild(m);
            if (this.openId === f.accountid) c.classList.add('open');
            c.onclick = () => {
                this.openId = this.openId === f.accountid ? 0 : f.accountid;
                Array.from(this.list.getElementsByClassName('c open')).forEach(n => n.classList.remove('open'));
                if (this.openId) { c.classList.add('open'); this.later(() => c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); }
                this.sig = '';
            };
            c.ondblclick = () => chat(f, this.ctx);
            c.oncontextmenu = e => { if (this.steamMenu(f, e)) e.preventDefault(); };
            return c;
        }
    }
    const drawAll = () => wins.forEach(x => { try { x.draw(true); } catch (e) { /* closed */ } });

    // ---------- its size and place ----------
    // Steam opens this list very small (300 wide), in the middle, and remembers a size for the desktop and for each
    // game resolution. Once per place it gets a comfortable size, and after that your own size stays, as long as it
    // fits: a list larger than the screen, or cut off by its edge, comes back in. Everything here is in the window's
    // own pixels, so Windows' display scale doesn't matter.
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const docked = pn => { try { return !!O().g_FriendsUIApp.UIStore.BIsFriendsListSingleWindow(pn.ctx); } catch (e) { return false; } };
    // the room there is: the part of the game's screen you can see, or the desktop without the taskbar
    function room(pn) {
        const w = pn.w, s = w.screen, d = w.devicePixelRatio || 1;
        if (!pn.pid) return { l: s.availLeft || 0, t: s.availTop || 0, w: s.availWidth, h: s.availHeight, s: d };
        let g = null;
        try { g = window.__chRoom.real(pn.pid); } catch (e) { /* the window's own idea of the screen will do */ }
        const W = g ? g.w / d : s.availWidth, H = g ? g.h / d : s.availHeight;
        // (its "screen" can be from before the scale changed: only good for a window at the scale that counts)
        const own = !g || Math.abs(g.k / d - 1) < .02;
        return { l: 0, t: 0, w: own && s.width >= 320 ? Math.min(W, s.width) : W, h: own && s.height >= 200 ? Math.min(H, s.height) : H, k: g ? g.k / d : 1, s: g ? g.s : d };
    }
    // why: 'new' (it opened, or the screen changed), 'shown' (Shift+Tab again), 'sized', 'reset' (from the settings)
    function place(pn, why) {
        try {
            const w = pn.w, SW = w.SteamClient.Window, r = room(pn), cw = w.innerWidth, ch = w.innerHeight, x = w.screenX, y = w.screenY;
            if (!(r.w > 200 && r.h > 150 && cw > 50 && ch > 50)) return;
            const z = pn.zoom(r), d = w.devicePixelRatio || 1, one = docked(pn), T = why === 'new' ? 1 : 10;     // later on, a few pixels over the edge are fine
            const key = (pn.pid ? 'game ' + Math.round(r.w) + 'x' + Math.round(r.h) : 'desk') + (Math.abs(d - 1) > .02 ? '@' + Math.round(d * 100) / 100 : '');
            const done = load('consoleHome.frFit');
            const fresh = !one && (why === 'reset' || (!done[key] && (cw < 374 * z || !!done.again)));
            const large = cw > r.w * (one || !pn.pid ? 1 : .8) + T || ch > r.h + T;
            const see = Math.max(0, Math.min(x + cw, r.l + r.w) - Math.max(x, r.l)) * Math.max(0, Math.min(y + ch, r.t + r.h) - Math.max(y, r.t)) / (cw * ch);
            const cut = !!pn.pid && see < (why === 'new' ? .97 : .5);
            const cosy = [Math.min(480 / 1.15 * z, r.w * .5), Math.min(860 / 1.15 * z, r.h * (pn.pid ? .71 : .82))].map(Math.round);
            // the screen changed: a size it got from here follows it, a size you gave it stays. And smaller than
            // Steam itself allows can only come from a smaller screen
            const ours = why === 'new' && !one && !!pn.fit && Math.abs(cw - pn.fit[0]) < 4 && Math.abs(ch - pn.fit[1]) < 4;
            const tiny = !!pn.pid && why === 'new' && !one && (cw < 224 || ch < 398) && (cosy[0] > cw * 1.1 || cosy[1] > ch * 1.1);
            const again = tiny || (ours && (Math.abs(cosy[0] - cw) > cw * .06 || Math.abs(cosy[1] - ch) > ch * .06));
            if (!fresh && !large && !cut && !again) return;
            const now = Date.now();
            if (!pn.moved || now - pn.moved.at > 60000) pn.moved = { at: now, n: 0 };
            if (++pn.moved.n > 8) return;                                                    // never fight with Steam over it
            let W = cw, H = ch;
            if (one) { W = Math.min(cw, r.w * .98); H = Math.min(ch, r.h * .96); }
            else if (fresh || large || again) pn.fit = [W, H] = cosy;
            W = Math.round(W); H = Math.round(H);
            // in a game: in the middle, clear of the buttons at the bottom. Otherwise its own middle stays where it was
            const mid = !!pn.pid && (fresh || large || again), X = mid ? (r.w - W) / 2 : x + (cw - W) / 2, Y = mid ? Math.max((r.h * .83 - H) / 2, r.h * .1) : y + (ch - H) / 2;
            const nx = Math.round(clamp(X, r.l, Math.max(r.l, r.l + r.w - W))), ny = Math.round(clamp(Y, r.t, Math.max(r.t, r.t + r.h - H)));
            if ((H < 400 || W < 226) && SW.SetMinSize) SW.SetMinSize(Math.min(180, W), Math.min(200, H));
            if (W !== cw || H !== ch) { if (window.__chRoom) window.__chRoom.size(w, W, H, r.s); else SW.ResizeTo(W, H, d); }
            if (nx !== x || ny !== y) SW.MoveTo(nx, ny, d);
            if (fresh) { done[key] = 1; save('consoleHome.frFit', done); }
            if (pn.pid && window.__chRoom) window.__chRoom.note(pn.pid, { list: [x, y, cw, ch, d, z], to: [nx, ny, W, H, why, fresh ? 'fresh' : large ? 'large' : again ? 'again' : 'cut'] });
        } catch (e) { /* Steam's size */ }
    }
    // from the settings: every list gets its comfortable size back, the open ones now, the others when they open
    function resetPlaces() {
        save('consoleHome.frFit', { again: 1 });
        wins.forEach(pn => place(pn, 'reset'));
    }
    function takeList(p) {
        const m = /^friendslist(?:_uid(\d+))?$/.exec(p.GetName ? p.GetName() : '');
        if (!m || !settings().friendsPs5) return;
        const pid = Number(m[1]) || 0;
        let n = 0;
        const go = () => {
            let w, box;
            try { w = p.window; box = w && w.document && w.document.querySelector('.friendsListContainer'); } catch (e) { return; }
            if (!box) { if (++n < 200) { try { (w || window).setTimeout(go, 60); } catch (e) { setTimeout(go, 60); } } return; }
            const old = wins.get(p); if (old) old.remove();
            const pn = new Panel(p, pid);
            wins.set(p, pn);
            pn.mount(box);
            pn.look();
        };
        go();
    }

    // ---------- Steam's own friend menu: always offer Invite, and ask to join ----------
    // The menu is one of Steam's components; we add our rows to what it draws, made from its own rows.
    function patchMenu(inst) {
        const proto = Object.getPrototypeOf(inst), o = O();
        if (o.__chFriendMenu && o.__chFriendMenu.proto === proto) return false;
        const orig = proto.render, real = o.Object;
        const add = (self, tree) => { try { return menuRows(self, tree); } catch (e) { return tree; } };
        proto.render = function () {
            const self = this;
            if (Object.prototype.hasOwnProperty.call(self, 'render')) return add(self, orig.apply(self, arguments));
            // On its first drawing Steam gives each menu a fixed drawing function of its own: ours goes around it
            const define = real.defineProperty;
            real.defineProperty = function (t, k, x) {
                if (t === self && k === 'render' && x && typeof x.value === 'function') {
                    const fast = x.value, mine = function () { return add(self, fast.apply(self, arguments)); };
                    return define.call(real, t, k, Object.assign({}, x, { value: Object.assign(mine, fast) }));
                }
                return define.apply(real, arguments);
            };
            let tree;
            try { tree = orig.apply(self, arguments); } finally { real.defineProperty = define; }
            return add(self, tree);
        };
        o.__chFriendMenu = { proto, undo: () => { proto.render = orig; } };
        return true;
    }
    function menuRows(self, tree) {
        const f = self.props && self.props.friend;
        if (!f || !f.is_friend || !tree || !tree.props) return tree;
        const keys = new Set(); let row = null;
        const walk = (x, n) => {
            if (!x || n > 9) return;
            if (Array.isArray(x)) { x.forEach(y => walk(y, n + 1)); return; }
            if (typeof x !== 'object' || !x.props) return;
            if (x.key != null) keys.add(String(x.key).replace(/^.*\$/, ''));
            if (x.key != null && /viewprofile$/.test(String(x.key))) row = x;
            walk(x.props.children, n + 1); walk(x.props.extraItems, n + 1);
        };
        walk(tree, 0);
        if (!row || keys.has('ch-invite') || keys.has('ch-ask')) return tree;
        const pid = Number(self.props.browserContext && self.props.browserContext.m_unPID) || 0;
        const later = (fn, ms) => { try { return O().setTimeout(fn, ms); } catch (e) { return setTimeout(fn, ms); } };
        const done = r => { const pn = Array.from(wins.values()).find(x => x.pid === pid); if (pn && r) { r.f = f; pn.say(r); pn.draw(true); } };
        const mk = (key, text, cls, fn) => Object.assign({}, row, { key, props: { className: cls, onSelected: () => { fn().then(done).catch(() => {}); }, children: text } });
        const rows = [], me = myGame(), p = f.persona;
        if (p.is_ingame && !canJoin(f)) rows.push(mk('ch-ask', $t.inSteam('اطلب الدخول'), '', () => ask(f)));
        if (me && !keys.has('gameinvite') && !keys.has('lobbyinvite')) rows.push(mk('ch-invite', $t.inSteam('🎮 ادعُه يلعب معك'), 'contextMenuPlayButton', () => invite(f, me, later)));
        if (!rows.length) return tree;
        const kids = tree.props.children;
        return Object.assign({}, tree, { props: Object.assign({}, tree.props, { children: [rows].concat(Array.isArray(kids) ? kids : [kids]) }) });
    }
    // the friend menu behind a drawn row; the first one we meet teaches Steam's menu our rows,
    // and is opened once more so it has them too
    let again = null, againAt = 0;
    function seeMenu(doc) {
        const it = doc.querySelector('.friendsContextMenu :is(.contextMenuItem,.O19fZ13-A5w-,._76JQCA2LSJ0-), body.ContextMenuPopupBody :is(.contextMenuItem,.O19fZ13-A5w-,._76JQCA2LSJ0-)');
        if (!it) return false;
        const k = Object.keys(it).find(x => x.startsWith('__reactFiber$'));
        for (let q = it[k], i = 0; q && i < 60; q = q.return, i++) {
            const s = q.stateNode;
            if (s && s.InviteToWatch && s.props && s.props.friend) { if (patchMenu(s) && again && Date.now() - againAt < 1500) again(); break; }
        }
        return true;
    }
    // Steam draws this menu inside the friends or chat window it was opened in…
    function watchMenus(p) {
        if (!/^(friendslist|chat_)/.test(p.GetName ? p.GetName() : '')) return;
        let n = 0;
        const go = () => {
            try {
                const w = p.window, b = w.document.getElementById('popup_target') || w.document.body;
                if (!b || !w.document.body.firstElementChild) { if (++n < 200) w.setTimeout(go, 60); return; }
                if (w.__chMenuWatch) w.__chMenuWatch.disconnect();
                w.__chMenuWatch = new w.MutationObserver(() => { if (!O().__chFriendMenu) { try { seeMenu(w.document); } catch (e) { /* Steam's menu */ } } });
                w.__chMenuWatch.observe(w.document.body, { childList: true, subtree: true });
                w.document.addEventListener('contextmenu', e => {
                    if (!e.isTrusted || O().__chFriendMenu || (e.target.closest && e.target.closest('#chf'))) return;
                    const t = e.target, at = { bubbles: true, cancelable: true, view: w, clientX: e.clientX, clientY: e.clientY, screenX: e.screenX, screenY: e.screenY, button: 2 };
                    again = () => t.dispatchEvent(new w.MouseEvent('contextmenu', at)); againAt = Date.now();
                }, true);
            } catch (e) { /* closed */ }
        };
        go();
    }
    // …or in a small window of its own
    function takeMenu(p) {
        if (!/^contextmenu_/.test(p.GetName ? p.GetName() : '')) return;
        let n = 0;
        const go = () => {
            let w;
            try { w = p.window; if (seeMenu(w.document)) return; } catch (e) { return; }
            if (++n < 25) { try { w.setTimeout(go, 20); } catch (e) { /* closed */ } }
        };
        go();
    }

    // ---------- the invite notice (used by the notice part of the theme) ----------
    // the card itself, its size and the way it opens belong to that part; this is what stands on it
    const NOTE_CSS = `
html[data-ch-note="invite"] [data-ch-p="card"] > :not(§ch-iv, §ch-n-shine) { opacity: 0 !important; }
§ch-iv { position: absolute; top: 0; bottom: 0; inset-inline-start: 0; z-index: 4; width: var(--chn-w, 100%); box-sizing: border-box; padding-inline: 14px 16px; display: flex; align-items: center; gap: 14px; pointer-events: none; font-family: "Motiva Sans", "Segoe UI", Tahoma, sans-serif; letter-spacing: 0; color: #fff; }
§ch-iv §g { position: absolute; inset-inline-end: 0; top: 0; height: 100%; width: 66%; object-fit: cover; object-position: 50% 30%; opacity: 0; transition: opacity .5s; -webkit-mask-image: linear-gradient(${$t.en ? 270 : 90}deg, #000 0%, rgba(0,0,0,.55) 45%, transparent 96%); mask-image: linear-gradient(${$t.en ? 270 : 90}deg, #000 0%, rgba(0,0,0,.55) 45%, transparent 96%); }
§ch-iv §g:is(§on, §ch-n-on) { opacity: .5; } html[data-ch-go="out"] §ch-iv §g { opacity: 0; transition-duration: .09s; }
§ch-iv §a { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; flex: none; position: relative; box-shadow: 0 0 0 2px #fff, 0 0 16px rgba(var(--ch-glow, 195, 201, 209), .55); }
§ch-iv §ch-n-text > *, §ch-iv §k > bdi { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; } §ch-iv §n, §ch-iv §m { text-align: ${$t.en ? 'left' : 'right'}; }
§ch-iv §k { display: flex; gap: 4px; font-size: 11px; font-weight: 700; line-height: 14px; color: rgba(255,255,255,.74); text-shadow: 0 1px 4px rgba(0,0,0,.55); } §ch-iv §n { font-size: 15.5px; font-weight: 800; line-height: 20px; text-shadow: 0 1px 6px rgba(0,0,0,.55); } §ch-iv §m { font-size: 12px; font-weight: 600; line-height: 17px; color: rgba(255,255,255,.9); text-shadow: 0 1px 4px rgba(0,0,0,.55); }
§ch-iv button { pointer-events: auto; position: relative; z-index: 9; flex: none; border: 0; height: 32px; padding: 0 14px; border-radius: 16px; background: #fff; color: #15171a; font-family: inherit; font-size: 12.5px; font-weight: 800; line-height: 1; cursor: pointer; }
§ch-iv button:hover { box-shadow: 0 0 0 3px rgba(255,255,255,.35); } html[data-ch-go="in"] §ch-iv button { animation: ch-n-word .3s .54s both; } html[data-ch-go="out"] §ch-iv button { animation: ch-n-gone .09s both; }
`.replace(/§/g, '.');
    // what a "friend message" notice is really about: {kind, id, name, who, face, f}, or null
    function noteInvite(n) {
        if (!n || n.eType !== 8 || !n.data || !settings().inviteSkin) return null;
        const g = k => { try { return typeof n.data[k] === 'function' ? n.data[k]() : n.data[k]; } catch (e) { return ''; } };
        const url = String(g('response_steamurl') || ''), f = friendBySid(g('steamid'));
        const base = { who: g('title') || (f && f.display_name) || '', face: (f && f.persona.avatar_url_medium) || g('icon') || '', f };
        const m = /^steam:\/\/(?:rungame|joinlobby)\/(\d+)/.exec(url) || /[?&]appid=(\d+)/.exec(url);
        if (m) return Object.assign(base, { kind: 'invite', id: Number(m[1]), name: gameName(m[1]) || $t('لعبته'), url });
        const t = readText(g('body'));
        return t ? Object.assign(base, t) : null;
    }
    // puts it on the notice's card; in a game it says which keys open Steam to answer
    function dressInvite(d, card, x, inGame, keys, art) {
        if (!d.getElementById('ch-iv-style')) { const st = el(d, 'style'); st.id = 'ch-iv-style'; st.textContent = NOTE_CSS; d.head.appendChild(st); }
        if (card.querySelector(':scope > .ch-iv')) return;
        const c = el(d, 'div', 'ch-iv'), t = el(d, 'div', 'ch-n-text'), k = el(d, 'div', 'k', x.kind === 'ask' ? $t('يبي يدخل معك في اللعبة') : $t('يدعوك تلعب معه')), n = el(d, 'div', 'n', x.who), m = el(d, 'div', keys ? 'ch-n-m' : 'm', keys ? null : x.name);
        c.dir = $t.dir;
        n.dir = 'auto';                                       // a long name is cut at its own end
        if (keys) { k.append(' ·', el(d, 'bdi', null, x.name)); m.append(keys, el(d, 'span', null, $t('للرد'))); } else m.dir = 'auto';
        t.append(k, n, m);
        if (art) art(c); else if (x.id) c.appendChild(picture(d, 'g', gameArt(x.id)));
        c.append(picture(d, 'a', [x.face].filter(Boolean)), t);
        if (!inGame && x.f) {
            const b = el(d, 'button', null, x.kind === 'ask' ? $t('ادعُه') : $t('انضم للعبة'));
            b.onclick = e => {
                e.stopPropagation(); e.preventDefault();
                const w = waiting().find(y => y.f.accountid === x.f.accountid) || { f: x.f, kind: x.kind, id: x.id, name: x.name, rt: Math.floor(Date.now() / 1000) };
                b.textContent = '✓';
                accept(w, 0, (fn, ms) => d.defaultView.setTimeout(fn, ms)).catch(() => {});
            };
            c.appendChild(b);
        }
        card.appendChild(c);
    }
    function preview(kind) {
        try {
            const o = O(), f = Array.from(FS().all_friends)[0], me = myGame() || recentGames()[0] || { id: 0, name: $t('لعبة') };
            if (!f) return false;
            o.NotificationStore.TestFriendMessage(f.persona.m_steamid, kind === 'ask' ? askText(me.name) : inviteText(me));
            // only a preview: it leaves nothing in Steam's bell list
            o.setTimeout(() => { try { const N = o.NotificationStore; N.m_rgNotificationTray.filter(g => g.eType === 8 && g.notifications.every(n => n.notificationID >= 10000 && readText(n.data.body()))).forEach(g => N.RemoveGroupFromTray(g)); } catch (e) { /* leave it */ } }, 8000);
            return true;
        } catch (e) { return false; }
    }

    // ---------- start ----------
    let hook = null, tries = 0, off = false;
    function start() {
        if (off) return;
        const o = O();
        let ok = false;
        try { ok = !!(o && o.g_PopupManager && FS() && CS() && CS().GameInviteStore); } catch (e) { /* Steam is still starting */ }
        if (!ok) { if (++tries < 240) setTimeout(start, 500); return; }
        try { if (o.__chFriendsHook) o.__chFriendsHook.Unregister(); } catch (e) { /* old one is gone */ }
        try { if (o.__chFriendMenu) { o.__chFriendMenu.undo(); o.__chFriendMenu = null; } } catch (e) { /* old one is gone */ }
        hook = o.__chFriendsHook = o.g_PopupManager.AddPopupCreatedCallback(p => { try { takeList(p); watchMenus(p); takeMenu(p); } catch (e) { /* Steam's look */ } });
        try { hookInvites(); } catch (e) { /* Steam's own invites still show */ }
        try { Array.from(o.g_PopupManager.GetPopups()).forEach(p => { takeList(p); watchMenus(p); }); } catch (e) { /* none open */ }
    }
    // the mouse showed how much of the game's screen is really there
    let onRoom = null;
    try { onRoom = window.__chRoom.on(pid => wins.forEach(pn => { if (pn.pid === pid) { pn.sig2 = ''; pn.look(); } })); } catch (e) { /* no games then */ }
    const stop = () => {
        off = true;
        if (onRoom) onRoom();
        try { hook.Unregister(); } catch (e) { /* never started */ }
        try { O().__chInviteHook(); O().__chInviteHook = null; } catch (e) { /* none */ }
        try { O().__chFriendMenu.undo(); O().__chFriendMenu = null; } catch (e) { /* none */ }
        wins.forEach(x => x.remove());
        wins.clear();
    };
    window.__chFriends = {
        stop, noteInvite, dressInvite, preview, waiting, readText, canJoin, joinUrl, inviteText, askText,
        // settings changed: draw the open lists again (or give them back to Steam)
        refresh: () => { wins.forEach(x => x.remove()); wins.clear(); try { Array.from(O().g_PopupManager.GetPopups()).forEach(takeList); } catch (e) { /* none open */ } },
        open: () => { try { O().SteamClient.URL.ExecuteSteamURL('steam://open/friends'); } catch (e) { /* ignore */ } },
        resetPlaces,
        _t: { wins, takeList, room, place, invite, ask, join, accept, heard, menuRows, inviteWay, sent },
    };
    start();
})();

// ---------- Every other Steam window in the theme's look ----------
// Chat, settings, dialogs, the in-game screen (Shift+Tab) and its tools: they get the theme's colours
// and, when this is a downloaded update, the new global.css. Steam's own blue
// turns into the theme's colours there and on Steam's pages in the main window.
(() => {
    const $t = window.__chT;
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.19.0') return;   // a downloaded update runs instead
    if (window.__chWindows && window.__chWindows.stop) { try { window.__chWindows.stop(); } catch (e) { /* old copy */ } }
    const O = () => { try { return window.opener && window.opener.SteamClient ? window.opener : null; } catch (e) { return null; } };

    // Steam's own colours → the theme's colours. Steam's style rules are changed in place, window by window,
    // by colour and not by class name, so a Steam update does not break it.
    const tone = (() => {
        const V = {
            base: 'rgb(var(--chx-base, 26, 28, 30))', deep: 'rgb(var(--chx-deep, 47, 50, 54))',
            mid: 'rgb(var(--chx-mid, 104, 111, 120))', soft: 'rgb(var(--chx-soft, 130, 139, 150))', glow: 'rgb(var(--ch-glow, 195, 201, 209))',
        };
        const COLOR = /#[0-9a-f]{3,8}\b|rgba?\([\d.,\s\/%]+\)/gi;
        const parse = c => {
            let m;
            if (c[0] === '#') {
                let h = c.slice(1);
                if (h.length < 5) h = h.replace(/./g, '$&$&');
                if (h.length !== 6 && h.length !== 8) return null;
                m = [0, 2, 4, 6].map(i => i < h.length ? parseInt(h.substr(i, 2), 16) : 255);
                m[3] /= 255;
                return m;
            }
            m = c.match(/[\d.]+%?/g);
            if (!m || m.length < 3) return null;
            const a = m[3] === undefined ? 1 : /%$/.test(m[3]) ? parseFloat(m[3]) / 100 : Number(m[3]);
            return m.slice(0, 3).map(Number).concat(a);
        };
        const top = c => Math.max(c[0], c[1], c[2]);
        const lum = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
        // 0 = not blue, else how strong the blue is (0…1)
        const blue = c => {
            const mx = top(c), d = mx - Math.min(c[0], c[1], c[2]);
            if (c[2] !== mx || d < 4) return 0;
            const h = 60 * (4 + (c[0] - c[1]) / d);
            return h < 190 || h > 245 ? 0 : d / mx;
        };
        const blend = (a, b, p) => (p = Math.round(p)) <= 0 ? a : p >= 100 ? b : 'color-mix(in srgb, ' + b + ' ' + p + '%, ' + a + ')';
        const fade = (c, a) => a >= 0.995 ? c : a <= 0 ? 'transparent' : 'color-mix(in srgb, ' + c + ' ' + Math.max(1, Math.round(a * 100)) + '%, transparent)';
        // a dark blue-grey panel → the same brightness on the theme's own scale
        const level = m => m <= 30 ? blend('#000', V.base, m / 0.3) : m <= 54 ? blend(V.base, V.deep, (m - 30) / 0.24) : blend(V.deep, V.mid, (m - 54) / 0.66);

        const swap = (kind, value, ctx) => {
            let hit = false;
            const out = value.replace(COLOR, x => {
                const c = parse(x), s = c && blue(c);
                if (!s) return x;
                const strong = s >= 0.55 && top(c) >= 126 || s >= 0.24 && top(c) >= 150 || s >= 0.35 && top(c) >= 126;
                let n = null;
                if (strong) {
                    if (kind === 'fill') n = c[3] < 0.6 ? fade(V.glow, c[3]) : fade(ctx.darkText || lum(c) > 190 ? V.glow : blend(V.deep, V.soft, 35 + 65 * Math.max(0, Math.min(1, (lum(c) - 60) / 110))), c[3]);
                    else n = fade(ctx.lightBack ? V.deep : V.glow, c[3]);
                } else if (kind !== 'text' && s >= 0.08 && top(c) <= 125) n = fade(level(top(c)), c[3]);
                if (n === null) return x;
                hit = true;
                return n;
            });
            return hit ? out : null;
        };
        const kindOf = p => {
            if (p.slice(0, 2) === '--') return /^--(color|key|virtualmenu|award|status|text)/.test(p) ? null : /background|bg|gradient/.test(p) ? 'fill' : /track|border/.test(p) ? 'line' : null;
            if (/^background/.test(p)) return 'fill';
            if (/^border|^outline|shadow$|^column-rule/.test(p)) return 'line';
            return /^(color|fill|stroke|caret-color|filter|-webkit-text-fill-color)$/.test(p) ? 'text' : null;
        };
        const parts = css => {
            const out = [];
            let d = 0, q = '', from = 0;
            for (let i = 0; i <= css.length; i++) {
                const c = css[i];
                if (q) { if (c === q) q = ''; continue; }
                if (c === '"' || c === "'") q = c;
                else if (c === '(') d++;
                else if (c === ')') d--;
                else if ((c === ';' && !d) || i === css.length) {
                    const t = css.slice(from, i), k = t.indexOf(':');
                    if (k > 0) out.push([t.slice(0, k).trim(), t.slice(k + 1).trim()]);
                    from = i + 1;
                }
            }
            return out;
        };
        // Arabic letters join: Steam's spaced-out labels would tear them apart
        const AR = !!window.__chT && window.__chT.steam === 'ar';
        const check = (st, sel) => {
            const css = st.cssText;
            const gap = AR && /letter-spacing: ?[^n0]/.test(css) ? [['letter-spacing', 'normal', st.getPropertyPriority('letter-spacing')]] : null;
            if (css.indexOf('rgb') < 0 && css.indexOf('#') < 0) return gap;
            if (/online|offline|ingame|friendStatus|personaName/i.test(sel)) return gap;       // friends keep their state colours
            const list = parts(css), first = v => { const m = v && v.match(COLOR); return m ? parse(m[0]) : null; };
            const val = p => { const x = list.find(y => y[0] === p); return x ? x[1] : ''; };
            const txt = first(val('color')), back = first(val('background-color') || val('background'));
            const ctx = { darkText: !!txt && top(txt) < 90 && txt[3] > 0.6, lightBack: !!back && lum(back) > 190 && back[3] > 0.6 };
            const hits = [];
            list.forEach(([p, v]) => {
                const kind = kindOf(p);
                if (!kind || /url\(/.test(v)) return;
                const bang = / ?!important$/.test(v), n = swap(kind, v.replace(/ ?!important$/, ''), ctx);
                if (n) hits.push([p, n, bang ? 'important' : '']);
            });
            return gap ? hits.concat(gap) : hits.length ? hits : null;
        };
        // goes through one style file and stops every 200 rules, so the first time can be spread out
        const steps = function* (rules, path, out) {
            for (let i = 0; i < rules.length; i++) {
                const r = rules[i];
                if (r.style) { const h = check(r.style, r.selectorText || ''); if (h) out.push([path.concat(i), h]); }
                if (r.cssRules && r.cssRules.length) yield* steps(r.cssRules, path.concat(i), out);
                if (i % 200 === 199) yield;
            }
        };
        const scan = sheet => { const out = [], s = steps(sheet.cssRules, [], out); while (!s.next().done); return out; };
        const known = {}, done = new WeakMap();
        const one = link => {
            const sheet = link.sheet;
            if (!sheet || done.get(link) === sheet) return 0;
            done.set(link, sheet);
            const list = known[link.href] || (known[link.href] = scan(sheet));
            list.forEach(([path, hits]) => {
                let r = sheet;
                path.forEach(i => { r = r.cssRules[i]; });
                hits.forEach(h => r.style.setProperty(h[0], h[1], h[2]));
            });
            return list.length;
        };
        const files = doc => Array.from(doc.querySelectorAll('link[rel="stylesheet"]')).filter(l => /\/css\/[^\/]+\.css/.test(l.href) && !/millennium/.test(l.href));
        // colours every Steam style file of a window; files still loading follow when they arrive
        const paint = doc => {
            let n = 0;
            files(doc).forEach(link => {
                try { if (link.sheet) n += one(link); else link.addEventListener('load', () => { try { one(link); } catch (e) { /* keep Steam's colours */ } }, { once: true }); } catch (e) { /* keep Steam's colours */ }
            });
            return n;
        };
        // the slow first look (about a third of a second in all), 8 ms at a time
        paint.warm = async (doc, rest) => {
            for (const link of files(doc)) {
                const url = link.href;
                if (known[url] || !link.sheet) continue;
                try {
                    const out = [], s = steps(link.sheet.cssRules, [], out);
                    let from = performance.now();
                    while (!s.next().done) if (performance.now() - from > 8) { await rest(); from = performance.now(); }
                    if (!known[url]) known[url] = out;
                } catch (e) { /* done in one go later */ }
            }
        };
        return paint;
    })();

    // Steam's own font has no Arabic letters: they come from Windows' Segoe UI, a little larger. Needed when
    // Steam is in Arabic, and for the theme's own parts in these windows when the theme is.
    const ARABIC = $t.steam === 'ar' || !$t.en;
    const FONTS = `
@font-face { font-family: "Motiva Sans"; font-weight: 100; src: local("Segoe UI Light"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 300; src: local("Segoe UI Light"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 400; src: local("Segoe UI"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 500; src: local("Segoe UI Semibold"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 700; src: local("Segoe UI Bold"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 800; src: local("Segoe UI Bold"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 900; src: local("Segoe UI Bold"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 300; font-style: italic; src: local("Segoe UI Light"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 400; font-style: italic; src: local("Segoe UI"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Motiva Sans"; font-weight: 700; font-style: italic; src: local("Segoe UI Bold"); size-adjust: 108%; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
`;
    let update = '';
    try { if (window.__chOtaBoot) update = localStorage.getItem('consoleHome.ota.f.global.css') || ''; } catch (e) { /* the installed file then */ }

    const open = new Map();      // a window's document → its watcher
    const nameOf = p => { try { return String(p.GetName ? p.GetName() : p.m_strName || ''); } catch (e) { return ''; } };
    const addStyle = (d, id, text) => {
        let s = d.getElementById(id);
        if (!s) { s = d.createElement('style'); s.id = id; s.textContent = text; }
        (d.head || d.documentElement).appendChild(s);      // always the last one
    };
    const isOld = n => n && n.tagName === 'LINK' && /\/v1\/themes\/.*\/global\.css([?#]|$)/.test(n.href || '');

    // The in-game screen: every round button gets its name under it. Steam has the names only in its tooltips.
    const textOf = e => (e == null || typeof e === 'boolean' ? '' : typeof e !== 'object' ? String(e) : Array.isArray(e) ? e.map(textOf).join('') : e.props ? textOf(e.props.children) : '');
    function names(d) {
        d.querySelectorAll('.l0j46SFqDDI- .tool-tip-source').forEach(s => {
            const b = s.querySelector('button'), k = Object.keys(s).find(x => x.startsWith('__reactFiber$'));
            if (!b || !k) return;
            for (let f = s[k], i = 0; f && i < 6; f = f.return, i++) {
                const t = f.memoizedProps && f.memoizedProps.toolTipContent;
                if (!t) continue;
                const x = textOf(t).trim();
                if (x && b.getAttribute('data-ch-label') !== x) b.setAttribute('data-ch-label', x);
                break;
            }
        });
    }

    function look(d) {
        const h = d.documentElement;
        let vars = {};
        try { vars = window.__chVars(); } catch (e) { /* the default colours */ }
        Object.keys(vars).forEach(k => h.style.setProperty(k, vars[k]));
        h.setAttribute('data-ch-lang', $t.en ? 'en' : 'ar');
        h.style.setProperty('--ch-dir', $t.dir);
    }
    // Big Picture is a console screen of Steam's own: it keeps its look (its windows run in Steam's mode 4).
    // Arabic only needs its font there, and letters that touch.
    const isBig = (p, n) => { try { return /^SP BPM/.test(n) || p.m_rgParams.target_browser.m_eUIMode === 4; } catch (e) { return false; } };
    function bigPicture(d, w) {
        const calm = () => {
            d.querySelectorAll('link').forEach(l => { if (isOld(l) && !l.disabled) { l.disabled = true; l.media = 'not all'; } });
            const up = d.getElementById('ch-ota-global.css');      // the same styles, from an update
            if (up) up.media = 'not all';
            if ($t.steam !== 'ar') return;
            addStyle(d, 'ch-ar-fonts', FONTS);
            addStyle(d, 'ch-ar-join', '*, *::before, *::after { letter-spacing: 0 !important; }');
        };
        calm();
        // only for a new style file: calm() itself moves a style, and answering to that would never end
        const see = new w.MutationObserver(list => { if (list.some(m => Array.from(m.addedNodes).some(x => x.tagName === 'LINK' || x.id === 'ch-ota-global.css'))) calm(); });
        see.observe(d.head || d.documentElement, { childList: true });
        open.set(d, see);
        w.addEventListener('unload', () => { see.disconnect(); open.delete(d); }, { once: true });
    }
    function dress(p) {
        const n = nameOf(p), w = p && p.window, d = w && w.document;
        if (!d || !d.documentElement || w === window || open.has(d)) return;
        if (isBig(p, n)) { bigPicture(d, w); return; }
        // menus and notices have their own look already
        const small = /^(contextmenu|notificationtoasts)/.test(n), screen = /^desktopoverlay/.test(n);
        look(d);
        const pid = /_uid(\d+)$/.exec(n);
        if (pid && pid[1] !== '0') d.documentElement.setAttribute('data-ch-place', 'game');
        const paint = () => {
            if (!small) tone(d);
            if (ARABIC) addStyle(d, 'ch-ar-fonts', FONTS);
            if (update) {
                addStyle(d, 'ch-ota-global.css', update);
                d.querySelectorAll('link').forEach(l => { if (isOld(l)) { l.disabled = true; l.media = 'not all'; } });
            }
        };
        paint();
        if (screen) names(d);
        // Steam and Millennium add style files later; the in-game bar is drawn again now and then
        const see = new w.MutationObserver(list => {
            try {
                if (list.some(m => Array.from(m.addedNodes).some(x => x.tagName === 'LINK'))) paint();
                if (screen) names(d);
            } catch (e) { /* Steam's look */ }
        });
        see.observe(screen ? d.documentElement : d.head || d.documentElement, { childList: true, subtree: screen });
        open.set(d, see);
        w.addEventListener('unload', () => { see.disconnect(); open.delete(d); }, { once: true });
    }

    // The main window's own Steam pages (library, downloads, settings): in small steps, so nothing stutters
    const rest = () => new Promise(r => (O() || window).setTimeout(r, 0));
    function mainWindow() {
        if (ARABIC) addStyle(document, 'ch-ar-fonts', FONTS);
        const paint = () => tone.warm(document, rest).then(() => tone(document)).catch(() => 0);
        const see = new MutationObserver(list => { if (list.some(m => Array.from(m.addedNodes).some(x => x.tagName === 'LINK'))) paint(); });
        see.observe(document.head, { childList: true });
        open.set(document, see);
        return paint();
    }

    let hook = null, tries = 0, off = false;
    function start() {
        if (off) return;
        const o = O();
        if (!o || !o.g_PopupManager) { if (++tries < 240) setTimeout(start, 500); return; }
        try { if (o.__chWindowsHook) o.__chWindowsHook.Unregister(); } catch (e) { /* old one is gone */ }
        // inside a game: how much of its screen is really there (see __chRoom)
        const inGame = p => { try { window.__chRoom.take(p); } catch (e) { /* Steam's sizes */ } };
        const all = () => { try { Array.from(o.g_PopupManager.GetPopups()).forEach(p => { inGame(p); try { dress(p); } catch (e) { /* Steam's look */ } }); } catch (e) { /* none open */ } };
        hook = o.__chWindowsHook = o.g_PopupManager.AddPopupCreatedCallback(p => { inGame(p); try { dress(p); } catch (e) { /* Steam's look */ } });
        mainWindow().then(all);
    }
    window.__chWindows = {
        stop: () => {
            off = true;
            try { hook.Unregister(); } catch (e) { /* never started */ }
            open.forEach(x => x.disconnect());
            open.clear();
        },
        // the colours were changed in the settings
        look: () => open.forEach((x, d) => { try { if (d !== document) look(d); } catch (e) { /* closed */ } }),
        _t: { open, dress, tone, names },
    };
    start();
})();
