export type VirtueKey = 'wisdom' | 'courage' | 'justice' | 'temperance';

export interface VirtueMeta {
  key: VirtueKey;
  roman: string;
  name: string;
  latin: string;
  essence: string;
}

export const VIRTUE_META: VirtueMeta[] = [
  {
    key: 'wisdom',
    roman: 'I',
    name: 'Trí Tuệ',
    latin: 'Sophia · Prudentia',
    essence: 'Phân biệt điều thiện, điều ác và điều trung tính để hành xử sáng suốt trong mọi hoàn cảnh.',
  },
  {
    key: 'courage',
    roman: 'II',
    name: 'Dũng Cảm',
    latin: 'Andreia · Fortitudo',
    essence: 'Đứng vững trước nghịch cảnh, nỗi sợ và áp lực số đông để bảo vệ chân lý.',
  },
  {
    key: 'justice',
    roman: 'III',
    name: 'Công Lý',
    latin: 'Dikaiosyne · Iustitia',
    essence: 'Sống tử tế, công bằng và phụng sự cộng đồng nhân loại bằng tinh thần vị tha.',
  },
  {
    key: 'temperance',
    roman: 'IV',
    name: 'Tiết Độ',
    latin: 'Sophrosyne · Temperantia',
    essence: 'Tự chủ trước dục vọng, giận dữ và phù hoa để giữ tâm trí quân bình.',
  },
];

export interface StoicQuote {
  id: string;
  roman: string;
  virtue: VirtueKey;
  author: 'Zeno xứ Citium' | 'Epictetus' | 'Seneca' | 'Marcus Aurelius';
  source: string;
  text: string;
  reflection: string;
}

export const STOIC_QUOTES: StoicQuote[] = [
  {
    id: 'w1',
    roman: 'I',
    virtue: 'wisdom',
    author: 'Epictetus',
    source: 'Enchiridion · Chương 1',
    text: 'Có những điều nằm trong quyền kiểm soát của ta và có những điều không thuộc về ta.',
    reflection: 'Bình an bắt đầu ở giây phút ta ngừng đòi hỏi thế giới phải vận hành theo ý muốn cá nhân.',
  },
  {
    id: 'w2',
    roman: 'II',
    virtue: 'wisdom',
    author: 'Marcus Aurelius',
    source: 'Meditations · Quyển IV',
    text: 'Mọi thứ bạn nhìn thấy đều đang biến đổi; chính vũ trụ là sự chuyển hóa, và đời sống là những gì tư tưởng tạo nên.',
    reflection: 'Đừng bám víu vào trạng thái nhất thời; hãy quan sát sự đổi thay bằng con mắt điềm tĩnh.',
  },
  {
    id: 'w3',
    roman: 'III',
    virtue: 'wisdom',
    author: 'Seneca',
    source: 'Epistulae Morales · Thư 16',
    text: 'Triết học không phải trò tiêu khiển cho giờ nhàn rỗi; nó uốn nắn tâm hồn và giữ bánh lái giữa giông bão.',
    reflection: 'Giá trị của triết lý nằm ở từng quyết định nhỏ lúc ta mệt mỏi nhất.',
  },
  {
    id: 'w4',
    roman: 'IV',
    virtue: 'wisdom',
    author: 'Zeno xứ Citium',
    source: 'Diogenes Laertius · Quyển VII',
    text: 'Chúng ta có hai tai và một miệng là để lắng nghe nhiều gấp đôi nói.',
    reflection: 'Trí tuệ bắt đầu từ sự tĩnh lặng biết quan sát trước khi vội vã phán xét.',
  },
  {
    id: 'c1',
    roman: 'V',
    virtue: 'courage',
    author: 'Seneca',
    source: 'Epistulae Morales · Thư 13',
    text: 'Ta thường đau khổ trong tưởng tượng nhiều hơn là trong thực tế.',
    reflection: 'Hãy gọi tên nỗi sợ bằng ánh sáng lý trí; phần lớn bóng tối sẽ tự tan biến.',
  },
  {
    id: 'c2',
    roman: 'VI',
    virtue: 'courage',
    author: 'Marcus Aurelius',
    source: 'Meditations · Quyển V',
    text: 'Vật cản của hành động thúc đẩy hành động. Điều đứng chắn lối trở thành chính con đường.',
    reflection: 'Nghịch cảnh là lò lửa thử thách phẩm chất mà sự thuận lợi không bao giờ mang lại.',
  },
  {
    id: 'c3',
    roman: 'VII',
    virtue: 'courage',
    author: 'Epictetus',
    source: 'Discourses · Quyển I',
    text: 'Khó khăn là thước đo cho thấy con người thực sự là ai.',
    reflection: 'Không ai rèn được bản lĩnh chỉ bằng những lời tuyên bố khi trời yên biển lặng.',
  },
  {
    id: 'c4',
    roman: 'VIII',
    virtue: 'courage',
    author: 'Zeno xứ Citium',
    source: 'Diogenes Laertius · Quyển VII',
    text: 'Ta đã có một chuyến hải trình may mắn khi con tàu bị đắm.',
    reflection: 'Mất sạch tài sản bên ngoài lại là cơ hội để ta tìm thấy gia tài bất khả xâm phạm bên trong.',
  },
  {
    id: 'j1',
    roman: 'IX',
    virtue: 'justice',
    author: 'Marcus Aurelius',
    source: 'Meditations · Quyển IX',
    text: 'Điều gì không có lợi cho tổ ong thì cũng không có lợi cho con ong.',
    reflection: 'Phẩm giá cá nhân gắn liền với trách nhiệm nâng đỡ cộng đồng quanh mình.',
  },
  {
    id: 'j2',
    roman: 'X',
    virtue: 'justice',
    author: 'Seneca',
    source: 'Epistulae Morales · Thư 95',
    text: 'Bất cứ nơi nào có một con người, nơi đó có cơ hội để làm điều thiện.',
    reflection: 'Lòng nhân ái là sức mạnh chủ động, không chờ đợi sự đền đáp.',
  },
  {
    id: 'j3',
    roman: 'XI',
    virtue: 'justice',
    author: 'Epictetus',
    source: 'Enchiridion · Chương 42',
    text: 'Khi ai đó làm điều sai trái với bạn, hãy nhớ họ hành động vì lầm tưởng rằng điều đó đúng với họ.',
    reflection: 'Hiểu gốc rễ sai lầm của người khác giúp ta giữ lòng công minh thay vì nuôi hận thù.',
  },
  {
    id: 'j4',
    roman: 'XII',
    virtue: 'justice',
    author: 'Zeno xứ Citium',
    source: 'Plutarch · De Alexandri Magni Fortuna',
    text: 'Mọi người đều là công dân của một cộng đồng chung, sống dưới một trật tự lý trí duy nhất.',
    reflection: 'Vượt qua ranh giới thân phận để đối xử với tha nhân bằng sự công bằng và tôn trọng.',
  },
  {
    id: 't1',
    roman: 'XIII',
    virtue: 'temperance',
    author: 'Seneca',
    source: 'Epistulae Morales · Thư 2',
    text: 'Người nghèo không phải người có ít, mà là người luôn khát khao nhiều hơn.',
    reflection: 'Sự tự do vật chất bắt đầu khi ta biết điểm dừng của nhu cầu.',
  },
  {
    id: 't2',
    roman: 'XIV',
    virtue: 'temperance',
    author: 'Marcus Aurelius',
    source: 'Meditations · Quyển VII',
    text: 'Rất ít điều là cần thiết để sống một cuộc đời hạnh phúc; tất cả đều nằm trong cách bạn tư duy.',
    reflection: 'Gỡ bỏ bớt sự ồn ào bên ngoài để nghe rõ nhịp đập của lý trí.',
  },
  {
    id: 't3',
    roman: 'XV',
    virtue: 'temperance',
    author: 'Epictetus',
    source: 'Enchiridion · Chương 33',
    text: 'Hãy giữ sự im lặng phần lớn thời gian; chỉ nói những điều cần thiết và bằng ít lời nhất.',
    reflection: 'Kiểm soát lời nói là bước tập dượt đầu tiên để làm chủ tâm trí.',
  },
  {
    id: 't4',
    roman: 'XVI',
    virtue: 'temperance',
    author: 'Zeno xứ Citium',
    source: 'Stobaeus · Eclogae II',
    text: 'Hạnh phúc là dòng chảy êm đềm của đời sống.',
    reflection: 'Tiết độ giúp tâm hồn không chao đảo trước được mất, giữ nhịp sống phẳng lặng như mặt hồ.',
  },
];

export function getDailyQuote(date = new Date()): StoicQuote {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return STOIC_QUOTES[dayOfYear % STOIC_QUOTES.length];
}
