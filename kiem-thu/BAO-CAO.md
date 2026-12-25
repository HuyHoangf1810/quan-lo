# Báo cáo kiểm thử Quan Lộ

3120 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 22 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 432 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời); vài sự kiện hiếm cần thêm 1921 đời (seed 100001–101921); đến sau cùng: cd_ky_thay (đời thứ 286), cd_nghi_dinh_la (đời thứ 286), cd_vo_tay (đời thứ 306), ld_ghe_cho_2 (đời thứ 1920) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 4%, kytri 14%, thanhliem 9%, quyenmuu 16%, cohoi 3%, toithieu 8%, chinha 29%, tham 32%, luonolai 0%, luonnhan 8%, luontuchoi 1% lên nấc 17 ở mức thường (tham là luôn chọn phương án nhiều điểm nhất, chinha là như thế và dành mọi buổi tối cho nhà); kỹ trị hơn quyền mưu 10/-2/-3/-2 điểm ở bốn mức thuận/thường/siết/loạn; nhiều nhất 0% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 2%, nợ cao nhất 180, Dân tâm 61.9; dohet: ở lại cuối đời 2%, nợ cao nhất 180, Dân tâm 65.6; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 35.1; dan: ở lại cuối đời 3%, nợ cao nhất 130, Dân tâm 72.1; thuecao: ở lại cuối đời 2%, nợ cao nhất 130, Dân tâm 62.3 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 0.9 vụ mỗi đời, nhiều nhất 4; biến cố 0.9 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 45 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1326 lượt thử, lựa chọn có may rủi thì thử cả lúc được lẫn lúc hỏng, không bỏ sót lựa chọn nào |
| Mỗi đời một khác | ĐẠT | sự kiện hay gặp nhất: tr_am 56%, qua_yeu 55%, tr_dap 55%, nha_ban_thua 50%, phe_vay 45%; 3 sự kiện có mặt ở hơn nửa số đời. Nấc cao nhất trung bình theo vận, mức thường: don 9.3, ghi 8.8, som 8.9, nhap 8.8, ho 9.2, mot 8.7, yeu 9.2 |
| Mức khó hơn thì khó hơn thật | ĐẠT | thuan: nấc trung bình 11.3, lên 17 29%; thuong: nấc trung bình 9.0, lên 17 9%; siet: nấc trung bình 7.4, lên 17 3%; loan: nấc trung bình 6.3, lên 17 1% |
| Các lớp nối với nhau đúng nhân quả | ĐẠT | 10 phép thử, mỗi phép đổi đúng một thứ: tăng thuế tiêu dùng thì nông dân, người làm thuê bớt tin (56.4 → 49.1); người đứng đầu bộ giỏi thì việc chạy nhanh hơn (sau hai năm 32% → 73%); vùng từng bị bỏ dở việc thì đón chính sách mới chậm hơn (17.4 → 12.5 mỗi nhịp; lời giải thích: miền núi chưa tin, vì còn nhớ “Con đường bỏ dở” năm 2052); lệch thời thì mất thực quyền dù vẫn còn ghế (thực quyền 46 → 39, nước đi mỗi kỳ còn 1); chọn người kế nhiệm nào thì di sản giữ hay mất theo người ấy (việc bị phá trong 30 đời: 0 với người làm tiếp, 58 với người đảo ngược); Chủ tịch nước không giữ ngân sách, không thay được người ở các bộ; Chủ tịch Quốc hội chỉ trình được việc cần luật, và phải chờ bỏ phiếu; Tổng Bí thư chỉ chọn được một trọng tâm mỗi nhiệm kỳ; số liệu sai đã ký thì về sau lộ ra, và ghi vào sổ nhân quả (60/60 lần lộ, 60 lần có ghi); từ nấc 16 lên 17, cả bốn ghế vào việc với đủ dữ liệu (80 lần chuyển) |
| Ván lưu không phình ra | ĐẠT | trung bình 31.7 KB, lớn nhất 68 KB, trần 80 KB (trình duyệt cho khoảng 5.000 KB) |
| Hậu quả truy được về nguyên nhân | ĐẠT | 11.8 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 75%, bao đúng 66%, don đúng 50%, tt đúng 90%, canh đúng 54%, cu đúng 75%; báo cáo về bốn giới lệch sự thật trung bình 3.6 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 1951 chính sách được duyệt: 41% xong, 2% báo xong rồi lộ ra là chưa, 25% chết giữa chừng, còn lại dở dang khi hết ván |
| Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác | ĐẠT | tt: 32 đời, 22% có nhiệm kỳ hai, 2.6/5.3 chính sách xong, 6% ở lại cuối đời, kết: tron 20, kietsuc 8, quadoi 2, vithe 1; ctn: 45 đời, 22% có nhiệm kỳ hai, 2.6/6.9 chính sách xong, 2% ở lại cuối đời, kết: tron 31, kietsuc 9, vithe 2, quyen 1; tbt: 135 đời, 13% có nhiệm kỳ hai, 2.6/6.7 chính sách xong, 4% ở lại cuối đời, kết: tron 85, kietsuc 24, kte 10, vithe 10; ctqh: 126 đời, 10% có nhiệm kỳ hai, 2.0/4.5 chính sách xong, 1% ở lại cuối đời, kết: tron 91, kietsuc 27, vithe 5, kte 2; Quốc hội thông qua 63% trong 1035 lần bỏ phiếu |
| Quyền lực cũ đi, không giữ được mãi | ĐẠT | Lúc rời ghế quốc gia, độ lệch thời trung bình 24.2/100, cao nhất 76; ở lại đến cuối đời (192 đời riêng): trung bình 83.3, Quyền lực thực còn 38.3/100, sống thêm 13.6 năm; người kế nhiệm kịp sẵn sàng ở 40% đời; ba mươi năm sau có 4.5 dòng |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 1205 nhóm: im lặng 30%, đang chờ 25%, đứng lại được 38%, bỏ đi 6%, học nghề 0% |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Loạn | Nấc trung bình |
|---|---|---|---|---|---|
| ngau | 23% | 4% | 0% | 0% | 7.3 |
| kytri | 46% | 14% | 1% | 0% | 9.4 |
| thanhliem | 23% | 9% | 7% | 1% | 9.3 |
| quyenmuu | 36% | 16% | 4% | 2% | 9.5 |
| cohoi | 15% | 3% | 2% | 0% | 6.8 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 2384/2400. Đổi người đứng đầu cánh: 0.5 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.4 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| lang | 392 | 12% | 52.6 | 59.8 | 58.0 | 53.0 | 56.0 | lut 181, gia 132, may 13 |
| bien | 440 | 10% | 55.9 | 59.2 | 59.6 | 56.0 | 57.5 | thue 256, dich 97, gia 18 |
| gia | 385 | 11% | 56.9 | 58.2 | 58.7 | 55.5 | 57.9 | gia 223, may 172, suy 14 |
| chia | 401 | 10% | 56.0 | 59.5 | 59.2 | 55.2 | 58.3 | dich 155, sung 84, lut 15 |
| siet | 424 | 10% | 54.3 | 58.3 | 57.6 | 54.0 | 56.2 | sung 176, thue 54, gia 15 |
| xuong | 358 | 8% | 58.5 | 58.4 | 59.7 | 59.1 | 58.5 | suy 131, may 99, sung 13 |

Di sản sau khi rời ghế: {"giu":4940,"sua":2041,"pha":3254,"cat":536,"lai":1501,"noi":495}

Cách kết thúc: {"huu":2067,"tron":151,"kietsuc":58,"kte":12,"nghiky":56,"ngoaicua":26,"quyen":5,"vithe":14,"quadoi":10,"dan":1}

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
