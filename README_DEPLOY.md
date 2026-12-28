# damohq.com → GitHub → Cloudflare Pages 배포 가이드 (5단계)

1. **GitHub 저장소 생성 및 업로드**:
   - GitHub에서 새 저장소(예: `damohq-site`, Public 또는 Private)를 생성합니다.
   - 이 압축을 푼 폴더 안의 모든 파일(`index.html`, `styles.css`, `posts/`, `robots.txt`, `sitemap.xml`, `llms.txt`, `ads.txt`, `_headers` 등)을 저장소 루트에 업로드(push)합니다.

2. **Cloudflare Pages 프로젝트 연결**:
   - Cloudflare 대시보드 → `Workers & Pages` → `Create` → `Pages` → `Connect to Git`으로 방금 만든 저장소를 선택합니다.
   - 정적 HTML이므로 **Framework preset: None**, **Build command: (비워둠)**, **Output directory: `/` (또는 비워둠)**으로 배포합니다.

3. **Squarespace(`damohq.com`) 도메인 연결 (권장: 네임서버 이전)**:
   - Cloudflare 대시보드 → `Add a site` → `damohq.com` 입력(Free 플랜 선택) → Cloudflare가 부여한 **네임서버 2개** 복사.
   - Squarespace Domains(`account.squarespace.com/domains`) → `damohq.com` → `DNS` → `Domain Nameservers` → Cloudflare 네임서버 2개로 교체.
   - Cloudflare Pages 프로젝트 → `Custom domains` → `damohq.com` 및 `www.damohq.com` 추가 (HTTPS·HTTP/3·Brotli 자동 활성화).

4. **검색엔진·AI 봇 정상 접근 점검**:
   - 배포 후 브라우저에서 `https://damohq.com/robots.txt`를 열어 Cloudflare가 원치 않는 AI 검색 봇 차단 규칙을 덧붙이지 않았는지 확인하세요.
   - Google Search Console, 네이버 서치어드바이저, Bing Webmaster Tools(IndexNow 포함)에 `https://damohq.com/sitemap.xml`을 제출하세요.

5. **발행 전 교체 체크리스트**:
   - `about.html`, `privacy.html`, `contact.html`의 `contact@damohq.com`을 실제 수신 가능한 이메일로 교체.
   - 글 발행 시 `posts/*.html` 안의 공정위 문구 자리표시자와 `#cta-placeholder-*` 링크를 실제 쿠팡파트너스/네이버 쇼핑커넥트 링크로 교체.
   - 애드센스 승인 후 `ads.txt`에 본인 게시자 ID(`pub-...`) 입력.
