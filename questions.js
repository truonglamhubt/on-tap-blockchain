// ============================================================
// CẤU HÌNH ĐỀ THI & NGÂN HÀNG CÂU HỎI (136 CÂU TỔNG HỢP)
// Đã đối soát & bổ sung 64 câu đại cương từ file Word (bỏ 1 câu trùng ý về Gas).
// Bạn chỉ cần chỉnh sửa file này khi muốn đổi môn học, thời gian,
// email nhận bài hoặc thêm/sửa/xóa câu hỏi.
// ============================================================

const EXAM_CONFIG = {
    pageTitle: "Ôn Tập Blockchain 136 Câu (Tổng Hợp Toàn Học Phần) — ThS. Nguyễn Trường Lâm | HUBT",
    schoolBadge: "Đại học Kinh doanh và Công nghệ Hà Nội • Khoa CNTT",
    courseTitle: "Tin học ứng dụng (Học phần 4 - Blockchain • Ôn tập Tổng hợp)",
    shortCourseName: "HP4 Blockchain (Tổng hợp 136 câu)",
    examTitle: "HỆ THỐNG THI TRẮC NGHIỆM BLOCKCHAIN",
    authorRole: "Biên tập và hệ thống hóa",
    authorName: "ThS. Nguyễn Trường Lâm",
    teacherEmail: "truonglamhubt@gmail.com",
    emailSubjectPrefix: "[HP4 Blockchain]",
    durationMinutes: 60,
    defaultClassName: "Lớp Tin học ứng dụng HP4",
    shuffleQuestions: true // true: xáo trộn câu hỏi trong từng nhóm mỗi lần thi | false: giữ nguyên thứ tự
};

const GROUP_META = {
    "Nhóm A": {
        title: "Nhóm A (32 câu): Kiến thức Ứng dụng & Thực hành Lab",
        sub: "NFT Cardano, Huy động vốn, Y tế, Chuỗi lạnh Vaccine, Văn bằng số & Bỏ phiếu điện tử"
    },
    "Nhóm B": {
        title: "Nhóm B (35 câu): Phân tích Chuyên sâu & Xử lý Tình huống thực tế",
        sub: "Đánh giá rủi ro kỹ thuật, Multi-sig, đối chiếu mã băm, quản trị quyền riêng tư & kiểm toán"
    },
    "Nhóm C": {
        title: "Nhóm C (5 câu): Hợp đồng thông minh ký quỹ, Chuyển đổi số & DAO",
        sub: "Cơ chế Escrow, giải quyết tranh chấp bằng kiểm định độc lập, giá trị Blockchain & quản trị DAO"
    },
    "Nhóm D": {
        title: "Nhóm D (64 câu): Kiến thức Đại cương Blockchain, Tiền mã hóa, Ví & Smart Contract",
        sub: "Bản chất DLT, Mật mã băm, P2P, PoW/PoS, Halving, Stablecoin, Ví nóng/lạnh, Seed Phrase & Smart Contract"
    }
};

const rawQuestions = [
    // ================= NHÓM A (CÂU 1 - 32) =================
    {
        id: 1,
        group: "Nhóm A",
        question: "Thuật ngữ NFT viết tắt từ cụm từ tiếng Anh nào sau đây?",
        options: [
            "A. New Financial Token.",
            "B. Non-Fungible Token.",
            "C. Non-Fungible Transfer.",
            "D. Network File Transfer."
        ],
        answer: "B",
        explanation: "NFT là viết tắt của Non-Fungible Token (Token không thể thay thế), đại diện cho các tài sản số độc nhất có mã định danh riêng biệt trên Blockchain."
    },
    {
        id: 2,
        group: "Nhóm A",
        question: "Trên mạng lưới Cardano, NFT được phân loại và xem là loại tài sản gì?",
        options: [
            "A. Tài sản gốc.",
            "B. Tài sản ký quỹ bảo đảm.",
            "C. Tài sản phái sinh.",
            "D. Tài sản mã hóa trung gian."
        ],
        answer: "A",
        explanation: "Trên Cardano, NFT được xây dựng dưới dạng Native Asset (Tài sản gốc), được hỗ trợ trực tiếp ở tầng sổ cái mà không cần triển khai hợp đồng thông minh riêng cho từng token."
    },
    {
        id: 3,
        group: "Nhóm A",
        question: "Trang web thám hiểm khối (Explorer) nào dùng để tra cứu Policy ID, Metadata và Fingerprint của NFT trên Cardano?",
        options: [
            "A. CardanoScan.io.",
            "B. Bscscan.com.",
            "C. Etherscan.io.",
            "D. Solscan.io."
        ],
        answer: "A",
        explanation: "CardanoScan.io là Block Explorer chuyên dụng của mạng Cardano, cho phép tra cứu đầy đủ Policy ID, Metadata (chuẩn CIP-25), Fingerprint và lịch sử giao dịch NFT."
    },
    {
        id: 4,
        group: "Nhóm A",
        question: "Thành phần nào chứa các thông tin đính kèm NFT như Tên tác phẩm, Mô tả nội dung, Tên tác giả và thuộc tính?",
        options: [
            "A. IP Address.",
            "B. Metadata.",
            "C. Private Key.",
            "D. Seed Phrase."
        ],
        answer: "B",
        explanation: "Metadata (siêu dữ liệu) là cấu trúc dữ liệu (thường ở định dạng JSON) lưu trữ các thông tin mô tả NFT như tên tác phẩm, tác giả, đường dẫn ảnh và các thuộc tính đi kèm."
    },
    {
        id: 5,
        group: "Nhóm A",
        question: "Trong ví Eternl dạng ví phần mềm có thiết lập mật khẩu chi tiêu, thông tin nào thường được dùng để mở khóa ký giao dịch gửi NFT?",
        options: [
            "A. Mật khẩu tài khoản dùng để đăng nhập explorer.",
            "B. Mã định danh chính sách phát hành NFT.",
            "C. Mã định danh giao dịch nhận NFT trước đó.",
            "D. Mật khẩu chi tiêu đã thiết lập cho ví."
        ],
        answer: "D",
        explanation: "Ví Eternl mã hóa Private Key cục bộ bằng mật khẩu chi tiêu (Spending Password); người dùng cần nhập đúng mật khẩu này để mở khóa và ký xác nhận giao dịch gửi NFT."
    },
    {
        id: 6,
        group: "Nhóm A",
        question: "Trong mô hình huy động vốn có sử dụng blockchain, mục tiêu chính của việc lưu trữ lịch sử giao dịch chung là gì?",
        options: [
            "A. Giúp chủ dự án tự điều chỉnh các khoản chi đã phát sinh.",
            "B. Giúp hệ thống tự xác nhận chất lượng hàng hóa được mua.",
            "C. Giúp các bên đối chiếu những giao dịch đã được ghi nhận.",
            "D. Giúp nhà tài trợ trực tiếp thay đổi kế hoạch sử dụng vốn."
        ],
        answer: "C",
        explanation: "Sổ cái dùng chung minh bạch và bất biến giúp chủ dự án, nhà tài trợ và kiểm toán viên cùng đối chiếu chính xác mọi dòng tiền và giao dịch đã ghi nhận."
    },
    {
        id: 7,
        group: "Nhóm A",
        question: "Blockchain hỗ trợ bảo toàn niềm tin trong huy động vốn thông qua đặc điểm nào?",
        options: [
            "A. Lịch sử giao dịch có thể đối chiếu, chứng từ có dấu nhận diện và quyền chi được kiểm soát.",
            "B. Lịch sử giao dịch được cập nhật tự động, chứng từ được miễn thẩm định và quyền chi được mở rộng.",
            "C. Lịch sử giao dịch được quản lý tập trung, chứng từ được thay thế và quyền chi được đơn giản hóa.",
            "D. Lịch sử giao dịch được giữ bí mật, chứng từ được lưu riêng và quyền chi do chủ dự án quyết định."
        ],
        answer: "A",
        explanation: "Niềm tin trong huy động vốn được củng cố nhờ 3 trụ cột: lịch sử giao dịch minh bạch dễ đối chiếu, chứng từ được gắn mã băm nhận diện và quyền chi tiêu được kiểm soát chặt chẽ (như Multi-sig)."
    },
    {
        id: 8,
        group: "Nhóm A",
        question: "Mã băm của một chứng từ có chức năng chủ yếu nào sau đây?",
        options: [
            "A. Xác định người chịu trách nhiệm lập và phát hành hóa đơn.",
            "B. Chứng minh hàng hóa đã được giao đúng thời hạn cam kết.",
            "C. Tạo dấu nhận diện để đối chiếu tính nhất quán của tài liệu.",
            "D. Xác nhận giá trị thanh toán đã được nhà cung cấp nhận đủ."
        ],
        answer: "C",
        explanation: "Hàm băm tạo ra dấu vân tay số duy nhất cho tệp chứng từ. Nếu tài liệu bị sửa đổi dù chỉ 1 ký tự, mã băm sẽ thay đổi hoàn toàn, giúp phát hiện mất nhất quán."
    },
    {
        id: 9,
        group: "Nhóm A",
        question: "Chữ ký số trong quy trình phê duyệt khoản chi thể hiện điều gì?",
        options: [
            "A. Sự xác nhận của ngân hàng đối với số dư tài khoản dự án.",
            "B. Sự bảo đảm của nhà cung cấp đối với chất lượng hàng hóa.",
            "C. Sự xác nhận của người có quyền đối với giao dịch được đề nghị.",
            "D. Sự đồng ý của nhà tài trợ đối với toàn bộ kế hoạch sử dụng vốn."
        ],
        answer: "C",
        explanation: "Chữ ký số được tạo bằng Private Key của người có thẩm quyền, chứng minh họ đã phê duyệt giao dịch cụ thể và không thể chối bỏ trách nhiệm."
    },
    {
        id: 10,
        group: "Nhóm A",
        question: "Trong mô hình quản trị quỹ, hợp đồng yêu cầu ít nhất hai trong ba khóa ký độc lập phê duyệt khoản chi. Đây là cơ chế nào?",
        options: [
            "A. Phê duyệt đa chữ ký theo ngưỡng 2/3.",
            "B. Phê duyệt bằng một khóa ký dùng chung.",
            "C. Phê duyệt theo thứ tự bắt buộc của ba thành viên.",
            "D. Phê duyệt theo tỷ lệ vốn góp của thành viên."
        ],
        answer: "A",
        explanation: "Đây là cơ chế Multi-sig 2/3 (đa chữ ký theo ngưỡng 2 trên 3): cần tối thiểu 2 khóa độc lập cùng ký xác nhận thì giao dịch giải ngân mới có hiệu lực."
    },
    {
        id: 11,
        group: "Nhóm A",
        question: "Quỹ ký quỹ trong dự án huy động vốn có vai trò nào sau đây?",
        options: [
            "A. Tự động thanh toán mọi khoản chi khi chứng từ được tải lên.",
            "B. Phân chia vốn cho các thành viên theo tỷ lệ đóng góp ban đầu.",
            "C. Chuyển toàn bộ vốn cho chủ dự án ngay khi chiến dịch kết thúc.",
            "D. Giữ lại vốn và chỉ xem xét giải ngân khi đáp ứng điều kiện."
        ],
        answer: "D",
        explanation: "Quỹ ký quỹ (Escrow) đóng vai trò khóa giữ nguồn vốn an toàn và chỉ giải ngân từng phần hoặc toàn bộ khi các điều kiện cam kết và phê duyệt được thỏa mãn."
    },
    {
        id: 12,
        group: "Nhóm A",
        question: "Trong cơ cấu quản trị một dự án huy động vốn, chủ dự án có trách nhiệm chính nào?",
        options: [
            "A. Kiểm tra độc lập mọi khoản chi và lập báo cáo kiểm toán.",
            "B. Phê duyệt giao dịch thay cho toàn bộ hội đồng thẩm định.",
            "C. Tạo chiến dịch, nộp chứng từ, giải trình và công bố thông tin.",
            "D. Quản lý khóa của các thành viên và quyết định thay đổi chữ ký."
        ],
        answer: "C",
        explanation: "Chủ dự án là bên triển khai thực tế: khởi tạo chiến dịch, cung cấp chứng từ chi tiêu, giải trình minh bạch và công bố tiến độ công khai."
    },
    {
        id: 13,
        group: "Nhóm A",
        question: "Vai trò của kiểm toán độc lập trong quản trị quỹ là gì?",
        options: [
            "A. Quan sát rủi ro, ghi nhận báo cáo và kiểm tra các tình huống bất thường.",
            "B. Thay chủ dự án quyết định nhà cung cấp và kế hoạch sử dụng vốn.",
            "C. Trực tiếp tạo chiến dịch, nộp chứng từ và đề xuất giải ngân.",
            "D. Quản lý khóa ký, xác nhận giao dịch và thực hiện thanh toán."
        ],
        answer: "A",
        explanation: "Kiểm toán độc lập không trực tiếp vận hành hay giữ khóa chi tiền, mà tập trung giám sát rủi ro, đối chiếu dữ liệu và kiểm tra các dấu hiệu bất thường để báo cáo khách quan."
    },
    {
        id: 14,
        group: "Nhóm A",
        question: "Khi xem xét một đề nghị giải ngân, hội đồng thẩm định có thể đưa ra những quyết định nào?",
        options: [
            "A. Từ chối, xóa chứng từ hoặc điều chỉnh số dư quỹ.",
            "B. Chấp nhận, từ chối hoặc yêu cầu bổ sung hồ sơ.",
            "C. Giải ngân, phân bổ lại vốn hoặc kết thúc chiến dịch.",
            "D. Chấp nhận, chuyển quyền quản lý hoặc thay đổi nhà tài trợ."
        ],
        answer: "B",
        explanation: "Hội đồng thẩm định đánh giá tính hợp lệ của hồ sơ đề nghị giải ngân và có 3 lựa chọn chuẩn: Chấp nhận (Approve), Từ chối (Reject) hoặc Yêu cầu bổ sung hồ sơ."
    },
    {
        id: 15,
        group: "Nhóm A",
        question: "Trong quản trị quỹ, việc ghi nhận thời điểm, giá trị, nơi nhận và người cho phép chi nhằm mục đích gì?",
        options: [
            "A. Thay thế việc kiểm tra chứng từ và xác minh nhà cung cấp.",
            "B. Bảo đảm mọi giao dịch được thực hiện mà không cần phê duyệt.",
            "C. Tạo dấu vết để truy vết và kiểm tra trách nhiệm đối với khoản chi.",
            "D. Tự động xác nhận khoản chi phù hợp với tiến độ dự án."
        ],
        answer: "C",
        explanation: "Các thông tin này tạo thành Audit Trail (vết kiểm toán) bất biến, giúp dễ dàng truy vết dòng tiền và quy trách nhiệm rõ ràng khi cần đối soát."
    },
    {
        id: 16,
        group: "Nhóm A",
        question: "Trong kiến trúc y tế kết hợp ứng dụng công nghệ Blockchain, dữ liệu nào sau đây được lưu trữ ở lớp ngoài chuỗi (Off-chain)?",
        options: [
            "A. Dấu thời gian (Timestamp) xác nhận thời điểm ghi nhận nghiệp vụ.",
            "B. Mã định danh giao dịch (TX Hash) và chỉ số chiều cao khối (Block Height).",
            "C. Mã băm SHA-256 đại diện cho tính toàn vẹn của tệp bệnh án.",
            "D. Hồ sơ bệnh án chi tiết, kết quả xét nghiệm và đơn thuốc thực tế."
        ],
        answer: "D",
        explanation: "Trong kiến trúc Hybrid y tế, hồ sơ bệnh án chi tiết, kết quả xét nghiệm và đơn thuốc có dung lượng lớn và tính nhạy cảm cao nên được lưu Off-chain; chỉ lưu SHA-256 và bằng chứng xác thực lên chuỗi."
    },
    {
        id: 17,
        group: "Nhóm A",
        question: "Hiện tượng các phần mềm y tế lưu trữ cơ sở dữ liệu đóng kín, rời rạc và thiếu chuẩn kết nối liên thông giữa các bệnh viện được gọi là gì?",
        options: [
            "A. Audit Trail (Vết kiểm toán hệ thống).",
            "B. Data Ownership (Quyền sở hữu dữ liệu).",
            "C. Data Silos (Cơ sở dữ liệu bị cô lập).",
            "D. Data Tampering (Sửa đổi dữ liệu trái phép)."
        ],
        answer: "C",
        explanation: "Data Silos là tình trạng dữ liệu bị cô lập trong từng hệ thống riêng lẻ của mỗi bệnh viện, gây khó khăn cho việc chia sẻ, liên thông và kế thừa bệnh sử bệnh nhân."
    },
    {
        id: 18,
        group: "Nhóm A",
        question: "Trong mô hình Lab hồ sơ y tế, cơ chế nào cho phép bệnh nhân chủ động cấp và thu hồi quyền xem hồ sơ?",
        options: [
            "A. Kiểm soát truy cập dựa trên mã băm hồ sơ.",
            "B. Kiểm soát truy cập dựa trên thời điểm tạo hồ sơ.",
            "C. Kiểm soát truy cập theo quyền mặc định của bệnh viện.",
            "D. Kiểm soát truy cập do bệnh nhân chủ động quản lý."
        ],
        answer: "D",
        explanation: "Mô hình lấy bệnh nhân làm trung tâm trao quyền kiểm soát truy cập (Patient-centric Access Control) để chính bệnh nhân chủ động cấp phép hoặc thu hồi quyền xem hồ sơ của bác sĩ."
    },
    {
        id: 19,
        group: "Nhóm A",
        question: "Hàm băm mật mã nào được sử dụng trong Lab y tế để tạo dấu vân tay số cho tệp bệnh án?",
        options: [
            "A. ECDSA.",
            "B. AES-256.",
            "C. SHA-256.",
            "D. RSA-2048."
        ],
        answer: "C",
        explanation: "SHA-256 là hàm băm mật mã chuẩn tạo ra chuỗi băm 256-bit cố định, dùng làm dấu vân tay số kiểm tra tính toàn vẹn của tệp bệnh án. (ECDSA/RSA là ký số/mã hóa bất đối xứng, AES-256 là mã hóa đối xứng)."
    },
    {
        id: 20,
        group: "Nhóm A",
        question: "Trong mô hình kiến trúc Hybrid lưu trữ chuỗi lạnh vaccine, đâu là dữ liệu được quy định lưu trữ ở lớp ngoài chuỗi (Off-chain)?",
        options: [
            "A. Phiếu lô vaccine, tệp PDF, hình ảnh và nhật ký cảm biến nhiệt độ chi tiết.",
            "B. Mã băm SHA-256 đại diện cho tính toàn vẹn của tệp nhật ký cảm biến.",
            "C. Dấu thời gian (Timestamp) ghi nhận sự kiện xác nhận giao dịch trên chuỗi.",
            "D. Mã định danh giao dịch (TX Hash) và chỉ số chiều cao khối (Block Height)."
        ],
        answer: "A",
        explanation: "Các tệp dữ liệu nặng như phiếu lô, PDF, hình ảnh và nhật ký cảm biến chi tiết được lưu Off-chain để tối ưu chi phí và hiệu năng; Blockchain chỉ lưu mã băm SHA-256 và thông tin sự kiện."
    },
    {
        id: 21,
        group: "Nhóm A",
        question: "Thuật ngữ nào dùng để chỉ mã định danh lô vaccine do người quản lý tự đặt (ví dụ: VAC-2026-01) trong hệ thống theo dõi?",
        options: [
            "A. Fingerprint.",
            "B. Block Height.",
            "C. Transaction Hash.",
            "D. Batch ID."
        ],
        answer: "D",
        explanation: "Batch ID là mã định danh lô hàng do đơn vị sản xuất/quản lý đặt (ví dụ VAC-2026-01) để liên kết toàn bộ các sự kiện vận chuyển, cảm biến và kiểm định của cùng một lô vaccine."
    },
    {
        id: 22,
        group: "Nhóm A",
        question: "Sự kiện giao dịch nào đánh dấu bước khởi đầu khi nhà sản xuất (Pharma A) khai báo thông tin lô vaccine và số lượng liều lên hệ thống?",
        options: [
            "A. QUALITY_DECISION.",
            "B. ACCEPT_CUSTODY.",
            "C. CREATE_BATCH.",
            "D. SENSOR_COMMIT."
        ],
        answer: "C",
        explanation: "CREATE_BATCH là sự kiện khởi tạo đầu tiên trong vòng đời lô vaccine, ghi nhận thông tin nguồn gốc lô và số lượng liều từ nhà sản xuất lên hệ thống."
    },
    {
        id: 23,
        group: "Nhóm A",
        question: "Trong Lab vaccine, khi ghi sự kiện SENSOR_COMMIT, dữ liệu nào đại diện cho nhật ký cảm biến được lưu trên chuỗi?",
        options: [
            "A. Mã băm SHA-256 của nhật ký cảm biến.",
            "B. Khóa bí mật của cảm biến.",
            "C. Giá trị nhiệt độ cuối cùng thay cho toàn bộ nhật ký.",
            "D. Mã Batch ID thay cho mã băm nội dung."
        ],
        answer: "A",
        explanation: "Sự kiện SENSOR_COMMIT neo mã băm SHA-256 của toàn bộ tệp nhật ký cảm biến lên chuỗi, đảm bảo nhật ký lưu Off-chain không thể bị chỉnh sửa gian lận sau này."
    },
    {
        id: 24,
        group: "Nhóm A",
        question: "Khi phát hiện lô vaccine có thời điểm vượt ngưỡng bảo quản, trước khi có kết luận kiểm định, cần thực hiện bước nào?",
        options: [
            "A. Kết luận hủy lô ngay mà không đánh giá sự cố.",
            "B. Chấp nhận lô hàng nếu mã băm nhật ký trùng khớp.",
            "C. Tiếp tục phân phối nếu nhiệt độ đã trở lại ngưỡng.",
            "D. Cách ly lô vaccine và chờ đánh giá chất lượng."
        ],
        answer: "D",
        explanation: "Theo quy trình an toàn chuỗi lạnh, khi có cảnh báo vượt ngưỡng nhiệt độ, phải lập tức cách ly (Quarantine) lô vaccine để ngăn sử dụng nhầm và chờ bộ phận kiểm định đánh giá chất lượng."
    },
    {
        id: 25,
        group: "Nhóm A",
        question: "Kiểm toán viên cần sử dụng tập dữ liệu nào để dựng lại hành trình lô vaccine trong Lab?",
        options: [
            "A. Giao dịch kiểm định cuối cùng và địa chỉ ví kho.",
            "B. Các giao dịch đã xác nhận, liên kết theo Batch ID và trình tự nghiệp vụ.",
            "C. Các mã băm nhật ký không kèm thông tin sự kiện bàn giao.",
            "D. Giao dịch tạo lô và số lượng liều ban đầu."
        ],
        answer: "B",
        explanation: "Để dựng lại đầy đủ lịch sử hành trình, kiểm toán viên phải truy xuất toàn bộ các giao dịch đã xác nhận gắn với cùng Batch ID và sắp xếp theo đúng trình tự sự kiện nghiệp vụ."
    },
    {
        id: 26,
        group: "Nhóm A",
        question: "Trong mô hình quản lý văn bằng số, ba vai trò cốt lõi tham gia vào quy trình phát hành, lưu trữ và xác minh bao gồm những đối tượng nào?",
        options: [
            "A. Miner (Thợ đào), Node (Nút mạng) và Validator (Người xác thực).",
            "B. Sender (Người gửi), Receiver (Người nhận) và Broker (Môi giới).",
            "C. Admin (Quản trị viên), Client (Khách hàng) và Auditor (Kiểm toán viên).",
            "D. Issuer (Đơn vị cấp), Holder (Người giữ) và Verifier (Bên xác minh)."
        ],
        answer: "D",
        explanation: "Mô hình tam giác niềm tin chuẩn của văn bằng số (Verifiable Credentials) gồm 3 vai trò: Issuer (Nhà trường cấp bằng), Holder (Sinh viên sở hữu) và Verifier (Nhà tuyển dụng xác minh)."
    },
    {
        id: 27,
        group: "Nhóm A",
        question: "Theo kiến trúc hệ thống văn bằng số kết hợp (Hybrid), nội dung chi tiết của văn bằng, chữ ký số và hồ sơ nghiệp vụ thường được lưu trữ ở đâu?",
        options: [
            "A. Lưu trữ duy nhất trong bộ nhớ đệm (Cache) của trình duyệt web người dùng.",
            "B. Lưu trữ ở lớp ngoài chuỗi (Off-chain) như máy chủ hoặc đám mây.",
            "C. Lưu trữ hoàn toàn trực tiếp trên các khối của mạng lưới Blockchain.",
            "D. Lưu trữ bằng hình thức in giấy truyền thống tại kho lưu trữ của trường."
        ],
        answer: "B",
        explanation: "Kiến trúc Hybrid lưu nội dung chi tiết văn bằng ở lớp Off-chain (máy chủ/đám mây bảo mật) để đảm bảo quyền riêng tư và giảm chi phí, còn Blockchain lưu mã băm và trạng thái hiệu lực."
    },
    {
        id: 28,
        group: "Nhóm A",
        question: "Khóa nào trong hệ thống mật mã học khóa công khai được sử dụng bởi đơn vị cấp bằng (Issuer) để tạo ra chữ ký số xác thực cho văn bằng?",
        options: [
            "A. Khóa bí mật (Private Key).",
            "B. Mã băm tổng (Hash Code).",
            "C. Mã định danh giao dịch (TX Hash).",
            "D. Khóa công khai (Public Key)."
        ],
        answer: "A",
        explanation: "Đơn vị cấp bằng (Issuer) dùng Private Key (khóa bí mật) của mình để ký số lên văn bằng; sau đó bất kỳ bên xác minh (Verifier) nào cũng có thể dùng Public Key tương ứng để kiểm tra."
    },
    {
        id: 29,
        group: "Nhóm A",
        question: "Trong quy trình xử lý sai sót văn bằng, khi một chứng chỉ bị phát hiện sai thông tin và được thay thế bằng bản mới, trạng thái của bản chứng chỉ cũ trên hệ thống sẽ được chuyển thành gì?",
        options: [
            "A. Đã thu hồi và không dùng để nộp hồ sơ.",
            "B. Chuyển sang trạng thái chờ thanh toán phí đính chính.",
            "C. Bị xóa vĩnh viễn khỏi toàn bộ lịch sử cơ sở dữ liệu.",
            "D. Tự động cập nhật lại thông tin đúng để thành bản mới."
        ],
        answer: "A",
        explanation: "Do tính bất biến và yêu cầu lưu vết kiểm toán, bản văn bằng cũ không bị xóa mà được đánh dấu trạng thái Đã thu hồi (Revoked) để vô hiệu hóa khi xác minh, đồng thời phát hành bản mới hợp lệ."
    },
    {
        id: 30,
        group: "Nhóm A",
        question: "Trong mô hình mô phỏng hệ thống bỏ phiếu điện tử, bốn vai trò chính tham gia vào quy trình bầu cử bao gồm những đối tượng nào?",
        options: [
            "A. Người tổ chức bầu cử, Cử tri tham gia bỏ phiếu, Máy chủ xử lý phiếu và Kiểm toán viên.",
            "B. Quản trị viên hệ thống, Người đăng ký bỏ phiếu, Nhà phát triển ứng dụng và Cơ quan giám sát.",
            "C. Người gửi phiếu bầu, Người nhận kết quả, Đơn vị xác minh danh tính và Cơ quan quản lý dữ liệu.",
            "D. Người quản lý mạng, Nút xác thực giao dịch, Máy chủ lưu trữ và Người giám sát hệ thống."
        ],
        answer: "A",
        explanation: "Quy trình bầu cử điện tử mô phỏng phân tách rõ 4 vai trò: Người tổ chức bầu cử, Cử tri bỏ phiếu, Máy chủ xử lý phiếu và Kiểm toán viên đối chiếu tính toàn vẹn."
    },
    {
        id: 31,
        group: "Nhóm A",
        question: "Để quét và mở nhanh trang web giao diện bầu cử trên thiết bị di động, hệ thống cung cấp phương tiện truy cập nào cho cử tri?",
        options: [
            "A. Mã nguồn hợp đồng thông minh hoặc địa chỉ triển khai hợp đồng trên mạng blockchain.",
            "B. Liên kết tải dữ liệu bầu cử hoặc tệp tài nguyên giao diện được lưu trữ trên máy chủ.",
            "C. Mã QR dùng chung hoặc mã QR riêng gắn với từng mã tham gia bầu cử.",
            "D. Đường dẫn tải ứng dụng bầu cử hoặc tệp cài đặt trực tiếp trên thiết bị di động."
        ],
        answer: "C",
        explanation: "Hệ thống hỗ trợ truy cập tiện lợi trên di động thông qua mã QR dùng chung (cử tri tự nhập mã tham gia) hoặc mã QR riêng đã nhúng sẵn mã tham gia của cử tri."
    },
    {
        id: 32,
        group: "Nhóm A",
        question: "Trong cấu trúc dữ liệu tổng kết cuộc bầu cử, dữ liệu nào được đưa lên ghi nhận chính thức trên mạng lưới blockchain Cardano Preview?",
        options: [
            "A. Mã băm đại diện cho biên bản tổng kết kết quả bầu cử đã được xác nhận chính thức.",
            "B. Danh sách định danh cử tri kèm thông tin lựa chọn ứng viên tương ứng trong cuộc bầu cử.",
            "C. Thông tin xác thực ví cá nhân và khóa riêng của các thành viên tham gia cuộc bầu cử.",
            "D. Tập hợp hình ảnh nhận diện và thông tin căn cước của các cử tri tham gia bỏ phiếu."
        ],
        answer: "A",
        explanation: "Để đảm bảo bí mật phiếu bầu nhưng vẫn chống gian lận kết quả, hệ thống chỉ neo mã băm của biên bản tổng kết kết quả bầu cử lên Cardano Preview để mọi bên có thể kiểm chứng."
    },

    // ================= NHÓM B (CÂU 33 - 67) =================
    {
        id: 33,
        group: "Nhóm B",
        question: "Vì sao NFT được gọi là tài sản không thể thay thế tương đương?",
        options: [
            "A. Mỗi NFT chỉ được chuyển nhượng một lần.",
            "B. Mỗi NFT phải có một giá bán cố định.",
            "C. Mỗi NFT phải chứa một tệp hình ảnh khác nhau.",
            "D. Mỗi NFT có định danh riêng và không mặc nhiên hoán đổi ngang giá với NFT khác."
        ],
        answer: "D",
        explanation: "Khác với tiền tệ (1 ADA = 1 ADA), mỗi NFT sở hữu định danh duy nhất (Policy ID + Asset Name) cùng thuộc tính và giá trị riêng nên không thể hoán đổi ngang giá 1:1 mặc định."
    },
    {
        id: 34,
        group: "Nhóm B",
        question: "Lợi ích kỹ thuật cốt lõi khi Cardano hỗ trợ NFT dưới dạng Native Asset là gì?",
        options: [
            "A. Tài sản được theo dõi và chuyển giao trực tiếp ở cấp giao thức.",
            "B. Mỗi lần chuyển giao phải chạy hợp đồng thông minh riêng của NFT.",
            "C. Mọi giao dịch NFT đều có cùng mức phí cố định.",
            "D. Tài sản tự động được quy đổi sang ADA khi chuyển ví."
        ],
        answer: "A",
        explanation: "Vì là Native Asset, Cardano theo dõi và xử lý chuyển giao NFT trực tiếp ở tầng giao thức sổ cái (như ADA), giúp giảm phí giao dịch và loại bỏ rủi ro lỗi lập trình Smart Contract."
    },
    {
        id: 35,
        group: "Nhóm B",
        question: "Khi gửi NFT từ ví Eternl trên Cardano, phí giao dịch và Min-ADA có ý nghĩa gì?",
        options: [
            "A. Phí giao dịch là giá NFT; Min-ADA là tiền bản quyền.",
            "B. Phí dùng để tạo Policy ID; Min-ADA dùng để xác minh người nhận.",
            "C. Cả hai khoản đều là phí không hoàn lại cho đơn vị phát hành.",
            "D. Phí trả cho việc xử lý giao dịch; Min-ADA đáp ứng lượng ADA tối thiểu trong đầu ra chứa NFT."
        ],
        answer: "D",
        explanation: "Trong mô hình eUTXO của Cardano, phí giao dịch trả cho mạng lưới xác thực; còn Min-ADA là lượng ADA tối thiểu bắt buộc đi kèm trong UTXO chứa NFT nhằm chống spam sổ cái (và đi theo NFT tới người nhận)."
    },
    {
        id: 36,
        group: "Nhóm B",
        question: "Hai NFT có cùng tên và hình ảnh nhưng khác Policy ID. Khi kiểm tra NFT thuộc bộ sưu tập chính thức, cần làm gì?",
        options: [
            "A. Đối chiếu Policy ID và tên tài sản với thông tin chính thức của đơn vị phát hành.",
            "B. Chọn NFT có giao dịch phát hành gần nhất.",
            "C. Chỉ so sánh hình ảnh và tên hiển thị.",
            "D. Chọn NFT có số dư ADA đi kèm lớn hơn."
        ],
        answer: "A",
        explanation: "Hình ảnh và tên hiển thị rất dễ bị sao chép làm giả. Trên Cardano, Policy ID là căn cứ mật mã duy nhất xác thực NFT có thực sự thuộc bộ sưu tập chính thức hay không."
    },
    {
        id: 37,
        group: "Nhóm B",
        question: "Token hóa quyền lợi liên quan đến bất động sản có thể hỗ trợ mục tiêu nào nếu có cơ chế pháp lý phù hợp?",
        options: [
            "A. Chuyển quyền sử dụng đất chỉ bằng việc công bố metadata.",
            "B. Biểu diễn quyền lợi đầu tư bằng token để hỗ trợ quản lý và chuyển giao.",
            "C. Xác định giá trị thị trường chỉ dựa trên mã định danh token.",
            "D. Thay thế thủ tục đăng ký quyền sở hữu chỉ bằng việc chuyển token."
        ],
        answer: "B",
        explanation: "Khi có hành lang pháp lý đi kèm, việc token hóa (RWA) giúp số hóa và chia nhỏ quyền lợi đầu tư bất động sản dưới dạng token, hỗ trợ quản lý minh bạch và chuyển giao linh hoạt."
    },
    {
        id: 38,
        group: "Nhóm B",
        question: "NFT làm hộ chiếu số cho hàng hóa có thể hỗ trợ xác thực nguồn gốc trong điều kiện nào?",
        options: [
            "A. Có liên kết đáng tin cậy giữa hàng hóa vật lý, token và dữ liệu của nhà phát hành.",
            "B. Chỉ cần hình ảnh hàng hóa xuất hiện trong metadata.",
            "C. Chỉ cần NFT có giá giao dịch cao hơn giá sản phẩm.",
            "D. Chỉ cần NFT được chuyển qua nhiều ví khác nhau."
        ],
        answer: "A",
        explanation: "Để giải quyết bài toán gắn kết thế giới thực – số, hộ chiếu số NFT chỉ có giá trị xác thực khi có cơ chế liên kết đáng tin cậy (như chip NFC/QR chống giả) giữa sản phẩm vật lý, token và nhà phát hành."
    },
    {
        id: 39,
        group: "Nhóm B",
        question: "Tại sao sinh viên cần phải kiểm tra kỹ địa chỉ ví của người nhận (addr1...) trước khi bấm nút xác nhận gửi NFT?",
        options: [
            "A. Vì giao dịch nhập sai địa chỉ sẽ tự động kích hoạt cơ chế khóa ví và hạn chế quyền truy cập tài sản.",
            "B. Vì giao dịch đã được xác nhận thường không thể thu hồi hoặc đảo ngược khi NFT được gửi nhầm địa chỉ.",
            "C. Vì giao dịch nhập sai địa chỉ sẽ làm tăng phí xử lý và phát sinh thêm chi phí xác thực trên mạng.",
            "D. Vì giao dịch nhập sai địa chỉ sẽ khiến hệ thống tự động xóa dữ liệu NFT và thông tin tài khoản ví."
        ],
        answer: "B",
        explanation: "Do đặc tính bất biến và không có trung gian quản trị trên Blockchain, giao dịch đã xác nhận không thể hủy hay hoàn tác; gửi nhầm địa chỉ ví sẽ dẫn đến mất quyền kiểm soát NFT."
    },
    {
        id: 40,
        group: "Nhóm B",
        question: "Trong một ứng dụng kết hợp AI và NFT, AI có thể đảm nhiệm chức năng nào?",
        options: [
            "A. Tạo nội dung hoặc tương tác thích ứng theo dữ liệu người dùng.",
            "B. Tự xác nhận quyền tác giả mà không cần nguồn chứng cứ.",
            "C. Bảo đảm giá trị thị trường của NFT không giảm.",
            "D. Thay thế cơ chế xác minh quyền sở hữu token của mạng."
        ],
        answer: "A",
        explanation: "AI có thể tạo sinh nội dung sáng tạo (Dynamic/Intelligent NFT) và cá nhân hóa tương tác với người dùng, trong khi Blockchain đảm nhiệm vai trò ghi nhận quyền sở hữu và định danh token."
    },
    {
        id: 41,
        group: "Nhóm B",
        question: "Quan sát trạng thái đề nghị giải ngân trong hình. Quy định yêu cầu đủ 2/3 chữ ký và chứng từ phải khớp mã băm. Hệ thống cần xử lý thế nào?",
        options: [
            "A. Giải ngân vì đã đủ số chữ ký.",
            "B. Thay mã băm đã công bố bằng mã băm mới để giải ngân.",
            "C. Tạm dừng giải ngân và xác minh lại chứng từ.",
            "D. Giải ngân một phần theo số người đồng ý."
        ],
        answer: "C",
        explanation: "Điều kiện giải ngân yêu cầu ĐỒNG THỜI đủ 2/3 chữ ký VÀ chứng từ khớp mã băm. Nếu chứng từ không khớp mã băm, hệ thống bắt buộc phải tạm dừng giải ngân để xác minh lại tính toàn vẹn chứng từ."
    },
    {
        id: 42,
        group: "Nhóm B",
        question: "Một hóa đơn có mã băm trùng với mã băm đã công bố. Vì sao vẫn cần kiểm tra nội dung hóa đơn và hàng hóa thực tế?",
        options: [
            "A. Mã băm chỉ xác nhận số tiền, không thể nhận diện phiên bản tài liệu.",
            "B. Mã băm chỉ hỗ trợ đối chiếu tài liệu, không xác nhận giao dịch thực tế.",
            "C. Mã băm chỉ có giá trị khi nhà cung cấp trực tiếp ký xác nhận.",
            "D. Mã băm không thể được sử dụng để kiểm tra tính nhất quán của chứng từ."
        ],
        answer: "B",
        explanation: "Mã băm chỉ chứng minh tệp hóa đơn không bị thay đổi kể từ lúc băm (tính toàn vẹn), chứ không thể đảm bảo nội dung hóa đơn ban đầu có trung thực hay hàng hóa thực tế có được giao đúng không."
    },
    {
        id: 43,
        group: "Nhóm B",
        question: "Vì sao cơ chế yêu cầu hai trong ba thẩm định viên đồng ý có thể hạn chế rủi ro lạm quyền?",
        options: [
            "A. Quyết định được thực hiện nhanh hơn vì không cần kiểm tra chứng từ.",
            "B. Quyết định cần sự đồng ý của nhiều người, giảm phụ thuộc vào một cá nhân.",
            "C. Quyết định được tự động thông qua khi chủ dự án gửi đề nghị giải ngân.",
            "D. Quyết định được chuyển hoàn toàn cho người có quyền ký cao nhất."
        ],
        answer: "B",
        explanation: "Cơ chế Multi-sig 2/3 phân tán quyền lực kiểm soát, ngăn chặn tình trạng một cá nhân đơn lẻ tự ý rút quỹ hoặc phê duyệt chi sai quy định."
    },
    {
        id: 44,
        group: "Nhóm B",
        question: "Quỹ sử dụng cơ chế đa chữ ký 2/3. Nếu một khóa ký bị lộ, nguy cơ trực tiếp là gì?",
        options: [
            "A. Kẻ khác có thể sửa các khoản chi đã được xác nhận.",
            "B. Kẻ khác có thể tạo chữ ký hợp lệ thay cho cả ba khóa.",
            "C. Kẻ khác có thể giải ngân chỉ với khóa bị lộ.",
            "D. Kẻ khác có thể tạo chữ ký trái phép bằng khóa đó nhưng vẫn cần đáp ứng ngưỡng ký."
        ],
        answer: "D",
        explanation: "Kẻ gian nắm 1 khóa bị lộ có thể giả mạo chữ ký của khóa đó, nhưng chưa đủ ngưỡng Multi-sig 2/3 để tự giải ngân; tuy nhiên đây vẫn là rủi ro lớn cần xoay vòng/thay khóa ngay."
    },
    {
        id: 45,
        group: "Nhóm B",
        question: "Vì sao việc ứng dụng blockchain không loại bỏ hoàn toàn nhu cầu kiểm tra và trách nhiệm giải trình của con người?",
        options: [
            "A. Vì hệ thống không thể lưu lại thông tin về người phê duyệt khoản chi.",
            "B. Vì blockchain không thể ghi nhận lịch sử giao dịch đã được xác nhận.",
            "C. Vì các giao dịch trên blockchain không thể được các bên đối chiếu.",
            "D. Vì dữ liệu đầu vào vẫn có thể sai và quyền ký vẫn có thể bị lộ."
        ],
        answer: "D",
        explanation: "Blockchain bảo vệ dữ liệu sau khi đã ghi lên chuỗi, nhưng không tự ngăn được rủi ro đầu vào sai lệch (Garbage In, Garbage Out) hay việc lộ/lạm dụng Private Key của con người."
    },
    {
        id: 46,
        group: "Nhóm B",
        question: "Vì sao hệ thống quản lý hồ sơ y tế hiện đại không lưu trực tiếp thông tin bệnh án thô lên mạng lưới Blockchain công khai?",
        options: [
            "A. Vì việc lưu trữ dữ liệu thô sẽ khiến hợp đồng thông minh tự động hủy toàn bộ quyền truy cập.",
            "B. Vì mã băm trên Blockchain không có khả năng bảo toàn tính toàn vẹn cho dữ liệu dung lượng lớn.",
            "C. Vì dung lượng khối Blockchain hạn chế và cần bảo vệ bí mật thông tin riêng tư của bệnh nhân.",
            "D. Vì các bác sĩ ở bệnh viện tuyến trên không thể giải mã được dữ liệu lưu trực tiếp trên chuỗi."
        ],
        answer: "C",
        explanation: "Dữ liệu trên Blockchain công khai ai cũng đọc được và bị nhân bản trên mọi nút mạng; lưu bệnh án thô lên chuỗi sẽ vi phạm nghiêm trọng quyền riêng tư y tế và làm phình to dung lượng chuỗi."
    },
    {
        id: 47,
        group: "Nhóm B",
        question: "Bệnh nhân thu hồi quyền xem hồ sơ của bác sĩ. Hệ thống Lab cần xử lý thế nào?",
        options: [
            "A. Đổi mã băm hồ sơ nhưng giữ nguyên quyền truy cập.",
            "B. Giữ lịch sử cấp quyền trên chuỗi và thực thi chặn truy cập tiếp theo ở lớp ứng dụng.",
            "C. Chỉ ghi giao dịch thu hồi mà không kiểm tra quyền ở ứng dụng.",
            "D. Xóa lịch sử cấp quyền để vô hiệu hóa quyền truy cập."
        ],
        answer: "B",
        explanation: "Vì Blockchain bất biến nên lịch sử cấp quyền cũ vẫn được giữ nguyên làm vết kiểm toán; hệ thống ghi nhận sự kiện thu hồi mới và lớp ứng dụng kiểm tra trạng thái mới nhất để chặn truy cập."
    },
    {
        id: 48,
        group: "Nhóm B",
        question: "Cơ chế phát hiện can thiệp dữ liệu bằng hàm băm SHA-256 dựa trên nguyên lý kỹ thuật nào sau đây?",
        options: [
            "A. Đối chiếu địa chỉ ví gửi của đơn vị y tế với danh sách các cơ sở được cấp phép chính thức.",
            "B. So sánh số lượng ký tự giữa hai tệp dữ liệu trước và sau khi luân chuyển qua các bệnh viện.",
            "C. Tự động khôi phục nội dung ban đầu dựa trên lịch sử thay đổi ghi nhận tại các nút mạng.",
            "D. Kiểm tra sự trùng khớp giữa mã băm của tệp nhận được với mã băm gốc đã lưu trên sổ cái."
        ],
        answer: "D",
        explanation: "Hệ thống băm lại tệp nhận được bằng SHA-256 rồi so sánh với mã băm gốc đã neo trên sổ cái. Nếu hai mã khác nhau, chắc chắn tệp đã bị chỉnh sửa hoặc hư hại."
    },
    {
        id: 49,
        group: "Nhóm B",
        question: "Quan sát biểu đồ nhiệt độ của lô vaccine. Nhật ký có mã băm trùng với mã đã ghi nhận. Kết luận nào phù hợp nhất?",
        options: [
            "A. Lô đạt yêu cầu vì nhiệt độ cuối kỳ nằm trong ngưỡng.",
            "B. Nhật ký khớp với bản đã cam kết, nhưng lô cần cách ly để đánh giá sự cố vượt ngưỡng.",
            "C. Lô chắc chắn phải hủy chỉ dựa trên một lần vượt ngưỡng.",
            "D. Lô đạt yêu cầu vì mã băm trùng khớp."
        ],
        answer: "B",
        explanation: "Mã băm trùng khớp chỉ khẳng định nhật ký cảm biến không bị sửa đổi; bản thân dữ liệu nhật ký cho thấy có sự cố vượt ngưỡng nhiệt độ nên lô vaccine phải được cách ly để chuyên môn đánh giá."
    },
    {
        id: 50,
        group: "Nhóm B",
        question: "TX Hash và Block Height hỗ trợ kiểm toán hồ sơ y tế như thế nào?",
        options: [
            "A. Giúp giải mã bệnh án ngoài chuỗi.",
            "B. Giúp xác định nội dung bệnh án là chính xác về chuyên môn.",
            "C. Giúp định vị, đối chiếu giao dịch và khối ghi nhận sự kiện.",
            "D. Giúp xác định người đọc hồ sơ mà không cần nhật ký truy cập."
        ],
        answer: "C",
        explanation: "TX Hash giúp định vị chính xác giao dịch cụ thể trên Explorer, còn Block Height xác định vị trí khối trong chuỗi thời gian để kiểm toán viên đối chiếu thời điểm ghi nhận sự kiện."
    },
    {
        id: 51,
        group: "Nhóm B",
        question: "Tại sao hệ thống quản lý chuỗi lạnh lại không lưu trữ toàn bộ dữ liệu nhật ký cảm biến nhiệt độ thô trực tiếp lên mạng lưới Blockchain?",
        options: [
            "A. Vì mã băm trên Blockchain không có khả năng bảo toàn tính toàn vẹn cho các tệp dữ liệu dạng số.",
            "B. Vì các kiểm toán viên độc lập không thể đọc được dữ liệu dạng chữ thô lưu trực tiếp trên chuỗi.",
            "C. Vì dung lượng khối Blockchain hạn chế và việc lưu trữ dữ liệu thô lớn gây tốn kém, kém hiệu quả.",
            "D. Vì hợp đồng thông minh sẽ tự động khóa ví của người dùng nếu phát hiện dữ liệu thô quá dài."
        ],
        answer: "C",
        explanation: "Nhật ký cảm biến IoT phát sinh liên tục với dung lượng lớn; lưu trực tiếp lên chuỗi sẽ vượt giới hạn kích thước khối, tốn chi phí giao dịch rất cao và làm chậm mạng lưới."
    },
    {
        id: 52,
        group: "Nhóm B",
        question: "Hai cảm biến đo cùng một lô hàng nhưng cho kết quả khác nhau; cả hai nhật ký đều khớp mã băm đã công bố. Kết luận nào đúng?",
        options: [
            "A. Chọn kết quả của nhật ký có giao dịch nhiều xác nhận hơn.",
            "B. Cần kiểm tra độ chính xác của cảm biến bằng phương pháp độc lập.",
            "C. Lấy mã băm làm căn cứ xác định cảm biến nào đo đúng.",
            "D. Chọn kết quả của nhật ký được ghi lên chuỗi trước."
        ],
        answer: "B",
        explanation: "Mã băm khớp chỉ chứng minh cả hai nhật ký không bị chỉnh sửa sau khi ghi, không thể chứng minh cảm biến nào hiệu chuẩn đúng. Phải kiểm định độc lập thiết bị cảm biến."
    },
    {
        id: 53,
        group: "Nhóm B",
        question: "Một sự kiện nghiệp vụ đã được xác nhận ổn định trên chuỗi nhưng phát hiện nhập sai dữ liệu. Cách hiệu chỉnh phù hợp là gì?",
        options: [
            "A. Sửa nội dung giao dịch cũ trong cơ sở dữ liệu ứng dụng và coi như đã sửa trên chuỗi.",
            "B. Ghi sự kiện hiệu chỉnh mới có tham chiếu đến sự kiện cũ.",
            "C. Tạo mã băm mới rồi dùng lại TX Hash của giao dịch cũ.",
            "D. Ghi sự kiện mới nhưng xóa mọi liên kết với sự kiện sai."
        ],
        answer: "B",
        explanation: "Không thể xóa hay sửa giao dịch đã xác nhận trên Blockchain. Chuẩn mực kiểm toán là ghi thêm một giao dịch hiệu chỉnh mới có tham chiếu rõ đến sự kiện cũ để bảo toàn lịch sử minh bạch."
    },
    {
        id: 54,
        group: "Nhóm B",
        question: "Ý nghĩa của việc kết hợp giữa mã QR trên thùng vaccine và bằng chứng mã băm đã xác nhận trên chuỗi là gì?",
        options: [
            "A. Hỗ trợ người dùng truy xuất thông tin vaccine và thực hiện thanh toán thông qua ví điện tử cá nhân.",
            "B. Hỗ trợ kiểm soát quá trình vận chuyển vaccine bằng cách tự động xác nhận vị trí giao hàng trên Blockchain.",
            "C. Hỗ trợ quản lý hồ sơ vaccine bằng cách thay thế các chứng nhận kiểm dịch truyền thống bằng dữ liệu Blockchain.",
            "D. Hỗ trợ xác thực thông tin vaccine bằng cách đối chiếu mã băm với bằng chứng đã ghi nhận trên Blockchain."
        ],
        answer: "D",
        explanation: "Quét mã QR giúp truy xuất nhanh hồ sơ lô vaccine ngoài chuỗi, sau đó đối chiếu mã băm của hồ sơ đó với bằng chứng đã xác nhận trên Blockchain để xác thực tính nguyên vẹn."
    },
    {
        id: 55,
        group: "Nhóm B",
        question: "Trong chuỗi hành trình vận chuyển, quy định chặn kho tiếp nhận trước khi đơn vị vận chuyển hoàn tất bàn giao nhằm mục đích gì?",
        options: [
            "A. Đảm bảo tính an toàn và ổn định trong lưu trữ lô hàng, tránh phát sinh chi phí khi chưa hoàn tất vận chuyển.",
            "B. Đảm bảo tính tuần tự và minh bạch trong chuyển giao lô hàng, tránh xác nhận tiếp nhận khi chưa hoàn tất bàn giao.",
            "C. Đảm bảo tính liên tục và chính xác trong vận chuyển lô hàng, tránh phát sinh giao dịch khi chưa hoàn tất thanh toán.",
            "D. Đảm bảo tính đồng bộ và hiệu quả trong quản lý lô hàng, tránh ghi nhận dữ liệu khi chưa hoàn tất kiểm kê."
        ],
        answer: "B",
        explanation: "Ràng buộc trạng thái nghiệp vụ đảm bảo tính tuần tự (Chain of Custody) minh bạch: bên nhận chỉ được xác nhận tiếp nhận sau khi bên vận chuyển đã hoàn tất bước bàn giao."
    },
    {
        id: 56,
        group: "Nhóm B",
        question: "Sự khác biệt cốt lõi giữa TX Hash và Block Height trong cấu trúc dữ liệu Blockchain là gì?",
        options: [
            "A. TX Hash là mã xác thực nội dung của khối, còn Block Height là số lượng giao dịch được lưu trữ trong khối Blockchain.",
            "B. TX Hash là mã định danh của ví gửi giao dịch, còn Block Height là số thứ tự của ví trong mạng lưới Blockchain.",
            "C. TX Hash là mã định danh duy nhất của giao dịch, còn Block Height là số thứ tự của khối trong chuỗi Blockchain.",
            "D. TX Hash là mã định danh duy nhất của khối, còn Block Height là số thứ tự của giao dịch trong khối Blockchain."
        ],
        answer: "C",
        explanation: "TX Hash (Transaction Hash) là mã băm định danh duy nhất của một giao dịch cụ thể; còn Block Height là chỉ số thứ tự (chiều cao) của khối tính từ khối khởi nguyên (Genesis Block)."
    },
    {
        id: 57,
        group: "Nhóm B",
        question: "Tại sao các hệ thống quản lý văn bằng số hiện đại thường không bắt buộc phải lưu toàn bộ tệp hình ảnh hoặc nội dung văn bằng thô trực tiếp lên chuỗi Blockchain?",
        options: [
            "A. Vì Blockchain chủ yếu hỗ trợ lưu trữ dữ liệu giao dịch dạng văn bản, không tương thích với các định dạng tệp hình ảnh và tài liệu điện tử.",
            "B. Vì mã băm chỉ có thể xác thực dữ liệu dạng văn bản, không thể sử dụng để kiểm tra tính toàn vẹn của hình ảnh hoặc tài liệu điện tử.",
            "C. Vì việc lưu trữ dữ liệu văn bằng trên Blockchain làm hạn chế quyền truy cập và khả năng xác minh thông tin của các nhà tuyển dụng.",
            "D. Vì việc lưu trữ dữ liệu dung lượng lớn làm tăng chi phí giao dịch, mở rộng dung lượng chuỗi và tiềm ẩn rủi ro về quyền riêng tư."
        ],
        answer: "D",
        explanation: "Lưu ảnh/văn bằng thô trực tiếp lên chuỗi vừa tốn kém phí giao dịch, gây phình to sổ cái, vừa làm lộ vĩnh viễn dữ liệu cá nhân của người học lên mạng công khai."
    },
    {
        id: 58,
        group: "Nhóm B",
        question: "Ý nghĩa kỹ thuật của việc kết hợp giữa hàm băm (Hash) và chữ ký số trong việc cấp phát văn bằng điện tử là gì?",
        options: [
            "A. Giúp xác định thời hạn hiệu lực của văn bằng và tự động cập nhật trạng thái công nhận khi người học hoàn thành chương trình đào tạo.",
            "B. Giúp mã hóa nội dung văn bằng và chuyển đổi dữ liệu thành mã định danh để thuận tiện cho việc tra cứu trên hệ thống.",
            "C. Giúp bảo vệ nội dung văn bằng bằng cách cho phép người sở hữu tự điều chỉnh thông tin mà không làm thay đổi mã xác thực.",
            "D. Giúp kiểm tra tính toàn vẹn của nội dung văn bằng và xác thực danh tính đơn vị phát hành thông qua chữ ký số."
        ],
        answer: "D",
        explanation: "Hàm băm đảm bảo tính toàn vẹn (nội dung không bị sửa đổi), còn chữ ký số của Issuer xác thực đúng nguồn gốc đơn vị phát hành và tính chống chối bỏ."
    },
    {
        id: 59,
        group: "Nhóm B",
        question: "Doanh nghiệp quét QR văn bằng số. Những nội dung nào cần kiểm tra trước khi chấp nhận?",
        options: [
            "A. Chỉ tên trường và hình ảnh hiển thị trên trang QR.",
            "B. Chỉ mã băm và ngày tạo giao dịch.",
            "C. Chữ ký, đơn vị phát hành đáng tin cậy, trạng thái hiệu lực và sự phù hợp với ứng viên.",
            "D. Chỉ thời hạn liên kết và mã sinh viên."
        ],
        answer: "C",
        explanation: "Quy trình xác minh chuẩn của Verifier phải kiểm tra đủ 4 yếu tố: chữ ký số hợp lệ, Issuer đúng là trường uy tín, văn bằng đang có hiệu lực (chưa bị thu hồi) và thông tin khớp đúng với ứng viên nộp hồ sơ."
    },
    {
        id: 60,
        group: "Nhóm B",
        question: "Quan sát kết quả xác minh văn bằng trong hình. Doanh nghiệp nên xử lý thế nào?",
        options: [
            "A. Chấp nhận vì chữ ký hợp lệ.",
            "B. Không chấp nhận bản đã thu hồi; yêu cầu bản thay thế còn hiệu lực.",
            "C. Chấp nhận vì liên kết chia sẻ còn hạn.",
            "D. Chấp nhận vì mã băm trùng khớp."
        ],
        answer: "B",
        explanation: "Dù chữ ký số và mã băm của bản cũ vẫn khớp về mặt toán học, nhưng trạng thái văn bằng là Đã thu hồi (Revoked) nên doanh nghiệp tuyệt đối không chấp nhận và phải yêu cầu bản thay thế còn hiệu lực."
    },
    {
        id: 61,
        group: "Nhóm B",
        question: "Việc người học chủ động thực hiện tính năng Dừng chia sẻ (Stop sharing) liên kết văn bằng trước thời hạn 7 ngày đem lại ý nghĩa gì về mặt quản trị quyền riêng tư?",
        options: [
            "A. Chủ động hủy bỏ trạng thái hiệu lực của văn bằng gốc trong hệ thống quản lý dữ liệu của nhà trường.",
            "B. Chủ động thu hồi quyền truy cập vào liên kết xác minh từ bên ngoài, ngay cả khi thời hạn chia sẻ chưa kết thúc.",
            "C. Chủ động vô hiệu hóa quyền truy cập ví điện tử, đồng thời ngăn chặn các giao dịch phát sinh từ tài khoản người học.",
            "D. Ngăn chặn việc tiếp tục tải xuống và lưu trữ tệp văn bằng đã được chia sẻ trước đó trên thiết bị của bên nhận."
        ],
        answer: "B",
        explanation: "Tính năng Stop sharing giúp Holder (người học) kiểm soát hoàn toàn quyền riêng tư, ngắt ngay quyền truy cập vào liên kết xác minh khi không còn nhu cầu chia sẻ mà không làm ảnh hưởng đến hiệu lực văn bằng gốc."
    },
    {
        id: 62,
        group: "Nhóm B",
        question: "Sự khác biệt cốt lõi giữa tính toàn vẹn và tính chính xác của một văn bằng số có chữ ký hợp lệ là gì?",
        options: [
            "A. Tính toàn vẹn phản ánh tính hợp pháp của đơn vị cấp bằng, còn tính chính xác phản ánh khả năng xác thực danh tính người sở hữu văn bằng.",
            "B. Tính toàn vẹn và tính chính xác đều phản ánh khả năng chống chỉnh sửa dữ liệu, chỉ khác nhau về phương thức kiểm tra trên hệ thống.",
            "C. Tính toàn vẹn bảo đảm nội dung văn bằng không bị thay đổi sau khi ký, còn tính chính xác phản ánh mức độ phù hợp của thông tin với hồ sơ đào tạo thực tế.",
            "D. Tính toàn vẹn được xác định bởi thuật toán mã hóa, còn tính chính xác được bảo đảm thông qua cơ chế xác thực chữ ký số của nhà trường."
        ],
        answer: "C",
        explanation: "Một văn bằng bị nhập sai tên ngay từ lúc cấp rồi ký số vẫn có tính toàn vẹn (không bị sửa sau khi ký), nhưng không đạt tính chính xác (sai lệch với hồ sơ đào tạo thực tế)."
    },
    {
        id: 63,
        group: "Nhóm B",
        question: "Ứng viên gửi liên kết văn bằng còn hạn nhưng mã người nhận không khớp hồ sơ ứng viên. Doanh nghiệp nên làm gì?",
        options: [
            "A. Tạm dừng chấp nhận và xác minh lại mối liên hệ giữa văn bằng và ứng viên.",
            "B. Chấp nhận nếu chữ ký của trường hợp lệ mà không cần đối chiếu người nhận.",
            "C. Yêu cầu ứng viên tự sửa mã người nhận trong văn bằng.",
            "D. Chấp nhận vì liên kết còn hạn."
        ],
        answer: "A",
        explanation: "Văn bằng thật nhưng không khớp định danh người nộp có thể là hành vi mượn bằng của người khác. Doanh nghiệp phải tạm dừng chấp nhận và xác minh rõ mối liên hệ với ứng viên."
    },
    {
        id: 64,
        group: "Nhóm B",
        question: "Việc số hóa quy trình quản lý và xác minh văn bằng thay thế cho phương pháp truyền thống (như gửi công văn giấy, gọi điện xác minh) mang lại ưu điểm vượt trội nào?",
        options: [
            "A. Giảm sự phụ thuộc vào quy trình xử lý thủ công, cho phép hệ thống tự động cấp phát văn bằng mà không cần đơn vị đào tạo xác nhận.",
            "B. Tăng quyền chủ động cho người học, cho phép tự điều chỉnh thông tin văn bằng và cập nhật kết quả học tập khi có nhu cầu.",
            "C. Tiết kiệm chi phí vận hành, rút ngắn thời gian xác minh và tăng khả năng phát hiện, ngăn chặn hành vi sử dụng văn bằng giả.",
            "D. Giảm chi phí quản lý dữ liệu, cho phép thực hiện mọi giao dịch xác minh mà không phát sinh phí sử dụng mạng lưới Blockchain."
        ],
        answer: "C",
        explanation: "Số hóa xác minh văn bằng bằng chữ ký số và Blockchain giúp nhà tuyển dụng kiểm tra tức thì trong vài giây, giảm mạnh chi phí hành chính và ngăn chặn hiệu quả nạn bằng giả."
    },
    {
        id: 65,
        group: "Nhóm B",
        question: "Hệ thống Lab quy định mỗi mã tham gia chỉ được bỏ phiếu một lần. Hai yêu cầu dùng cùng mã đến gần như đồng thời. Cần xử lý thế nào?",
        options: [
            "A. Ghi hai phiếu rồi giảm tổng phiếu đi một mà không xác định phiếu hợp lệ.",
            "B. Kiểm tra mã trước rồi lưu cả hai phiếu nếu cả hai lần kiểm tra đều hợp lệ.",
            "C. Nhận hai phiếu và chọn phiếu theo thời gian kiểm phiếu.",
            "D. Kiểm tra và đánh dấu mã đã dùng bằng thao tác nguyên tử để chỉ nhận một phiếu."
        ],
        answer: "D",
        explanation: "Để chống lỗi tranh chấp đồng thời (Race Condition) dẫn đến bỏ phiếu 2 lần, hệ thống phải thực hiện kiểm tra và đánh dấu mã đã sử dụng trong một thao tác nguyên tử (Atomic Operation)."
    },
    {
        id: 66,
        group: "Nhóm B",
        question: "Hệ thống lưu phiếu ngoài chuỗi và mã băm biên bản trên chuỗi. Giải pháp nào hỗ trợ đồng thời bí mật phiếu và kiểm tra tính toàn vẹn kết quả?",
        options: [
            "A. Công bố mã băm từng phiếu kèm danh tính cử tri mà không có cơ chế bảo vệ liên kết.",
            "B. Phân quyền máy chủ nhưng không lưu bằng chứng đối chiếu biên bản.",
            "C. Mã hóa phiếu nhưng công bố bảng liên kết cử tri với lựa chọn.",
            "D. Tách định danh khỏi nội dung phiếu, kiểm soát truy cập và đối chiếu biên bản với mã băm."
        ],
        answer: "D",
        explanation: "Tách rời định danh cử tri khỏi nội dung lá phiếu giúp bảo vệ bí mật bầu cử, đồng thời kiểm soát truy cập máy chủ và đối chiếu biên bản tổng kết với mã băm trên chuỗi đảm bảo tính toàn vẹn kết quả."
    },
    {
        id: 67,
        group: "Nhóm B",
        question: "Một sinh viên quét được QR dùng chung của cuộc bầu cử nhưng chưa có mã tham gia hợp lệ. Hệ thống nên xử lý thế nào?",
        options: [
            "A. Cho gửi phiếu nếu thiết bị chưa từng truy cập trang.",
            "B. Cho gửi phiếu vì QR đã xác thực quyền biểu quyết.",
            "C. Cho gửi phiếu nếu cuộc bầu cử vẫn còn thời gian.",
            "D. Cho mở giao diện nhưng chưa cho gửi phiếu cho đến khi xác thực quyền tham gia."
        ],
        answer: "D",
        explanation: "Mã QR dùng chung chỉ có vai trò mở đường dẫn giao diện bầu cử, không thay thế bước xác thực cử tri. Hệ thống chỉ cho phép gửi phiếu sau khi xác thực mã tham gia hợp lệ."
    },

    // ================= NHÓM C (CÂU 68 - 72) =================
    {
        id: 68,
        group: "Nhóm C",
        question: "Hợp đồng ký quỹ mua 525 kg cà phê đã khóa 1.000 tADA. Điều kiện giao hàng và kiểm định đều đạt. Hệ thống nên làm gì?",
        options: [
            "A. Chia tiền theo số đơn vị tham gia vận chuyển.",
            "B. Giải ngân khoản ký quỹ cho bên bán theo hợp đồng.",
            "C. Hoàn tiền cho bên mua vì đã giao hàng.",
            "D. Tiếp tục khóa tiền dù mọi điều kiện đã đạt."
        ],
        answer: "B",
        explanation: "Theo đúng logic Smart Contract ký quỹ (Escrow), khi mọi điều kiện giao hàng và kiểm định chất lượng đều đã thỏa mãn, hệ thống tiến hành giải ngân 1.000 tADA cho bên bán."
    },
    {
        id: 69,
        group: "Nhóm C",
        question: "Quan sát kết quả đo độ ẩm trong hình. Hợp đồng quy định ngưỡng tối đa 12% và ưu tiên kết quả kiểm định độc lập khi có tranh chấp. Các điều kiện khác đều đạt. Xử lý thế nào?",
        options: [
            "A. Lấy giá trị cao nhất làm kết luận dù hợp đồng quy định khác.",
            "B. Ghi nhận kết quả độc lập và giải ngân theo hợp đồng.",
            "C. Hoàn tiền chỉ vì cảm biến A vượt ngưỡng.",
            "D. Xóa nhật ký cảm biến A trước khi giải ngân."
        ],
        answer: "B",
        explanation: "Khi phát sinh sai lệch giữa các cảm biến, hợp đồng đã quy định rõ nguyên tắc ưu tiên kết quả kiểm định độc lập. Vì kết quả độc lập đạt chuẩn và các điều kiện khác đều đạt, hệ thống ghi nhận kết quả độc lập và giải ngân (không xóa nhật ký cũ)."
    },
    {
        id: 70,
        group: "Nhóm C",
        question: "Một lô cà phê đang ở trạng thái IN_TRANSIT, kho chưa xác nhận nhận hàng. Bên bán đề nghị giải ngân. Hệ thống nên làm gì?",
        options: [
            "A. Chờ xác nhận bàn giao và các điều kiện nghiệm thu.",
            "B. Đổi trạng thái thành DELIVERED theo đề nghị bên bán.",
            "C. Hoàn tiền ngay vì kho chưa xác nhận.",
            "D. Giải ngân vì lô đã rời nông hộ."
        ],
        answer: "A",
        explanation: "Trạng thái IN_TRANSIT cho thấy hàng vẫn đang trên đường vận chuyển và chưa hoàn tất bàn giao. Hợp đồng Escrow giữ nguyên khoản tiền khóa và chờ xác nhận bàn giao cùng điều kiện nghiệm thu."
    },
    {
        id: 71,
        group: "Nhóm C",
        question: "Trong hệ thống chuyển đổi số nhiều tổ chức, khi nào Blockchain có giá trị rõ nhất?",
        options: [
            "A. Khi một cá nhân cần lưu bản nháp riêng tư trên máy.",
            "B. Khi một ứng dụng chỉ cần cập nhật bộ nhớ tạm.",
            "C. Khi các bên cần dùng chung lịch sử có thể kiểm chứng và không muốn phụ thuộc hoàn toàn vào một bên quản lý.",
            "D. Khi hệ thống cần sửa trực tiếp mọi bản ghi lịch sử."
        ],
        answer: "C",
        explanation: "Giá trị cốt lõi của Blockchain phát huy mạnh nhất trong bài toán đa tổ chức cần sổ cái dùng chung minh bạch, chống chối bỏ và không muốn đặt toàn bộ niềm tin vào một trung gian độc quyền."
    },
    {
        id: 72,
        group: "Nhóm C",
        question: "Trong mô hình DAO, hợp đồng thông minh hỗ trợ quản trị như thế nào?",
        options: [
            "A. Thực thi các quy tắc biểu quyết và quyết định đã được mã hóa khi đủ điều kiện.",
            "B. Tự xác định mọi quyết định kinh doanh tối ưu.",
            "C. Bảo đảm mọi đề xuất đều được thông qua.",
            "D. Thay thế việc xác định quyền biểu quyết bằng số lượng giao dịch."
        ],
        answer: "A",
        explanation: "Trong tổ chức tự trị phi tập trung (DAO), Smart Contract mã hóa sẵn các quy tắc bỏ phiếu, ngưỡng thông qua và tự động thực thi quyết định quản trị khi các điều kiện đã lập trình được đáp ứng."
    },

    // ================= NHÓM D (CÂU 73 - 136: BỔ SUNG TỪ FILE WORD) =================
    {
        id: 73,
        group: "Nhóm D",
        question: "Bản chất cốt lõi của công nghệ Blockchain là gì?",
        options: [
            "A. Cơ sở dữ liệu phân tán lưu trữ dữ liệu theo chuỗi khối liên kết.",
            "B. Phần mềm tự động quản lý tài chính cá nhân trên Internet.",
            "C. Hệ thống máy chủ tập trung của các ngân hàng quốc tế.",
            "D. Mạng lưới mạng xã hội mới thay thế các nền tảng truyền thống."
        ],
        answer: "A",
        explanation: "Blockchain về bản chất là một cơ sở dữ liệu phân tán (sổ cái số) lưu trữ thông tin theo từng khối (Block) được liên kết chặt chẽ với nhau bằng mật mã thành một chuỗi liên tục."
    },
    {
        id: 74,
        group: "Nhóm D",
        question: "Khái niệm \"Phi tập trung\" (Decentralization) trong Blockchain có nghĩa là gì?",
        options: [
            "A. Hệ thống hoạt động không cần bất kỳ máy tính nào kết nối.",
            "B. Dữ liệu được bảo mật bằng cách ẩn toàn bộ thông tin giao dịch.",
            "C. Dữ liệu được chia sẻ đồng đều và không phụ thuộc vào bên trung gian.",
            "D. Mọi người dùng đều có quyền chỉnh sửa dữ liệu của nhau."
        ],
        answer: "C",
        explanation: "Phi tập trung (Decentralization) nghĩa là dữ liệu và quyền xác thực được phân tán đồng đều trên nhiều nút mạng, không phụ thuộc vào một máy chủ hay tổ chức trung gian duy nhất nào."
    },
    {
        id: 75,
        group: "Nhóm D",
        question: "Sự khác biệt lớn nhất giữa Cơ sở dữ liệu truyền thống và Blockchain là gì?",
        options: [
            "A. Blockchain chỉ cho phép ghi thêm dữ liệu, khó sửa đổi hoặc xóa bỏ.",
            "B. Blockchain quản lý dữ liệu trên một máy chủ duy nhất của chính phủ.",
            "C. Cơ sở dữ liệu truyền thống có tốc độ bảo mật cao hơn Blockchain.",
            "D. Cơ sở dữ liệu truyền thống không thể lưu trữ các thông tin số."
        ],
        answer: "A",
        explanation: "Khác với cơ sở dữ liệu truyền thống cho phép CRUD (Tạo, Đọc, Sửa, Xóa) dễ dàng bởi quản trị viên, Blockchain chủ yếu chỉ cho phép ghi nối tiếp (Append-only) và cực kỳ khó sửa đổi hay xóa bỏ dữ liệu đã xác nhận."
    },
    {
        id: 76,
        group: "Nhóm D",
        question: "Thuật ngữ DLT là viết tắt của cụm từ nào sau đây?",
        options: [
            "A. Decentralized Logic Task.",
            "B. Distributed Ledger Technology.",
            "C. Digital Local Transfer.",
            "D. Direct Ledger Trust."
        ],
        answer: "B",
        explanation: "DLT là viết tắt của Distributed Ledger Technology (Công nghệ sổ cái phân tán) — khái niệm bao trùm mà Blockchain là một dạng tiêu biểu."
    },
    {
        id: 77,
        group: "Nhóm D",
        question: "Tính chất \"Không thể thay đổi\" (Immutability) của Blockchain dựa trên điều gì?",
        options: [
            "A. Sự giám sát trực tiếp từ các cơ quan quản lý tài chính.",
            "B. Liên kết mã hóa băm giữa các khối dữ liệu nối tiếp nhau.",
            "C. Mật khẩu bảo vệ nhiều lớp của người vận hành hệ thống.",
            "D. Việc lưu trữ dữ liệu dưới dạng các bản in giấy cố định."
        ],
        answer: "B",
        explanation: "Tính bất biến (Immutability) của Blockchain được bảo đảm nhờ liên kết mã băm (Hash) nối tiếp giữa các khối: nếu sửa dữ liệu một khối, mã băm thay đổi làm đứt gãy toàn bộ chuỗi khối phía sau."
    },
    {
        id: 78,
        group: "Nhóm D",
        question: "Nhân vật hoặc tổ chức ẩn danh sáng tạo ra Bitcoin và Blockchain 1.0 là ai?",
        options: [
            "A. Nick Szabo.",
            "B. Gavin Wood.",
            "C. Vitalik Buterin.",
            "D. Satoshi Nakamoto."
        ],
        answer: "D",
        explanation: "Satoshi Nakamoto là bút danh của cá nhân hoặc nhóm người ẩn danh đã công bố sách trắng Bitcoin năm 2008 và khởi chạy mạng Bitcoin (Blockchain 1.0) vào năm 2009."
    },
    {
        id: 79,
        group: "Nhóm D",
        question: "Khối đầu tiên được tạo ra trong một mạng Blockchain gọi là gì?",
        options: [
            "A. Alpha Block (Khối đầu).",
            "B. Master Block (Khối chủ).",
            "C. Genesis Block (Khối khởi tạo).",
            "D. Primary Block (Khối cơ sở)."
        ],
        answer: "C",
        explanation: "Genesis Block (Khối khởi tạo / Khối số 0) là khối đầu tiên của một mạng Blockchain, không có khối đứng trước nó."
    },
    {
        id: 80,
        group: "Nhóm D",
        question: "Trong Blockchain, một \"Node\" (Nút mạng) được hiểu là gì?",
        options: [
            "A. Thiết bị máy tính tham gia lưu trữ và xác thực dữ liệu mạng.",
            "B. Tài khoản cá nhân của người dùng đăng ký trên ứng dụng.",
            "C. Mã số định danh của từng giao dịch tài chính phát sinh.",
            "D. Đầu nối dây cáp truyền dẫn tín hiệu Internet tốc độ cao."
        ],
        answer: "A",
        explanation: "Node (Nút mạng) là các máy tính/thiết bị tham gia vào mạng lưới ngang hàng của Blockchain để lưu trữ bản sao sổ cái, truyền tin và xác thực giao dịch."
    },
    {
        id: 81,
        group: "Nhóm D",
        question: "Mạng Blockchain Công khai (Public Blockchain) có đặc điểm nào sau đây?",
        options: [
            "A. Yêu cầu người dùng phải nộp phí định kỳ để duy trì tài khoản.",
            "B. Bất kỳ ai cũng có thể tự do tham gia và đọc/ghi dữ liệu.",
            "C. Chỉ các thành viên được cấp phép mới được quyền xem dữ liệu.",
            "D. Do một tập đoàn công nghệ duy nhất nắm quyền kiểm soát."
        ],
        answer: "B",
        explanation: "Public Blockchain (Blockchain công khai như Bitcoin, Ethereum, Cardano) mở hoàn toàn cho bất kỳ ai cũng có thể tham gia đọc dữ liệu, gửi giao dịch và xác thực khối mà không cần cấp phép."
    },
    {
        id: 82,
        group: "Nhóm D",
        question: "Mạng Blockchain Riêng tư (Private Blockchain) thường được áp dụng cho đối tượng nào?",
        options: [
            "A. Các nhà đầu tư tài chính cá nhân giao dịch tự do.",
            "B. Các doanh nghiệp hoặc tổ chức cần bảo mật dữ liệu nội bộ.",
            "C. Cộng đồng người dùng internet tự do trên toàn thế giới.",
            "D. Các tổ chức phi lợi nhuận hoạt động ngoài cộng đồng."
        ],
        answer: "B",
        explanation: "Private Blockchain (Blockchain riêng tư) giới hạn quyền tham gia và kiểm soát tập trung hơn, phù hợp với doanh nghiệp hoặc tổ chức cần bảo mật dữ liệu nội bộ."
    },
    {
        id: 83,
        group: "Nhóm D",
        question: "Thành phần nào sau đây KHÔNG thuộc cấu trúc của một khối (Block) cơ bản?",
        options: [
            "A. Mã băm của khối hiện tại (Current Hash).",
            "B. Tập hợp các dữ liệu giao dịch đã được xác nhận.",
            "C. Mật khẩu truy cập internet của chủ sở hữu máy tính.",
            "D. Mã băm của khối trước đó (Previous Hash)."
        ],
        answer: "C",
        explanation: "Một khối (Block) cơ bản gồm dữ liệu giao dịch, nhãn thời gian (Timestamp), mã băm khối trước (Previous Hash) và mã băm khối hiện tại (Current Hash) — hoàn toàn không chứa mật khẩu truy cập Internet của người dùng."
    },
    {
        id: 84,
        group: "Nhóm D",
        question: "Blockchain thế hệ 2.0 gắn liền với sự ra đời của công nghệ nào?",
        options: [
            "A. Hợp đồng thông minh (Smart Contract) và nền tảng Ethereum.",
            "B. Các ứng dụng thanh toán bằng mã QR trên di động.",
            "C. Thuật toán đào tiền điện tử bằng card màn hình máy tính.",
            "D. Công nghệ nhận diện khuôn mặt trong bảo mật ngân hàng."
        ],
        answer: "A",
        explanation: "Blockchain 2.0 đánh dấu bước ngoặt với sự ra đời của Ethereum và Hợp đồng thông minh (Smart Contract), mở rộng Blockchain từ chuyển tiền sang lập trình ứng dụng phi tập trung (dApps)."
    },
    {
        id: 85,
        group: "Nhóm D",
        question: "Blockchain thế hệ 3.0 tập trung giải quyết vấn đề cốt lõi nào?",
        options: [
            "A. Tự động hóa quá trình kinh doanh bất động sản thực tế.",
            "B. Khả năng mở rộng, tính tương tác và hiệu suất mạng lưới.",
            "C. Thay thế toàn bộ thẻ căn cước công dân của các nước.",
            "D. Việc lưu trữ các tệp phim ảnh có dung lượng cực lớn."
        ],
        answer: "B",
        explanation: "Blockchain 3.0 (như Cardano, Polkadot, Solana...) tập trung khắc phục điểm yếu của các thế hệ trước về khả năng mở rộng (Scalability), tính tương tác liên chuỗi (Interoperability) và hiệu suất bền vững."
    },
    {
        id: 86,
        group: "Nhóm D",
        question: "Yếu tố nào giúp người dùng tin tưởng vào dữ liệu trên Blockchain?",
        options: [
            "A. Uy tín thương hiệu của các tập đoàn công nghệ lớn.",
            "B. Thuật toán mật mã và sự đồng thuận của đa số các nút.",
            "C. Các cam kết pháp lý được ký kết trên văn bản giấy.",
            "D. Sự đảm bảo bằng tài sản của các ngân hàng trung ương."
        ],
        answer: "B",
        explanation: "Niềm tin trên Blockchain không dựa vào trung gian mà được xây dựng dựa trên toán học mật mã (hàm băm, chữ ký số) và cơ chế đồng thuận của đa số nút mạng."
    },
    {
        id: 87,
        group: "Nhóm D",
        question: "Thuật ngữ \"Tam giác rủi ro Blockchain\" (Blockchain Trilemma) đề cập đến 3 yếu tố nào?",
        options: [
            "A. Bất tập trung, Bảo mật, Khả năng mở rộng.",
            "B. Tốc độ, Phí giao dịch, Số lượng người dùng.",
            "C. Mật mã, Hợp đồng, Giao diện người dùng.",
            "D. Chi phí, Lợi nhuận, Khả năng ứng dụng thực tế."
        ],
        answer: "A",
        explanation: "Blockchain Trilemma (Tam giác rủi ro Blockchain) do Vitalik Buterin nêu ra chỉ ra sự đánh đổi giữa 3 yếu tố cốt lõi: Phi tập trung (Decentralization), Bảo mật (Security) và Khả năng mở rộng (Scalability)."
    },
    {
        id: 88,
        group: "Nhóm D",
        question: "Trong mạng Blockchain, khi thông tin đã được ghi vào khối thì điều gì xảy ra?",
        options: [
            "A. Tự động xóa sau một khoảng thời gian nhất định để tiết kiệm.",
            "B. Rất khó bị thay đổi hoặc xóa bỏ vì đòi hỏi đồng thuận mạng.",
            "C. Có thể chỉnh sửa dễ dàng nếu người gửi tiền yêu cầu.",
            "D. Được chuyển thẳng về máy chủ cá nhân của người quản trị."
        ],
        answer: "B",
        explanation: "Khi dữ liệu đã được ghi nhận và xác nhận sâu trong chuỗi khối, việc thay đổi hay xóa bỏ gần như bất khả thi vì đòi hỏi kiểm soát đa số sức mạnh đồng thuận của toàn mạng lưới."
    },
    {
        id: 89,
        group: "Nhóm D",
        question: "Cơ chế kiểm toán trên Blockchain có ưu điểm gì so với kiểm toán truyền thống?",
        options: [
            "A. Không cần sử dụng máy tính hay phần mềm hỗ trợ chuyên dụng.",
            "B. Giúp giảm 100% các loại thuế doanh nghiệp phải nộp.",
            "C. Đảm bảo doanh nghiệp luôn đạt lợi nhuận tài chính cao.",
            "D. Dữ liệu cập nhật theo thời gian thực và minh bạch tuyệt đối."
        ],
        answer: "D",
        explanation: "Kiểm toán trên Blockchain cho phép truy xuất và đối chiếu dữ liệu theo thời gian thực (Real-time) với tính minh bạch và vết kiểm toán (Audit Trail) không thể sửa xóa."
    },
    {
        id: 90,
        group: "Nhóm D",
        question: "Tại sao Blockchain lại phù hợp cho việc minh bạch hóa từ thiện?",
        options: [
            "A. Giúp người từ thiện không cần chi trả tiền mặt thực tế.",
            "B. Đảm bảo người nhận quỹ không thể rút tiền ra sử dụng.",
            "C. Tự động nhân đôi số tiền quyên góp của các nhà tài trợ.",
            "D. Cho phép công khai theo dõi dòng tiền từ người quyên góp đến thụ hưởng."
        ],
        answer: "D",
        explanation: "Ứng dụng Blockchain trong từ thiện giúp công khai toàn bộ dòng tiền từ người đóng góp đến từng khoản giải ngân, giúp cộng đồng dễ dàng giám sát và củng cố niềm tin."
    },
    {
        id: 91,
        group: "Nhóm D",
        question: "Thuật toán băm (Hash Function) có tính chất cốt lõi nào sau đây?",
        options: [
            "A. Tự động thay đổi kết quả băm theo thời gian thực tế.",
            "B. Tạo ra các chuỗi ký tự trùng lặp cho mọi loại dữ liệu.",
            "C. Chuyển đổi dữ liệu bất kỳ thành chuỗi có độ dài cố định, một chiều.",
            "D. Cho phép giải mã ngược lại dữ liệu gốc một cách dễ dàng."
        ],
        answer: "C",
        explanation: "Hàm băm mật mã (Hash Function) nhận dữ liệu đầu vào bất kỳ và biến đổi thành chuỗi đầu ra có độ dài cố định theo nguyên tắc một chiều (không thể giải mã ngược lại dữ liệu gốc)."
    },
    {
        id: 92,
        group: "Nhóm D",
        question: "Điều gì xảy ra khi thay đổi một dấu chấm trong dữ liệu đầu vào của hàm băm?",
        options: [
            "A. Toàn bộ dữ liệu của hệ thống bị xóa sạch vĩnh viễn.",
            "B. Mã băm đầu ra giữ nguyên không có sự thay đổi nào.",
            "C. Mã băm đầu ra thay đổi hoàn toàn so với ban đầu.",
            "D. Hệ thống tự động báo lỗi và ngắt kết nối Internet."
        ],
        answer: "C",
        explanation: "Do hiệu ứng tuyết lở (Avalanche Effect) của hàm băm mật mã, chỉ cần thay đổi một ký tự hay một dấu chấm trong dữ liệu đầu vào sẽ làm mã băm đầu ra thay đổi hoàn toàn."
    },
    {
        id: 93,
        group: "Nhóm D",
        question: "Mã băm phổ biến được sử dụng trong mạng Bitcoin là gì?",
        options: [
            "A. MD5.",
            "B. RSA-2048.",
            "C. AES-128.",
            "D. SHA-256."
        ],
        answer: "D",
        explanation: "Mạng Bitcoin sử dụng thuật toán băm SHA-256 (Secure Hash Algorithm 256-bit) để tạo mã định danh khối, giao dịch và phục vụ quá trình đào coin (Proof of Work)."
    },
    {
        id: 94,
        group: "Nhóm D",
        question: "Vai trò của mã băm khối trước (Previous Hash) trong khối mới là gì?",
        options: [
            "A. Tạo liên kết chặt chẽ thành chuỗi và chống gian lận lịch sử.",
            "B. Giúp giảm dung lượng lưu trữ của khối mới xuống một nửa.",
            "C. Tự động tính toán chi phí Gas cho các giao dịch mới.",
            "D. Xác định danh tính thực tế của thợ đào tạo ra khối đó."
        ],
        answer: "A",
        explanation: "Previous Hash (mã băm của khối trước đó) đóng vai trò như mắt xích mật mã liên kết các khối thành chuỗi liên tục, giúp phát hiện ngay lập tức mọi hành vi gian lận lịch sử."
    },
    {
        id: 95,
        group: "Nhóm D",
        question: "Thuật ngữ \"Peer-to-Peer\" (P2P) được dịch ra tiếng Việt là gì?",
        options: [
            "A. Mạng tập trung.",
            "B. Mạng nội bộ.",
            "C. Mạng diện rộng.",
            "D. Mạng ngang hàng."
        ],
        answer: "D",
        explanation: "Peer-to-Peer (P2P) nghĩa là mạng ngang hàng, nơi các nút mạng có vai trò bình đẳng với nhau."
    },
    {
        id: 96,
        group: "Nhóm D",
        question: "Trong kiến trúc P2P, các máy tính tương tác với nhau theo hình thức nào?",
        options: [
            "A. Thông qua các trạm viễn thông của nhà mạng di động.",
            "B. Thông qua một máy chủ gốc đặt tại trụ sở công ty.",
            "C. Thông qua việc gửi thư điện tử xác nhận thủ công.",
            "D. Trực tiếp với nhau không qua máy chủ trung tâm."
        ],
        answer: "D",
        explanation: "Trong kiến trúc mạng ngang hàng (P2P), các máy tính (Node) kết nối và trao đổi dữ liệu trực tiếp với nhau mà không cần đi qua máy chủ trung tâm."
    },
    {
        id: 97,
        group: "Nhóm D",
        question: "Lợi ích của mạng P2P đối với sự vận hành của Blockchain là gì?",
        options: [
            "A. Giúp các giao dịch không bị tính bất kỳ khoản phí nào.",
            "B. Giúp hệ thống vẫn hoạt động dù một số máy tính bị hỏng.",
            "C. Tăng tốc độ truy cập internet lên mức tối đa cho người dùng.",
            "D. Đảm bảo không bao giờ xảy ra tình trạng nghẽn mạng."
        ],
        answer: "B",
        explanation: "Mạng P2P phân tán dữ liệu trên hàng nghìn nút mạng giúp loại bỏ điểm lỗi đơn (Single Point of Failure); hệ thống vẫn vận hành bình thường dù một số nút bị hỏng hoặc mất kết nối."
    },
    {
        id: 98,
        group: "Nhóm D",
        question: "Vì sao dữ liệu trên Blockchain công khai có tính chất \"Minh bạch\"?",
        options: [
            "A. Mọi thông tin cá nhân của người dùng đều được hiển thị.",
            "B. Hệ thống tự động gửi báo cáo giao dịch về email cá nhân.",
            "C. Bất kỳ ai tham gia mạng đều có thể kiểm tra lịch sử giao dịch.",
            "D. Dữ liệu được các tờ báo lớn cập nhật và đưa tin liên tục."
        ],
        answer: "C",
        explanation: "Tính minh bạch (Transparency) của Public Blockchain thể hiện ở chỗ lịch sử mọi giao dịch đều được công khai trên sổ cái để bất kỳ ai cũng có thể tự kiểm tra qua Block Explorer."
    },
    {
        id: 99,
        group: "Nhóm D",
        question: "Thuật ngữ \"State\" (Trạng thái) của một Blockchain biểu thị điều gì?",
        options: [
            "A. Toàn bộ dữ liệu số dư và thông tin hiện tại của hệ thống.",
            "B. Tình trạng hoạt động hay ngừng chạy của máy chủ chính.",
            "C. Mức độ tăng giảm giá trị của các đồng tiền điện tử.",
            "D. Vị trí địa lý của các thợ đào đang tham gia xác thực."
        ],
        answer: "A",
        explanation: "State (Trạng thái) của Blockchain phản ánh toàn bộ ảnh chụp dữ liệu hiện tại của mạng lưới tại một thời điểm, bao gồm số dư các tài khoản và trạng thái của các hợp đồng thông minh."
    },
    {
        id: 100,
        group: "Nhóm D",
        question: "Nhãn thời gian (Timestamp) trong mỗi khối Blockchain có tác dụng gì?",
        options: [
            "A. Đếm ngược thời gian cho đến khi khối bị hệ thống xóa.",
            "B. Định giờ tự động gửi báo cáo giao dịch về cho ngân hàng.",
            "C. Tính toán số giờ làm việc trong ngày của các thợ đào.",
            "D. Xác định chính xác thời điểm khối dữ liệu được tạo ra."
        ],
        answer: "D",
        explanation: "Timestamp (Nhãn thời gian) ghi nhận chính xác mốc thời gian khối dữ liệu được tạo ra, giúp sắp xếp trình tự lịch sử giao dịch và phục vụ kiểm toán."
    },
    {
        id: 101,
        group: "Nhóm D",
        question: "Khái niệm \"Permissioned Blockchain\" được dịch là gì?",
        options: [
            "A. Mạng Blockchain tự do (không cần đăng ký).",
            "B. Mạng Blockchain miễn phí (không tốn chi phí).",
            "C. Mạng Blockchain cấp phép (cần quyền truy cập).",
            "D. Mạng Blockchain thử nghiệm (dành cho lập trình)."
        ],
        answer: "C",
        explanation: "Permissioned Blockchain là mạng Blockchain cấp phép, trong đó chỉ các thực thể được phê duyệt mới có quyền truy cập, ghi dữ liệu hoặc tham gia xác thực khối."
    },
    {
        id: 102,
        group: "Nhóm D",
        question: "Tiền mã hóa (Cryptocurrency) khác biệt cơ bản với Tiền pháp định (Fiat) ở điểm nào?",
        options: [
            "A. Không do Ngân hàng Trung ương phát hành và dựa trên mã hóa.",
            "B. Không thể sử dụng để trao đổi hay mua bán hàng hóa.",
            "C. Được đảm bảo giá trị cố định bằng vàng trong kho.",
            "D. Chỉ tồn tại dưới dạng các đồng tiền kim loại vật lý."
        ],
        answer: "A",
        explanation: "Tiền mã hóa (Cryptocurrency) hoạt động phi tập trung dựa trên mật mã học và Blockchain, không do Ngân hàng Trung ương phát hành hay kiểm soát như tiền pháp định (Fiat)."
    },
    {
        id: 103,
        group: "Nhóm D",
        question: "Đồng tiền mã hóa đầu tiên và có giá trị vốn hóa lớn nhất hiện nay là gì?",
        options: [
            "A. Ethereum (ETH).",
            "B. Bitcoin (BTC).",
            "C. Ripple (XRP).",
            "D. Litecoin (LTC)."
        ],
        answer: "B",
        explanation: "Bitcoin (BTC) ra mắt năm 2009 là đồng tiền mã hóa phi tập trung đầu tiên trên thế giới và luôn dẫn đầu thị trường về giá trị vốn hóa."
    },
    {
        id: 104,
        group: "Nhóm D",
        question: "Tổng số lượng Bitcoin tối đa có thể được tạo ra trên toàn hệ thống là bao nhiêu?",
        options: [
            "A. 50 triệu BTC.",
            "B. 21 triệu BTC.",
            "C. Không giới hạn số lượng.",
            "D. 100 triệu BTC."
        ],
        answer: "B",
        explanation: "Giao thức Bitcoin ấn định nguồn cung tối đa cố định là 21 triệu BTC nhằm tạo sự khan hiếm kỹ thuật số và chống lạm phát."
    },
    {
        id: 105,
        group: "Nhóm D",
        question: "Thuật ngữ \"Đào coin\" (Mining) trong mạng Bitcoin được hiểu là gì?",
        options: [
            "A. Việc người dùng nạp tiền mặt vào ví để mua coin.",
            "B. Hành vi đăng nhập vào hệ thống để nhận tiền thưởng.",
            "C. Quá trình dùng máy tính giải toán để xác thực giao dịch.",
            "D. Việc tìm kiếm các đoạn mã ẩn trong ứng dụng di động."
        ],
        answer: "C",
        explanation: "Đào coin (Mining) trong mạng Bitcoin là quá trình các thợ đào (Miner) sử dụng phần cứng chuyên dụng giải các bài toán mật mã (tìm Nonce) để xác thực giao dịch và đóng gói khối mới."
    },
    {
        id: 106,
        group: "Nhóm D",
        question: "Phần thưởng khối (Block Reward) dành cho các thợ đào bao gồm những gì?",
        options: [
            "A. Coin mới được tạo ra và phí giao dịch của người dùng.",
            "B. Điểm thưởng khuyến mãi để mua sắm trên thương mại điện tử.",
            "C. Tiền mặt được chuyển từ ngân hàng trung ương.",
            "D. Các cổ phiếu ưu đãi của công ty phát hành mạng."
        ],
        answer: "A",
        explanation: "Khi tìm ra khối hợp lệ, thợ đào nhận được Block Reward (Phần thưởng khối) gồm hai phần: lượng coin mới được đúc ra theo giao thức và tổng phí giao dịch trong khối đó."
    },
    {
        id: 107,
        group: "Nhóm D",
        question: "Mục đích cốt lõi của sự kiện Halving trong hệ thống Bitcoin là gì?",
        options: [
            "A. Tăng gấp đôi phần thưởng tiền mặt cho người sở hữu.",
            "B. Giảm một nửa tốc độ tạo Bitcoin mới để kiểm soát lạm phát.",
            "C. Nhân đôi tốc độ xử lý giao dịch cho các thợ đào.",
            "D. Giảm chi phí điện năng tiêu thụ của các máy tính."
        ],
        answer: "B",
        explanation: "Bitcoin Halving diễn ra định kỳ mỗi 210.000 khối (~4 năm), cắt giảm một nửa phần thưởng khối mới nhằm giảm tốc độ phát hành BTC và kiểm soát lạm phát."
    },
    {
        id: 108,
        group: "Nhóm D",
        question: "Cơ chế đồng thuận Proof of Work (PoW) dựa trên yếu tố nào để xác thực?",
        options: [
            "A. Sự lựa chọn ngẫu nhiên từ ban quản trị hệ thống.",
            "B. Uy tín cá nhân và điểm số tin cậy của tài khoản.",
            "C. Sức mạnh tính toán của phần cứng máy tính (Năng lượng).",
            "D. Số lượng đồng coin mà người dùng nắm giữ và đặt cọc."
        ],
        answer: "C",
        explanation: "Proof of Work (PoW - Bằng chứng công việc) yêu cầu các thợ đào cạnh tranh bằng sức mạnh tính toán phần cứng và năng lượng điện để giành quyền tạo khối mới."
    },
    {
        id: 109,
        group: "Nhóm D",
        question: "Hạn chế bị chỉ trích nhiều nhất của cơ chế đồng thuận Proof of Work là gì?",
        options: [
            "A. Tốc độ xử lý quá nhanh dẫn đến mất kiểm soát.",
            "B. Tiêu tốn quá nhiều năng lượng điện và tác động môi trường.",
            "C. Dữ liệu giao dịch dễ bị thay đổi bởi người dùng.",
            "D. Không cho phép người dân bình thường tham gia mạng."
        ],
        answer: "B",
        explanation: "Nhược điểm lớn nhất bị chỉ trích của Proof of Work là tiêu thụ lượng điện năng khổng lồ để chạy máy đào, gây lo ngại về chi phí vận hành và tác động môi trường."
    },
    {
        id: 110,
        group: "Nhóm D",
        question: "Cơ chế đồng thuận Proof of Stake (PoS) hoạt động dựa trên nguyên lý nào?",
        options: [
            "A. Nộp phí đăng ký tham gia cao nhất cho hệ thống.",
            "B. Dùng máy tính có cấu hình mạnh nhất để giải toán.",
            "C. Giới thiệu được nhiều người dùng mới vào hệ thống.",
            "D. Đặt cọc (Stake) số lượng coin để giành quyền xác thực."
        ],
        answer: "D",
        explanation: "Proof of Stake (PoS - Bằng chứng cổ phần) lựa chọn người xác thực khối dựa trên lượng coin mà họ đặt cọc (Stake) vào mạng lưới làm tài sản đảm bảo."
    },
    {
        id: 111,
        group: "Nhóm D",
        question: "Ưu điểm lớn nhất của Proof of Stake (PoS) so với Proof of Work (PoW) là gì?",
        options: [
            "A. Cho phép thực hiện các giao dịch không cần mật khẩu.",
            "B. Giúp giá trị của đồng tiền luôn tăng trưởng ổn định.",
            "C. Tiết kiệm năng lượng điện và thân thiện với môi trường.",
            "D. Loại bỏ hoàn toàn khả năng bị tấn công mạng."
        ],
        answer: "C",
        explanation: "Vì không phải chạy đua giải toán tốn kém điện năng như PoW, cơ chế Proof of Stake (PoS) tiết kiệm hơn 99% năng lượng điện và thân thiện hơn với môi trường."
    },
    {
        id: 112,
        group: "Nhóm D",
        question: "Sự kiện \"The Merge\" của Ethereum vào năm 2022 đánh dấu sự chuyển đổi nào?",
        options: [
            "A. Tăng kích thước khối dữ liệu lên gấp 100 lần.",
            "B. Chuyển từ cơ chế Proof of Work sang Proof of Stake.",
            "C. Tách đồng Ethereum thành hai đồng tiền hoàn toàn mới.",
            "D. Đóng cửa mạng lưới Ethereum để nâng cấp nội bộ."
        ],
        answer: "B",
        explanation: "Sự kiện The Merge (tháng 9/2022) là cột mốc lịch sử đưa mạng Ethereum chính thức chuyển đổi cơ chế đồng thuận từ Proof of Work (PoW) sang Proof of Stake (PoS)."
    },
    {
        id: 113,
        group: "Nhóm D",
        question: "Stablecoin là loại tiền mã hóa được thiết kế nhằm mục đích gì?",
        options: [
            "A. Đạt tốc độ tăng trưởng giá trị nhanh nhất trên thị trường.",
            "B. Miễn hoàn toàn chi phí cho mọi giao dịch thanh toán.",
            "C. Bảo mật tuyệt đối danh tính của người thực hiện giao dịch.",
            "D. Giữ giá trị ổn định bằng cách neo vào tài sản thực (như USD)."
        ],
        answer: "D",
        explanation: "Stablecoin là loại tiền mã hóa được thiết kế để duy trì giá trị ổn định bằng cách neo giá vào tài sản thực như USD, EUR hoặc vàng nhằm giảm biến động mạnh của thị trường Crypto."
    },
    {
        id: 114,
        group: "Nhóm D",
        question: "Đồng Stablecoin nào sau đây phổ biến nhất trên thị trường hiện nay?",
        options: [
            "A. Ethereum (ETH).",
            "B. Solana (SOL).",
            "C. Tether (USDT).",
            "D. Bitcoin (BTC)."
        ],
        answer: "C",
        explanation: "Tether (USDT) là đồng Stablecoin neo theo tỷ giá đồng USD có vốn hóa và thanh khoản lớn nhất, phổ biến nhất trên thị trường tiền mã hóa hiện nay."
    },
    {
        id: 115,
        group: "Nhóm D",
        question: "Thuật ngữ \"Gas Fee\" trên mạng Ethereum được hiểu là gì?",
        options: [
            "A. Chi phí mua nhiên liệu vận hành máy đào của thợ đào.",
            "B. Chi phí duy trì kết nối Internet hàng tháng của nút.",
            "C. Phí người dùng phải trả để thực hiện giao dịch hoặc hợp đồng.",
            "D. Khoản tiền phạt khi người dùng nhập sai mật khẩu ví."
        ],
        answer: "C",
        explanation: "Gas Fee trên mạng Ethereum là khoản phí người dùng trả cho mạng lưới để bù đắp tài nguyên tính toán cần thiết khi thực hiện giao dịch chuyển tiền hoặc chạy Smart Contract."
    },
    {
        id: 116,
        group: "Nhóm D",
        question: "1 Bitcoin (BTC) bằng bao nhiêu Satoshi?",
        options: [
            "A. 100.000.000 Satoshi.",
            "B. 1.000 Satoshi.",
            "C. 10.000 Satoshi.",
            "D. 1.000.000 Satoshi."
        ],
        answer: "A",
        explanation: "Satoshi là đơn vị chia nhỏ nhất của Bitcoin (đặt theo tên nhà sáng lập), trong đó 1 BTC = 100.000.000 (10^8) Satoshi."
    },
    {
        id: 117,
        group: "Nhóm D",
        question: "Thuật ngữ \"Validator\" trong mạng Proof of Stake có vai trò gì?",
        options: [
            "A. Nhân viên hỗ trợ kỹ thuật giải đáp thắc mắc người dùng.",
            "B. Người chuyên mua bán coin để ăn chênh lệch giá.",
            "C. Người đặt cọc tài sản để kiểm tra và xác thực các khối mới.",
            "D. Lập trình viên viết mã nguồn cho các ứng dụng."
        ],
        answer: "C",
        explanation: "Trong mạng Proof of Stake, Validator (Người xác thực) là bên đặt cọc (Stake) tài sản để thực hiện nhiệm vụ kiểm tra giao dịch, đề xuất và xác thực các khối mới."
    },
    {
        id: 118,
        group: "Nhóm D",
        question: "Thuật ngữ \"Whale\" (Cá nhân/Tổ chức Cá Voi) trong Crypto dùng để chỉ ai?",
        options: [
            "A. Các nhà lập trình viết mã nguồn ban đầu cho dự án.",
            "B. Những thợ đào coin lâu năm có nhiều máy tính nhất.",
            "C. Các cơ quan quản lý nhà nước về lĩnh vực tài chính.",
            "D. Đối tượng sở hữu lượng coin cực lớn, có khả năng thao túng giá."
        ],
        answer: "D",
        explanation: "Whale (Cá voi) là thuật ngữ chỉ các cá nhân hoặc tổ chức nắm giữ lượng tiền mã hóa cực lớn, khiến các lệnh mua/bán của họ có thể tác động mạnh đến biến động giá thị trường."
    },
    {
        id: 119,
        group: "Nhóm D",
        question: "Sự khác biệt giữa Token và Coin trong môi trường Blockchain là gì?",
        options: [
            "A. Coin có Blockchain riêng, Token chạy trên Blockchain có sẵn.",
            "B. Token có giá trị cao hơn Coin trên các sàn giao dịch.",
            "C. Coin chỉ dùng để thanh toán, Token chỉ dùng để chơi game.",
            "D. Coin do ngân hàng phát hành, Token do công ty phát hành."
        ],
        answer: "A",
        explanation: "Coin (như BTC, ETH, ADA) hoạt động trên mạng Blockchain độc lập của riêng nó; còn Token (như USDT, UNI) được phát hành và vận hành trên nền tảng Blockchain có sẵn của đồng coin khác."
    },
    {
        id: 120,
        group: "Nhóm D",
        question: "Yếu tố nào quyết định giá trị của một đồng tiền mã hóa tự do?",
        options: [
            "A. Mức giá cố định do các tổ chức tài chính quy định.",
            "B. Quy luật cung cầu và sự tin tưởng của cộng đồng thị trường.",
            "C. Tổng số lượng máy tính đang tham gia chạy ứng dụng.",
            "D. Giá trị lượng vàng thực tế đang lưu trữ tại kho quốc gia."
        ],
        answer: "B",
        explanation: "Không có cơ quan định giá cố định, giá trị của tiền mã hóa tự do được quyết định bởi quy luật cung – cầu, tính ứng dụng thực tế và niềm tin của cộng đồng thị trường."
    },
    {
        id: 121,
        group: "Nhóm D",
        question: "Cụm từ ghi nhớ khôi phục (Seed Phrase / Recovery Phrase) thường gồm bao nhiêu từ?",
        options: [
            "A. 5 từ ký tự đặc biệt do người dùng tự đặt.",
            "B. 1 từ duy nhất có độ dài tối thiểu 20 ký tự.",
            "C. 12 hoặc 24 từ tiếng Anh ngẫu nhiên.",
            "D. 50 số tự nhiên được sắp xếp theo thứ tự."
        ],
        answer: "C",
        explanation: "Seed Phrase (Cụm từ khôi phục) theo chuẩn BIP-39 thường bao gồm 12 hoặc 24 từ tiếng Anh ngẫu nhiên được tạo ra khi khởi tạo ví tiền mã hóa."
    },
    {
        id: 122,
        group: "Nhóm D",
        question: "Tác dụng cốt lõi của Cụm từ ghi nhớ (Seed Phrase) là gì?",
        options: [
            "A. Giúp đăng nhập vào ví mà không cần sử dụng kết nối mạng.",
            "B. Giảm 50% chi phí Gas cho các lệnh giao dịch chuyển tiền.",
            "C. Thay thế cho giấy tờ tùy thân khi xác minh danh tính.",
            "D. Khôi phục toàn bộ Khóa bí mật và tài sản khi mất thiết bị."
        ],
        answer: "D",
        explanation: "Seed Phrase là chìa khóa gốc dùng để tái tạo toàn bộ Private Key và khôi phục quyền kiểm soát tài sản khi người dùng làm mất, hỏng thiết bị hoặc đổi sang ví mới."
    },
    {
        id: 123,
        group: "Nhóm D",
        question: "Cách sao lưu Cụm từ ghi nhớ (Seed Phrase) nào sau đây an toàn nhất?",
        options: [
            "A. Lưu vào tệp ghi chú ngay trên màn hình máy tính cá nhân.",
            "B. Chụp ảnh màn hình điện thoại và sao lưu lên dịch vụ đám mây.",
            "C. Gửi qua tin nhắn ứng dụng mạng xã hội cho người thân.",
            "D. Viết rõ ràng ra giấy hoặc kim loại, lưu trữ ngoại mạng (Offline)."
        ],
        answer: "D",
        explanation: "Cách bảo quản Seed Phrase an toàn nhất là ghi ra giấy hoặc khắc lên tấm kim loại chống cháy và cất giữ ngoại mạng (Offline), tuyệt đối không chụp ảnh hay lưu lên đám mây/mạng xã hội."
    },
    {
        id: 124,
        group: "Nhóm D",
        question: "Khái niệm \"Ví nóng\" (Hot Wallet) trong Crypto dùng để chỉ loại ví nào?",
        options: [
            "A. Ví chuyên dùng để lưu trữ các đồng tiền đang tăng giá nhanh.",
            "B. Ví được kết nối thường xuyên với mạng lưới Internet.",
            "C. Ví có khả năng tự động tỏa nhiệt khi giao dịch nhiều.",
            "D. Ví chỉ hoạt động trên các thiết bị máy tính để bàn."
        ],
        answer: "B",
        explanation: "Ví nóng (Hot Wallet) là các loại ví phần mềm (trên điện thoại, máy tính, tiện ích trình duyệt) luôn kết nối với Internet, thuận tiện giao dịch nhanh nhưng tiềm ẩn rủi ro tấn công mạng cao hơn."
    },
    {
        id: 125,
        group: "Nhóm D",
        question: "Khái niệm \"Ví lạnh\" (Cold Wallet) có đặc điểm nổi bật nào?",
        options: [
            "A. Miễn phí hoàn toàn khi mua thiết bị ví trên thị trường.",
            "B. Bắt buộc phải cắm điện liên tục 24/7 để giữ tài sản.",
            "C. Chỉ cho phép lưu trữ duy nhất một đồng tiền điện tử.",
            "D. Lưu trữ khóa ngoại mạng (Offline), độ an toàn bảo mật cao."
        ],
        answer: "D",
        explanation: "Ví lạnh (Cold Wallet) lưu trữ Private Key hoàn toàn tách biệt khỏi Internet (Offline), nhờ đó đạt mức độ bảo mật rất cao để cất giữ tài sản dài hạn."
    },
    {
        id: 126,
        group: "Nhóm D",
        question: "Vì sao ví cứng (Hardware Wallet) được coi là an toàn nhất?",
        options: [
            "A. Thiết bị được bảo hành chính hãng vĩnh viễn từ nhà sản xuất.",
            "B. Thiết bị có khả năng chống va đập và chống nước tuyệt đối.",
            "C. Khóa bí mật được lưu cô lập hoàn toàn khỏi môi trường Internet.",
            "D. Cho phép người dùng rút tiền mặt trực tiếp tại các cây ATM."
        ],
        answer: "C",
        explanation: "Ví cứng (Hardware Wallet — một dạng ví lạnh chuyên dụng) lưu giữ và ký giao dịch bằng Private Key ngay trong chip bảo mật cô lập hoàn toàn khỏi Internet, chống lại phần mềm độc hại trên máy tính."
    },
    {
        id: 127,
        group: "Nhóm D",
        question: "Điều gì xảy ra nếu thiết bị Ví lạnh của bạn bị hỏng hoặc mất?",
        options: [
            "A. Nhờ các thợ đào chạy lại hệ thống để lấy lại tiền.",
            "B. Liên hệ nhà sản xuất thiết bị để xin lại số tiền đã mất.",
            "C. Toàn bộ tiền điện tử của bạn bị mất vĩnh viễn không lấy lại được.",
            "D. Dùng Seed Phrase nhập vào thiết bị mới để khôi phục lại."
        ],
        answer: "D",
        explanation: "Tài sản thực chất nằm trên Blockchain chứ không nằm trong thiết bị ví. Nếu mất hoặc hỏng ví lạnh, bạn chỉ cần nhập lại Seed Phrase vào thiết bị ví mới tương thích để khôi phục toàn bộ tài sản."
    },
    {
        id: 128,
        group: "Nhóm D",
        question: "Mã QR Code trong các ứng dụng ví tiền mã hóa chứa thông tin gì?",
        options: [
            "A. Mật khẩu đăng nhập vào điện thoại cá nhân của chủ ví.",
            "B. Lịch sử tất cả các giao dịch từ trước đến nay của người dùng.",
            "C. Địa chỉ ví hoặc thông tin lệnh giao dịch thanh toán.",
            "D. Toàn bộ Cụm từ khôi phục bí mật của tài khoản."
        ],
        answer: "C",
        explanation: "Mã QR trong ứng dụng ví chứa thông tin công khai như địa chỉ ví nhận tiền hoặc thông số lệnh thanh toán giúp quét nhanh, chính xác (tuyệt đối không chứa Seed Phrase hay mật khẩu)."
    },
    {
        id: 129,
        group: "Nhóm D",
        question: "Rủi ro từ việc \"Quên mật khẩu đăng nhập ví phần mềm\" được xử lý ra sao?",
        options: [
            "A. Dùng Cụm từ khôi phục (Seed Phrase) để thiết lập lại.",
            "B. Gửi email yêu cầu bộ phận chăm sóc khách hàng cấp lại.",
            "C. Nhờ các cơ quan công an can thiệp mở khóa thiết bị.",
            "D. Bắt buộc phải tạo tài khoản mới và chấp nhận mất tiền."
        ],
        answer: "A",
        explanation: "Với ví phi lưu ký (Non-custodial), mật khẩu chỉ dùng khóa ứng dụng cục bộ; nếu quên mật khẩu, bạn có thể xóa/cài lại ví và dùng Seed Phrase để khôi phục tài sản và đặt mật khẩu mới."
    },
    {
        id: 130,
        group: "Nhóm D",
        question: "Hợp đồng thông minh (Smart Contract) được định nghĩa là gì?",
        options: [
            "A. Mã chương trình tự động thực thi điều khoản khi đủ điều kiện.",
            "B. Văn bản hợp đồng được quét (Scan) và lưu dưới định dạng PDF.",
            "C. Hợp đồng dân sự được ký kết bằng chữ ký điện tử công chứng.",
            "D. Phần mềm tự động tìm kiếm và mua sắm hàng hóa giá rẻ."
        ],
        answer: "A",
        explanation: "Hợp đồng thông minh (Smart Contract) là các đoạn mã chương trình triển khai trên Blockchain, tự động thực thi các điều khoản đã lập trình ngay khi các điều kiện định trước được thỏa mãn."
    },
    {
        id: 131,
        group: "Nhóm D",
        question: "Ai là người đầu tiên đề xuất khái niệm Smart Contract vào năm 1994?",
        options: [
            "A. Satoshi Nakamoto.",
            "B. Vitalik Buterin.",
            "C. Hal Finney.",
            "D. Nick Szabo."
        ],
        answer: "D",
        explanation: "Nhà mật mã học và khoa học máy tính Nick Szabo là người đầu tiên đề xuất thuật ngữ và khái niệm Hợp đồng thông minh (Smart Contract) vào năm 1994."
    },
    {
        id: 132,
        group: "Nhóm D",
        question: "Nick Szabo đã dùng ví dụ thực tế nào để giải thích về Smart Contract?",
        options: [
            "A. Máy bán hàng tự động (Vending Machine).",
            "B. Nồi cơm điện tử thông minh.",
            "C. Máy rút tiền tự động (ATM).",
            "D. Máy giặt tự động trong gia đình."
        ],
        answer: "A",
        explanation: "Nick Szabo đã lấy hình ảnh máy bán hàng tự động (Vending Machine) làm ví dụ kinh điển: khi người mua bỏ đúng số tiền và chọn món, máy tự động nhả hàng mà không cần nhân viên bán hàng."
    },
    {
        id: 133,
        group: "Nhóm D",
        question: "Ưu điểm cốt lõi nhất của Hợp đồng thông minh là gì?",
        options: [
            "A. Tự động vận hành, minh bạch và không cần bên thứ ba can thiệp.",
            "B. Được pháp luật tất cả các quốc gia cam kết bảo hộ 100%.",
            "C. Không tốn bất kỳ chi phí nào khi triển khai trên hệ thống.",
            "D. Cho phép thoải mái chỉnh sửa điều khoản sau khi đã ký."
        ],
        answer: "A",
        explanation: "Ưu điểm nổi bật của Smart Contract là khả năng tự động vận hành chính xác theo mã nguồn công khai, minh bạch và loại bỏ sự phụ thuộc vào bên trung gian."
    },
    {
        id: 134,
        group: "Nhóm D",
        question: "Hạn chế lớn nhất của Hợp đồng thông minh là gì?",
        options: [
            "A. Tiêu tốn quá nhiều chi phí in ấn tài liệu trên giấy.",
            "B. Rất khó chỉnh sửa khi mã lập trình đã được triển khai và có lỗi.",
            "C. Không thể tự động hóa các quy trình tính toán số liệu.",
            "D. Cần phải có sự giám sát trực tiếp của luật sư 24/7."
        ],
        answer: "B",
        explanation: "Do tính bất biến của Blockchain, hạn chế lớn nhất của Smart Contract là không thể sửa trực tiếp mã nguồn sau khi đã triển khai; nếu có lỗ hổng bảo mật sẽ rất dễ bị tin tặc khai thác."
    },
    {
        id: 135,
        group: "Nhóm D",
        question: "Hoạt động \"Smart Contract Audit\" (Kiểm toán hợp đồng thông minh) là gì?",
        options: [
            "A. Phân tích mã nguồn để phát hiện lỗ hổng trước khi triển khai.",
            "B. Việc đăng ký bản quyền phần mềm tại cơ quan nhà nước.",
            "C. Việc thu phí bản quyền từ những người sử dụng mã nguồn.",
            "D. Việc kế toán tính toán số thuế doanh nghiệp phải nộp."
        ],
        answer: "A",
        explanation: "Smart Contract Audit (Kiểm toán hợp đồng thông minh) là quá trình chuyên gia bảo mật rà soát, phân tích và kiểm thử mã nguồn nhằm phát hiện và vá các lỗ hổng trước khi đưa lên mạng chính."
    },
    {
        id: 136,
        group: "Nhóm D",
        question: "Nếu một Smart Contract đã triển khai bị phát hiện lỗi, cách xử lý là gì?",
        options: [
            "A. Tắt hoàn toàn mạng Blockchain để cài đặt lại từ đầu.",
            "B. Người dùng nhấn nút chỉnh sửa trực tiếp trên trình duyệt.",
            "C. Gửi đơn yêu cầu các thợ đào sửa lại mã lập trình trên mạng.",
            "D. Không thể sửa trực tiếp; phải triển khai bản mới hoặc dùng Proxy."
        ],
        answer: "D",
        explanation: "Vì mã Smart Contract đã triển khai không thể sửa trực tiếp, khi phát hiện lỗi đội ngũ phát triển phải triển khai phiên bản hợp đồng mới để di chuyển dữ liệu hoặc áp dụng kiến trúc nâng cấp qua Proxy."
    }
];

// ==========================================
// TECHNICAL KEYWORD AUTO-HIGHLIGHTER
// ==========================================
const TECH_KEYWORDS = [
    "Non-Fungible Token", "Native Asset", "CardanoScan\\.io", "Policy ID",
    "Metadata", "Fingerprint", "Private Key", "Public Key", "Seed Phrase",
    "Multi-sig 2/3", "Multi-sig", "SHA-256", "Off-chain", "On-chain",
    "Hybrid", "Data Silos", "Audit Trail", "Batch ID", "CREATE_BATCH",
    "SENSOR_COMMIT", "TX Hash", "Block Height", "Issuer", "Holder",
    "Verifier", "Verifiable Credentials", "Cardano Preview", "Min-ADA",
    "eUTXO", "Smart Contract Audit", "Smart Contract", "Escrow", "IN_TRANSIT", "DAO",
    "Atomic Operation", "Race Condition", "Eternl", "Revoked", "Quarantine",
    "Blockchain Trilemma", "Distributed Ledger Technology", "DLT", "Immutability",
    "Decentralization", "Genesis Block", "Previous Hash", "Current Hash",
    "Timestamp", "Peer-to-Peer", "P2P", "Public Blockchain", "Private Blockchain",
    "Permissioned Blockchain", "Proof of Work", "PoW", "Proof of Stake", "PoS",
    "The Merge", "Halving", "Block Reward", "Stablecoin", "USDT", "Gas Fee",
    "Validator", "Satoshi Nakamoto", "Satoshi", "Whale", "Hot Wallet",
    "Cold Wallet", "Hardware Wallet", "Vending Machine", "Nick Szabo",
    "Proxy", "Blockchain", "CIP-25", "RWA", "QR"
];
