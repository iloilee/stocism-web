export interface PhilosopherCounsel {
  counsel: string;
  quote: string;
  citation: string;
}

export interface CouncilScenario {
  id: string;
  roman: string;
  title: string;
  context: string;
  zeno: PhilosopherCounsel;
  epictetus: PhilosopherCounsel;
  seneca: PhilosopherCounsel;
  marcus: PhilosopherCounsel;
}

export const COUNCIL_SCENARIOS: CouncilScenario[] = [
  {
    id: 'criticism',
    roman: 'I',
    title: 'Bị chỉ trích bất công',
    context: 'Khi nỗ lực của bạn bị phán xét sai lệch hoặc lời nói ác ý nhắm vào danh dự cá nhân.',
    zeno: {
      counsel:
        'Tự nhiên ban cho ta hai tai nhưng chỉ một cái miệng để lắng nghe nhiều hơn nói. Khi bị chỉ trích, hãy im lặng soi xét xem có hạt chân lý nào trong lời đối phương không; phần ác ý còn lại hãy để trôi qua như gió thổi ngang hành lang Stoa.',
      quote: 'Chúng ta có hai tai và một miệng là để nghe gấp đôi nói.',
      citation: 'Diogenes Laertius · Quyển VII',
    },
    epictetus: {
      counsel:
        'Lời chỉ trích của người khác nằm ngoài quyền kiểm soát của bạn. Nếu họ nói đúng về một khuyết điểm, hãy cảm ơn và sửa mình; nếu họ nói sai, đó là sự nhầm lẫn của họ, không phải vết nhơ của bạn.',
      quote: 'Nếu ai đó nói xấu bạn, đừng bận tâm bào chữa; hãy trả lời rằng họ chưa biết hết mọi lỗi lầm khác của bạn.',
      citation: 'Enchiridion · Chương 33',
    },
    seneca: {
      counsel:
        'Người khôn ngoan coi sự xúc phạm như tiếng sủa của chó dữ bên đường — nghe thấy nhưng không dừng bước để cắn lại. Sự điềm tĩnh là câu trả lời sắc bén nhất trước cơn giận vô cớ.',
      quote: 'Sức mạnh của tâm hồn lớn đến mức mọi mũi tên lời nói đều rơi xuống trước khi chạm tới nó.',
      citation: 'De Constantia Sapientis',
    },
    marcus: {
      counsel:
        'Trước khi phẫn nộ, hãy tự hỏi: trong quá khứ ta cũng từng hiểu lầm người khác chưa? Hãy giữ tâm trí trong sạch như dòng suối — dù ai ném bùn xuống, nước vẫn tự chảy và gạn đục.',
      quote: 'Cách trả thù tốt nhất là không trở nên giống kẻ đã làm tổn thương mình.',
      citation: 'Meditations · Quyển VI',
    },
  },
  {
    id: 'anxiety',
    roman: 'II',
    title: 'Lo âu về tương lai',
    context: 'Khi tâm trí bị kéo về những kịch bản bất trắc chưa xảy ra và cảm giác bất an kéo dài.',
    zeno: {
      counsel:
        'Lo âu sinh ra khi ta chống lại dòng chảy tự nhiên của sự việc. Hạnh phúc là dòng chảy êm đềm (Euroia Biou): hãy buông bỏ nhu cầu kiểm soát ngày mai và giữ cho phán đoán ngay lúc này được sáng suốt.',
      quote: 'Hạnh phúc là dòng chảy êm đềm của đời sống.',
      citation: 'Stobaeus · Eclogae II',
    },
    epictetus: {
      counsel:
        'Hãy tách biệt điều gì đang ở đây ngay lúc này với điều chỉ tồn tại trong tưởng tượng. Bạn chỉ có thể hành động ở hiện tại; tương lai không nằm trong tay bạn.',
      quote: 'Đừng đòi hỏi sự việc phải diễn ra theo ý muốn; hãy muốn sự việc diễn ra đúng như nó vốn là.',
      citation: 'Enchiridion · Chương 8',
    },
    seneca: {
      counsel:
        'Hãy nhìn thẳng vào điều tồi tệ nhất có thể xảy ra, gọi tên nó và tự hỏi: nếu điều đó xảy ra thật, ta có sống sót và giữ phẩm giá được không? Khi đối diện, bóng ma lo âu sẽ thu nhỏ lại.',
      quote: 'Ta thường đau khổ trong tưởng tượng nhiều hơn là trong thực tế.',
      citation: 'Epistulae Morales · Thư 13',
    },
    marcus: {
      counsel:
        'Đừng để toàn bộ gánh nặng của những năm tháng tương lai đè lên đôi vai chỉ được thiết kế cho ngày hôm nay. Hãy hoàn thành bổn phận của giờ phút này bằng tất cả sự tỉnh thức.',
      quote: 'Đừng để tương lai làm bạn xao động; bạn sẽ đối mặt với nó bằng chính lý trí đang giúp bạn vững vàng hôm nay.',
      citation: 'Meditations · Quyển VII',
    },
  },
  {
    id: 'procrastination',
    roman: 'III',
    title: 'Trì hoãn & Lãng phí thời gian',
    context: 'Khi biết việc cần làm nhưng cứ chần chừ, để ngày tháng trôi qua trong sự xao nhãng.',
    zeno: {
      counsel:
        'Trượt chân còn dễ sửa hơn lỡ lời hay lãng phí một ngày. Không có sự mất mát nào khó bù đắp bằng thời gian đã trôi qua; hãy đặt tay vào việc ngay trước khi thói quen trì hoãn bén rễ.',
      quote: 'Không có gì quý giá hơn thời gian, nhưng ta lại dễ dàng để mất nó nhất.',
      citation: 'Diogenes Laertius · Quyển VII',
    },
    epictetus: {
      counsel:
        'Bạn còn định trì hoãn đến bao giờ mới coi mình xứng đáng với những nguyên tắc cao đẹp nhất? Lý trí đã chỉ ra con đường — bước đi hay không là lựa chọn ngay giây phút này.',
      quote: 'Bạn không còn là một đứa trẻ nữa; thời khắc để sống như một người trưởng thành là ngay bây giờ.',
      citation: 'Enchiridion · Chương 51',
    },
    seneca: {
      counsel:
        'Ta thường giữ chặt tiền bạc nhưng lại hào phóng ném bỏ thời gian — thứ tài sản duy nhất không thể mua lại. Đừng đợi đến tuần sau; kẻ trì hoãn luôn sống ở thì tương lai và bỏ lỡ hiện tại.',
      quote: 'Trong khi ta chờ đợi cuộc sống bắt đầu, thì cuộc sống đã trôi qua mất rồi.',
      citation: 'Epistulae Morales · Thư 1',
    },
    marcus: {
      counsel:
        'Hãy hành động như thể đây là việc cuối cùng trong đời bạn. Gỡ bỏ mọi do dự và sự phân tâm; tập trung toàn bộ tâm trí vào nhiệm vụ trước mắt như một công dân La Mã chân chính.',
      quote: 'Đừng tranh luận thêm nữa về việc một người tốt phải như thế nào. Hãy trở thành người đó.',
      citation: 'Meditations · Quyển X',
    },
  },
  {
    id: 'adversity',
    roman: 'IV',
    title: 'Mất mát & Nghịch cảnh',
    context: 'Khi biến cố ập đến bất ngờ: thất bại, đổ vỡ hoặc mất đi điều ta từng gắn bó sâu sắc.',
    zeno: {
      counsel:
        'Ta từng mất sạch gia sản giữa biển khơi và dạt vào Athens tay trắng, nhưng chính con tàu đắm ấy đã đưa ta tới triết học. Đừng chỉ nhìn vào thứ sóng dữ cuốn đi — hãy nhìn con người mà nghịch cảnh đang rèn nên.',
      quote: 'Ta đã có một chuyến hải trình may mắn khi con tàu bị đắm.',
      citation: 'Diogenes Laertius · Quyển VII',
    },
    epictetus: {
      counsel:
        'Mọi thứ bên ngoài — tài sản, địa vị, thậm chí thân thể — đều là những món đồ ta chỉ được mượn tạm từ vũ trụ. Khi chúng rời đi, đừng nói "ta đã mất", hãy nói "ta đã trả lại".',
      quote: 'Bệnh tật là trở ngại của thân xác, nhưng không phải của ý chí, trừ khi chính ý chí chịu khuất phục.',
      citation: 'Enchiridion · Chương 9',
    },
    seneca: {
      counsel:
        'Ngọn lửa thử vàng, nghịch cảnh thử bậc trượng phu. Một người chưa từng trải qua giông bão sẽ không bao giờ biết sức chịu đựng thực sự của con tàu mình đang lái.',
      quote: 'Không ai bất hạnh hơn kẻ chưa từng gặp nghịch cảnh, vì họ chưa từng có cơ hội thử thách chính mình.',
      citation: 'De Providentia',
    },
    marcus: {
      counsel:
        'Đừng than trách "sao điều này lại xảy ra với ta?", hãy nói "ta thật may mắn vì dù việc này xảy ra, ta vẫn không gục ngã, không oán hận và không sợ hãi".',
      quote: 'Ngọn lửa biến mọi thứ ném vào nó thành ánh sáng và sức nóng.',
      citation: 'Meditations · Quyển IV',
    },
  },
  {
    id: 'pressure',
    roman: 'V',
    title: 'Áp lực công việc & Kỳ vọng',
    context: 'Khi trách nhiệm chồng chất, nhiều người đòi hỏi và tâm trí có nguy cơ kiệt sức.',
    zeno: {
      counsel:
        'Đích đến của đời người không phải sự bận rộn vô tận, mà là sống thuận theo tự nhiên và giữ Tứ Đức trọn vẹn. Khi áp lực dâng cao, hãy thu gọn ham muốn và làm tròn bổn phận trước mắt với sự điềm đạm.',
      quote: 'Mục tiêu tối hậu của cuộc sống là sống thuận theo tự nhiên, tức là sống thuận theo đức hạnh.',
      citation: 'Diogenes Laertius · Quyển VII',
    },
    epictetus: {
      counsel:
        'Hãy phân biệt rạch ròi giữa nỗ lực hết mình và kết quả cuối cùng. Bạn chịu trách nhiệm về sự chuẩn bị và tính chính trực của mình; kết quả còn phụ thuộc vào vô số yếu tố ngoài tầm tay.',
      quote: 'Hãy làm tốt phần việc được giao trên sân khấu cuộc đời, dù vai diễn ấy dài hay ngắn.',
      citation: 'Enchiridion · Chương 17',
    },
    seneca: {
      counsel:
        'Bận rộn liên miên không đồng nghĩa với sống sâu sắc. Hãy dành những khoảng tĩnh lặng ngắn mỗi ngày để tâm trí thở, sắp xếp lại thứ tự ưu tiên và cắt bỏ những việc vô nghĩa.',
      quote: 'Tâm trí cần được nghỉ ngơi đúng lúc để quay lại công việc với sức mạnh sắc bén hơn.',
      citation: 'De Tranquillitate Animi',
    },
    marcus: {
      counsel:
        'Hãy làm từng việc một, chậm rãi nhưng dứt khoát. Đừng để sự hối hả đánh cắp phẩm chất của từng hành động. Mọi việc làm với sự tỉnh thức đều mang lại sự an tĩnh.',
      quote: 'Hãy thực hiện mỗi hành động trong đời như thể đó là hành động cuối cùng của bạn.',
      citation: 'Meditations · Quyển II',
    },
  },
  {
    id: 'envy',
    roman: 'VI',
    title: 'So sánh & Đố kỵ',
    context: 'Khi thấy người khác thành công hơn, được tán dương hơn và lòng tự tôn bắt đầu dao động.',
    zeno: {
      counsel:
        'Của cải, danh tiếng hay địa vị chỉ là những điều trung tính — không làm ta cao quý hơn cũng chẳng làm ta thấp kém đi. Thứ duy nhất đáng giữ là nhân cách công chính và tâm trí tự chủ.',
      quote: 'Đức hạnh tự thân nó đã đủ cho hạnh phúc.',
      citation: 'Diogenes Laertius · Quyển VII',
    },
    epictetus: {
      counsel:
        'Mọi danh vọng hay tài sản đều có cái giá của nó: sự nịnh bợ, đánh đổi tự do hoặc đánh mất giấc ngủ. Nếu bạn không chịu trả cái giá đó, đừng ghen tị với phần thưởng của họ.',
      quote: 'Đừng bao giờ so sánh mình với người khác; hãy giữ mắt nhìn vào chính phẩm hạnh của bạn.',
      citation: 'Enchiridion · Chương 25',
    },
    seneca: {
      counsel:
        'Người nhìn lên người giàu có hơn sẽ luôn thấy mình thiếu thốn. Hãy nhìn xuống những người ít hơn mình và nhận ra sự đủ đầy bạn đang nắm giữ ngay lúc này.',
      quote: 'Không ai tận hưởng được những gì mình có nếu cứ mãi ngước nhìn những gì thuộc về kẻ khác.',
      citation: 'Epistulae Morales · Thư 15',
    },
    marcus: {
      counsel:
        'Lời khen của đám đông chỉ là tiếng vang thoáng qua, không làm một viên ngọc quý giá hơn và cũng không làm nó tầm thường đi. Giá trị của bạn nằm ở hành động công chính của chính bạn.',
      quote: 'Mọi thứ đẹp đẽ đều tự thân nó đẹp, không cần sự tán dương làm phần phụ.',
      citation: 'Meditations · Quyển IV',
    },
  },
];
