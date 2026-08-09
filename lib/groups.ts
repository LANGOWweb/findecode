export type Lesson = {
  title: string;
  desc: string;
  free: boolean;
};

export type Group = {
  id: string;
  index: number;
  dotClass: string;
  ageLabel: string;
  name: string;
  pricePerLesson: string;
  bundlePrice: string;
  featured?: boolean;
  lessons: Lesson[];
};

export const groups: Group[] = [
  {
    id: "nhom-1",
    index: 1,
    dotClass: "g1",
    ageLabel: "12–17 tuổi",
    name: "Hiểu về tiền",
    pricePerLesson: "99.000đ",
    bundlePrice: "299.000đ",
    lessons: [
      { title: "01. Tiền là gì?", desc: "Hiểu bản chất, nguồn gốc và vai trò của tiền", free: true },
      { title: "02. Vì sao có người giàu, có người nghèo?", desc: "Thu nhập – tài sản – dòng tiền – tài sản ròng", free: true },
      { title: "03. Tiền của bạn đi đâu?", desc: "Nhu cầu – mong muốn – chi tiêu – tiết kiệm", free: false },
      { title: "04. Vì sao tiền hôm nay có giá trị hơn tiền ngày mai?", desc: "Lạm phát & sức mua", free: false },
      { title: '05. Lãi kép — "quả cầu tuyết" của tiền', desc: "Thời gian & tái đầu tư", free: false },
      { title: "06. Tư duy tiền bạc của người trưởng thành", desc: "Kiếm – giữ – bảo vệ – làm tiền sinh tiền", free: false },
    ],
  },
  {
    id: "nhom-2",
    index: 2,
    dotClass: "g2",
    ageLabel: "18–25 tuổi",
    name: "Làm chủ tiền",
    pricePerLesson: "199.000đ",
    bundlePrice: "599.000đ",
    lessons: [
      { title: "07. Lương 10 triệu: bạn thực sự có bao nhiêu tiền?", desc: "Thu nhập thực, thuế, bảo hiểm, dòng tiền", free: true },
      { title: "08. Nghệ thuật quản lý tiền", desc: "Ngân sách & kiểm soát dòng tiền", free: true },
      { title: "09. Quỹ dự phòng — chiếc phao cứu sinh tài chính", desc: "Nền tảng an toàn tài chính", free: false },
      { title: "10. Thẻ tín dụng, trả góp và vay tiền", desc: "Lãi suất – phí – dư nợ – rủi ro nợ", free: false },
      { title: "11. 7 cái bẫy tài chính người trẻ rất dễ mắc", desc: "FOMO – tiêu dùng – đầu tư theo đám đông", free: false },
      { title: "12. Bảo vệ tiền trước khi nghĩ đến làm giàu", desc: "Quản trị rủi ro & bảo hiểm", free: false },
    ],
  },
  {
    id: "nhom-3",
    index: 3,
    dotClass: "g3",
    ageLabel: "26–35 tuổi",
    name: "Kiếm tiền & xây vốn",
    pricePerLesson: "499.000đ",
    bundlePrice: "1.599.000đ",
    featured: true,
    lessons: [
      { title: "13. Muốn giàu, trước hết phải tăng năng lực kiếm tiền", desc: "Human Capital & tăng thu nhập", free: true },
      { title: "14. Một nghề hay nhiều nguồn thu nhập?", desc: "Active income & passive income", free: true },
      { title: "15. Từ tiền tiết kiệm đến vốn đầu tư", desc: "Biến tiền nhàn rỗi thành vốn", free: false },
      { title: "16. Đầu tư là gì?", desc: "Đầu tư – đầu cơ – đánh bạc", free: false },
      { title: "17. Làm sao biết một khoản đầu tư có đáng tiền?", desc: "Lợi nhuận – rủi ro – dòng tiền – giá trị", free: false },
      { title: "18. Bản đồ các kênh đầu tư", desc: "Tiền gửi – trái phiếu – cổ phiếu – vàng – BĐS – quỹ – tài sản số", free: false },
    ],
  },
  {
    id: "nhom-4",
    index: 4,
    dotClass: "g4",
    ageLabel: "Có vốn đầu tư",
    name: "Xây tài sản & tự do tài chính",
    pricePerLesson: "999.000đ",
    bundlePrice: "3.499.000đ",
    lessons: [
      { title: "19. Tài sản tốt là gì?", desc: "Dòng tiền, thanh khoản, đòn bẩy", free: true },
      { title: "20. Dòng tiền vận hành nền kinh tế như thế nào?", desc: "Tiền tệ – tín dụng – dòng vốn", free: true },
      { title: "21. Ngân hàng kiếm tiền từ đâu?", desc: "Tiền gửi – tín dụng – lãi suất", free: false },
      { title: "22. Fed, ngân hàng trung ương và túi tiền của bạn", desc: "Chính sách tiền tệ & giá tài sản", free: false },
      { title: '23. Bao nhiêu tiền thì được gọi là "tự do tài chính"?', desc: "Tài sản – dòng tiền – chi phí sống", free: false },
      { title: '24. Xây dựng "hệ thống tài chính cá nhân" của riêng bạn', desc: "Chiến lược tài chính dài hạn", free: false },
    ],
  },
];
