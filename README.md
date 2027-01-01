# Amen

아침 영어 암송, AM:EN. 영어 성경 72구절을 자연 사진과 함께 외우는 앱입니다.

- 매일 자정에 오늘의 구절이 바뀝니다.
- 책장처럼 넘기고, 버튼 하나로 영어와 한글을 바꿔 봅니다.
- 구절을 컬렉션에 모으고, 폰 배경화면으로 저장합니다.
- 72구절을 이어서 듣고, 속도와 배경음악을 고릅니다.
- 말씀에 짧은 편지를 넣어 이미지로 만들고, 카톡이나 DM으로 선물합니다. 편지는 서버로 보내지 않습니다.

앱 주소: https://pekay0147.github.io/amen/

## 실행

빌드가 필요 없는 정적 웹앱입니다.

```
python3 -m http.server 8000
```

브라우저에서 http://localhost:8000 을 엽니다.

## 폴더

- `assets/` 앱 코드(빌드된 파일)와 스타일
- `img/` 사진 (`small` 화면용, `full` 배경화면용)
- `audio/` 구절 낭독 (BSB, WEB, KJV)
- `sw.js`, `manifest.webmanifest` 폰에 설치하기 위한 파일

## 출처

- 본문: BSB, WEB, KJV, 개역한글
- 사진: [PHOTOS.md](PHOTOS.md)
- 배경음악: 저작권이 끝난 찬송가 네 곡(Amazing Grace, Abide with Me, Nearer, My God, to Thee, What a Friend We Have in Jesus)을 이 앱을 위해 편곡해 연주
- 피아노 음원: Salamander Grand Piano V3, Alexander Holm, CC BY 3.0
