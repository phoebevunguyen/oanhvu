export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  details: string[];
  companyUrl?: string;
  companyDescription?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  role: string;
  achievements?: string;
  company: string;
  category: 'released' | 'upcoming' | 'marketing';
  categoryLabel: string;
  summary: string;
  poster?: string;
  gallery: string[];
  links?: {
    imdb?: string;
    netflix?: string;
    galaxyPlay?: string;
    youtube?: string;
    facebook?: string;
    tiktok?: string;
  };
}

export interface AwardItem {
  title: string;
  description: string | string[];
}

export interface CourseItem {
  name: string;
  organization: string;
  date: string;
}

export interface TranslationSchema {
  nav: {
    about: string;
    experience: string;
    portfolio: string;
    awards: string;
    contact: string;
    downloadCv: string;
  };
  hero: {
    title: string;
    role: string;
    quote: string;
    cta: string;
  };
  about: {
    title: string;
    p1: string;
    p2?: string;
    p3?: string;
  };
  experience: {
    title: string;
    clickToDetail: string;
  };
  portfolio: {
    title: string;
    tabs: {
      released: string;
      upcoming: string;
      marketing: string;
    };
    producer: string;
    status: string;
    achievement: string;
    role: string;
    viewDetails: string;
  };
  awards: {
    title: string;
    awardsSubtitle: string;
    coursesSubtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    connect: string;
    email: string;
    phone: string;
    zalo: string;
    facebook: string;
    linkedin: string;
    imdb: string;
    call: string;
    sendEmail: string;
  };
  modal: {
    close: string;
    links: string;
  };
}

export const content: {
  vn: TranslationSchema & { experiences: ExperienceItem[]; projects: ProjectItem[]; awardsList: AwardItem[]; coursesList: CourseItem[] };
  en: TranslationSchema & { experiences: ExperienceItem[]; projects: ProjectItem[]; awardsList: AwardItem[]; coursesList: CourseItem[] };
} = {
  vn: {
    nav: {
      about: 'Về tôi',
      experience: 'Kinh nghiệm',
      portfolio: 'Sản phẩm',
      awards: 'Giải thưởng',
      contact: 'Liên hệ',
      downloadCv: 'Tải CV',
    },
    hero: {
      title: 'Vũ Nguyễn Hoàng Oanh',
      role: 'Người kể chuyện',
      quote: '"Mình tin vào sức mạnh của những câu chuyện. Chúng ta kết nối với nhau, cùng trải nghiệm các cung bậc cảm xúc và cùng tin vào những thứ vô hình thông qua những câu chuyện được kể từ đời này qua đời khác."',
      cta: 'Liên hệ hợp tác',
    },
    about: {
      title: 'Điều gì đưa mình đến với con đường làm phim',
      p1: 'Bắt đầu sự nghiệp trong ngành marketing, mình luôn thích dùng những câu chuyện để đưa sản phẩm đến gần với khách hàng. Và rồi mình bị hấp dẫn bởi khả năng kể chuyện của phim ảnh. Không chỉ kể chuyện, phim ảnh đem đến mình những trải nghiệm cảm xúc sống động, những câu hỏi nhức nhối và những góc nhìn rất khác về cuộc đời. Ngay trước đại dịch Covid, mình đã có quyết định bước ngoặc là dấn thân vào ngành phim từ con số 0.',
      p2: 'Những năm tháng làm phim giúp mình thấu hiểu bản thân và thế giới xung quanh một cách sâu sắc hơn, giúp mình trưởng thành và rộng mở hơn. Vì vậy mình tiếp tục hành trình làm phim để được kể những câu chuyện chạm đến người khác và đem đến cho họ những suy tư trăn trở mà chính mình luôn có trong cuộc sống.',
      p3: 'Khi làm phim thương mại, mình không chỉ kể chuyện bằng cảm xúc hay góc nhìn cá nhân, mình kể chuyện bằng tư duy của một người làm marketing, mình nhìn thị trường và đặt khán giả làm trung tâm để tạo ra những kịch bản có tính thương mại cao.',
    },
    experience: {
      title: 'Hành trình sự nghiệp',
      clickToDetail: 'Click để xem chi tiết',
    },
    portfolio: {
      title: 'PORTFOLIO',
      tabs: {
        released: 'Phim đã phát hành',
        upcoming: 'Phim đang phát triển',
        marketing: 'Chiến dịch marketing',
      },
      producer: 'Nhà sản xuất / Đối tác',
      status: 'Trạng thái',
      achievement: 'Thành tích',
      role: 'Vai trò',
      viewDetails: 'Xem chi tiết',
    },
    awards: {
      title: 'Giải thưởng & Khóa học',
      awardsSubtitle: 'GIẢI THƯỞNG',
      coursesSubtitle: 'KHOÁ HỌC ĐÃ THAM GIA',
    },
    contact: {
      title: 'Kết nối với tôi và cùng kể những câu chuyện tiếp theo',
      subtitle: 'Hãy kết nối với tôi để cùng tạo nên những tác phẩm ấn tượng.',
      connect: 'Kết nối',
      email: 'Email',
      phone: 'Điện thoại',
      zalo: 'Zalo',
      facebook: 'Facebook',
      linkedin: 'LinkedIn',
      imdb: 'IMDB',
      call: 'Gọi điện',
      sendEmail: 'Gửi Email',
    },
    modal: {
      close: 'Đóng',
      links: 'Liên kết',
    },
    experiences: [
      {
        id: 'exp1',
        role: 'Biên kịch tự do',
        company: 'Freelance',
        duration: '2025 - Hiện tại',
        details: [
          'Dòng Máu Anh Hùng 2 - Nhạn Trắng Cà Mau | Chánh Phương Film: giai đoạn phát triển kịch bản (pending)',
          'Án Mạng Núi Cấm | 89sGroup: giai đoạn hậu kỳ',
          'Linh Trạm – Bậc Thầy Giải Nghiệp | CangProduction: giai đoạn tiền kỳ'
        ],
      },
      {
        id: 'exp2',
        role: 'Biên kịch',
        company: '89sGroup',
        duration: '2020 - 2025',
        details: [
          'Thành công doanh thu phòng vé: Biên kịch các phim điện ảnh đạt doanh thu phòng vé cao tại Việt Nam: Siêu Lừa Gặp Siêu Lầy (121 tỷ VNĐ) và Quỷ Cẩu (108 tỷ VNĐ).',
          'Lập kế hoạch chiến lược & Phát triển Concept: Phối hợp với đội ngũ Marketing và Design để xây dựng visual concept, kế hoạch nội dung sáng tạo và kịch bản truyền thông, đảm bảo đồng nhất với linh hồn thương hiệu cốt lõi và mục tiêu thương mại của bộ phim.',
          'Định vị Thương hiệu Tài năng: Xây dựng và duy trì nhận diện thương hiệu nhất quán cho Đạo diễn Võ Thanh Hòa và Talent Team trên nhiều nền tảng, tăng cường vị thế trong ngành và mức độ tương tác của khán giả.'
        ],
      },
      {
        id: 'exp3',
        role: 'Freelance Marketing Specialist',
        company: 'Freelance',
        duration: '2017 - 2020',
        details: [
          'Giám sát sản xuất sáng tạo: Quản lý nội dung mạng xã hội hàng ngày & Giám sát sản xuất vật phẩm POSM và OOH để đảm bảo tuân thủ 100% Nguyên tắc Nhận diện Thương hiệu cho Chuỗi F&B (Kombo/ Lee BBQ/ Bangkok Daily Restaurant).',
          'Xây dựng Nhận diện Thương hiệu và Key Visuals cho Hệ thống Công nghệ Vận tải & Logistics (SmartWay).',
          'Ra mắt Thương hiệu: Thực hiện chiến dịch khai trương Phương Nam Book City trên Facebook, đạt tất cả KPI về nhận diện thương hiệu trong 6 tháng.',
          'Marketing Điện ảnh: Quản lý nội dung mạng xã hội hàng ngày cho Starlight Cinema trong hơn 1 năm, thúc đẩy lượng đặt vé trực tuyến.',
          'SEO & PR: Phối hợp với Admicro (Kênh14, VNExpress) để viết các bài PR chiến lược cho các ứng dụng công nghệ và thương hiệu thời trang (Cocosin, Dottie).'
        ],
      },
      {
        id: 'exp4',
        role: 'Marketing Supervisor',
        company: 'Saigon Innovation Hub',
        companyUrl: 'https://sihub.gov.vn/',
        companyDescription: 'Saigon Innovation Hub là dự án của chính phủ nhằm thúc đẩy cộng đồng khởi nghiệp và đổi mới sáng tạo thông qua việc hỗ trợ không gian làm việc, tổ chức sự kiện, kết nối nguồn nhân lực, cố vấn và nhà đầu tư.',
        duration: '2016 - 2017',
        details: [
          'Lập kế hoạch và triển khai các hoạt động marketing và truyền thông trên 4 kênh chính gồm: sự kiện, PR, email marketing và Facebook fanpage.',
          'Xây dựng web-app đặt phòng giúp SIHUB và cộng đồng startup, giúp tiết kiệm ít nhất 40% thời gian và nguồn lực trong quá trình vận hành',
          'Tổ chức hội thảo/workshop/bootcamp hàng tuần với tỷ lệ kín chỗ cao. Một số chương trình tiêu biểu gồm: Leader’s Project Bootcamp, IPP TOT Bootcamp và chuỗi sự kiện Startup Night.'
        ],
      },
      {
        id: 'exp5',
        role: 'Digital Marketing Executive',
        company: 'YouNet Group',
        companyUrl: 'https://www.younetgroup.com/vi/',
        companyDescription: 'YouNet Group là tập đoàn tiên phong cung cấp hệ sinh thái Data Intelligence cho Digital Commerce tại Đông Nam Á, bao gồm các giải pháp đo lường, quản trị đồng bộ, mở rộng và cải tiến chuỗi hoạt động marketing',
        duration: '2015 - 2016',
        details: [
          'Xây dựng và quản lý chiến lược nội dung trên social media cho các công ty thành viên, triển khai các hoạt động marketing tích hợp phù hợp với KPI kinh doanh.',
          'Phân tích dữ liệu & Social Listening: Sử dụng các công cụ social listening và CRM của công ty (YouNet, Buzzmetrics, Social Care) để nghiên cứu thị trường, phân tích đối thủ cạnh tranh và theo dõi brand sentiment cho các khách hàng như Kimberly-Clark, Orion và Vinasoy. Chuyển đổi dữ liệu thô thành các báo cáo insight chuyên sâu và đề xuất chiến lược marketing.'
        ],
      },
    ],
    projects: [
      {
        id: 'proj0',
        title: 'Án Mạng Karaoke',
        year: '2026',
        role: 'Biên kịch',
        company: '89s Group',
        achievements: 'Đề cử hạng mục "Sáng tạo xuất sắc" tại giải thưởng Ngôi Sao Xanh',
        category: 'released',
        categoryLabel: 'Phim điện ảnh',
        summary: 'Tác phẩm điện ảnh kinh dị – trinh thám của 89s Group do đạo diễn Hoàng Lê thực hiện. Với câu hỏi đầy ám ảnh "Có một giọng hát đáng chết?", bộ phim dẫn dắt khán giả vào hành trình giải mã vụ án mạng kỳ bí đan xen những yếu tố tâm lý kịch tính.',
        poster: '/images/anmangkaraoke-poster.jpg',
        gallery: ['/images/anmangkaraoke-hinh1.jpg', '/images/anmangkaraoke-hinh2.jpg', '/images/anmangkaraoke-hinh3.jpg'],
      },
      {
        id: 'proj2',
        title: 'Quỷ Cẩu',
        year: '2023',
        role: 'Biên kịch',
        company: '89sGroup',
        achievements: 'Đạt doanh thu 108 tỷ VNĐ',
        category: 'released',
        categoryLabel: 'Phim điện ảnh',
        summary: 'Tác phẩm phim điện ảnh kinh dị lấy cảm hứng từ câu chuyện dân gian "Chó đội nón mê". Phim đi sâu khai thác những góc tối của con người, nghiệp báo gia đình và đạt tiếng vang lớn với doanh thu ấn tượng 108 tỷ VNĐ.',
        poster: '/images/quycau-poster.jpg',
        gallery: ['/images/quycau-hinh1.jpg', '/images/quycau-hinh2.jpg', '/images/quycau-hinh3.jpg'],
        links: {
          imdb: 'https://www.imdb.com/title/tt30611573/?ref_=fn_t_1',
          galaxyPlay: 'https://galaxyplay.vn/title/quy-cau',
        },
      },
      {
        id: 'proj1',
        title: 'Siêu Lừa Gặp Siêu Lầy',
        year: '2023',
        role: 'Biên kịch',
        company: '89sGroup',
        achievements: 'Đạt doanh thu 121 tỷ VNĐ',
        category: 'released',
        categoryLabel: 'Phim điện ảnh',
        summary: 'Bộ phim điện ảnh hài hước, kịch tính xoay quanh các phi vụ lừa đảo tinh vi, những cú lừa lém lỉnh giữa các tay lừa đảo chuyên nghiệp. Phim chiếu rạp thu hút sự quan tâm lớn của khán giả cả nước và đạt mốc doanh thu trăm tỷ cực kỳ ấn tượng.',
        poster: '/images/sieulaygapsieulua-poster.jpg',
        gallery: ['/images/sieulaygapsieulua-hinh1.jpg', '/images/sieulaygapsieulua-hinh2.jpg', '/images/sieulaygapsieulua-hinh3.jpg', '/images/sieulaygapsieulua-hinh4.jpg'],
        links: {
          imdb: 'https://www.imdb.com/title/tt26938241',
          netflix: 'https://www.netflix.com/watch/81676438',
        },
      },
      {
        id: 'proj3',
        title: 'Tuổi Trẻ Giá Bao Nhiêu',
        year: '2024',
        role: 'Biên kịch',
        company: 'SK Pictures',
        achievements: 'Phát sóng trên kênh truyền hình quốc gia VTV3',
        category: 'released',
        categoryLabel: 'Phim truyền hình',
        summary: 'Bộ phim truyền hình dài tập xoay quanh hành trình khởi nghiệp, va vấp cuộc đời và các mối quan hệ tình cảm, gia đình phức tạp của thế hệ trẻ ngày nay. Tác phẩm mang thông điệp tích cực và định hướng giá trị cuộc sống sâu sắc.',
        poster: '/images/tuoitregiabaonhieu-poster.jpg',
        gallery: [],
        links: {
          youtube: 'https://www.youtube.com/playlist?list=PLL0b_qIPgmjAdUmi2tn3tkK4ySvHruFKz',
        },
      },
      {
        id: 'proj4',
        title: 'Thời Tới Cản Không Kịp',
        year: '2022',
        role: 'Biên kịch',
        company: '89sGroup',
        achievements: 'Phát hành trên nền tảng TrueID & FPT Play',
        category: 'released',
        categoryLabel: 'Web Series',
        summary: 'Chuỗi phim hài ngắn (Web Series) vui nhộn phản ánh các vấn đề thời sự, xu hướng và những câu chuyện hài hước dở khóc dở cười đời thường, thu hút hàng triệu lượt xem trên các nền tảng số.',
        poster: '/images/thoitoicankhongkip-poster.jpg',
        gallery: [],
        links: {
          galaxyPlay: 'https://fptplay.vn/xem-video/thoi-toi-can-khong-kip-672c3af11c6b4a7226e01c77',
        },
      },
      {
        id: 'proj5',
        title: 'Thiên Tài Của Mẹ',
        year: '2023',
        role: 'Biên kịch',
        company: 'Đoàn phim 14-Day',
        achievements: 'Thắng giải "Phim Ngắn Xuất Sắc Nhất" tại cuộc thi 14-Day Short Film 2023',
        category: 'released',
        categoryLabel: 'Phim ngắn',
        summary: 'Tác phẩm phim ngắn đầy xúc động về tình mẫu tử thiêng liêng và những nỗ lực thầm lặng của người mẹ. Bộ phim đã xuất sắc thuyết phục hội đồng nghệ thuật để giành giải thưởng cao nhất của cuộc thi.',
        poster: '/images/thientaicuame-poster.png',
        gallery: ['/images/thientaicuame-hinh1.jpg', '/images/thientaicuame-hinh2.JPG'],
        links: {
          facebook: 'https://www.facebook.com/watch/?v=193821789671396',
        },
      },
      {
        id: 'proj6',
        title: 'Mẹ Xin Lỗi',
        year: '2022',
        role: 'Biên kịch',
        company: 'Đoàn phim TikTok',
        achievements: 'Thắng giải "Quay Phim Xuất Sắc Nhất" & đề cử "Phim Ngắn Xuất Sắc Nhất" tại TikTok Film Festival 2022',
        category: 'released',
        categoryLabel: 'Phim ngắn',
        summary: 'Phim ngắn thử nghiệm với định dạng màn hình dọc độc đáo, khai thác câu chuyện tâm lý gia đình đầy tinh tế và nghệ thuật kể chuyện súc tích, mang lại hiệu ứng hình ảnh xuất sắc.',
        poster: '/images/Mexinloi-poster.jpg',
        gallery: ['/images/mexinloi-hinh1.JPG', '/images/mexinloi-hinh2.JPG'],
        links: {
          tiktok: 'https://www.tiktok.com/@n.h.p120499/video/7156594876581219586?is_from_webapp=1&sender_device=pc&web_id=7359233908725351954',
        },
      },
      {
        id: 'proj7',
        title: 'Dòng Máu Anh Hùng 2 - Nhạn Trắng Cà Mau',
        year: 'Đang phát triển',
        role: 'Biên kịch',
        company: 'Chánh Phương Films',
        achievements: 'Giai đoạn phát triển kịch bản (Pending)',
        category: 'upcoming',
        categoryLabel: 'Phim điện ảnh',
        summary: 'Phần hậu truyện vô cùng được mong đợi của bộ phim hành động võ thuật kinh điển Việt Nam "Dòng Máu Anh Hùng" (2007). Dự án hứa hẹn sẽ mang đến những pha hành động đỉnh cao kết hợp câu chuyện lịch sử hào hùng, sâu sắc.',
        poster: '/images/dongmauanhhung2-poster.jpg',
        gallery: ['/images/dongmauanhhung2-hinh1.jpg'],
      },
      {
        id: 'proj9',
        title: 'Linh Trạm - Bậc Thầy Giải Nghiệp',
        year: 'Đang phát triển',
        role: 'Biên kịch',
        company: 'Cang Production',
        achievements: 'Giai đoạn tiền kỳ (Pre-production)',
        category: 'upcoming',
        categoryLabel: 'Phim điện ảnh',
        summary: 'Tác phẩm điện ảnh mang yếu tố kỳ ảo, tâm linh giả tưởng đầy sáng tạo xoay quanh những người làm nhiệm vụ giải nghiệp cho nhân gian.',
        poster: '/images/linhtram-poster.jpg',
        gallery: ['/images/linhtram-hinh1.jpg'],
      },
      {
        id: 'proj14',
        title: 'Ái Kỷ',
        year: 'Đang phát triển',
        role: 'Biên kịch',
        company: 'Phim điện ảnh',
        achievements: 'Giai đoạn phát triển kịch bản',
        category: 'upcoming',
        categoryLabel: 'Tình cảm lãng mạn, Kinh dị tâm lý',
        summary: 'Dự án phim điện ảnh thuộc thể loại tình cảm lãng mạn, kinh dị tâm lý. Khai thác những góc khuất ám ảnh trong tình yêu và sự chiếm hữu, nơi ranh giới giữa lãng mạn và hiểm nguy trở nên mong manh hơn bao giờ hết.',
        poster: '/images/aiky-poster.jpg',
        gallery: [],
      },
      {
        id: 'proj15',
        title: 'Bảy Lần Bất Hiếu',
        year: 'Đang phát triển',
        role: 'Biên kịch',
        company: 'Phim điện ảnh',
        achievements: 'Giai đoạn phát triển kịch bản',
        category: 'upcoming',
        categoryLabel: 'Drama gia đình',
        summary: 'Dự án phim điện ảnh thuộc thể loại drama gia đình giàu cảm xúc và kịch tính. Với thông điệp "Mỗi đám tang đều cất giấu một bí mật", câu chuyện lật mở những uẩn khúc, mâu thuẫn thế hệ và tình thân sâu kín trong gia đình.',
        poster: '/images/baylanbathieu-poster.jpg',
        gallery: [],
      },
      {
        id: 'proj10',
        title: 'Honda Nothing Beat Us',
        year: '2022',
        role: 'Kế hoạch nội dung & Kịch bản',
        company: 'Khách hàng Honda Việt Nam',
        achievements: 'TVC Chiến dịch lan tỏa cảm hứng',
        category: 'marketing',
        categoryLabel: 'Chiến dịch TVC',
        summary: 'Chiến dịch truyền thông đầy cảm xúc với thông điệp: "Honda BỀN BỈ LĂN BÁNH, ĐI QUA KHÓ KHĂN CÙNG NHỮNG NGƯỜI HÙNG THẦM LẶNG" nhằm tôn vinh nỗ lực bền bỉ vượt khó khăn của người dân Việt Nam.',
        poster: '/images/honda-poster.jpg',
        gallery: [],
        links: {
          youtube: 'https://www.youtube.com/watch?v=nrVs5mcA62o',
        },
      },
      {
        id: 'proj11',
        title: 'A Love Letter by Dottie',
        year: '2019',
        role: 'Content Strategist',
        company: 'Thương hiệu thời trang Dottie',
        achievements: 'Social Campaign',
        category: 'marketing',
        categoryLabel: 'Chiến dịch Marketing',
        summary: 'Chiến dịch truyền cảm hứng bằng những câu chuyện thư tình ngọt ngào của phái đẹp, kết nối hài hòa giữa giá trị thời trang của thương hiệu Dottie với cảm xúc chân thành từ khách hàng.',
        poster: '/images/aloveletterbyDottie.jpg',
        gallery: [],
      },
      {
        id: 'proj12',
        title: 'iFind - “21 tỷ đồng hỗ trợ 700 nhà bán lẻ”',
        year: '2018',
        role: 'PR Lead / Copywriter',
        company: 'iFind App',
        achievements: 'Chiến dịch PR & Truyền thông cộng đồng',
        category: 'marketing',
        categoryLabel: 'Chiến dịch PR',
        summary: 'Một chiến dịch PR ý nghĩa mang lại giá trị thực tế lớn, hỗ trợ 700 nhà bán lẻ liên kết vượt qua các khủng hoảng thị trường nhờ các gói hỗ trợ công nghệ tài chính trị giá 21 tỷ đồng.',
        poster: '/images/ifind-poster.jpg',
        gallery: [],
      },
      {
        id: 'proj13',
        title: 'Khai trương Phương Nam Book City',
        year: '2017',
        role: 'Supervisor Truyền thông',
        company: 'Phương Nam Book',
        achievements: 'Chiến dịch Khai trương & Launching',
        category: 'marketing',
        categoryLabel: 'Chiến dịch Khai trương',
        summary: 'Chiến dịch quảng bá ra mắt tổ hợp nhà sách khổng lồ với hai ý tưởng concept chủ đạo là "Rừng sách nhiệt đới" và "Thành phố sách Châu Âu" ngay giữa lòng Sài Gòn, thu hút hàng chục ngàn lượt tham quan.',
        poster: '/images/phuongnambookcity.jpg',
        gallery: [],
      },
    ],
    awardsList: [
      {
        title: 'Quỷ Cẩu',
        description: [
          'Thắng giải Phim hay nhất (Best Feature Film) tại Liên hoan phim Kanazawa 2024 (Nhật Bản).',
          'Thắng giải Phim điện ảnh được khán giả bình chọn/yêu thích nhất tại Liên hoan phim Việt Nam lần thứ 24 (2025).',
        ],
      },
      {
        title: 'Siêu Lừa Gặp Siêu Lầy',
        description: [
          'Thắng giải Phim Việt Nam được yêu thích nhất do khán giả bình chọn tại "Liên hoan phim châu Á Đà Nẵng lần thứ 1 (DANAFF 2023)".',
          'Thắng giải Phim được yêu thích nhất (do khán giả bình chọn) thuộc Chương trình phim toàn cảnh tại "Liên hoan phim Việt Nam lần thứ 23 (2023)".',
        ],
      },
      {
        title: 'Thiên Tài Của Mẹ',
        description: 'Thắng giải "Phim Ngắn Xuất Sắc Nhất" tại cuộc thi 14-Day Short Film 2023.',
      },
      {
        title: 'Mẹ Xin Lỗi',
        description: 'Thắng giải "Quay Phim Xuất Sắc Nhất" và nhận đề cử "Phim Ngắn Xuất Sắc Nhất" tại TikTok Film Festival 2022.',
      },
    ],
    coursesList: [
      {
        name: 'Storytelling Workshop by Kay Nguyen',
        organization: 'A Type Machine',
        date: 'Nov 2026',
      },
      {
        name: 'Script Writer Workshop by Totochan & Kim Ly Bac',
        organization: 'Trigger Film Academy',
        date: 'Aug 2026',
      },
      {
        name: 'Rewriting the Script in Practical Filmmaking',
        organization: 'Chanh Phuong Films',
        date: 'Sep 2025',
      },
      {
        name: 'Film Production & Marketing (Internal Training)',
        organization: '89sGroup',
        date: '2025',
      },
      {
        name: 'Into Filmmaking',
        organization: 'MAAC',
        date: 'May 2020',
      },
      {
        name: 'Emotional Intelligence Training',
        organization: 'Life Coaching Vietnam',
        date: 'Sep 2018',
      },
      {
        name: 'Market Research Training Course',
        organization: 'INTAGE Vietnam Academy',
        date: 'Aug 2017',
      },
      {
        name: 'The Journey of Discovering Good Consumer Insights',
        organization: 'Havas Riverorchid',
        date: 'May 2016',
      },
      {
        name: 'Visual Storytelling & Inbound Marketing',
        organization: 'Markus Marketing Center',
        date: 'Feb 2016',
      },
    ],
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      portfolio: 'Portfolio',
      awards: 'Awards',
      contact: 'Contact',
      downloadCv: 'Download CV',
    },
    hero: {
      title: 'Vu Nguyen Hoang Oanh',
      role: 'Storyteller',
      quote: '"I believe in the power of stories. It is through stories passed down from generation to generation that we connect with one another, experience a full spectrum of emotions, and come to believe in the unseen."',
      cta: "Let's Collaborate",
    },
    about: {
      title: 'What Draws Me to Filmmaking',
      p1: 'Starting my career in marketing, I always loved using storytelling to bring products closer to consumers. Eventually, I found myself captivated by the narrative power of cinema. Beyond mere storytelling, film offers me vivid emotional experiences, burning questions, and profoundly different perspectives on life. Right before the COVID-19 pandemic, I made the life-changing decision to dive into the film industry, starting entirely from scratch.',
      p2: 'My years in filmmaking have given me a deeper understanding of myself and the world around me, helping me grow and expanding my capacity to embrace all of life\'s experiences. I want to continue on this filmmaking journey to tell stories that touch people\'s hearts and to provoke the same lingering thoughts and reflections I experience in my own life.',
      p3: 'When it comes to commercial filmmaking, I don\'t just rely on personal emotion or a subjective lens; I approach storytelling with a marketer\'s mindset. I analyze the market and put the audience at the center to craft highly commercial screenplays.',
    },
    experience: {
      title: 'Career Journey',
      clickToDetail: 'Click to view details',
    },
    portfolio: {
      title: 'PORTFOLIO',
      tabs: {
        released: 'Released Films',
        upcoming: 'Films in Development',
        marketing: 'Marketing Campaigns',
      },
      producer: 'Producer / Client',
      status: 'Status',
      achievement: 'Achievement',
      role: 'Role',
      viewDetails: 'View Details',
    },
    awards: {
      title: 'Awards & Courses',
      awardsSubtitle: 'AWARDS',
      coursesSubtitle: 'COMPLETED COURSES',
    },
    contact: {
      title: "Connect with me and let's craft the next stories",
      subtitle: 'Get in touch to bring compelling and high-impact stories to life.',
      connect: 'Connect',
      email: 'Email',
      phone: 'Phone',
      zalo: 'Zalo',
      facebook: 'Facebook',
      linkedin: 'LinkedIn',
      imdb: 'IMDB',
      call: 'Call Now',
      sendEmail: 'Send Email',
    },
    modal: {
      close: 'Close',
      links: 'Links',
    },
    experiences: [
      {
        id: 'exp1',
        role: 'Freelance Screenwriter',
        company: 'Freelance',
        duration: '2025 - Present',
        details: [
          'The Rebel 2 | Chánh Phương Film: in development stage (pending)',
          'An Mang Nui Cam | 89sGroup: in post-production stage',
          'Linh Tram – Bac Thay Giai Nghiep | CangProduction: in pre-production Stage'
        ],
      },
      {
        id: 'exp2',
        role: 'Screenwriter',
        company: '89sGroup',
        duration: '2020 - 2025',
        details: [
          'Box Office Success: Screenwriter for feature films achieving high Vietnam box office revenue: Hustler vs Scammer (Sieu Lua Gap Sieu Lay) - 121B VND and Crimson Snout (Quy Cau) - 108B VND.',
          'Strategic Planning & Concept Development: Collaborated with Marketing and Design teams to build visual concepts, creative content plan and communication scripts, ensuring alignment with the film\'s core brand soul and commercial objectives.',
          'Talent Branding: Defined and maintained consistent brand identities for Director Vo Thanh Hoa and the Talent Team across multiple platforms, significantly increasing industry positioning and audience engagement.'
        ],
      },
      {
        id: 'exp3',
        role: 'Freelance Marketing Specialist',
        company: 'Freelance',
        duration: '2017 - 2020',
        details: [
          'Creative Production Oversight: Managed daily social media content & Supervised the production of POSM and OOH materials to ensure 100% compliance with Brand Identity Guidelines for F&B Chain (Kombo/ Lee BBQ/ Bangkok Daily Restaurant).',
          'Built the Brand Identity and Key Visuals for Logistics & Transportation Tech System (SmartWay).',
          'Brand Launch: Executed the grand opening campaign for Phuong Nam Book City on Facebook, achieving all brand awareness KPIs within 6 months.',
          'Cinema Marketing: Managed daily social media content for Starlight Cinema for over 1 year, boosting online booking engagement.',
          'SEO & PR: Collaborated with Admicro (Kenh14, VNExpress) to write strategic PR articles for tech apps and fashion brands (Cocosin, Dottie).'
        ],
      },
      {
        id: 'exp4',
        role: 'Marketing Supervisor',
        company: 'Saigon Innovation Hub',
        companyUrl: 'https://sihub.gov.vn/',
        companyDescription: 'Saigon Innovation Hub is a government initiative aimed at fostering the startup and innovation community by supporting co-working spaces, organizing events, connecting human resources, mentors, and investors.',
        duration: '2016 - 2017',
        details: [
          'Planned and executed marketing and communication activities across 4 main channels: events, PR, email marketing, and Facebook fanpage.',
          'Developed a room-booking web-app for SIHUB and the startup community, saving at least 40% of operational time and resources.',
          'Organized weekly seminars/workshops/bootcamps with high capacity rates. Key programs include: Leader\'s Project Bootcamp, IPP TOT Bootcamp, and Startup Night series.'
        ],
      },
      {
        id: 'exp5',
        role: 'Digital Marketing Executive',
        company: 'YouNet Group',
        companyUrl: 'https://www.younetgroup.com/',
        companyDescription: 'YouNet Group is a pioneer in providing a Data Intelligence ecosystem for Digital Commerce in Southeast Asia, including solutions for measurement, synchronized governance, scaling, and optimizing marketing operations.',
        duration: '2015 - 2016',
        details: [
          'Build and manage social media content strategy for member companies, deploying integrated marketing activities aligned with business KPIs.',
          'Data Analysis & Social Listening: Leverage corporate social listening and CRM tools (YouNet, Buzzmetrics, Social Care) for market research, competitor analysis, and brand sentiment tracking for clients including Kimberly-Clark, Orion, and Vinasoy. Convert raw data into in-depth insight reports and strategic marketing recommendations.'
        ],
      },
    ],
    projects: [
      {
        id: 'proj0',
        title: 'Án Mạng Karaoke',
        year: '2026',
        role: 'Screenwriter',
        company: '89s Group',
        achievements: 'Nominated for "Best Creative" at Ngôi Sao Xanh Awards',
        category: 'released',
        categoryLabel: 'Feature Film',
        summary: 'A horror-mystery theatrical feature film produced by 89s Group and directed by Hoang Le. Centered around the haunting tagline "Is there a voice worth killing for?", the story draws audiences into unraveling a chilling murder mystery filled with psychological suspense.',
        poster: '/images/anmangkaraoke-poster.jpg',
        gallery: ['/images/anmangkaraoke-hinh1.jpg', '/images/anmangkaraoke-hinh2.jpg', '/images/anmangkaraoke-hinh3.jpg'],
      },
      {
        id: 'proj2',
        title: 'Quỷ Cẩu',
        year: '2023',
        role: 'Screenwriter',
        company: '89sGroup',
        achievements: 'Grossed 108 billion VND at Box Office',
        category: 'released',
        categoryLabel: 'Feature Film',
        summary: 'A theatrical psychological horror film inspired by the spooky local urban legend "Chó đội nón mê". Exploring dark karma and family curses, it became a box office phenomenon, crossing the 108B VND milestone.',
        poster: '/images/quycau-poster.jpg',
        gallery: ['/images/quycau-hinh1.jpg', '/images/quycau-hinh2.jpg', '/images/quycau-hinh3.jpg'],
        links: {
          imdb: 'https://www.imdb.com/title/tt30611573/?ref_=fn_t_1',
          galaxyPlay: 'https://galaxyplay.vn/title/quy-cau',
        },
      },
      {
        id: 'proj1',
        title: 'Siêu Lừa Gặp Siêu Lầy',
        year: '2023',
        role: 'Screenwriter',
        company: '89sGroup',
        achievements: 'Grossed 121 billion VND at Box Office',
        category: 'released',
        categoryLabel: 'Feature Film',
        summary: 'A clever comedy-heist theatrical movie following sophisticated team of tricksters pulling off high-stakes operations. It captured the public\'s attention, breaking records with an impressive 121B VND gross earnings.',
        poster: '/images/sieulaygapsieulua-poster.jpg',
        gallery: ['/images/sieulaygapsieulua-hinh1.jpg', '/images/sieulaygapsieulua-hinh2.jpg', '/images/sieulaygapsieulua-hinh3.jpg', '/images/sieulaygapsieulua-hinh4.jpg'],
        links: {
          imdb: 'https://www.imdb.com/title/tt26938241',
          netflix: 'https://www.netflix.com/watch/81676438',
        },
      },
      {
        id: 'proj3',
        title: 'Tuổi Trẻ Giá Bao Nhiêu',
        year: '2024',
        role: 'Screenwriter',
        company: 'SK Pictures',
        achievements: 'Broadcasted on National VTV3 Channel',
        category: 'released',
        categoryLabel: 'TV Series',
        summary: 'A TV drama series tracing the entrepreneurship journey, life lessons, and romance of young adults in contemporary Vietnam, delivering positive messages and deep family values.',
        poster: '/images/tuoitregiabaonhieu-poster.jpg',
        gallery: [],
        links: {
          youtube: 'https://www.youtube.com/playlist?list=PLL0b_qIPgmjAdUmi2tn3tkK4ySvHruFKz',
        },
      },
      {
        id: 'proj4',
        title: 'Thời Tới Cản Không Kịp',
        year: '2022',
        role: 'Screenwriter',
        company: '89sGroup',
        achievements: 'Released on TrueID & FPT Play',
        category: 'released',
        categoryLabel: 'Web Series',
        summary: 'A comedy web series illustrating social trends and lighthearted everyday conflicts, amassing millions of streams on major digital platforms.',
        poster: '/images/thoitoicankhongkip-poster.jpg',
        gallery: [],
        links: {
          galaxyPlay: 'https://fptplay.vn/xem-video/thoi-toi-can-khong-kip-672c3af11c6b4a7226e01c77',
        },
      },
      {
        id: 'proj5',
        title: 'Thiên Tài Của Mẹ',
        year: '2023',
        role: 'Screenwriter',
        company: '14-Day Film Crew',
        achievements: 'Won "Best Short Film" at 14-Day Short Film 2023 Competition',
        category: 'released',
        categoryLabel: 'Short Film',
        summary: 'An emotional short film focused on maternal sacrifice and silent love, produced entirely within 14 days and taking home the grand prize.',
        poster: '/images/thientaicuame-poster.png',
        gallery: ['/images/thientaicuame-hinh1.jpg', '/images/thientaicuame-hinh2.JPG'],
        links: {
          facebook: 'https://www.facebook.com/watch/?v=193821789671396',
        },
      },
      {
        id: 'proj6',
        title: 'Mẹ Xin Lỗi',
        year: '2022',
        role: 'Screenwriter',
        company: 'TikTok Film Crew',
        achievements: 'Won "Best Cinematography" & Nominated for "Best Short Film" at TikTok Film Festival 2022',
        category: 'released',
        categoryLabel: 'Short Film',
        summary: 'An artistic vertical short film that captures family dynamics through highly polished cinematography and a concise narrative format.',
        poster: '/images/Mexinloi-poster.jpg',
        gallery: ['/images/mexinloi-hinh1.JPG', '/images/mexinloi-hinh2.JPG'],
        links: {
          tiktok: 'https://www.tiktok.com/@n.h.p120499/video/7156594876581219586?is_from_webapp=1&sender_device=pc&web_id=7359233908725351954',
        },
      },
      {
        id: 'proj7',
        title: 'The Rebel 2',
        year: 'In Development',
        role: 'Screenwriter',
        company: 'Chanh Phuong Films',
        achievements: 'Script Development Phase (Pending)',
        category: 'upcoming',
        categoryLabel: 'Feature Film',
        summary: 'The highly anticipated sequel to the legendary Vietnamese action film "The Rebel" (2007). The project promises high-octane martial arts coupled with a deep historical narrative.',
        poster: '/images/dongmauanhhung2-poster.jpg',
        gallery: ['/images/dongmauanhhung2-hinh1.jpg'],
      },
      {
        id: 'proj9',
        title: 'Linh Trạm - Bậc Thầy Giải Nghiệp',
        year: 'In Development',
        role: 'Screenwriter',
        company: 'Cang Production',
        achievements: 'Pre-production Phase',
        category: 'upcoming',
        categoryLabel: 'Feature Film',
        summary: 'A highly imaginative spiritual fantasy feature film centering around spiritual agents tasked with balancing human karma.',
        poster: '/images/linhtram-poster.jpg',
        gallery: ['/images/linhtram-hinh1.jpg'],
      },
      {
        id: 'proj14',
        title: 'Ái Kỷ',
        year: 'In Development',
        role: 'Screenwriter',
        company: 'Feature Film',
        achievements: 'Script Development Phase',
        category: 'upcoming',
        categoryLabel: 'Romance, Psychological Horror',
        summary: 'A feature film project blending romance and psychological horror, exploring the obsessive dark side of love where the line between romantic devotion and mortal danger grows perilously thin.',
        poster: '/images/aiky-poster.jpg',
        gallery: [],
      },
      {
        id: 'proj15',
        title: 'Bảy Lần Bất Hiếu',
        year: 'In Development',
        role: 'Screenwriter',
        company: 'Feature Film',
        achievements: 'Script Development Phase',
        category: 'upcoming',
        categoryLabel: 'Family Drama',
        summary: 'An emotionally charged family drama feature film project. Centered around the tagline "Every funeral hides a secret," the story uncovers buried family truths, generational conflicts, and unspoken bonds.',
        poster: '/images/baylanbathieu-poster.jpg',
        gallery: [],
      },
      {
        id: 'proj10',
        title: 'Honda Nothing Beat Us',
        year: '2022',
        role: 'Content Planning & Scripting',
        company: 'Honda Vietnam Client',
        achievements: 'Inspiring TVC Campaign',
        category: 'marketing',
        categoryLabel: 'TVC Campaign',
        summary: 'A commercial campaign celebrating resilience: "Honda rolling persistently, overcoming hardships alongside silent everyday heroes."',
        poster: '/images/honda-poster.jpg',
        gallery: [],
        links: {
          youtube: 'https://www.youtube.com/watch?v=nrVs5mcA62o',
        },
      },
      {
        id: 'proj11',
        title: 'A Love Letter by Dottie',
        year: '2019',
        role: 'Content Strategist',
        company: 'Dottie Fashion Brand',
        achievements: 'Social Campaign',
        category: 'marketing',
        categoryLabel: 'Marketing Campaign',
        summary: 'A heartwarming storytelling campaign using female love letters, linking Dottie\'s fashion appeal with real, authentic emotions.',
        poster: '/images/aloveletterbyDottie.jpg',
        gallery: [],
      },
      {
        id: 'proj12',
        title: 'iFind - “21 billion VND supporting 700 retailers”',
        year: '2018',
        role: 'PR Lead / Copywriter',
        company: 'iFind App',
        achievements: 'PR & Community Support Campaign',
        category: 'marketing',
        categoryLabel: 'PR Campaign',
        summary: 'A impactful public relations initiative providing financial and tech support bundles valued at 21B VND to help 700 retail stores weather market shifts.',
        poster: '/images/ifind-poster.jpg',
        gallery: [],
      },
      {
        id: 'proj13',
        title: 'Phuong Nam Book City Grand Opening',
        year: '2017',
        role: 'Communications Supervisor',
        company: 'Phuong Nam Book',
        achievements: 'Launching & Store Opening Campaign',
        category: 'marketing',
        categoryLabel: 'Opening Campaign',
        summary: 'Promotional campaign introducing a massive new bookstore complex with concepts of "Tropical Jungle of Books" and "European Book City" in HCMC.',
        poster: '/images/phuongnambookcity.jpg',
        gallery: [],
      },
    ],
    awardsList: [
      {
        title: 'Quỷ Cẩu',
        description: [
          'Won Best Feature Film at the Kanazawa Film Festival 2024 (Japan).',
          'Won Audience Choice Award for Most Favorite Feature Film at the 24th Vietnam Film Festival (2025).',
        ],
      },
      {
        title: 'Siêu Lừa Gặp Siêu Lầy',
        description: [
          'Won Audience Choice Award for Most Favorite Vietnamese Film at the 1st Da Nang Asian Film Festival (DANAFF 2023).',
          'Won Audience Choice Award for Most Favorite Film (Panorama Program) at the 23rd Vietnam Film Festival (2023).',
        ],
      },
      {
        title: 'Thiên Tài Của Mẹ',
        description: 'Won "Best Short Film" at the 14-Day Short Film 2023 competition.',
      },
      {
        title: 'Mẹ Xin Lỗi',
        description: 'Won "Best Cinematography" and nominated for "Best Short Film" at the TikTok Film Festival 2022.',
      },
    ],
    coursesList: [
      {
        name: 'Storytelling Workshop by Kay Nguyen',
        organization: 'A Type Machine',
        date: 'Nov 2026',
      },
      {
        name: 'Script Writer Workshop by Totochan & Kim Ly Bac',
        organization: 'Trigger Film Academy',
        date: 'Aug 2026',
      },
      {
        name: 'Rewriting the Script in Practical Filmmaking',
        organization: 'Chanh Phuong Films',
        date: 'Sep 2025',
      },
      {
        name: 'Film Production & Marketing (Internal Training)',
        organization: '89sGroup',
        date: '2025',
      },
      {
        name: 'Into Filmmaking',
        organization: 'MAAC',
        date: 'May 2020',
      },
      {
        name: 'Emotional Intelligence Training',
        organization: 'Life Coaching Vietnam',
        date: 'Sep 2018',
      },
      {
        name: 'Market Research Training Course',
        organization: 'INTAGE Vietnam Academy',
        date: 'Aug 2017',
      },
      {
        name: 'The Journey of Discovering Good Consumer Insights',
        organization: 'Havas Riverorchid',
        date: 'May 2016',
      },
      {
        name: 'Visual Storytelling & Inbound Marketing',
        organization: 'Markus Marketing Center',
        date: 'Feb 2016',
      },
    ],
  },
};
