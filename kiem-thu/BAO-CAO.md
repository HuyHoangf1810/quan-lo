# Báo cáo kiểm thử Quan Lộ

2400 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 47 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 416 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17); vài sự kiện hiếm cần thêm 9011 đời (seed 100001–109011); đến sau cùng: cc_bang_gia_2 (đời thứ 1511), ngan_sach_tw (đời thứ 1671), so_lieu_2 (đời thứ 1960), md_dua_con (đời thứ 9010) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 4%, kytri 47%, thanhliem 8%, quyenmuu 33%, cohoi 8%, toithieu 23%, chinha 53%, luonolai 0%, luonnhan 23%, luontuchoi 0% lên nấc 17 ở mức thường; nhiều nhất 0% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 4%, nợ cao nhất 149, Dân tâm 60.5; dohet: ở lại cuối đời 9%, nợ cao nhất 180, Dân tâm 64.4; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 30.8; dan: ở lại cuối đời 11%, nợ cao nhất 123, Dân tâm 73.5 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 1.0 vụ mỗi đời, nhiều nhất 4; biến cố 1.1 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 25 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1111 lựa chọn. Không thử được ở phép này: 83 lựa chọn có may rủi hoặc cần bối cảnh riêng; các lựa chọn này chưa được đối chiếu dấu của từng con số |
| Hậu quả truy được về nguyên nhân | ĐẠT | 11.9 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 74%, bao đúng 65%, don đúng 50%, tt đúng 90%, canh đúng 54%, cu đúng 75%; báo cáo về bốn giới lệch sự thật trung bình 3.5 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 2262 chính sách được duyệt: 51% xong, 0% báo xong rồi lộ ra là chưa, 1% chết giữa chừng, còn lại dở dang khi hết ván |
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

Số kết cục khác nhau: 1790/1800. Đổi người đứng đầu cánh: 0.7 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.7 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| lang | 296 | 24% | 52.5 | 60.3 | 58.3 | 52.9 | 56.2 | lut 151, gia 106, thue 16 |
| bien | 329 | 25% | 55.0 | 60.8 | 61.1 | 57.3 | 58.9 | thue 215, dich 95, lut 24 |
| gia | 279 | 18% | 56.5 | 59.5 | 60.1 | 56.0 | 59.2 | gia 183, may 131, suy 12 |
| chia | 323 | 23% | 55.9 | 60.8 | 60.2 | 55.7 | 58.9 | dich 135, sung 78, lut 17 |
| siet | 319 | 21% | 53.8 | 59.0 | 57.7 | 53.4 | 56.2 | sung 171, thue 55, dich 16 |
| xuong | 254 | 20% | 59.8 | 58.9 | 60.2 | 60.5 | 59.4 | suy 137, may 90, dich 13 |

Di sản sau khi rời ghế: {"giu":3809,"lai":1180,"cat":347,"pha":2175,"noi":352,"sua":1609}

Cách kết thúc: {"huu":1239,"tron":258,"quadoi":72,"kte":24,"nghiky":150,"vithe":22,"ngoaicua":16,"kietsuc":19}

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
- lưu và mở lại: 70001–70030; giai đoạn quốc gia: 80001–80600; ngân sách: 90001–90200 cho cả bốn lối
