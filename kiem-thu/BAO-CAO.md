# Báo cáo kiểm thử Quan Lộ

2400 đời chơi trọn vẹn, 120 seed mỗi nhóm, chạy trong 20 giây. Chạy lại: `node kiem-thu/chay.js 120`. Xem một đời: `node kiem-thu/chay.js --seed <số> <lối> <độ khó>`.

| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| Không có nhân vật bị treo | ĐẠT |  |
| Không có sự kiện không thể kích hoạt | ĐẠT | Cả 414 sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17); vài sự kiện hiếm cần thêm 2425 đời (seed 100001–102425); đến sau cùng: qh_loi_hua (đời thứ 573), giay_phep (đời thứ 770), bm_de_tai (đời thứ 1057), ld_ghe_cho_2 (đời thứ 2422) |
| Không có con đường sự nghiệp bị khóa vô lý | ĐẠT | 138 tổ hợp nấc và nhánh đều có lối lên |
| Không có chiến thuật khai thác chỉ số | ĐẠT | ngau 6%, kytri 29%, thanhliem 9%, quyenmuu 19%, cohoi 2%, toithieu 26%, chinha 50%, luonolai 0%, luonnhan 16%, luontuchoi 0% lên nấc 17 ở mức thường; nhiều nhất 4% số lượt cả bốn chỉ số từ 88 trở lên |
| Không lối ngân sách nào áp đảo, nợ có trần | ĐẠT | nguyen: ở lại cuối đời 4%, nợ cao nhất 203, Dân tâm 58.5; dohet: ở lại cuối đời 8%, nợ cao nhất 243, Dân tâm 67.3; cathet: ở lại cuối đời 0%, nợ cao nhất 0, Dân tâm 32.4; dan: ở lại cuối đời 8%, nợ cao nhất 121, Dân tâm 71.5 |
| Không có khủng hoảng lặp vô hạn | ĐẠT | Khủng hoảng 1.0 vụ mỗi đời, nhiều nhất 4; biến cố 1.2 mỗi đời, nhiều nhất 5.  |
| Không mất dữ liệu lưu cũ | ĐẠT | 25 ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết |
| Lưu giữa chừng rồi mở lại không đổi kết cục | ĐẠT | 30 seed |
| Không có lỗi khi sang giai đoạn quốc gia | ĐẠT | 600 seed |
| Lựa chọn có tác động đúng như mô tả | ĐẠT | 1105 lựa chọn. Không thử được ở phép này: 83 lựa chọn có may rủi hoặc cần bối cảnh riêng; các lựa chọn này chưa được đối chiếu dấu của từng con số |
| Hậu quả truy được về nguyên nhân | ĐẠT | 9.6 hậu quả có nguyên nhân mỗi đời; 0.0% mất dấu gốc vì sổ đầy |
| Duyệt không đồng nghĩa với làm xong | ĐẠT | 1902 chính sách được duyệt: 47% xong, 0% báo xong rồi lộ ra là chưa, 1% chết giữa chừng, còn lại dở dang khi hết ván |
| Không có lỗi khác trong lúc chạy | ĐẠT |  |

## Tỉ lệ lên nấc 17

| Lối chơi | Thuận | Thường | Siết | Nấc trung bình |
|---|---|---|---|---|
| ngau | 29% | 6% | 2% | 8.6 |
| kytri | 75% | 29% | 18% | 13.1 |
| thanhliem | 27% | 9% | 4% | 9.7 |
| quyenmuu | 43% | 19% | 8% | 11.2 |
| cohoi | 21% | 2% | 3% | 7.7 |

## Mỗi thế giới một khác

Số kết cục khác nhau: 1791/1800. Đổi người đứng đầu cánh: 0.7 lần mỗi đời. Việc cũ được người đến sau xét lại: 2.8 mỗi đời.

| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |
|---|---|---|---|---|---|---|---|---|
| gia | 308 | 19% | 57.9 | 60.8 | 61.8 | 57.1 | 60.8 | gia 220, may 162, dich 15 |
| bien | 307 | 22% | 59.1 | 61.6 | 62.4 | 60.2 | 60.8 | thue 229, dich 104, may 19 |
| chia | 313 | 23% | 57.9 | 60.5 | 60.7 | 56.9 | 60.0 | dich 180, sung 81, suy 20 |
| xuong | 283 | 21% | 60.9 | 59.2 | 61.1 | 62.8 | 60.8 | suy 180, may 121, thue 18 |
| siet | 308 | 15% | 55.9 | 60.5 | 58.9 | 54.3 | 57.6 | sung 180, thue 60, gia 18 |
| lang | 281 | 17% | 55.8 | 62.1 | 59.0 | 54.6 | 57.2 | lut 164, gia 119, suy 14 |

Di sản sau khi rời ghế: {"lai":1251,"sua":1671,"giu":3664,"pha":2306,"noi":367,"cat":357}

Cách kết thúc: {"huu":1298,"tron":256,"kte":10,"quadoi":39,"vithe":19,"kietsuc":30,"ngoaicua":15,"nghiky":133}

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
