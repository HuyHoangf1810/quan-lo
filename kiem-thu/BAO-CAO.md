# Báo cáo kiểm thử Quan Lộ

2400 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 15 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 412 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17); vài sự kiện hiếm cần thêm 1382 đời (seed 100001–101382) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 3%, kytri 39%, thanhliem 13%, quyenmuu 19%, cohoi 3%, toithieu 23%, chinha 50%, luonolai 0%, luonnhan 25%, luontuchoi 1% lên nấc 17 ở mức thường; nhiều nhất 5% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 6%, nợ cao nhất 94, Dân tâm 56.0; dohet: ở lại cuối đời 14%, nợ cao nhất 255, Dân tâm 70.3; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 31.6; dan: ở lại cuối đời 8%, nợ cao nhất 76, Dân tâm 67.6 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 1.0 vụ mỗi đời, nhiều nhất 5; biến cố 1.3 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 25 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1099 lựa chọn. Không thử được ở phép này: 83 lựa chọn có may rủi hoặc cần bối cảnh riêng; các lựa chọn này chưa được đối chiếu dấu của từng con số |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Nấc trung bình |
|---|---|---|---|---|
| ngau | 25% | 3% | 1% | 8.5 |
| kytri | 69% | 39% | 16% | 12.8 |
| thanhliem | 27% | 13% | 7% | 9.9 |
| quyenmuu | 44% | 19% | 7% | 10.9 |
| cohoi | 13% | 3% | 3% | 7.5 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 1790/1800. Đổi người đứng đầu cánh: 0.8 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.9 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| gia | 308 | 21% | 57.4 | 60.3 | 60.3 | 56.5 | 59.8 | gia 229, may 168, thue 20 |
| bien | 307 | 22% | 57.5 | 61.5 | 61.8 | 58.5 | 59.9 | thue 221, dich 98, lut 27 |
| chia | 313 | 19% | 57.5 | 60.5 | 60.2 | 56.7 | 59.7 | dich 178, sung 90, suy 25 |
| xuong | 283 | 21% | 62.1 | 59.1 | 60.9 | 64.0 | 60.9 | suy 172, may 123, thue 19 |
| siet | 308 | 17% | 54.5 | 59.9 | 58.5 | 53.9 | 56.9 | sung 174, thue 76, may 19 |
| lang | 281 | 14% | 54.7 | 60.3 | 57.4 | 53.2 | 56.2 | lut 166, gia 123, dich 14 |

Di sản sau khi rời ghế: {"lai":1176,"sua":1637,"noi":370,"giu":3669,"pha":2273,"cat":402}

Cách kết thúc: {"huu":1291,"tron":258,"quadoi":35,"vithe":15,"kte":14,"nghiky":146,"ngoaicua":15,"quyen":2,"kietsuc":24}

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
