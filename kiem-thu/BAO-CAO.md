# Báo cáo kiểm thử Quan Lộ

2400 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 44 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 418 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17); vài sự kiện hiếm cần thêm 9013 đời (seed 100001–109013); đến sau cùng: ngan_sach_tw (đời thứ 1671), so_lieu_2 (đời thứ 1960), cd_nghi_dinh_la (đời thứ 2472), md_dua_con (đời thứ 9010) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 4%, kytri 47%, thanhliem 8%, quyenmuu 33%, cohoi 8%, toithieu 23%, chinha 53%, luonolai 0%, luonnhan 23%, luontuchoi 0% lên nấc 17 ở mức thường; nhiều nhất 2% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 4%, nợ cao nhất 146, Dân tâm 58.9; dohet: ở lại cuối đời 9%, nợ cao nhất 180, Dân tâm 63.6; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 31.7; dan: ở lại cuối đời 7%, nợ cao nhất 119, Dân tâm 71.0; thuecao: ở lại cuối đời 15%, nợ cao nhất 135, Dân tâm 82.5 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 1.0 vụ mỗi đời, nhiều nhất 5; biến cố 1.1 mỗi đời, nhiều nhất 4.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 25 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1117 lựa chọn. Không thử được ở phép này: 83 lựa chọn có may rủi hoặc cần bối cảnh riêng; các lựa chọn này chưa được đối chiếu dấu của từng con số |
| Hậu quả truy được về nguyên nhân | ĐẠT | 13.1 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn | ĐẠT | vp đúng 74%, bao đúng 66%, don đúng 49%, tt đúng 90%, canh đúng 54%, cu đúng 75%; báo cáo về bốn giới lệch sự thật trung bình 3.5 điểm |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 2211 chính sách được duyệt: 48% xong, 0% báo xong rồi lộ ra là chưa, 1% chết giữa chừng, còn lại dở dang khi hết ván |
| Người bị bỏ lại có số phận riêng, không tự thành phe chống | ĐẠT | 1790 nhóm: im lặng 23%, đang chờ 37%, đứng lại được 35%, học nghề 1%, bỏ đi 4% |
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
| lang | 296 | 24% | 52.5 | 60.5 | 58.5 | 53.1 | 56.4 | lut 151, gia 104, thue 17 |
| bien | 329 | 25% | 54.7 | 61.0 | 61.2 | 57.2 | 59.1 | thue 219, dich 94, gia 23 |
| gia | 279 | 18% | 56.1 | 59.5 | 60.1 | 56.0 | 59.3 | gia 181, may 131, lut 12 |
| chia | 323 | 23% | 55.5 | 60.9 | 60.3 | 55.8 | 59.1 | dich 139, sung 78, gia 18 |
| siet | 319 | 21% | 53.8 | 58.8 | 57.7 | 53.4 | 56.3 | sung 170, thue 55, dich 16 |
| xuong | 254 | 20% | 57.8 | 58.7 | 59.6 | 59.4 | 58.8 | suy 137, may 89, dich 12 |

Di sản sau khi rời ghế: {"giu":3801,"lai":1170,"cat":353,"pha":2187,"noi":343,"sua":1626}

Cách kết thúc: {"huu":1239,"tron":254,"kietsuc":37,"nghiky":150,"quadoi":62,"ngoaicua":16,"vithe":27,"kte":15}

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
