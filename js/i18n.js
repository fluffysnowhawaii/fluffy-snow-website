/* Fluffy Snow – English / 日本語 switch
   The pages are written in English. In Japanese mode this script swaps each English text
   (and alt / placeholder / aria-label / page title) for its Japanese entry in JA below.
   Text without an entry stays in English, so new or changed copy never breaks the page:
   just add a line to JA for it.
   Choice order: ?lang=ja|en in the URL > the visitor's saved choice > browser language. */
{
  const JA = {
    // header, footer, shared
    'Skip to content': '本文へ移動',
    'Main': 'メインメニュー',
    'Home': 'ホーム',
    'Menu': 'メニュー',
    'Close': '閉じる',
    'Find Us': '出店場所',
    'Find us': '出店場所',
    'Catering & Events': 'ケータリング',
    'About': 'お店について',
    'Media': 'メディア',
    'Careers': '採用情報',
    'Contact': 'お問い合わせ',
    'Book an event': 'イベントを予約',
    'Visit': 'お店',
    'Connect': 'つながる',
    'Japanese-style shave ice and fresh drinks at pop-ups around Oahu.': 'オアフ島のポップアップで、日本のかき氷とフレッシュドリンクをお届けしています。',

    // page titles and descriptions
    'Fluffy Snow | Japanese Shave Ice in Hawaii': 'Fluffy Snow | ハワイの日本かき氷',
    'Menu | Fluffy Snow': 'メニュー | Fluffy Snow',
    'Find Us | Fluffy Snow': '出店場所 | Fluffy Snow',
    'Catering & Private Events | Fluffy Snow': 'ケータリング・イベント出店 | Fluffy Snow',
    'About | Fluffy Snow': 'お店について | Fluffy Snow',
    'Media & News | Fluffy Snow': 'メディア・ニュース | Fluffy Snow',
    'Careers | Fluffy Snow': '採用情報 | Fluffy Snow',
    'Contact | Fluffy Snow': 'お問い合わせ | Fluffy Snow',
    'Message sent | Fluffy Snow': '送信完了 | Fluffy Snow',
    'Japanese-style shave ice and fresh drinks at farmers markets and pop-ups across Oahu.': 'オアフ島のファーマーズマーケットやポップアップで、日本のかき氷とフレッシュドリンクを販売しています。',
    'Shave ice flavors (Mini $12 / Big $15), matcha lattes, smoothies and juices.': 'かき氷（Mini $12 / Big $15）、抹茶ラテ、スムージー、ジュースのメニュー。',
    'Every Monday 4–8 pm at Waikiki Beach Walk, plus our monthly pop-up schedule around Oahu.': '毎週月曜 午後4時〜8時はWaikiki Beach Walkに出店。オアフ島各地のポップアップ日程もこちら。',
    'Shave ice catering for birthdays, corporate events, school festivals and weddings on Oahu.': 'オアフ島での誕生日会、企業イベント、学校行事、ウェディングにかき氷をお届けします。',
    'The story and mission behind Fluffy Snow, Japanese shave ice made in Hawaii.': 'ハワイで作る日本のかき氷、Fluffy Snowのストーリーと想い。',
    'Fluffy Snow in the media: HI Now Daily, Reiwa no Tora, and our latest pop-up news.': 'HI Now Daily、令和の虎などのメディア掲載と最新ニュース。',
    'Part-time shave ice and event crew jobs on Oahu. No experience needed.': 'オアフ島でのかき氷スタッフ・イベントスタッフ募集（パートタイム・未経験OK）。',
    'Contact Fluffy Snow for questions, event bookings, business partnerships and media.': 'ご質問、イベント出店のご依頼、ビジネス提携、取材のお問い合わせはこちら。',
    'Thanks for contacting Fluffy Snow.': 'お問い合わせありがとうございます。',

    // home
    'Japanese Shave Ice': '日本のかき氷',
    'Light, fluffy shave ice with homemade fruit syrups, fresh fruit and sweet milk. Find us at farmers markets and pop-ups across Oahu.': '自家製フルーツシロップとフレッシュフルーツ、練乳をのせた、ふわふわのかき氷。オアフ島のファーマーズマーケットやポップアップで販売しています。',
    'See the menu': 'メニューを見る',
    'Where to find us': '出店場所を見る',
    'Top 3 shave ice': '人気かき氷 TOP3',
    'Our most-loved flavors. Mini $12 or Big $15.': 'いちばん人気の3種類。Mini $12 / Big $15。',
    'Full menu': 'メニュー一覧',
    '1st': '1位', '2nd': '2位', '3rd': '3位',
    '1st place': '1位', '2nd place': '2位', '3rd place': '3位',
    'What makes it fluffy': 'ふわふわの秘密',
    'Shaved like fresh snow': '新雪のような削り',
    'Our ice is shaved into fine, airy layers the Japanese way, so it melts on your tongue instead of crunching.': '日本の技法で氷を薄く削るので、シャリシャリせずに口の中でふわっと溶けます。',
    'Homemade syrups': '自家製シロップ',
    'Strawberry, mango, guava, lychee and more, topped with fresh-cut fruit on every cup.': 'いちご、マンゴー、グァバ、ライチなど。どのカップにもカットしたてのフルーツをのせます。',
    'Ice cream hidden inside': '中にアイスクリーム',
    'A scoop of ice cream waits in the middle, so every cup stays delicious down to the very last bite.': '真ん中にアイスクリームが入っているので、最後のひと口までおいしく楽しめます。',
    'Every Monday at Waikiki Beach Walk. Other pop-ups are in our monthly schedule.': '毎週月曜はWaikiki Beach Walkに出店。そのほかのポップアップは月間スケジュールをご覧ください。',
    'This month’s schedule': '今月のスケジュール',
    'Bring Fluffy Snow to your event': 'イベントにFluffy Snowを呼びませんか',
    'Birthdays, office parties, school festivals and weddings. We bring the shaver, the toppings and the crew.': '誕生日会、会社のパーティー、学校行事、ウェディングなど。かき氷機もトッピングもスタッフも、すべて持ってうかがいます。',
    'Request a quote': '見積もりを依頼',
    'See event plans': 'プランを見る',

    // menu
    'Fluffy Japanese shave ice with homemade fruit syrups, plus matcha lattes, smoothies and fresh juice.': '自家製フルーツシロップのふわふわかき氷に、抹茶ラテ、スムージー、フレッシュジュースも。',
    'Shave ice': 'かき氷',
    'Drinks': 'ドリンク',
    'Mini': 'Mini',
    'Big': 'Big',
    'Top 3': 'TOP3',
    'More flavors': 'そのほかの味',
    'Rainbow Shave Ice': 'レインボーかき氷',
    'Strawberry Shave Ice': 'いちごかき氷',
    'Tropical Shave Ice': 'トロピカルかき氷',
    'Honeydew Shave Ice': 'メロンかき氷',
    'Watermelon Shave Ice': 'スイカかき氷',
    'Pineapple Shave Ice': 'パイナップルかき氷',
    'Coconut Shave Ice': 'ココナッツかき氷',
    'Lychee Shave Ice': 'ライチかき氷',
    'Guava Shave Ice': 'グァバかき氷',
    'Honeydew Shave Ice shave ice': 'メロンかき氷',
    'Watermelon Shave Ice shave ice': 'スイカかき氷',
    'Pineapple Shave Ice shave ice': 'パイナップルかき氷',
    'Coconut Shave Ice shave ice': 'ココナッツかき氷',
    'Lychee Shave Ice shave ice': 'ライチかき氷',
    'Guava Shave Ice shave ice': 'グァバかき氷',
    'Strawberry shave ice with fresh strawberries and banana': 'いちごとバナナをのせたいちごかき氷',
    'Tropical shave ice with mango and passion fruit': 'マンゴーとパッションフルーツのトロピカルかき氷',
    'Tropical shave ice': 'トロピカルかき氷',
    'Big $15': 'Big $15',
    'Mini $12 · Big $15': 'Mini $12 · Big $15',
    'Three flavors on one mound: melon, mango passion and strawberry. Big size only.': 'メロン、マンゴーパッション、いちごの3種類をひとつに。Bigサイズのみ。',
    'Homemade strawberry syrup, sweet milk, fresh strawberries and banana.': '自家製いちごシロップに練乳、フレッシュないちごとバナナ。',
    'Homemade mango and passion fruit syrup with fresh mango, strawberries and mochi balls.': '自家製マンゴー＆パッションフルーツシロップに、フレッシュマンゴー、いちご、白玉。',
    'Homemade melon syrup and sweet milk with mochi balls and strawberries.': '自家製メロンシロップと練乳に、白玉といちご。',
    'Homemade watermelon syrup with watermelon cubes, pineapple and sweet milk.': '自家製スイカシロップに、角切りスイカ、パイナップル、練乳。',
    'Homemade pineapple syrup and sweet milk with pineapple chunks and strawberries.': '自家製パイナップルシロップと練乳に、ごろっとパイナップルといちご。',
    'Homemade coconut syrup and coconut flakes with banana, strawberries and mochi balls.': '自家製ココナッツシロップとココナッツフレークに、バナナ、いちご、白玉。',
    'Homemade lychee syrup and sweet milk with pineapple and strawberries.': '自家製ライチシロップと練乳に、パイナップルといちご。',
    'Homemade pink guava syrup and sweet milk with strawberries and mochi balls.': '自家製ピンクグァバシロップと練乳に、いちごと白玉。',
    'Lattes made with organic Japanese matcha, creamy smoothies and fresh fruit juice.': '日本産オーガニック抹茶のラテ、クリーミーなスムージー、フレッシュジュース。',
    'Matcha & lattes': '抹茶・ラテ',
    'Smoothies & juice': 'スムージー・ジュース',
    'Strawberry Latte': 'いちごラテ',
    'Matcha Latte': '抹茶ラテ',
    'Strawberry Matcha Latte': 'いちご抹茶ラテ',
    'Ube Matcha Latte': 'ウベ抹茶ラテ',
    'Banana Smoothie': 'バナナスムージー',
    'Strawberry Banana Smoothie': 'いちごバナナスムージー',
    'Mango Smoothie': 'マンゴースムージー',
    'Watermelon Juice': 'スイカジュース',
    'Pineapple Smoothie': 'パイナップルスムージー',
    'Homemade strawberry syrup swirled into cold milk.': '冷たいミルクに自家製いちごシロップをたっぷり。',
    'Iced latte made with 100% organic Japanese matcha.': '日本産オーガニック抹茶100%のアイスラテ。',
    'Fresh strawberry, milk and premium matcha in three layers.': 'フレッシュいちご、ミルク、上質な抹茶の3層仕立て。',
    'Purple ube milk topped with a layer of matcha.': '紫色のウベ（紫山芋）ミルクに抹茶を重ねて。',
    'Creamy banana blended with milk.': 'バナナとミルクのクリーミーなスムージー。',
    'Banana smoothie layered over strawberry.': 'いちごの上にバナナスムージーを重ねて。',
    'Thick, sunny mango blended cold.': '濃厚なマンゴーを冷たくブレンド。',
    '100% fresh watermelon, blended.': 'フレッシュなスイカ100%。',
    'Fresh pineapple blended thick and icy.': 'フレッシュなパイナップルを濃厚でひんやりと。',
    'Menu and prices can change by season and location.': 'メニューと価格は季節や出店場所によって変わることがあります。',

    // find us
    'Every Monday evening at Waikiki Beach Walk, plus pop-ups and events around Oahu each month.': '毎週月曜の夕方はWaikiki Beach Walkに出店。毎月オアフ島各地のポップアップやイベントにも出店しています。',
    'Follow @fluffysnowhawaii': '@fluffysnowhawaii をフォロー',
    'Every week': '毎週の出店',
    'Every Monday': '毎週月曜日',
    '4:00 – 8:00 pm': '午後4:00〜8:00',
    'Open in Google Maps': 'Googleマップで開く',
    'Open Waikiki Beach Walk in Google Maps': 'Waikiki Beach WalkをGoogleマップで開く',
    'Today’s updates on Instagram': '今日の最新情報はInstagramで',
    'Updates on Instagram': 'Instagramで最新情報',
    'Where we’ll be over the next month. Times can change with the weather.': 'これから1か月の出店予定です。天候により時間が変わることがあります。',
    'Our next dates are coming soon': '次の出店日はまもなくお知らせします',
    'Follow': '最新の日程は',
    'for the latest dates.': 'でお知らせしています。',
    'Waikiki Beach Walk · 227 Lewers St, Honolulu': 'Waikiki Beach Walk · 227 Lewers St, Honolulu',
    'Date': '日付', 'Day': '曜日', 'Event': 'イベント', 'Address': '場所', 'Time': '時間',
    'Time TBA': '時間未定',
    'View map': '地図を見る',
    'Sun': '日', 'Mon': '月', 'Tue': '火', 'Wed': '水', 'Thu': '木', 'Fri': '金', 'Sat': '土',

    // catering
    'Catering & private events': 'ケータリング・イベント出店',
    'A shave ice station your guests will line up for. We bring everything and serve fresh, cup by cup.': 'ゲストが行列を作るかき氷ブースを、あなたのイベントに。道具はすべて持参し、1杯ずつ削りたてでお出しします。',
    'See plans': 'プランを見る',
    'Events we serve': '対応しているイベント',
    'Birthday parties': '誕生日パーティー',
    'A sweet surprise for kids and grown-ups, with flavors everyone can pick.': '子どもも大人も喜ぶサプライズ。好きな味を選んでもらえます。',
    'Corporate events': '企業イベント',
    'Team days, product launches and customer appreciation events.': '社内イベント、新商品の発表会、お客さま感謝イベントなど。',
    'Schools & festivals': '学校行事・お祭り',
    'Fast service for long lines at school fairs, carnivals and community festivals.': '学校のフェアやカーニバル、地域のお祭りの行列にもスピーディーに対応します。',
    'Weddings': 'ウェディング',
    'A cool dessert station for receptions, with flavors to match your colors.': '披露宴にひんやりデザートブースを。テーマカラーに合わせた味もご用意できます。',
    'Colorful balloons at a birthday party': '誕生日パーティーのカラフルな風船',
    'Coworkers sharing food at a team gathering': 'チームの集まりで食事を囲む同僚たち',
    'A busy community carnival with a ferris wheel': '観覧車のある、にぎやかな地域のカーニバル',
    'Glasses set on a wedding reception table': 'ウェディングのテーブルに並ぶグラス',
    'How booking works': 'ご予約の流れ',
    'Tell us about your event': 'イベントの内容を送る',
    'Send the date, place and number of guests with the quote form.': '見積もりフォームから、日付、場所、人数をお送りください。',
    'Get your quote': '見積もりを受け取る',
    'We reply with a plan and price, usually within 2 business days.': 'ふつうは2営業日以内に、プランと料金をご案内します。',
    'We set up': '当日の準備',
    'Our crew arrives early with the shaver, homemade syrups, toppings and cups.': 'スタッフが早めに到着し、かき氷機、自家製シロップ、トッピング、カップを準備します。',
    'Your guests enjoy': 'ゲストが楽しむ',
    'Every cup is shaved fresh to order, then we clean up and go.': '注文ごとに削りたてをお出しし、終わったら片付けて撤収します。',
    'Catering plans': '料金プラン',
    'Starting prices. Final quotes depend on location, date and guest count.': '最低料金の目安です。最終的なお見積もりは、場所、日付、人数によって変わります。',
    'Small Party': 'スモールパーティー',
    'Celebration': 'セレブレーション',
    'Festival & Corporate': 'フェスティバル・企業向け',
    'Most booked': 'いちばん人気',
    'from $450': '$450〜', 'from $850': '$850〜', 'from $1,200': '$1,200〜',
    'Up to 40 guests, 2 hours of service.': '40名まで、2時間のサービス。',
    'Up to 100 guests, 3 hours of service.': '100名まで、3時間のサービス。',
    '100+ guests, full day.': '100名以上、終日。',
    'Mini cups only': 'Miniカップのみ',
    '3 flavors of your choice': 'お好きな3種類の味',
    'Mini or Big cups': 'MiniまたはBigカップ',
    '5 flavors of your choice': 'お好きな5種類の味',
    'All flavors and drinks': '全種類の味とドリンク',
    'Planning an event?': 'イベントを計画中ですか？',
    'Send us your date and we will check availability.': '日付をお送りいただければ、空き状況を確認します。',

    // about
    'About us': 'お店について',
    'Fluffy Snow brings the soft, airy shave ice of Japan to the islands.': 'Fluffy Snowは、日本のふわふわかき氷をハワイに届けています。',
    'Our story': 'ストーリー',
    'Fluffy Snow was founded by Kaichi, who was born in Japan and graduated from Kaimuki Middle School and Kalani High School here in Honolulu.': 'Fluffy Snowの創業者はKaichi。日本で生まれ、ここホノルルのカイムキ中学校とカラニ高校を卒業しました。',
    'Kaichi has always loved Hawaii, and wanted to build a shop that local families would call their own. The answer was shave ice: a dessert Hawaii already loves, made the Japanese way.': 'ハワイが大好きなKaichiは、地元の家族に「自分たちのお店」と思ってもらえる店を作りたいと考えていました。その答えが、ハワイで愛されているシェイブアイスを、日本のやり方で作ることでした。',
    'Every cup starts with ice shaved light and fluffy, finished with homemade syrups made from real fruit. We make each one to order, carefully, one cup at a time.': 'ふわふわに削った氷に、本物のフルーツから作る自家製シロップ。注文を受けてから、1杯ずつていねいに仕上げています。',
    'Fluffy Snow began as a small pop-up with one ice shaver and a few homemade syrups. Today we serve at farmers markets, beaches and events across Oahu.': 'かき氷機1台と数種類の自家製シロップから始まった小さなポップアップは、今ではオアフ島各地のファーマーズマーケットやビーチ、イベントに出店しています。',
    'Our mission': 'わたしたちの想い',
    'To share the joy of Japanese shave ice with everyone in Hawaii, one fluffy cup at a time, with the warmth of aloha.': 'アロハの心をこめて、日本のかき氷のよろこびを、ハワイのみんなに1杯ずつ届けること。',
    'Ice, done right': 'こだわりの氷',
    'Fine, even shaving that stays light and fluffy from top to bottom.': '上から下まで軽くふわふわが続く、細かく均一な削り。',
    'Real fruit': '本物のフルーツ',
    'Homemade syrups made from real fruit and finished with fresh-cut toppings.': '本物のフルーツで作る自家製シロップに、カットしたてのトッピング。',
    'Japanese matcha': '日本の抹茶',
    'Our lattes use 100% organic Japanese matcha.': 'ラテには日本産オーガニック抹茶を100%使用しています。',
    'Meet the team': 'チーム紹介',
    'The people behind every cup.': '1杯1杯を作っているメンバーです。',
    'Founder': '創業者',
    'Add name, photo and a short introduction.': '名前、写真、ひとことを追加してください。',
    'Shave ice crew': 'かき氷スタッフ',
    'Add your team members here.': 'ここにメンバーを追加してください。',
    'Join us': '仲間になろう',
    'We are hiring.': 'スタッフ募集中です。',
    'See open roles': '募集中の職種を見る',
    '.': '',

    // media
    'Media & news': 'メディア・ニュース',
    'Fluffy Snow on TV, online and around the island.': 'テレビやネット、島じゅうで紹介されたFluffy Snow。',
    'As seen on': 'メディア掲載',
    'TV · Hawaii News Now · Sep 30, 2026': 'テレビ · Hawaii News Now · 2026年9月30日',
    'Fluffy Snow was featured on HI Now Daily.': 'HI Now DailyでFluffy Snowが紹介されました。',
    'Watch on YouTube': 'YouTubeで見る',
    'YouTube · Japan': 'YouTube · 日本',
    'Fluffy Snow appeared on the Japanese business pitch show Reiwa no Tora.': '日本のビジネス番組「令和の虎」にFluffy Snowが出演しました。',
    'Add the air date and video link for Reiwa no Tora.': '令和の虎の放送日と動画リンクを追加してください。',
    'Watch the episode': '番組を見る',
    'Latest news': '最新ニュース',
    'New pop-ups and announcements are posted on Instagram and X.': '新しい出店情報やお知らせは、InstagramとXで発信しています。',
    'Follow on Instagram': 'Instagramをフォロー',
    'Follow on X @Kaichi227': 'Xをフォロー @Kaichi227',
    'Follow on X': 'Xをフォロー',
    'Where we have served': 'これまでの出店先',
    'Press and media inquiries': '取材・メディアのお問い合わせ',
    'Interviews, filming and features. We are happy to help.': 'インタビュー、撮影、特集など、お気軽にご相談ください。',
    'Contact us': 'お問い合わせ',

    // careers
    'Join the crew and serve happy faces at markets and events around Oahu. No experience needed: we train you.': 'オアフ島のマーケットやイベントで、お客さまの笑顔に出会う仕事です。未経験OK、しっかり教えます。',
    'Apply now': '今すぐ応募',
    'Open roles': '募集中の職種',
    'Part-time': 'パートタイム',
    'Site Leader': 'サイトリーダー',
    'Shave ice crew (part-time)': 'かき氷スタッフ（パートタイム）',
    '+ tips': '＋チップ',
    'Drive the company car to our farmers market booths three days a week and run the shop as a team of two with a cashier / event crew member. You will make and serve shave ice, look after customers and share the work with your crew to keep the day running smoothly.': '週3日、社用車でファーマーズマーケットのブースへ行き、レジ・イベントスタッフと2人でお店を運営します。かき氷を作って提供し、お客さま対応をしながら、スタッフと協力して1日をスムーズに回します。',
    'Event staff for our farmers markets, pop-ups and private events. Take orders, build shave ice and keep the booth clean and welcoming.': 'ファーマーズマーケット、ポップアップ、プライベートイベントのスタッフです。注文を受け、かき氷を作り、ブースをきれいで気持ちのよい状態に保ちます。',
    'Apply for Site Leader': 'サイトリーダーに応募',
    'Apply for Shave ice crew': 'かき氷スタッフに応募',
    'What you will do': '仕事内容',
    'Shave, build and serve shave ice': 'かき氷を削って、盛りつけて、提供する',
    'Drive the company car to each market': '社用車で各マーケットへ移動する',
    'Split tasks with part-time crew and run the booth for the day': 'パートスタッフと分担して、その日のブースを運営する',
    'Set up and close the booth': 'ブースの設営と片付け',
    'Help set up and close the booth': 'ブースの設営と片付けを手伝う',
    'Prepare toppings and homemade syrups': 'トッピングと自家製シロップの準備',
    'Take orders, serve customers and handle payment': '注文受付、接客、お会計',
    'Shave and serve shave ice and drinks': 'かき氷とドリンクを作って提供する',
    'Greet customers and handle payment': 'お客さまへの声かけとお会計',
    'Requirements': '応募条件',
    'Valid driver’s license (required)': '有効な運転免許証（必須）',
    'You will drive a Toyota Sienna (standard minivan)': '運転するのはトヨタ・シエナ（一般的なミニバン）です',
    'Where and when': '勤務地・勤務時間',
    'Farmers markets and pop-ups on Oahu': 'オアフ島のファーマーズマーケットとポップアップ',
    'Mostly weekend mornings': '主に週末の午前中',
    'Private events on some evenings': '夜にプライベートイベントが入ることもあります',
    'Who we are looking for': '求める人物像',
    '16 or older': '16歳以上',
    'Friendly and reliable': '明るく、責任感のある方',
    'Able to stand for a few hours outdoors': '屋外で数時間立って作業できる方',
    'Japanese speakers welcome, not required': '日本語が話せる方歓迎（必須ではありません）',
    'Sample details. Update with your real hours, pay and requirements.': 'サンプルの内容です。実際の勤務時間、給与、条件に更新してください。',
    'Apply': '応募する',
    'Tell us a little about yourself. We will get back to you within a week.': 'あなたのことを少し教えてください。1週間以内にご連絡します。',
    'Full name': 'お名前',
    'Phone': '電話番号',
    'Position': '希望する職種',
    'When can you work?': '勤務できる日時',
    'Days and times': '曜日と時間帯',
    'Experience': '経験',
    '(optional — no experience needed)': '（任意・未経験OK）',
    'Send application': '応募する',

    // contact
    'Questions, event bookings, partnerships or press. We usually reply within 2 business days.': 'ご質問、イベントのご依頼、提携、取材など。ふつうは2営業日以内にお返事します。',
    'Send a message': 'メッセージを送る',
    'What is this about?': 'お問い合わせの種類',
    'General question': '一般的なご質問',
    'Event or catering booking': 'イベント・ケータリングのご依頼',
    'Business partnership': 'ビジネス提携',
    'Media inquiry': '取材のお問い合わせ',
    'Name': 'お名前',
    'Email': 'メールアドレス',
    'Event date': 'イベントの日付',
    'Number of guests': '人数',
    'Event location': 'イベントの場所',
    '(if booking)': '（ご依頼の場合）',
    'Message': 'メッセージ',
    'Send message': '送信する',
    'Sending…': '送信中…',
    '@fluffysnowhawaii: daily locations and new flavors.': '@fluffysnowhawaii：毎日の出店場所や新しい味をお知らせ。',
    '@Kaichi227: news and pop-up updates.': '@Kaichi227：ニュースや出店情報をお知らせ。',
    'Follow us': 'フォローする',
    'Booking an event?': 'イベントのご依頼ですか？',
    'Choose “Event or catering booking” and include your date, place and guest count so we can quote faster.': '「イベント・ケータリングのご依頼」を選び、日付、場所、人数を書いていただくと、お見積もりが早くなります。',
    'See catering plans': '料金プランを見る',
    'Messages send from the published website. This preview can’t send, so please email us at fluffysnowhawaii@gmail.com.': 'メッセージは公開サイトから送信できます。このプレビューでは送れないので、fluffysnowhawaii@gmail.com までメールでお送りください。',

    // thanks
    'Your message was sent': 'メッセージを送信しました',
    'Your application was sent': '応募を受け付けました',
    'Thanks for reaching out to Fluffy Snow. We usually reply within 2 business days.': 'Fluffy Snowへのお問い合わせありがとうございます。ふつうは2営業日以内にお返事します。',
    'Thanks for applying to join the crew. We will get back to you within a week.': 'ご応募ありがとうございます。1週間以内にご連絡します。',
    'Back to home': 'ホームに戻る',
    'Honolulu Festival': 'ホノルル・フェスティバル'
  };
  const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  const ATTRS = ['alt', 'placeholder', 'aria-label', 'title'];
  const KEY = 'fs-lang';
  const save = () => { try { localStorage.setItem(KEY, lang); } catch (err) {} };

  const norm = s => s.replace(/\s+/g, ' ').trim();
  const ja = en => {
    const k = norm(en);
    if (Object.prototype.hasOwnProperty.call(JA, k)) return JA[k];
    let m = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/.exec(k); // schedule dates
    if (m) return MON[m[1]] + '月' + m[2] + '日';
    m = /^(\d{1,2}:\d{2}) (am|pm) – (\d{1,2}:\d{2}) (am|pm)$/.exec(k); // schedule times
    if (m) return (m[2] === 'am' ? '午前' : '午後') + m[1] + '〜' + (m[4] === m[2] ? '' : (m[4] === 'am' ? '午前' : '午後')) + m[3];
    return null;
  };

  // originals, so switching back to English restores the exact text
  const textEN = new WeakMap(), textJA = new WeakMap(), attrEN = new WeakMap();
  let lang = 'en', titleEN = document.title, descEN = null;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) descEN = desc.content;

  const skip = el => el && el.closest && el.closest('script,style,svg,noscript,.lang');
  const doText = node => {
    if (skip(node.parentElement)) return;
    // a script replaced a translated text with new English: start over from the new text
    if (textEN.has(node) && node.nodeValue !== textJA.get(node)) textEN.delete(node);
    if (lang === 'ja') {
      const en = textEN.has(node) ? textEN.get(node) : node.nodeValue;
      const t = ja(en);
      if (t === null) { textEN.delete(node); return; }
      if (!textEN.has(node)) textEN.set(node, node.nodeValue);
      const lead = /^\s*/.exec(en)[0], tail = /\s*$/.exec(en)[0];
      const out = lead + t + tail;
      textJA.set(node, out);
      if (node.nodeValue !== out) node.nodeValue = out;
    } else if (textEN.has(node)) {
      node.nodeValue = textEN.get(node);
      textEN.delete(node);
    }
  };
  const doAttrs = el => {
    if (skip(el)) return;
    // keep the English option text as its value, so forms and links that pick an option still work
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.setAttribute('value', norm(el.textContent));
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const saved = attrEN.get(el) || {};
      if (lang === 'ja') {
        const en = saved[a] !== undefined ? saved[a] : el.getAttribute(a);
        const t = ja(en);
        if (t === null) continue;
        saved[a] = en; attrEN.set(el, saved);
        if (el.getAttribute(a) !== t) el.setAttribute(a, t);
      } else if (saved[a] !== undefined) {
        el.setAttribute(a, saved[a]);
        delete saved[a];
      }
    }
  };
  const walk = root => {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n);
  };

  const apply = () => {
    document.documentElement.lang = lang;
    walk(document.body);
    const t = lang === 'ja' ? ja(titleEN) : null;
    document.title = t || titleEN;
    if (desc && descEN) desc.content = (lang === 'ja' && ja(descEN)) || descEN;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  };

  // text added or changed later (schedule table, form messages, menu button) is translated as it appears
  new MutationObserver(list => {
    if (lang !== 'ja') return;
    for (const m of list) {
      if (m.type === 'characterData') doText(m.target);
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  // the switch, top right of the header
  const bar = document.querySelector('.top .wrap');
  if (bar) {
    const box = document.createElement('div');
    box.className = 'lang';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language / 言語');
    box.innerHTML = '<button type="button" data-lang="en" lang="en">EN</button><button type="button" data-lang="ja" lang="ja">日本語</button>';
    const menuBtn = bar.querySelector('.menu-btn');
    bar.insertBefore(box, menuBtn);
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-lang]');
      if (!b) return;
      if (b.dataset.lang !== lang) { lang = b.dataset.lang; apply(); }
      save();
    });
  }

  // starting language
  let start = null;
  const q = /[?&]lang=(ja|en)\b/.exec(location.search);
  if (q) { start = q[1]; try { localStorage.setItem(KEY, start); } catch (err) {} } // a ?lang= link is remembered too
  if (!start) { try { start = localStorage.getItem(KEY); } catch (err) {} }
  if (start !== 'ja' && start !== 'en') start = /^ja\b/i.test(navigator.language || '') ? 'ja' : 'en';
  lang = start;
  apply();
}
