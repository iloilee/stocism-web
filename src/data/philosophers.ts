import type { SceneStage } from '../canvas/sceneState';

export interface PhilosopherPillar {
  id: Extract<SceneStage, 'epictetus' | 'seneca' | 'marcus'>;
  roman: string;
  name: string;
  years: string;
  archetype: string;
  accent: string;
  work: string;
  biography: string;
  principles: [string, string, string];
  quote: string;
}

export const PHILOSOPHERS: PhilosopherPillar[] = [
  {
    id: 'epictetus',
    roman: 'I',
    name: 'Epictetus',
    years: '50 – 135 SCN',
    archetype: 'Người Nô Lệ · Tự Do Tuyệt Đối',
    accent: '#D8DEE9',
    work: 'Enchiridion (Sổ Tay Khắc Kỷ)',
    biography:
      'Sinh ra trong thân phận nô lệ tại Hierapolis với đôi chân tật nguyền, Epictetus chứng minh rằng xiềng xích chỉ trói được thân xác chứ không chạm tới lý trí. Sau khi được trả tự do, ông lập trường triết học tại Nicopolis và dạy rằng mọi khổ đau đều bắt nguồn từ việc cố kiểm soát những điều vốn không thuộc về mình.',
    principles: [
      'Lưỡng phân kiểm soát: Chỉ đầu tư tâm lực vào ý chí, phán đoán và hành động của chính mình.',
      'Chủ quyền nội tâm: Không ai có thể làm tổn thương bạn nếu chính bạn không đồng ý tiếp nhận.',
      'Tĩnh lặng trước biến cố: Sự việc tự thân vô tri; chính diễn giải của ta mới sinh ra phiền não.',
    ],
    quote:
      'Con người không bị xáo trộn bởi sự vật, mà bởi cách họ nhìn nhận sự vật.',
  },
  {
    id: 'seneca',
    roman: 'II',
    name: 'Lucius Annaeus Seneca',
    years: '4 TCN – 65 SCN',
    archetype: 'Chính Khách · Làm Chủ Thời Gian',
    accent: '#D48C46',
    work: 'Epistulae Morales (Những Bức Thư Đạo Đức)',
    biography:
      'Là kịch tác gia, chính khách và cố vấn hoàng gia giữa tâm bão quyền lực La Mã, Seneca thấu hiểu sự mong manh của danh vọng và thời gian. Qua những bức thư gửi Lucilius và luận thuyết về sự ngắn ngủi của đời người, ông nhắc ta sống tỉnh thức từng giờ như thể đó là tài sản duy nhất không thể thu hồi.',
    principles: [
      'Chúng ta không thiếu thời gian: Ta chỉ phung phí quá nhiều thời gian vào những điều phù phiếm.',
      'Tập dượt nghịch cảnh (Premeditatio Malorum): Hình dung mất mát trước khi nó tới để tâm trí không hoảng loạn.',
      'Giàu có đích thực là biết đủ: Ai làm chủ được ham muốn thì không còn là nô lệ của hoàn cảnh.',
    ],
    quote:
      'Không phải cuộc đời ngắn ngủi, mà chính chúng ta đã làm cho nó trở nên ngắn ngủi.',
  },
  {
    id: 'marcus',
    roman: 'III',
    name: 'Marcus Aurelius',
    years: '121 – 180 SCN',
    archetype: 'Hoàng Đế · Bổn Phận & Khiêm Nhường',
    accent: '#C8A96A',
    work: 'Meditations (Suy Tưởng)',
    biography:
      'Nắm giữ quyền lực tối cao của Đế chế La Mã trong những năm tháng dịch bệnh và chiến tranh biên cương, Marcus Aurelius vẫn viết nhật ký tự vấn mỗi đêm dưới ánh đèn lều quân sự. Cuốn Suy Tưởng không viết cho công chúng — đó là thành trì nội tâm để một vị hoàng đế giữ mình khiêm nhường và công chính.',
    principles: [
      'Thành trì nội tâm: Tâm trí biết quay vào bên trong luôn tìm thấy sự bình yên không gì xâm phạm được.',
      'Yêu lấy định mệnh (Amor Fati): Biến trở ngại trên đường đi thành chính con đường dẫn tới phẩm hạnh.',
      'Hành động vì công ích: Con người sinh ra để nâng đỡ nhau như hai hàm răng, hai bàn tay.',
    ],
    quote:
      'Hãy thu mình vào thành trì nội tâm; ở đó, lý trí là vị chủ nhân bất khả xâm phạm.',
  },
];
