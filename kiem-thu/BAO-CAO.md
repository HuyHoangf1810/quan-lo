# Báo cáo kiểm thử Quan Lộ

2400 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 47 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 424 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời); vài sự kiện hiếm cần thêm 9012 đời (seed 100001–109012); đến sau cùng: cc_bang_gia_2 (đời thứ 1511), ngan_sach_tw (đời thứ 1671), so_lieu_2 (đời thứ 1960), md_dua_con (đời thứ 9010) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 4%, kytri 47%, thanhliem 8%, quyenmuu 33%, cohoi 8%, toithieu 23%, chinha 53%, luonolai 0%, luonnhan 23%, luontuchoi 0% lên nấc 17 ở mức thường; nhiều nhất 0% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 1%, nợ cao nhất 180, Dân tâm 63.5; dohet: ở lại cuối đời 5%, nợ cao nhất 180, Dân tâm 68.4; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 33.0; dan: ở lại cuối đời 3%, nợ cao nhất 121, Dân tâm 74.4; thuecao: ở lại cuối đời 1%, nợ cao nhất 131, Dân tâm 62.8 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 0.9 vụ mỗi đời, nhiều nhất 4; biến cố 1.1 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 45 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1134 lựa chọn. Không thử được ở phép này: 84 lựa chọn có may rủi hoặc cần bối cảnh riêng; các lựa chọn này chưa được đối chiếu dấu của từng con số |
| Các lớp nối với nhau đúng nhân quả | ĐẠT | 10 phép thử, mỗi phép đổi đúng một thứ: tăng thuế tiêu dùng thì nông dân, người làm thuê bớt tin (56.5 → 49.6); người đứng đầu bộ giỏi thì việc chạy nhanh hơn (sau hai năm 32% → 73%); vùng từng bị bỏ dở việc thì đón chính sách mới chậm hơn (14.1 → 10.2 mỗi nhịp; lời giải thích: miền núi chưa tin, vì còn nhớ “Con đường bỏ dở” năm 2052); lệch thời thì mất thực quyền dù vẫn còn ghế (thực quyền 47 → 40, nước đi mỗi kỳ còn 1); chọn người kế nhiệm nào thì di sản giữ hay mất theo người ấy (việc bị phá trong 30 đời: 0 với người làm tiếp, 58 với người đảo ngược); Chủ tịch nước không giữ ngân sách, không thay được người ở các bộ; Chủ tịch Quốc hội chỉ trình được việc cần luật, và phải chờ bỏ phiếu; Tổng Bí thư chỉ chọn được một trọng tâm mỗi nhiệm kỳ; số liệu sai đã ký thì về sau lộ ra, và ghi vào sổ nhân quả (60/60 lần lộ, 60 lần có ghi); từ nấc 16 lên 17, cả bốn ghế vào việc với đủ dữ liệu (80 lần chuyển) |
| Ván lưu không phình ra | ĐẠT | trung bình 34.0 KB, lớn nhất 68 KB, trần 80 KB (trình duyệt cho khoảng 5.000 KB) |
| Hậu quả truy được về nguyên nhân | ĐẠT | 14.8 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 74%, bao đúng 66%, don đúng 50%, tt đúng 90%, canh đúng 54%, cu đúng 75%; báo cáo về bốn giới lệch sự thật trung bình 3.5 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 2920 chính sách được duyệt: 47% xong, 2% báo xong rồi lộ ra là chưa, 17% chết giữa chừng, còn lại dở dang khi hết ván |
| Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác | ĐẠT | tt: 75 đời, 31% có nhiệm kỳ hai, 2.8/5.4 chính sách xong, 5% ở lại cuối đời, kết: tron 55, kietsuc 13, quadoi 4, vithe 3; ctn: 83 đời, 27% có nhiệm kỳ hai, 3.1/6.7 chính sách xong, 5% ở lại cuối đời, kết: tron 60, kietsuc 12, vithe 6, quadoi 4; tbt: 192 đời, 19% có nhiệm kỳ hai, 2.7/6.2 chính sách xong, 2% ở lại cuối đời, kết: tron 117, kietsuc 41, vithe 16, kte 14; ctqh: 162 đời, 16% có nhiệm kỳ hai, 2.5/4.8 chính sách xong, 3% ở lại cuối đời, kết: tron 106, kietsuc 28, vithe 13, kte 9; Quốc hội thông qua 75% trong 1520 lần bỏ phiếu |
| Quyền lực cũ đi, không giữ được mãi | ĐẠT | Lúc rời ghế quốc gia, độ lệch thời trung bình 22.4/100, cao nhất 77; ở lại đến cuối đời (901 đời riêng): trung bình 85.3, Quyền lực thực còn 38.6/100, sống thêm 13.9 năm; người kế nhiệm kịp sẵn sàng ở 45% đời; ba mươi năm sau có 4.5 dòng |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 1945 nhóm: im lặng 29%, đang chờ 22%, đứng lại được 44%, bỏ đi 5%, học nghề 0% |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Nấc trung bình |
|---|---|---|---|---|
| ngau | 28% | 4% | 1% | 8.4 |
| kytri | 78% | 47% | 18% | 13.2 |
| thanhliem | 20% | 8% | 6% | 9.4 |
| quyenmuu | 44% | 33% | 8% | 11.1 |
| cohoi | 23% | 8% | 3% | 8.0 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 1790/1800. Đổi người đứng đầu cánh: 0.7 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.8 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| lang | 296 | 24% | 51.5 | 59.9 | 58.1 | 51.9 | 55.9 | lut 154, gia 110, thue 24 |
| bien | 329 | 25% | 55.3 | 60.6 | 61.1 | 56.7 | 58.8 | thue 219, dich 97, gia 25 |
| gia | 279 | 18% | 57.6 | 59.5 | 60.6 | 56.1 | 59.5 | gia 185, may 132, suy 15 |
| chia | 323 | 23% | 55.8 | 60.6 | 60.3 | 55.2 | 58.8 | dich 138, sung 84, may 22 |
| siet | 319 | 21% | 54.6 | 58.9 | 57.9 | 53.2 | 56.2 | sung 175, thue 60, gia 18 |
| xuong | 254 | 20% | 59.3 | 59.3 | 60.6 | 59.8 | 59.4 | suy 139, may 88, lut 14 |

Di sản sau khi rời ghế: {"giu":4106,"lai":1175,"cat":387,"pha":2584,"sua":1637,"noi":407}

Cách kết thúc: {"huu":1239,"tron":248,"quadoi":17,"vithe":28,"nghiky":150,"kietsuc":86,"ngoaicua":16,"kte":15,"dan":1}

## Seed đã dùng

- ngau: thuan 1–120, thuong 1001–1120, siet 2001–2120
- kytri: thuan 10001–10120, thuong 11001–11120, siet 12001–12120
- thanhliem: thuan 20001–20120, thuong 21001–21120, siet 22001–22120
- quyenmuu: thuan 30001–30120, thuong 31001–31120, siet 32001–32120
- cohoi: thuan 40001–40120, thuong 41001–41120, siet 42001–42120
- toithieu (thường): 60001–60120
- chinha (thường): 61001–61120
- luonolai (thường): 62001–62120
- luonnhan (thường): 63001–63120
- luontuchoi (thường): 64001–64120
- lưu và mở lại: 70001–70030; giai đoạn quốc gia: 80001–80600; ngân sách: 90001–90200 cho cả năm lối
