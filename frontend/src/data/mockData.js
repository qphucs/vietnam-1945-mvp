export const historicalEvents = [
  {
    id: 1,
    date: "15/8/1945",
    title: "Nhật Bản đầu hàng Đồng Minh",
    shortDescription: "Bối cảnh tạo thời cơ cho cách mạng Việt Nam.",
    fullDescription:
      "Ngày 15/8/1945, Nhật Bản tuyên bố đầu hàng Đồng Minh. Sự kiện này tạo ra thời cơ lịch sử để nhân dân Việt Nam vùng lên giành chính quyền.",
    location: "Việt Nam",
    status: "unlocked",
  },
  {
    id: 2,
    date: "19/8/1945",
    title: "Tổng khởi nghĩa tại Hà Nội",
    shortDescription: "Quần chúng nhân dân giành chính quyền tại Hà Nội.",
    fullDescription:
      "Ngày 19/8/1945, nhân dân Hà Nội xuống đường biểu tình, chiếm các cơ quan quan trọng và giành chính quyền.",
    location: "Hà Nội",
    status: "unlocked",
  },
  {
    id: 3,
    date: "23/8/1945",
    title: "Khởi nghĩa giành chính quyền tại Huế",
    shortDescription: "Phong trào cách mạng lan rộng tại miền Trung.",
    fullDescription:
      "Ngày 23/8/1945, nhân dân Huế nổi dậy giành chính quyền, đánh dấu sự lan rộng mạnh mẽ của Cách mạng tháng Tám.",
    location: "Huế",
    status: "locked",
  },
  {
    id: 4,
    date: "25/8/1945",
    title: "Sài Gòn giành chính quyền",
    shortDescription: "Nhân dân Nam Bộ vùng lên trong khí thế cách mạng.",
    fullDescription:
      "Ngày 25/8/1945, nhân dân Sài Gòn và Nam Bộ giành chính quyền, góp phần hoàn tất thắng lợi trên toàn quốc.",
    location: "Sài Gòn",
    status: "locked",
  },
  {
    id: 5,
    date: "2/9/1945",
    title: "Tuyên ngôn Độc lập",
    shortDescription:
      "Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình.",
    fullDescription:
      "Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa.",
    location: "Quảng trường Ba Đình",
    status: "locked",
  },
];

export const npcs = [
  {
    id: 1,
    name: "Bác Hồ",
    role: "Lãnh tụ cách mạng",
    eventId: 5,
    description:
      "Nhân vật hướng dẫn người học hiểu về Tuyên ngôn Độc lập và ý nghĩa ngày 2/9.",
    avatar: "🎙️",
  },
  {
    id: 2,
    name: "Cán bộ Việt Minh",
    role: "Người dẫn đường",
    eventId: 2,
    description:
      "Giải thích bối cảnh Tổng khởi nghĩa và hướng dẫn người chơi hoàn thành nhiệm vụ.",
    avatar: "🎖️",
  },
  {
    id: 3,
    name: "Người dân Hà Nội",
    role: "Nhân chứng lịch sử",
    eventId: 2,
    description:
      "Kể lại không khí xuống đường giành chính quyền trong Cách mạng tháng Tám.",
    avatar: "🧑‍🌾",
  },
];

export const quests = [
  {
    id: 1,
    eventId: 1,
    title: "Tìm hiểu thời cơ cách mạng",
    description: "Đọc thông tin về việc Nhật Bản đầu hàng Đồng Minh.",
    rewardPoint: 10,
    status: "available",
  },
  {
    id: 2,
    eventId: 2,
    title: "Khám phá Tổng khởi nghĩa Hà Nội",
    description: "Trò chuyện với cán bộ Việt Minh để hiểu diễn biến ngày 19/8.",
    rewardPoint: 15,
    status: "available",
  },
  {
    id: 3,
    eventId: 5,
    title: "Tìm hiểu Tuyên ngôn Độc lập",
    description: "Trò chuyện với Bác Hồ và đọc nội dung tổng kết ngày 2/9.",
    rewardPoint: 20,
    status: "locked",
  },
];

export const userProgress = {
  completedEvents: [1],
  completedQuests: [1],
  totalScore: 10,
};
