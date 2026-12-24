# RE:TURN — 프로그램 상세 홈페이지

## 먼저 보기
ZIP 압축을 푼 다음 index.html을 더블클릭하면 브라우저에서 열립니다.
HTML, CSS, JavaScript, 이미지가 모두 포함되어 별도 설치나 빌드가 필요 없습니다.

## GitHub Pages에 올리기
1. GitHub에서 Public 저장소를 만듭니다.
2. 압축을 푼 내부 파일과 images 폴더를 저장소 루트에 업로드합니다.
   ZIP 자체를 올리지 말고 index.html이 저장소 바로 아래 있도록 올리세요.
3. Commit changes를 누릅니다.
4. 저장소 Settings → Pages에서 Source를 Deploy from a branch로 선택합니다.
5. Branch: main, Folder: / (root)를 선택하고 Save를 누릅니다.
6. 배포가 끝나면 표시되는 Visit site 링크로 확인합니다.

## 파일
- index.html: 프로그램 상세 홈페이지
- newsletter.html: 제공된 THE RE:CORD 1호 뉴스레터를 보는 페이지
- style.css: 반응형 레이아웃, 브랜드 색상, 궤도 애니메이션
- script.js: 모바일 메뉴, 스크롤 등장, 활성 메뉴 표시
- images/: 제공된 PRD 및 뉴스레터에서 추출한 무대 이미지와 궤도 아이콘

## 수정하기
색상은 style.css의 :root, 문구는 index.html에서 수정하세요. 이미지를 교체할 때는
같은 파일명을 유지하거나 HTML의 src 속성을 함께 수정하세요.
웹폰트 파일은 포함하지 않았으므로 설치된 KoPubWorld바탕체 / Pretendard 또는 시스템 대체 서체를 사용합니다.

## 유의사항
가상의 음악 프로그램 디자인 포트폴리오용입니다. 외부 영상, 실제 방송 플랫폼, 실제 구독 시스템은 연결하지 않았습니다. 
뉴스레터 버튼은 제공된 디자인의 열람 페이지로 이어집니다.
GitHub Pages를 공개하기 전에 사진의 공개 사용 권한을 확인하세요.
