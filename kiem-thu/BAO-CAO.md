# Báo cáo kiểm thử Quan Lộ

3120 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 30 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 442 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời); vài sự kiện hiếm cần thêm 3875 đời (seed 100001–103875); đến sau cùng: thep_3 (đời thứ 685), th_cao_toc_2 (đời thứ 712), ngan_hang_2 (đời thứ 1399), ld_ghe_cho_2 (đời thứ 3872) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 0%, kytri 2%, thanhliem 5%, quyenmuu 7%, cohoi 2%, toithieu 2%, chinha 17%, tham 19%, luonolai 0%, luonnhan 3%, luontuchoi 0% lên nấc 17 ở mức thường (tham là luôn chọn phương án nhiều điểm nhất, chinha là như thế và dành mọi buổi tối cho nhà); kỹ trị hơn quyền mưu -4/-5/-1/0 điểm ở bốn mức thuận/thường/siết/loạn; nhiều nhất 3% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 0%, nợ cao nhất 180, Dân tâm 64.6; dohet: ở lại cuối đời 0%, nợ cao nhất 180, Dân tâm 68.3; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 38.4; dan: ở lại cuối đời 1%, nợ cao nhất 149, Dân tâm 73.7; thuecao: ở lại cuối đời 0%, nợ cao nhất 129, Dân tâm 65.2 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 0.7 vụ mỗi đời, nhiều nhất 4; biến cố 0.8 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 45 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1359 lượt thử, lựa chọn có may rủi thì thử cả lúc được lẫn lúc hỏng, không bỏ sót lựa chọn nào |
| Mỗi đời một khác | ĐẠT | sự kiện hay gặp nhất: tr_am 56%, tr_dap 56%, qua_yeu 54%, nha_ban_thua 51%, phe_vay 44%; 4 sự kiện có mặt ở hơn nửa số đời. Nấc cao nhất trung bình theo vận, mức thường: don 7.9, ghi 7.9, som 7.7, nhap 7.8, ho 7.9, mot 7.6, yeu 8.6 |
| Mức khó hơn thì khó hơn thật | ĐẠT | thuan: nấc trung bình 11.3, lên 17 28%; thuong: nấc trung bình 7.9, lên 17 3%; siet: nấc trung bình 6.9, lên 17 1%; loan: nấc trung bình 5.6, lên 17 0% |
| Các lớp nối với nhau đúng nhân quả | ĐẠT | 17 phép thử, mỗi phép đổi đúng một thứ: tăng thuế tiêu dùng thì nông dân, người làm thuê bớt tin (55.8 → 49.3); người đứng đầu bộ giỏi thì việc chạy nhanh hơn (sau hai năm 32% → 73%); vùng từng bị bỏ dở việc thì đón chính sách mới chậm hơn (17.4 → 12.5 mỗi nhịp; lời giải thích: miền núi chưa tin, vì còn nhớ “Con đường bỏ dở” năm 2052); lệch thời thì mất thực quyền dù vẫn còn ghế (thực quyền 46 → 39, nước đi mỗi kỳ còn 1); chọn người kế nhiệm nào thì di sản giữ hay mất theo người ấy (việc bị phá trong 30 đời: 0 với người làm tiếp, 58 với người đảo ngược); Chủ tịch nước không giữ ngân sách, không thay được người ở các bộ; Chủ tịch Quốc hội chỉ trình được việc cần luật, và phải chờ bỏ phiếu; làm theo bốn chân thì vị thế lên, bỏ mặc thì xuống (sau chín lượt: bỏ mặc còn 28, chủ động ngoại giao được 49); mục Vị thế nói đúng con số đang kéo; báo chí quốc tế nêu đúng một nguyên nhân mỗi kỳ, mốc nhiệm kỳ có đạt có hụt (300 dòng báo, 25 mốc đạt, 65 mốc hụt); dư luận từ 70 hai lượt liền không xử lý thì vỡ, họp báo thì không (vỡ 100% và 0%); ghi nợ thì có phiếu ngay và trả sau đắt hơn, phiếu trắng thì bớt số phiếu cần có (24 lần ghi nợ, 21 lần bỏ trắng); cho người dò xét: có khi được bài, có khi lộ, có khi không có gì (được 61, lộ 65, không có gì 74); kéo một người thì chỉ một người đi, và chỉ người một lòng mới nhận thay; Tổng Bí thư chỉ chọn được một trọng tâm mỗi nhiệm kỳ; số liệu sai đã ký thì về sau lộ ra, và ghi vào sổ nhân quả (60/60 lần lộ, 60 lần có ghi); từ nấc 16 lên 17, cả bốn ghế vào việc với đủ dữ liệu (80 lần chuyển) |
| Ván lưu không phình ra | ĐẠT | trung bình 31.6 KB, lớn nhất 71 KB, trần 80 KB (trình duyệt cho khoảng 5.000 KB) |
| Hậu quả truy được về nguyên nhân | ĐẠT | 10.7 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 75%, bao đúng 65%, don đúng 49%, tt đúng 90%, canh đúng 54%, cu đúng 74%; báo cáo về bốn giới lệch sự thật trung bình 3.7 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 1328 chính sách được duyệt: 39% xong, 2% báo xong rồi lộ ra là chưa, 27% chết giữa chừng, còn lại dở dang khi hết ván |
| Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác | ĐẠT | tt: 35 đời, 14% có nhiệm kỳ hai, 1.9/4.2 chính sách xong, 3% ở lại cuối đời, kết: tron 27, kietsuc 7, quadoi 1; ctn: 35 đời, 3% có nhiệm kỳ hai, 2.1/6.5 chính sách xong, 3% ở lại cuối đời, kết: tron 31, kietsuc 3, quadoi 1; tbt: 98 đời, 10% có nhiệm kỳ hai, 2.3/6.3 chính sách xong, 2% ở lại cuối đời, kết: tron 68, kietsuc 22, kte 6, quadoi 2; ctqh: 72 đời, 4% có nhiệm kỳ hai, 2.0/4.7 chính sách xong, 0% ở lại cuối đời, kết: tron 59, kietsuc 12, kte 1; Quốc hội thông qua 56% trong 681 lần bỏ phiếu |
| Quyền lực cũ đi, không giữ được mãi | ĐẠT | Lúc rời ghế quốc gia, độ lệch thời trung bình 22.7/100, cao nhất 89; ở lại đến cuối đời (387 đời riêng): trung bình 84.0, Quyền lực thực còn 38.7/100, sống thêm 13.7 năm; người kế nhiệm kịp sẵn sàng ở 40% đời; ba mươi năm sau có 4.8 dòng |
| Sai thì ngã thật, và có báo trước | ĐẠT | thuan: 17% đời bị khiển trách, 0% cảnh cáo, 0% giáng chức, 0% cách chức; thuong: 23% đời bị khiển trách, 3% cảnh cáo, 30% giáng chức, 1% cách chức; siet: 25% đời bị khiển trách, 5% cảnh cáo, 35% giáng chức, 3% cách chức; loan: 35% đời bị khiển trách, 10% cảnh cáo, 53% giáng chức, 4% cách chức |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 765 nhóm: đứng lại được 39%, im lặng 29%, đang chờ 27%, bỏ đi 5%, học nghề 0% |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Loạn | Nấc trung bình |
|---|---|---|---|---|---|
| ngau | 13% | 0% | 1% | 0% | 6.8 |
| kytri | 33% | 2% | 1% | 0% | 8.2 |
| thanhliem | 36% | 5% | 3% | 0% | 8.9 |
| quyenmuu | 37% | 7% | 2% | 0% | 8.8 |
| cohoi | 21% | 2% | 1% | 0% | 6.8 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 2382/2400. Đổi người đứng đầu cánh: 0.5 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.4 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| lang | 392 | 10% | 54.1 | 59.5 | 57.7 | 53.2 | 56.0 | lut 168, gia 121, may 15 |
| bien | 440 | 8% | 56.3 | 59.6 | 59.8 | 56.5 | 58.2 | thue 262, dich 86, lut 13 |
| gia | 385 | 8% | 57.9 | 59.2 | 60.0 | 56.0 | 59.1 | gia 220, may 160, sung 14 |
| chia | 401 | 7% | 56.6 | 59.8 | 59.6 | 55.2 | 58.5 | dich 143, sung 65, may 11 |
| siet | 424 | 7% | 56.2 | 58.5 | 57.9 | 54.4 | 56.4 | sung 191, thue 33, dich 15 |
| xuong | 358 | 7% | 59.9 | 58.3 | 59.8 | 60.6 | 59.4 | suy 142, may 82, dich 10 |

Di sản sau khi rời ghế: {"giu":4645,"lai":1642,"cat":494,"pha":3081,"sua":1982,"noi":468}

Cách kết thúc: {"huu":2127,"tron":145,"kte":6,"quadoi":4,"kietsuc":37,"ngoaicua":26,"quyen":6,"nghiky":49}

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
