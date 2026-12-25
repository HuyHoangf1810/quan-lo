# Báo cáo kiểm thử Quan Lộ

2400 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 43 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 420 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời); vài sự kiện hiếm cần thêm 9011 đời (seed 100001–109011); đến sau cùng: cc_bang_gia_2 (đời thứ 1511), ngan_sach_tw (đời thứ 1671), so_lieu_2 (đời thứ 1960), md_dua_con (đời thứ 9010) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 4%, kytri 47%, thanhliem 8%, quyenmuu 33%, cohoi 8%, toithieu 23%, chinha 53%, luonolai 0%, luonnhan 23%, luontuchoi 0% lên nấc 17 ở mức thường; nhiều nhất 11% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 2%, nợ cao nhất 180, Dân tâm 63.8; dohet: ở lại cuối đời 4%, nợ cao nhất 180, Dân tâm 69.2; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 32.0; dan: ở lại cuối đời 4%, nợ cao nhất 140, Dân tâm 73.5; thuecao: ở lại cuối đời 3%, nợ cao nhất 146, Dân tâm 64.4 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 0.9 vụ mỗi đời, nhiều nhất 5; biến cố 1.2 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 25 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1122 lựa chọn. Không thử được ở phép này: 84 lựa chọn có may rủi hoặc cần bối cảnh riêng; các lựa chọn này chưa được đối chiếu dấu của từng con số |
| Hậu quả truy được về nguyên nhân | ĐẠT | 14.9 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 74%, bao đúng 65%, don đúng 50%, tt đúng 90%, canh đúng 54%, cu đúng 74%; báo cáo về bốn giới lệch sự thật trung bình 3.6 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 3053 chính sách được duyệt: 48% xong, 2% báo xong rồi lộ ra là chưa, 19% chết giữa chừng, còn lại dở dang khi hết ván |
| Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác | ĐẠT | tt: 75 đời, 29% có nhiệm kỳ hai, 2.7/5.4 chính sách xong, 4% ở lại cuối đời, kết: tron 58, kietsuc 9, vithe 5, quadoi 3; ctn: 83 đời, 28% có nhiệm kỳ hai, 3.3/7.3 chính sách xong, 5% ở lại cuối đời, kết: tron 62, kietsuc 11, vithe 5, quadoi 4; tbt: 192 đời, 21% có nhiệm kỳ hai, 3.0/6.6 chính sách xong, 2% ở lại cuối đời, kết: tron 129, kietsuc 32, vithe 15, kte 11; ctqh: 162 đời, 17% có nhiệm kỳ hai, 2.5/4.7 chính sách xong, 3% ở lại cuối đời, kết: tron 113, kietsuc 24, vithe 12, kte 8; Quốc hội thông qua 73% trong 1662 lần bỏ phiếu |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 2043 nhóm: đứng lại được 42%, đang chờ 22%, im lặng 30%, bỏ đi 5%, học nghề 0% |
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
| lang | 296 | 24% | 53.4 | 60.4 | 58.7 | 53.0 | 56.4 | lut 157, gia 110, thue 24 |
| bien | 329 | 25% | 54.5 | 60.5 | 61.0 | 56.4 | 58.7 | thue 219, dich 96, lut 24 |
| gia | 279 | 18% | 57.2 | 59.9 | 61.0 | 56.2 | 59.6 | gia 182, may 134, suy 18 |
| chia | 323 | 23% | 55.6 | 60.9 | 60.6 | 55.3 | 58.8 | dich 139, sung 84, lut 23 |
| siet | 319 | 21% | 53.3 | 58.9 | 57.9 | 52.8 | 56.2 | sung 177, thue 59, dich 20 |
| xuong | 254 | 20% | 58.5 | 58.8 | 60.0 | 59.0 | 59.1 | suy 139, may 91, dich 15 |

Di sản sau khi rời ghế: {"giu":3810,"lai":1170,"cat":348,"pha":2223,"sua":1649,"noi":349}

Cách kết thúc: {"huu":1239,"tron":263,"vithe":29,"nghiky":150,"kte":15,"ngoaicua":16,"kietsuc":71,"quadoi":16,"quyen":1}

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
