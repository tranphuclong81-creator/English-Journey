# Practice 3 · Hillside Community Park — kịch bản gốc (tự viết, không lấy từ Cambridge).
# Mỗi dòng: (chủ đề, giọng, câu tiếng Anh, bản dịch tiếng Việt)
TOPICS = [
    ['Tổng quan bản đồ', 'Overview of the map'],
    ['Trung tâm du khách', 'Visitor Centre'],
    ['Quán cà phê', 'Café'],
    ['Cho thuê thuyền', 'Boat hire'],
    ['Sân chơi phiêu lưu', 'Adventure playground'],
    ['Khu dã ngoại', 'Picnic area'],
    ['Chòi ngắm chim', 'Bird hide'],
]
A, R = 'Flo (English (UK))', 'Daniel'
LINES = [
    (0, A, "You will hear a park ranger giving information to some new volunteers at Hillside Community Park.", "Em sẽ nghe một nhân viên kiểm lâm giới thiệu thông tin cho các tình nguyện viên mới ở Công viên cộng đồng Hillside."),
    (0, A, "Look at the map. Questions one to six.", "Hãy nhìn bản đồ. Câu hỏi từ một đến sáu."),
    (0, R, "Good morning, everyone, and welcome to Hillside Community Park.", "Chào buổi sáng mọi người, chào mừng đến Công viên cộng đồng Hillside."),
    (0, R, "Before you start, let's have a quick look at the map, so you know where everything is.", "Trước khi bắt đầu, chúng ta xem nhanh bản đồ để các bạn biết mọi thứ nằm ở đâu."),
    (0, R, "Right now, we're standing at the main gate, at the bottom of the map, on Mill Road.", "Lúc này chúng ta đang đứng ở cổng chính, phía dưới bản đồ, trên đường Mill."),
    (0, R, "From here, the main path goes straight up to the fountain in the middle of the park.", "Từ đây, lối đi chính chạy thẳng lên đài phun nước ở giữa công viên."),
    (1, R, "First of all, the visitor centre.", "Trước hết là trung tâm du khách."),
    (1, R, "As you come in through the main gate, there are two small buildings, one on each side of the path.", "Khi đi vào qua cổng chính, có hai tòa nhà nhỏ, mỗi bên lối đi một tòa."),
    (1, R, "The one on your left is just a store room for the gardeners' tools.", "Tòa bên tay trái chỉ là kho để dụng cụ của người làm vườn."),
    (1, R, "The visitor centre is the one on your right, so that's where you'll collect your uniforms.", "Trung tâm du khách là tòa bên tay phải, các bạn sẽ nhận đồng phục ở đó."),
    (2, R, "Next, the café, which gets very busy at weekends.", "Tiếp theo là quán cà phê, cuối tuần rất đông khách."),
    (2, R, "Walk up the main path as far as the fountain, and then turn left towards the lake.", "Đi theo lối chính tới đài phun nước, rồi rẽ trái về phía hồ."),
    (2, R, "The café is about halfway between the fountain and the lake, on the right-hand side of the path.", "Quán cà phê nằm khoảng giữa đài phun nước và hồ, ở bên tay phải lối đi."),
    (3, R, "A lot of visitors ask about the boat hire.", "Rất nhiều du khách hỏi về chỗ cho thuê thuyền."),
    (3, R, "Until last year, it was right next to the café, but it's now on the southern shore of the lake.", "Cho đến năm ngoái nó nằm ngay cạnh quán cà phê, nhưng giờ nó ở bờ phía nam của hồ."),
    (3, R, "So, from the café, just follow the path round the bottom of the lake, and you'll find it there.", "Vậy từ quán cà phê, cứ đi theo lối vòng quanh phía dưới hồ là sẽ thấy nó."),
    (4, R, "Families with young children will want the adventure playground.", "Các gia đình có con nhỏ sẽ muốn tìm sân chơi phiêu lưu."),
    (4, R, "From the fountain, take the path that goes east, past the rose garden.", "Từ đài phun nước, đi theo lối về hướng đông, đi qua vườn hoa hồng."),
    (4, R, "Keep going until you get to the sports field, and then turn right.", "Cứ đi tiếp tới sân thể thao rồi rẽ phải."),
    (4, R, "The playground isn't on the field itself. It's just below it, in the south-east corner of the park.", "Sân chơi không nằm trên sân thể thao. Nó ở ngay bên dưới, ở góc đông nam của công viên."),
    (5, R, "Now, the picnic area.", "Bây giờ là khu dã ngoại."),
    (5, R, "There are two hills in the park.", "Trong công viên có hai ngọn đồi."),
    (5, R, "The small one in the north-east corner belongs to Ashby Farm, so please don't send visitors up there.", "Ngọn đồi nhỏ ở góc đông bắc thuộc về trang trại Ashby, nên đừng chỉ du khách lên đó."),
    (5, R, "The picnic area is on top of Beacon Hill, right at the end of the path that goes north from the fountain.", "Khu dã ngoại nằm trên đỉnh đồi Beacon, ngay cuối lối đi chạy về phía bắc từ đài phun nước."),
    (6, R, "And finally, the bird hide.", "Và cuối cùng là chòi ngắm chim."),
    (6, R, "It's on the north-western edge of the lake, hidden among the trees.", "Nó nằm ở mép tây bắc của hồ, ẩn giữa những hàng cây."),
    (6, R, "Please remind visitors to keep quiet there, so they don't frighten the birds.", "Nhớ nhắc du khách giữ yên lặng ở đó để không làm chim sợ."),
    (6, R, "Right, let's go and get your uniforms.", "Được rồi, giờ chúng ta đi lấy đồng phục nhé."),
]
# Câu hỏi: (nhãn, đáp án, chỉ số câu chứa đáp án)
QS = [("Visitor Centre", 'G', 9), ("Café", 'D', 12), ("Boat hire", 'I', 14),
      ("Adventure playground", 'H', 19), ("Picnic area", 'B', 23), ("Bird hide", 'A', 25)]
