# Báo cáo kiểm thử Quan Lộ

3120 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 23 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 432 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời); vài sự kiện hiếm cần thêm 1922 đời (seed 100001–101922); đến sau cùng: gd_buon (đời thứ 345), cd_vo_tay (đời thứ 531), thep_3 (đời thứ 695), ld_ghe_cho_2 (đời thứ 1920) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 1%, kytri 7%, thanhliem 8%, quyenmuu 7%, cohoi 3%, toithieu 2%, chinha 13%, tham 19%, luonolai 0%, luonnhan 3%, luontuchoi 0% lên nấc 17 ở mức thường (tham là luôn chọn phương án nhiều điểm nhất, chinha là như thế và dành mọi buổi tối cho nhà); kỹ trị hơn quyền mưu 10/0/-1/-1 điểm ở bốn mức thuận/thường/siết/loạn; nhiều nhất 0% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 2%, nợ cao nhất 180, Dân tâm 59.5; dohet: ở lại cuối đời 1%, nợ cao nhất 180, Dân tâm 62.9; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 34.1; dan: ở lại cuối đời 2%, nợ cao nhất 167, Dân tâm 71.0; thuecao: ở lại cuối đời 3%, nợ cao nhất 144, Dân tâm 59.8 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 0.8 vụ mỗi đời, nhiều nhất 4; biến cố 0.8 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 45 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1326 lượt thử, lựa chọn có may rủi thì thử cả lúc được lẫn lúc hỏng, không bỏ sót lựa chọn nào |
| Mỗi đời một khác | ĐẠT | sự kiện hay gặp nhất: tr_am 56%, tr_dap 55%, qua_yeu 54%, nha_ban_thua 52%, ph_tranh 43%; 4 sự kiện có mặt ở hơn nửa số đời. Nấc cao nhất trung bình theo vận, mức thường: don 8.0, ghi 8.0, som 7.7, nhap 8.0, ho 8.1, mot 8.3, yeu 8.4 |
| Mức khó hơn thì khó hơn thật | ĐẠT | thuan: nấc trung bình 11.3, lên 17 29%; thuong: nấc trung bình 8.1, lên 17 5%; siet: nấc trung bình 6.6, lên 17 1%; loan: nấc trung bình 5.6, lên 17 0% |
| Các lớp nối với nhau đúng nhân quả | ĐẠT | 12 phép thử, mỗi phép đổi đúng một thứ: tăng thuế tiêu dùng thì nông dân, người làm thuê bớt tin (56.0 → 48.6); người đứng đầu bộ giỏi thì việc chạy nhanh hơn (sau hai năm 32% → 74%); vùng từng bị bỏ dở việc thì đón chính sách mới chậm hơn (17.4 → 12.5 mỗi nhịp; lời giải thích: miền núi chưa tin, vì còn nhớ “Con đường bỏ dở” năm 2052); lệch thời thì mất thực quyền dù vẫn còn ghế (thực quyền 46 → 39, nước đi mỗi kỳ còn 1); chọn người kế nhiệm nào thì di sản giữ hay mất theo người ấy (việc bị phá trong 30 đời: 0 với người làm tiếp, 58 với người đảo ngược); Chủ tịch nước không giữ ngân sách, không thay được người ở các bộ; Chủ tịch Quốc hội chỉ trình được việc cần luật, và phải chờ bỏ phiếu; làm theo bốn chân thì vị thế lên, bỏ mặc thì xuống (sau chín lượt: bỏ mặc còn 27, chủ động ngoại giao được 48); mục Vị thế nói đúng con số đang kéo; Tổng Bí thư chỉ chọn được một trọng tâm mỗi nhiệm kỳ; số liệu sai đã ký thì về sau lộ ra, và ghi vào sổ nhân quả (60/60 lần lộ, 60 lần có ghi); từ nấc 16 lên 17, cả bốn ghế vào việc với đủ dữ liệu (80 lần chuyển) |
| Ván lưu không phình ra | ĐẠT | trung bình 31.0 KB, lớn nhất 67 KB, trần 80 KB (trình duyệt cho khoảng 5.000 KB) |
| Hậu quả truy được về nguyên nhân | ĐẠT | 10.9 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 75%, bao đúng 65%, don đúng 49%, tt đúng 90%, canh đúng 54%, cu đúng 74%; báo cáo về bốn giới lệch sự thật trung bình 3.6 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 1485 chính sách được duyệt: 42% xong, 2% báo xong rồi lộ ra là chưa, 22% chết giữa chừng, còn lại dở dang khi hết ván |
| Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác | ĐẠT | tt: 28 đời, 21% có nhiệm kỳ hai, 2.3/5.1 chính sách xong, 7% ở lại cuối đời, kết: tron 17, kietsuc 9, quadoi 2; ctn: 35 đời, 23% có nhiệm kỳ hai, 2.8/7.1 chính sách xong, 6% ở lại cuối đời, kết: tron 21, kietsuc 11, quadoi 2, kte 1; tbt: 97 đời, 14% có nhiệm kỳ hai, 2.8/6.8 chính sách xong, 3% ở lại cuối đời, kết: tron 61, kietsuc 21, kte 12, quadoi 3; ctqh: 93 đời, 10% có nhiệm kỳ hai, 1.9/4.7 chính sách xong, 1% ở lại cuối đời, kết: tron 69, kietsuc 20, kte 3, quadoi 1; Quốc hội thông qua 67% trong 804 lần bỏ phiếu |
| Quyền lực cũ đi, không giữ được mãi | ĐẠT | Lúc rời ghế quốc gia, độ lệch thời trung bình 24.9/100, cao nhất 81; ở lại đến cuối đời (192 đời riêng): trung bình 83.5, Quyền lực thực còn 38.2/100, sống thêm 13.6 năm; người kế nhiệm kịp sẵn sàng ở 40% đời; ba mươi năm sau có 4.9 dòng |
| Sai thì ngã thật, và có báo trước | ĐẠT | thuan: 30% đời bị khiển trách, 0% cảnh cáo, 0% giáng chức, 0% cách chức; thuong: 35% đời bị khiển trách, 4% cảnh cáo, 27% giáng chức, 1% cách chức; siet: 40% đời bị khiển trách, 6% cảnh cáo, 37% giáng chức, 2% cách chức; loan: 40% đời bị khiển trách, 12% cảnh cáo, 50% giáng chức, 6% cách chức |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 932 nhóm: im lặng 31%, đang chờ 24%, đứng lại được 38%, bỏ đi 6%, học nghề 1% |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Loạn | Nấc trung bình |
|---|---|---|---|---|---|
| ngau | 23% | 1% | 0% | 0% | 6.8 |
| kytri | 46% | 7% | 0% | 0% | 8.8 |
| thanhliem | 23% | 8% | 3% | 0% | 8.6 |
| quyenmuu | 36% | 7% | 1% | 1% | 8.8 |
| cohoi | 15% | 3% | 1% | 0% | 6.4 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 2381/2400. Đổi người đứng đầu cánh: 0.5 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.4 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| lang | 392 | 9% | 52.9 | 59.6 | 57.5 | 52.6 | 55.9 | lut 172, gia 115, may 13 |
| bien | 440 | 9% | 54.6 | 58.9 | 58.8 | 55.3 | 57.1 | thue 256, dich 87, lut 11 |
| gia | 385 | 10% | 56.9 | 58.9 | 59.1 | 55.3 | 58.1 | gia 210, may 153, dich 14 |
| chia | 401 | 9% | 54.8 | 58.7 | 58.1 | 54.1 | 57.4 | dich 148, sung 73, suy 10 |
| siet | 424 | 8% | 54.3 | 58.4 | 57.3 | 53.5 | 56.1 | sung 180, thue 49, may 14 |
| xuong | 358 | 7% | 58.1 | 57.8 | 58.8 | 58.1 | 57.9 | suy 134, may 85, sung 14 |

Di sản sau khi rời ghế: {"giu":4892,"sua":1932,"pha":3083,"cat":489,"lai":1518,"noi":535}

Cách kết thúc: {"huu":2105,"tron":137,"kietsuc":53,"kte":12,"quadoi":8,"nghiky":57,"ngoaicua":26,"quyen":2}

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
