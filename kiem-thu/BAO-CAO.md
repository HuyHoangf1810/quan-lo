# Báo cáo kiểm thử Quan Lộ

3120 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 27 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 453 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời); vài sự kiện hiếm cần thêm 2154 đời (seed 100001–102154); đến sau cùng: bm_tinh_gian (đời thứ 620), kh_de_thi (đời thứ 797), cc_hop_banh_2 (đời thứ 1341), ld_ghe_cho_2 (đời thứ 2152) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 1%, kytri 3%, thanhliem 8%, quyenmuu 6%, cohoi 3%, toithieu 4%, chinha 11%, tham 17%, luonolai 0%, luonnhan 2%, luontuchoi 0% lên nấc 17 ở mức thường (tham là luôn chọn phương án nhiều điểm nhất, chinha là như thế và dành mọi buổi tối cho nhà); kỹ trị hơn quyền mưu -3/-3/1/-1 điểm ở bốn mức thuận/thường/siết/loạn; nhiều nhất 0% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 1%, nợ cao nhất 173, Dân tâm 63.9; dohet: ở lại cuối đời 1%, nợ cao nhất 180, Dân tâm 68.3; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 37.3; dan: ở lại cuối đời 2%, nợ cao nhất 135, Dân tâm 74.8; thuecao: ở lại cuối đời 0%, nợ cao nhất 145, Dân tâm 63.8 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 0.7 vụ mỗi đời, nhiều nhất 4; biến cố 0.8 mỗi đời, nhiều nhất 4.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 45 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1394 lượt thử, lựa chọn có may rủi thì thử cả lúc được lẫn lúc hỏng, không bỏ sót lựa chọn nào |
| Mỗi đời một khác | ĐẠT | sự kiện hay gặp nhất: tr_am 56%, tr_dap 56%, qua_yeu 53%, nha_ban_thua 50%, no_den_han 46%; 3 sự kiện có mặt ở hơn nửa số đời. Nấc cao nhất trung bình theo vận, mức thường: don 8.2, ghi 7.8, som 7.8, nhap 8.0, ho 7.6, mot 7.9, yeu 8.8 |
| Mức khó hơn thì khó hơn thật | ĐẠT | thuan: nấc trung bình 11.4, lên 17 30%; thuong: nấc trung bình 8.0, lên 17 4%; siet: nấc trung bình 6.8, lên 17 1%; loan: nấc trung bình 5.7, lên 17 0% |
| Các lớp nối với nhau đúng nhân quả | ĐẠT | 20 phép thử, mỗi phép đổi đúng một thứ: tăng thuế tiêu dùng thì nông dân, người làm thuê bớt tin (56.1 → 49.4); người đứng đầu bộ giỏi thì việc chạy nhanh hơn (sau hai năm 32% → 73%); vùng từng bị bỏ dở việc thì đón chính sách mới chậm hơn (17.4 → 12.5 mỗi nhịp; lời giải thích: miền núi chưa tin, vì còn nhớ “Con đường bỏ dở” năm 2052); lệch thời thì mất thực quyền dù vẫn còn ghế (thực quyền 46 → 39, nước đi mỗi kỳ còn 1); chọn người kế nhiệm nào thì di sản giữ hay mất theo người ấy (việc bị phá trong 30 đời: 0 với người làm tiếp, 58 với người đảo ngược); Chủ tịch nước không giữ ngân sách, không thay được người ở các bộ; Chủ tịch Quốc hội chỉ trình được việc cần luật, và phải chờ bỏ phiếu; làm theo bốn chân thì vị thế lên, bỏ mặc thì xuống (sau chín lượt: bỏ mặc còn 28, chủ động ngoại giao được 49); mục Vị thế nói đúng con số đang kéo; báo chí quốc tế nêu đúng một nguyên nhân mỗi kỳ, mốc nhiệm kỳ có đạt có hụt (300 dòng báo, 24 mốc đạt, 66 mốc hụt); dư luận từ 70 hai lượt liền không xử lý thì vỡ, họp báo thì không (vỡ 100% và 0%); ghi nợ thì có phiếu ngay và trả sau đắt hơn, phiếu trắng thì bớt số phiếu cần có (24 lần ghi nợ, 21 lần bỏ trắng); cho người dò xét: có khi được bài, có khi lộ, có khi không có gì (được 61, lộ 65, không có gì 74); kéo một người thì chỉ một người đi, và chỉ người một lòng mới nhận thay; hỏi dò chỉ được một câu, họp xong hoặc đủ tầm nhìn mới hiểu (60 lần hỏi, 37 lần có người kể chuyện hành lang); cấp dưới chờ hướng dẫn thì Dân tâm chỉ tăng một nửa (11.8 → 6.1); gặp lại người năm xưa: không lựa chọn nào lợi hơn lựa chọn nào (5 cảnh); Tổng Bí thư chỉ chọn được một trọng tâm mỗi nhiệm kỳ; số liệu sai đã ký thì về sau lộ ra, và ghi vào sổ nhân quả (60/60 lần lộ, 60 lần có ghi); từ nấc 16 lên 17, cả bốn ghế vào việc với đủ dữ liệu (80 lần chuyển) |
| Ván lưu không phình ra | ĐẠT | trung bình 31.6 KB, lớn nhất 65 KB, trần 80 KB (trình duyệt cho khoảng 5.000 KB) |
| Hậu quả truy được về nguyên nhân | ĐẠT | 10.6 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 74%, bao đúng 66%, don đúng 50%, tt đúng 91%, canh đúng 54%, cu đúng 74%; báo cáo về bốn giới lệch sự thật trung bình 3.6 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 1383 chính sách được duyệt: 40% xong, 1% báo xong rồi lộ ra là chưa, 26% chết giữa chừng, còn lại dở dang khi hết ván |
| Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác | ĐẠT | tt: 30 đời, 20% có nhiệm kỳ hai, 2.3/4.9 chính sách xong, 0% ở lại cuối đời, kết: tron 24, kietsuc 6; ctn: 41 đời, 7% có nhiệm kỳ hai, 2.3/6.4 chính sách xong, 2% ở lại cuối đời, kết: tron 31, kietsuc 9, quadoi 1; tbt: 85 đời, 6% có nhiệm kỳ hai, 2.3/6.2 chính sách xong, 2% ở lại cuối đời, kết: tron 64, kietsuc 15, kte 4, quadoi 2; ctqh: 95 đời, 6% có nhiệm kỳ hai, 2.0/4.7 chính sách xong, 2% ở lại cuối đời, kết: tron 73, kietsuc 20, quadoi 2; Quốc hội thông qua 59% trong 729 lần bỏ phiếu |
| Quyền lực cũ đi, không giữ được mãi | ĐẠT | Lúc rời ghế quốc gia, độ lệch thời trung bình 23.6/100, cao nhất 97; ở lại đến cuối đời (215 đời riêng): trung bình 84.3, Quyền lực thực còn 38.0/100, sống thêm 13.9 năm; người kế nhiệm kịp sẵn sàng ở 35% đời; ba mươi năm sau có 4.7 dòng |
| Sai thì ngã thật, và có báo trước | ĐẠT | thuan: 15% đời bị khiển trách, 0% cảnh cáo, 0% giáng chức, 0% cách chức; thuong: 25% đời bị khiển trách, 4% cảnh cáo, 27% giáng chức, 1% cách chức; siet: 28% đời bị khiển trách, 7% cảnh cáo, 35% giáng chức, 3% cách chức; loan: 37% đời bị khiển trách, 13% cảnh cáo, 50% giáng chức, 5% cách chức |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 820 nhóm: im lặng 30%, đứng lại được 39%, đang chờ 25%, bỏ đi 7%, học nghề 0% |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Loạn | Nấc trung bình |
|---|---|---|---|---|---|
| ngau | 19% | 1% | 2% | 0% | 7.1 |
| kytri | 38% | 3% | 1% | 0% | 8.3 |
| thanhliem | 27% | 8% | 4% | 0% | 8.9 |
| quyenmuu | 41% | 6% | 0% | 1% | 8.8 |
| cohoi | 24% | 3% | 0% | 0% | 6.9 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 2383/2400. Đổi người đứng đầu cánh: 0.5 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.4 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| lang | 392 | 10% | 54.4 | 60.5 | 58.2 | 53.5 | 56.6 | lut 172, gia 109, may 17 |
| bien | 440 | 10% | 57.8 | 59.9 | 60.3 | 57.5 | 58.7 | thue 260, dich 98, gia 17 |
| gia | 385 | 10% | 57.9 | 59.2 | 60.1 | 56.1 | 59.1 | gia 228, may 161, lut 16 |
| chia | 401 | 8% | 56.6 | 60.2 | 59.9 | 55.4 | 58.9 | dich 133, sung 68, lut 12 |
| siet | 424 | 6% | 57.2 | 59.4 | 58.9 | 55.4 | 57.1 | sung 175, thue 34, may 20 |
| xuong | 358 | 10% | 58.8 | 58.2 | 59.6 | 60.0 | 59.0 | suy 142, may 102, dich 14 |

Di sản sau khi rời ghế: {"sua":1926,"giu":4800,"lai":1685,"cat":478,"pha":2992,"noi":464}

Cách kết thúc: {"huu":2091,"kietsuc":47,"tron":158,"quadoi":5,"ngoaicua":26,"quyen":3,"nghiky":65,"kte":4,"dan":1}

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
