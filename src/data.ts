export const labels:Record<string,string> = {
  home:'Trang chủ', 'vo-long':'Vỡ lòng', sounds:'Phát âm', words:'Từ vựng', grammar:'Ngữ pháp', talk:'Giao tiếp',
  course:'Giáo trình A1.1', practice:'Luyện tập', cards:'Flashcard', quiz:'Trắc nghiệm',
  listen:'Luyện nghe', speak:'Luyện nói', read:'Luyện đọc', write:'Luyện viết',
  notes:'Ghi chú', saved:'Đã lưu', recent:'Xem gần đây', new:'Mới cập nhật',
  progress:'Tiến độ', settings:'Cài đặt'
}
export const units = [
 ['Chào hỏi và làm quen','hello','personal','sein','intro'],
 ['Đọc chữ và âm','abc','ipa','vowels','umlaut','combos','spell'],
 ['Luyện phụ âm','sch','ch','contrast','am-ts','ends','ending-en','dein','final'],
 ['Đặt câu về bản thân','verbs','order','ask','origin'],
 ['Đồ vật và mua sắm','gender','plural','case','negative','shop'],
 ['Hẹn gặp và hỏi đường','time','modal','place','directions','appointment']
]
export const lessons = [
 ['sounds','ipa','Bảng phiên âm IPA','Dấu ˈ đứng trước âm tiết được nhấn. Dấu ː kéo dài nguyên âm. Đọc từng cặp rồi ghép lại thành từ, đừng phát âm tên chữ cái.','[iː] – [ɪ] • [eː] – [ɛ] • [aː] – [a] • [oː] – [ɔ] • [uː] – [ʊ] • [øː] – [œ] • [yː] – [ʏ]','[ə] ở cuối bitte nhẹ và ngắn. [ɐ] thường gặp ở đuôi -er. [ʃ] trong sch, [ç] trong ich, [x] trong Buch.','bitte','Bücher','Lehrer'],
 ['sounds','abc','Bảng chữ cái tiếng Đức','Học 26 tên chữ cái, sau đó thêm Ä, Ö, Ü và ß. Khi đánh vần, nói tên từng chữ. Khi đọc từ, ghép âm theo tổ hợp.','A B C D E F G H I J K L M N O P Q R S T U V W X Y Z','J là Jott, V là Vau, W là We, Y là Ypsilon, Z là Zett. ß gọi là Eszett.','Name','Straße'],
 ['sounds','sch','Cách phát âm SCH và schnell','Đưa môi hơi ra trước. Nâng phần trước lưỡi về phía sau gờ lợi, để một khe hẹp. Thổi đều, cổ họng không rung khi phát [ʃ].','schnell → [ʃ] + [n] + [ɛ] + [l]','Chuyển thẳng sang [n], không chèn âm ơ. Mở hàm cho [ɛ] ngắn, rồi chạm đầu lưỡi lên lợi để kết thúc. Hai chữ l chỉ một âm.','schnell','Schule','Kirsche','Fisch'],
 ['sounds','ch','Phân biệt âm CH trong ich và Buch','Sau i, e, ä, ö, ü và các tổ hợp ei, eu, äu thường đọc [ç]. Nâng giữa lưỡi gần vòm cứng, để hơi đi qua khe, không bật thành k.','ich [ɪç] • Buch [buːx]','Sau a, o, u, au thường đọc [x]. Lùi phần sau lưỡi về vòm mềm. Quy tắc này dành cho ch sau nguyên âm trong cùng gốc từ.','ich','Buch','Bücher','Nacht','Nächte'],
 ['sounds','contrast','Kirche và Kirsche','Giữ nguyên phần đầu và đuôi của từ. Chỉ thay vị trí tạo tiếng xát. Kirche có [ç] ở giữa lưỡi. Kirsche có [ʃ] ở phần trước lưỡi và môi hơi tròn.','Kirche → Kirsche → Kirche','Đọc chậm ba lần rồi đảo thứ tự. Với Nacht và Nächte, cả nguyên âm và vị trí tạo âm ch đều đổi.','Kirche','Kirsche','Nacht','Nächte','nächste'],
 ['sounds','am-ts','Luyện âm [t͡s]','Chạm đầu lưỡi vào gờ lợi trên để chặn hơi như khi đọc [t]. Nhả ngay qua một khe hẹp để tạo tiếng xát [s]. Làm liền hai động tác.','Zeit [t͡saɪ̯t] • zwei [t͡svaɪ̯] • Katze [ˈkat͡sə]','Tập riêng [t͡s] theo video rồi ghép vào từ. Khi luyện âm riêng, dừng ngay sau tiếng xát, tránh thêm nguyên âm.','zwei'],
 ['sounds','ends','Phân biệt L, N, R cuối từ','Với [l] và [n], đầu lưỡi cùng chạm gờ lợi trên. Khi đọc [l], hơi thoát bên lưỡi. Khi đọc [n], hơi đi qua mũi.','Ball [bal] • dein [daɪ̯n] • Lehrer [ˈleːʁɐ]','Đuôi -er không nhấn thường thành [ɐ]. Giữ hàm thả lỏng, không thêm một âm r mạnh. Sau nguyên âm dài, r cũng thường được nguyên âm hóa.','Ball','dein','Lehrer','Uhr'],
 ['sounds','ending-en','Cách phát âm đuôi -en không nhấn','Trong lời nói tự nhiên, âm schwa [ə] trong đuôi -en không nhấn thường được lược bỏ. Khi đó, [n̩] có thể tự làm hạt nhân âm tiết. Dấu nhỏ dưới [n̩] cho biết đây là phụ âm âm tiết. Từ sitzen vẫn có hai âm tiết.','Guten Tag!','Ở trình độ A1, hãy nhấn âm tiết đầu trong các ví dụ dưới đây và đọc đuôi thật nhẹ. Đọc [ən] với [ə] ngắn là một cách phát âm tự nhiên.','lernen','wohnen'],
 ['sounds','dein','Chữ D và cách đọc dein','Bắt đầu bằng đầu lưỡi chạm gờ lợi trên, nhả nhanh để vào [aɪ̯]. Khép lại bằng [n].','dein → [d] + [aɪ̯] + [n]','Tự kiểm tra bằng hai lần chạm lợi, một lần cho d và một lần cho n. Không đọc tách e và i.','dein','du','danke'],
 ['sounds','final','Âm tắc cuối từ','Ở cuối âm tiết, b, d, g thường mất thanh và nghe như [p], [t], [k].','Hund [hʊnt] → Hunde [ˈhʊndə]','So sánh số ít và số nhiều để nghe lại phụ âm hữu thanh khi có nguyên âm theo sau.','Hund','Hunde','Tag'],
 ['sounds','umlaut','Khẩu hình Ä, Ö, Ü','Với ö, đặt lưỡi như khi đọc e rồi tròn môi. Với ü, giữ lưỡi ở vị trí i rồi tròn môi. Đổi môi mà không kéo lưỡi về sau.','schön [ʃøːn] • fünf [fʏnf]','Ä ngắn gần [ɛ]. So sánh Nacht và Nächte, sau đó Buch và Bücher.','schön','fünf','Nächte','Bücher'],
 ['sounds','vowels','Nguyên âm dài và ngắn','So sánh độ dài và độ mở miệng. [iː] dài, lưỡi cao hơn [ɪ]. Phụ âm viết đôi thường báo hiệu nguyên âm ngắn trước nó.','bieten [ˈbiːtən] • bitten [ˈbɪtən]','ie thường đọc [iː]. Chữ h sau nguyên âm có thể đánh dấu trường độ, như trong Uhr.','sie','bitte','Uhr'],
 ['sounds','combos','Các tổ hợp chữ thường gặp','ei và ai đọc [aɪ̯], au đọc [aʊ̯], eu và äu đọc [ɔʏ̯]. Đọc liền trong một âm tiết.','mein • Haus • Deutsch','Ở đầu gốc từ, sp và st thường đọc [ʃp] và [ʃt]. Trong nhiều từ Đức, z đọc [ts], w đọc [v].','mein','Haus','Deutsch','Straße','zwei'],
 ['grammar','personal','Đại từ nhân xưng','ich = tôi • du = bạn • er = anh ấy • sie = cô ấy • es = nó. Số nhiều có wir = chúng tôi, ihr = các bạn, sie = họ.','Sie lernen Deutsch.','Sie viết hoa dùng khi xưng hô lịch sự. Đầu câu, dựa vào động từ và ngữ cảnh để phân biệt họ và ông/bà.','ich','du','sie','wir'],
 ['grammar','sein','Chia động từ sein','ich bin • du bist • er/sie/es ist • wir sind • ihr seid • sie/Sie sind.','Ich bin neu hier.','Tôi là người mới ở đây. Hỏi lại một người bạn bằng Bist du auch neu hier?','ich','du','hier'],
 ['grammar','verbs','Chia động từ ở hiện tại','Bỏ -en của machen để lấy gốc mach-. Thêm đuôi theo chủ ngữ.','ich mache • du machst • er macht • wir machen • ihr macht • sie machen','Với lernen, dùng cùng mẫu. Với heißen, du heißt chỉ thêm -t vì gốc đã kết thúc bằng ß.','lernen','wohnen','heißen'],
 ['grammar','order','Vị trí động từ trong câu kể','Động từ đã chia nằm ở vị trí thành phần thứ hai. Thành phần đầu có thể gồm nhiều từ.','Heute lerne ich Deutsch.','Hôm nay tôi học tiếng Đức. Đổi về Ich lerne heute Deutsch. Khi đưa heute lên đầu, ich đứng sau lerne.','heute','lernen','Deutsch'],
 ['grammar','ask','Câu hỏi có và không có từ để hỏi','Đặt từ hỏi trước động từ đã chia, sau đó là chủ ngữ. Với câu hỏi có hoặc không, đặt động từ đã chia lên đầu.','Wo wohnst du? • Wohnst du in Berlin?','Wo hỏi nơi ở. Woher hỏi xuất xứ. Wie hỏi cách thức hoặc tên trong Wie heißt du?','wohnen','heißen'],
 ['grammar','gender','Mạo từ der, die, das','Học cả mạo từ với danh từ. Ở chủ cách, der đi với giống đực, die với giống cái, das với giống trung.','der Hund • die Schule • das Buch','Mạo từ bất định tương ứng là ein, eine, ein. Danh từ luôn viết hoa.','Hund','Schule','Buch'],
 ['grammar','plural','Danh từ số nhiều','Số nhiều ở chủ cách dùng die cho cả ba giống. Ghi nhớ từng cặp vì có nhiều mẫu biến đổi.','der Hund → die Hunde • das Buch → die Bücher','Có thể thêm -e, -er, -n hoặc đổi nguyên âm. Một số từ giữ nguyên như der Lehrer → die Lehrer.','Hund','Hunde','Buch','Bücher','Lehrer'],
 ['grammar','case','Tân ngữ trực tiếp • Akkusativ','Với kaufen, vật được mua thường ở đối cách. Giống đực chuyển der thành den, ein thành einen.','Ich kaufe einen Ball.','Tôi mua một quả bóng. Die và das giữ nguyên trong đối cách. Ich kaufe das Buch.','Ball','Buch'],
 ['grammar','negative','Phủ định với kein và nicht','Dùng kein để phủ định danh từ đi với mạo từ bất định hoặc không có mạo từ. Dùng nicht để phủ định tính chất hoặc hành động.','Ich habe kein Buch. • Das Buch ist nicht neu.','Tôi không có sách. Cuốn sách không mới. Với danh từ giống cái, dùng keine ở chủ cách và đối cách.','Buch','Schule'],
 ['grammar','modal','Động từ khuyết thiếu können','Chia können theo chủ ngữ. Đặt động từ chính dạng nguyên mẫu ở cuối câu.','Ich kann Deutsch sprechen.','Tôi có thể nói tiếng Đức. Ở dạng hỏi, dùng Kannst du Deutsch sprechen?','Deutsch','du'],
 ['grammar','place','Chỉ vị trí với Dativ','Khi nói vị trí với in, an, neben, dùng Dativ. Der và das chuyển thành dem, die số ít chuyển thành der.','Ich bin in der Schule.','Tôi đang ở trường. In dem có thể viết gọn thành im, như im Haus.','Schule','Haus'],
 ['talk','hello','Chào hỏi và tạm biệt','Dùng Hallo với bạn bè. Khi cần lịch sự, dùng Guten Morgen vào buổi sáng hoặc Guten Tag vào ban ngày.','Guten Tag! Wie geht es Ihnen?','Xin chào! Ông/bà khỏe không? Trả lời Danke, gut. Und Ihnen? Lúc ra về nói Auf Wiedersehen!','hallo','Tag','danke'],
 ['talk','intro','Giới thiệu bản thân','Ghép bốn ý theo thứ tự tên, quê quán, nơi ở, ngôn ngữ đang học. Thay thông tin mẫu bằng thông tin của bạn.','Hallo! Ich heiße Mai. Ich komme aus Vietnam. Ich wohne in Berlin. Ich lerne Deutsch.','Xin chào! Tôi tên Mai. Tôi đến từ Việt Nam. Tôi sống ở Berlin. Tôi học tiếng Đức.','hallo','heißen','wohnen','Deutsch'],
 ['talk','spell','Đánh vần tên','Khi nghe chưa rõ tên, hãy nhờ người đối diện đánh vần.','Können Sie das bitte buchstabieren?','Ông/bà có thể đánh vần giúp tôi không? Trả lời bằng cách nói chậm từng chữ, chẳng hạn M – A – I.','Name','bitte'],
 ['talk','origin','Hỏi quê quán và nơi ở','Phân biệt câu trả lời với aus và in.','Woher kommst du? Ich komme aus Vietnam. Wo wohnst du? Ich wohne in Berlin.','Bạn đến từ đâu? Tôi đến từ Việt Nam. Bạn sống ở đâu? Tôi sống ở Berlin.','du','wohnen'],
 ['talk','shop','Hỏi giá và mua hàng','Dùng kostet với một món và kosten với nhiều món.','Was kostet das Buch? Es kostet fünf Euro. Ich nehme es, bitte.','Cuốn sách giá bao nhiêu? Năm euro. Tôi lấy cuốn này.','Buch','fünf','bitte'],
 ['talk','time','Số đếm và giờ','eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn. Hỏi giờ bằng Wie spät ist es?','Es ist halb acht.','Bây giờ là 7 giờ 30. Halb acht nghĩa là còn nửa giờ nữa đến tám giờ.','Uhr','zwei','fünf'],
 ['talk','directions','Hỏi đường','Mở lời bằng Entschuldigung. Dùng links cho bên trái và rechts cho bên phải.','Entschuldigung, wo ist der Bahnhof? Gehen Sie geradeaus und dann nach links.','Xin lỗi, ga tàu ở đâu? Đi thẳng rồi rẽ trái.','Bahnhof','links'],
 ['talk','appointment','Hẹn gặp','Dùng um trước giờ và am trước ngày trong tuần.','Hast du morgen Zeit? Ja, um acht Uhr. Bis morgen!','Ngày mai bạn có thời gian không? Có, lúc tám giờ. Hẹn mai gặp!','morgen','Uhr']
].map(([group,id,title,body,example,tip,...refs])=>({group,id,title,body,example,tip,refs}))

export const endingEnExamples = [
 ['sitzen', 'ˈzɪt͡sən', 'ˈzɪt͡sn̩'],
 ['guten', 'ˈɡuːtən', 'ˈɡuːtn̩'],
 ['machen', 'ˈmaxən', 'ˈmaxn̩'],
 ['laufen', 'ˈlaʊ̯fən', 'ˈlaʊ̯fn̩'],
 ['geben', 'ˈɡeːbən', 'ˈɡeːbm̩'],
 ['trinken', 'ˈtʁɪŋkən', 'ˈtʁɪŋkŋ̩'],
]

export const words = [
 ['der Fisch','fɪʃ','con cá','Der Fisch schwimmt.','Con cá đang bơi.'],
 ['schnell','ʃnɛl','nhanh','Er läuft schnell.','Anh ấy chạy nhanh.'],
 ['die Schule','ˈʃuːlə','trường học','Die Schule ist groß.','Trường lớn.'],
 ['die Kirsche','ˈkɪʁʃə','quả anh đào','Die Kirsche ist rot.','Quả anh đào màu đỏ.'],
 ['die Kirche','ˈkɪʁçə','nhà thờ','Die Kirche ist alt.','Nhà thờ cổ.'],
 ['ich','ɪç','tôi','Ich bin hier.','Tôi ở đây.'],
 ['das Buch','buːx','cuốn sách','Das Buch ist neu.','Cuốn sách mới.'],
 ['die Bücher','ˈbyːçɐ','những cuốn sách','Ich lese Bücher.','Tôi đọc sách.'],
 ['die Nacht','naxt','đêm','Gute Nacht!','Chúc ngủ ngon!'],
 ['die Nächte','ˈnɛçtə','những đêm','Die Nächte sind kalt.','Những đêm lạnh.'],
 ['nächste','ˈnɛːçstə','tiếp theo','Bis nächste Woche!','Hẹn tuần sau!'],
 ['der Ball','bal','quả bóng','Der Ball ist rund.','Quả bóng tròn.'],
 ['dein','daɪ̯n','của bạn','Ist das dein Buch?','Đó là sách của bạn à?'],
 ['der Lehrer','ˈleːʁɐ','thầy giáo','Er ist Lehrer.','Anh ấy là giáo viên.'],
 ['die Uhr','uːɐ̯','đồng hồ, giờ','Es ist acht Uhr.','Bây giờ là tám giờ.'],
 ['du','duː','bạn','Wie heißt du?','Bạn tên gì?'],
 ['danke','ˈdaŋkə','cảm ơn','Danke für alles!','Cảm ơn vì tất cả!'],
 ['der Hund','hʊnt','con chó','Der Hund schläft.','Con chó đang ngủ.'],
 ['die Hunde','ˈhʊndə','những con chó','Die Hunde spielen.','Những con chó đang chơi.'],
 ['der Tag','taːk','ngày','Guten Tag!','Xin chào!'],
 ['schön','ʃøːn','đẹp','Das ist schön.','Cái đó đẹp.'],
 ['fünf','fʏnf','năm (5)','Ich habe fünf Bücher.','Tôi có năm cuốn sách.'],
 ['sie','ziː','cô ấy, họ','Sie wohnt hier.','Cô ấy sống ở đây.'],
 ['bitte','ˈbɪtə','làm ơn','Bitte langsam!','Xin nói chậm thôi!'],
 ['mein','maɪ̯n','của tôi','Das ist mein Hund.','Đó là chó của tôi.'],
 ['das Haus','haʊ̯s','ngôi nhà','Das Haus ist klein.','Ngôi nhà nhỏ.'],
 ['Deutsch','dɔʏ̯tʃ','tiếng Đức','Ich spreche Deutsch.','Tôi nói tiếng Đức.'],
 ['die Straße','ˈʃtʁaːsə','đường phố','Die Straße ist lang.','Con đường dài.'],
 ['zwei','tsvaɪ̯','hai','Zwei Kaffee, bitte.','Cho hai cà phê.'],
 ['wir','viːɐ̯','chúng tôi','Wir lernen zusammen.','Chúng tôi học cùng nhau.'],
 ['hier','hiːɐ̯','ở đây','Hier ist mein Buch.','Sách của tôi ở đây.'],
 ['lernen','ˈlɛʁnən','học','Wir lernen Deutsch.','Chúng tôi học tiếng Đức.'],
 ['wohnen','ˈvoːnən','cư trú','Wo wohnst du?','Bạn sống ở đâu?'],
 ['heißen','ˈhaɪ̯sən','tên là','Wie heißen Sie?','Ông/bà tên gì?'],
 ['heute','ˈhɔʏ̯tə','hôm nay','Heute ist Montag.','Hôm nay là thứ hai.'],
 ['hallo','haˈloː','xin chào','Hallo, wie geht’s?','Chào bạn, khỏe không?'],
 ['der Name','ˈnaːmə','tên','Mein Name ist Mai.','Tên tôi là Mai.'],
 ['der Bahnhof','ˈbaːnˌhoːf','ga tàu','Wo ist der Bahnhof?','Ga tàu ở đâu?'],
 ['links','lɪŋks','bên trái','Die Schule ist links.','Trường ở bên trái.'],
 ['morgen','ˈmɔʁɡn̩','ngày mai','Bis morgen!','Hẹn gặp ngày mai!']
].map(([title,ipa,meaning,example,tip])=>{
  const term=title.split(' ').at(-1)!
  return {group:'words',id:'w-'+encodeURIComponent(term),title,term,body:meaning,ipa,example,tip,refs:[] as string[]}
})

export const sounds = [
 'iː sie','ɪ ich','eː Tee','ɛ Bett','ɛː Käse','aː Tag','a Ball','oː Brot','ɔ Sonne',
 'uː Buch','ʊ Hund','øː schön','œ zwölf','yː Bücher','ʏ fünf','ə bitte','ɐ Lehrer',
 'aɪ̯ mein','aʊ̯ Haus','ɔʏ̯ Deutsch','p Paul','b Ball','t Tag','d dein','k Kind','ɡ gut',
 'f Fisch','v Wasser','s Bus','z Sonne','ʃ Schule','ʒ Garage','ç ich','x Nacht','h Haus',
 'm mein','n Name','ŋ lang','l Lampe','ʁ rot','j ja','pf Pferd','ts Zeit','tʃ Deutsch'
]


