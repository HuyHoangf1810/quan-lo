# Báo cáo kiểm thử Quan Lộ

3120 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 45 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 464 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời); vài sự kiện hiếm cần thêm 7337 đời (seed 100001–107337); đến sau cùng: thu_truong_2 (đời thứ 660), dien (đời thứ 969), ngan_sach_tw (đời thứ 1152), md_dua_con (đời thứ 7321) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 1%, kytri 3%, thanhliem 7%, quyenmuu 2%, cohoi 2%, toithieu 3%, chinha 21%, tham 13%, luonolai 0%, luonnhan 5%, luontuchoi 0% lên nấc 17 ở mức thường (tham là luôn chọn phương án nhiều điểm nhất, chinha là như thế và dành mọi buổi tối cho nhà); kỹ trị hơn quyền mưu -3/1/0/0 điểm ở bốn mức thuận/thường/siết/loạn; nhiều nhất 0% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 1%, nợ cao nhất 176, Dân tâm 63.3; dohet: ở lại cuối đời 1%, nợ cao nhất 180, Dân tâm 67.7; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 37.4; dan: ở lại cuối đời 1%, nợ cao nhất 173, Dân tâm 73.3; thuecao: ở lại cuối đời 1%, nợ cao nhất 130, Dân tâm 62.9 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 0.8 vụ mỗi đời, nhiều nhất 4; biến cố 0.9 mỗi đời, nhiều nhất 4.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 45 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1428 lượt thử, lựa chọn có may rủi thì thử cả lúc được lẫn lúc hỏng, không bỏ sót lựa chọn nào |
| Mỗi đời một khác | ĐẠT | sự kiện hay gặp nhất: tr_am 57%, tr_dap 54%, qua_yeu 52%, nha_ban_thua 48%, tm_dam_tang 47%; 3 sự kiện có mặt ở hơn nửa số đời. Nấc cao nhất trung bình theo vận, mức thường: don 8.2, ghi 7.9, som 8.0, nhap 8.2, ho 8.0, mot 7.6, yeu 8.3 |
| Mức khó hơn thì khó hơn thật | ĐẠT | thuan: nấc trung bình 11.9, lên 17 33%; thuong: nấc trung bình 8.0, lên 17 3%; siet: nấc trung bình 7.0, lên 17 1%; loan: nấc trung bình 5.8, lên 17 0% |
| Các lớp nối với nhau đúng nhân quả | ĐẠT | 25 phép thử, mỗi phép đổi đúng một thứ: tăng thuế tiêu dùng thì nông dân, người làm thuê bớt tin (56.3 → 49.0); người đứng đầu bộ giỏi thì việc chạy nhanh hơn (sau hai năm 32% → 73%); vùng từng bị bỏ dở việc thì đón chính sách mới chậm hơn (17.4 → 12.5 mỗi nhịp; lời giải thích: miền núi chưa tin, vì còn nhớ “Con đường bỏ dở” năm 2052); lệch thời thì mất thực quyền dù vẫn còn ghế (thực quyền 46 → 39, nước đi mỗi kỳ còn 1); chọn người kế nhiệm nào thì di sản giữ hay mất theo người ấy (việc bị phá trong 30 đời: 0 với người làm tiếp, 58 với người đảo ngược); Chủ tịch nước không giữ ngân sách, không thay được người ở các bộ; Chủ tịch Quốc hội chỉ trình được việc cần luật, và phải chờ bỏ phiếu; làm theo bốn chân thì vị thế lên, bỏ mặc thì xuống (sau chín lượt: bỏ mặc còn 28, chủ động ngoại giao được 50); mục Vị thế nói đúng con số đang kéo; báo chí quốc tế nêu đúng một nguyên nhân mỗi kỳ, mốc nhiệm kỳ có đạt có hụt (300 dòng báo, 27 mốc đạt, 63 mốc hụt); dư luận từ 70 hai lượt liền không xử lý thì vỡ, họp báo thì không (vỡ 100% và 0%); ghi nợ thì có phiếu ngay và trả sau đắt hơn, phiếu trắng thì bớt số phiếu cần có (24 lần ghi nợ, 21 lần bỏ trắng); cho người dò xét: có khi được bài, có khi lộ, có khi không có gì (được 61, lộ 65, không có gì 74); kéo một người thì chỉ một người đi, và chỉ người một lòng mới nhận thay; hỏi dò chỉ được một câu, họp xong hoặc đủ tầm nhìn mới hiểu (60 lần hỏi, 37 lần có người kể chuyện hành lang); cấp dưới chờ hướng dẫn thì Dân tâm chỉ tăng một nửa (11.8 → 6.1); tin xấu bị lọc: có người nói thẳng thì biết trước, tự đi xem cũng biết (có người nói thẳng: biết 32/40; không có ai: 0/40); hứa suông với phó tướng thì mất lòng, và có sổ riêng (trung thành còn 39); người sắp hưu nhận thay: An toàn giảm nhẹ, tay chai thêm, có ngày gặp lại (An toàn 60 → 56, vết chai 11); ngồi lại ở đám tang thì đúng người ấy nhớ (Kiều Anh Tuấn: 0 → 2); ở mức thuận, người có tiếng là kín không được nhẹ tay, các lối khác và mức khác không đổi; gặp lại người năm xưa: không lựa chọn nào lợi hơn lựa chọn nào (5 cảnh); Tổng Bí thư chỉ chọn được một trọng tâm mỗi nhiệm kỳ; số liệu sai đã ký thì về sau lộ ra, và ghi vào sổ nhân quả (60/60 lần lộ, 60 lần có ghi); từ nấc 16 lên 17, cả bốn ghế vào việc với đủ dữ liệu (80 lần chuyển) |
| Ván lưu không phình ra | ĐẠT | trung bình 32.0 KB, lớn nhất 65 KB, trần 80 KB (trình duyệt cho khoảng 5.000 KB) |
| Hậu quả truy được về nguyên nhân | ĐẠT | 10.6 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 75%, bao đúng 66%, don đúng 51%, tt đúng 90%, canh đúng 54%, cu đúng 73%; báo cáo về bốn giới lệch sự thật trung bình 3.6 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 1410 chính sách được duyệt: 39% xong, 1% báo xong rồi lộ ra là chưa, 26% chết giữa chừng, còn lại dở dang khi hết ván |
| Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác | ĐẠT | tt: 39 đời, 13% có nhiệm kỳ hai, 1.7/3.9 chính sách xong, 3% ở lại cuối đời, kết: tron 31, kietsuc 6, quyen 1, quadoi 1; ctn: 30 đời, 17% có nhiệm kỳ hai, 2.0/6.3 chính sách xong, 0% ở lại cuối đời, kết: tron 24, kietsuc 6; tbt: 101 đời, 13% có nhiệm kỳ hai, 2.5/6.1 chính sách xong, 2% ở lại cuối đời, kết: tron 69, kietsuc 24, kte 6, quadoi 2; ctqh: 102 đời, 5% có nhiệm kỳ hai, 1.8/4.4 chính sách xong, 2% ở lại cuối đời, kết: tron 70, kietsuc 22, kte 6, quyen 2; Quốc hội thông qua 63% trong 763 lần bỏ phiếu |
| Quyền lực cũ đi, không giữ được mãi | ĐẠT | Lúc rời ghế quốc gia, độ lệch thời trung bình 22.7/100, cao nhất 94; ở lại đến cuối đời (734 đời riêng): trung bình 85.1, Quyền lực thực còn 38.5/100, sống thêm 14.0 năm; người kế nhiệm kịp sẵn sàng ở 40% đời; ba mươi năm sau có 4.8 dòng |
| Sai thì ngã thật, và có báo trước | ĐẠT | thuan: 17% đời bị khiển trách, 0% cảnh cáo, 0% giáng chức, 0% cách chức; thuong: 22% đời bị khiển trách, 4% cảnh cáo, 28% giáng chức, 2% cách chức; siet: 29% đời bị khiển trách, 7% cảnh cáo, 34% giáng chức, 2% cách chức; loan: 34% đời bị khiển trách, 9% cảnh cáo, 49% giáng chức, 5% cách chức |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 853 nhóm: đứng lại được 36%, im lặng 31%, đang chờ 26%, bỏ đi 7%, học nghề 0% |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Loạn | Nấc trung bình |
|---|---|---|---|---|---|
| ngau | 18% | 1% | 0% | 0% | 6.9 |
| kytri | 38% | 3% | 1% | 0% | 8.7 |
| thanhliem | 39% | 7% | 2% | 1% | 9.3 |
| quyenmuu | 41% | 2% | 1% | 0% | 9.0 |
| cohoi | 29% | 2% | 3% | 0% | 7.0 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 2386/2400. Đổi người đứng đầu cánh: 0.5 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.5 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| lang | 392 | 10% | 54.3 | 59.8 | 57.9 | 53.0 | 56.1 | lut 175, gia 114, suy 13 |
| bien | 440 | 8% | 56.8 | 59.5 | 59.8 | 56.5 | 58.0 | thue 266, dich 101, gia 15 |
| gia | 385 | 11% | 58.0 | 59.6 | 60.2 | 55.9 | 59.1 | gia 228, may 174, dich 11 |
| chia | 401 | 10% | 56.8 | 60.3 | 60.3 | 56.1 | 59.1 | dich 156, sung 68, lut 13 |
| siet | 424 | 8% | 55.5 | 59.2 | 58.6 | 54.6 | 56.7 | sung 179, thue 50, may 15 |
| xuong | 358 | 9% | 60.8 | 58.8 | 60.5 | 60.9 | 59.7 | suy 152, may 98, dich 16 |

Di sản sau khi rời ghế: {"giu":4794,"pha":3018,"sua":1960,"cat":478,"lai":1638,"noi":439}

Cách kết thúc: {"kte":10,"huu":2112,"tron":151,"kietsuc":53,"quadoi":5,"nghiky":48,"ngoaicua":18,"quyen":3}

## Seed đã dùng

- ngau: thuan 1–120, thuong 1001–1120, siet 2001–2120, loan 3001–3120
- kytri: thuan 10001–10120, thuong 11001–11120, siet 12001–12120, loan 13001–13120
- thanhliem: thuan 20001–20120, thuong 21001–21120, siet 22001–22120, loan 23001–23120
- quyenmuu: thuan 30001–30120, thuong 31001–31120, siet 32001–32120, loan 33001–33120
- cohoi: thuan 40001–40120, thuong 41001–41120, siet 42001–42120, loan 43001–43120
- toithieu (thường): 60001–60120
- chinha (thường): 61001–61120
- tham (thường): 62001–62120
- luonolai (thường): 63001–63120
- luonnhan (thường): 64001–64120
- luontuchoi (thường): 65001–65120
- lưu và mở lại: 70001–70030; giai đoạn quốc gia: 80001–80600; ngân sách: 90001–90200 cho cả năm lối
