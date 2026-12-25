# Báo cáo kiểm thử Quan Lộ

2400 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 34 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 412 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17); vài sự kiện hiếm cần thêm 10406 đời (seed 100001–110406) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 6%, kytri 30%, thanhliem 9%, quyenmuu 19%, cohoi 2%, toithieu 26%, chinha 50%, luonolai 0%, luonnhan 16%, luontuchoi 0% lên nấc 17 ở mức thường; nhiều nhất 4% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 5%, nợ cao nhất 46, Dân tâm 55.9; dohet: ở lại cuối đời 14%, nợ cao nhất 151, Dân tâm 62.6; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 31.1; dan: ở lại cuối đời 7%, nợ cao nhất 13, Dân tâm 68.9 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 1.0 vụ mỗi đời, nhiều nhất 5; biến cố 1.2 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 25 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1099 lựa chọn. Không thử được ở phép này: 83 lựa chọn có may rủi hoặc cần bối cảnh riêng; các lựa chọn này chưa được đối chiếu dấu của từng con số |
| Hậu quả truy được về nguyên nhân | ĐẠT | 8.8 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Nấc trung bình |
|---|---|---|---|---|
| ngau | 29% | 6% | 2% | 8.6 |
| kytri | 75% | 30% | 18% | 13.1 |
| thanhliem | 27% | 9% | 3% | 9.7 |
| quyenmuu | 43% | 19% | 8% | 11.2 |
| cohoi | 20% | 2% | 3% | 7.7 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 1791/1800. Đổi người đứng đầu cánh: 0.7 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.8 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| gia | 308 | 19% | 57.8 | 60.6 | 61.3 | 57.0 | 60.5 | gia 217, may 162, thue 16 |
| bien | 307 | 22% | 58.6 | 61.1 | 61.6 | 59.8 | 60.4 | thue 229, dich 103, suy 19 |
| chia | 313 | 23% | 56.2 | 60.1 | 59.7 | 56.0 | 59.2 | dich 181, sung 82, suy 20 |
| xuong | 283 | 21% | 59.8 | 59.0 | 60.4 | 62.2 | 60.3 | suy 179, may 121, thue 17 |
| siet | 308 | 15% | 55.0 | 60.2 | 58.5 | 54.0 | 57.3 | sung 180, thue 60, gia 20 |
| lang | 281 | 17% | 54.9 | 61.7 | 58.4 | 54.2 | 57.0 | lut 164, gia 117, suy 14 |

Di sản sau khi rời ghế: {"lai":1188,"sua":1646,"giu":3649,"pha":2278,"noi":378,"cat":367}

Cách kết thúc: {"huu":1299,"tron":258,"kte":16,"vithe":18,"quadoi":37,"kietsuc":24,"ngoaicua":15,"nghiky":133}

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
