/* ==========================================================================
   POTTERY BARN KOREA — Flagship Motion & Interactive Logic
========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     CATALOG DATA (New Arrivals, Best Sellers, Shop the Look, Info Modals)
  ------------------------------------------------------------------------ */
  const PRODUCTS_DATA = {
    new: {
      featured: {
        id: 'pb-comfort-sofa',
        eyebrow: '2026 WINTER LIVING KEY PIECE',
        name: 'PB 컴포트 모던 스퀘어 업홀스터드 그랜드 소파',
        desc: '깊고 넉넉한 시트 쿠션과 따뜻한 캐주얼\n셔닐 파치먼트 패브릭으로 완성한 시그니처 소파',
        price: 7600000,
        priceText: '7,600,000원',
        primaryImg: './assets/product-new-featured.jpg',
        detailImg: './assets/hover-new-featured.jpg',
        detailLabel: 'CHENILLE PARCHMENT WEAVE'
      },
      items: [
        {
          id: 'ashford-armchair',
          name: '애쉬포드 업홀스터드 암체어(샌드)',
          desc: '부드러운 샌드 린넨 패브릭과 핸드 해머드 브론즈 네일헤드 디테일이 어우러진 클래식 라운지 암체어입니다.',
          discount: '10%',
          price: 1980000,
          priceText: '1,980,000원',
          origPrice: '2,200,000원',
          primaryImg: './assets/product-new-1.jpg',
          detailImg: './assets/hover-new-1.jpg',
          detailLabel: 'LINEN & BRONZE NAILHEAD'
        },
        {
          id: 'summerville-side-table',
          name: '써머빌 사이드 테이블(토스카나 브라운)',
          desc: '깊이 있는 토스카나 브라운 컬러의 견고한 오크 원목과 선반 구조로 거실과 침실에 실용성을 더합니다.',
          price: 1200000,
          priceText: '1,200,000원',
          primaryImg: './assets/product-new-2.jpg',
          detailImg: './assets/hover-new-2.jpg',
          detailLabel: 'TUSCAN SOLID OAK GRAIN'
        },
        {
          id: 'velvet-plaid-quilt',
          name: '벨벳 스캘럽 스튜어트 플래드 퀼트 이불_F/Q',
          desc: '포근한 코튼 벨벳과 클래식 스튜어트 타탄 체크가 조화를 이루어 겨울 침실에 따뜻한 홀리데이 무드를 선사합니다.',
          price: 520000,
          priceText: '520,000원',
          primaryImg: './assets/product-new-3.jpg',
          detailImg: './assets/hover-new-3.jpg',
          detailLabel: 'VELVET & TARTAN QUILTING'
        },
        {
          id: 'confetti-flute',
          name: '컨페티 셀러브레이션 스템드 플룻(골드)',
          desc: '투명한 핸드블로운 크리스탈 글라스 위로 섬세한 골드 컨페티 패턴을 더해 연말 테이블을 화사하게 완성합니다.',
          price: 48000,
          priceText: '48,000원',
          primaryImg: './assets/product-new-4.jpg',
          detailImg: './assets/hover-new-4.jpg',
          detailLabel: 'GOLD CONFETTI CRYSTAL',
          lightHeart: true
        }
      ]
    },
    best: {
      featured: {
        id: 'scarlett-upholstered-bed',
        eyebrow: 'SIGNATURE HERITAGE BEST SELLER',
        name: '스칼렛 프렌치 카브리올 업홀스터드 침대_Q',
        desc: '우아한 곡선형 헤드보드와 에스프레소 원목 프레임,\n내추럴 린넨 업홀스터리로 완성한 프렌치 헤리티지 베드',
        price: 5480000,
        priceText: '5,480,000원',
        primaryImg: './assets/collection-scarlett.jpg',
        detailImg: './assets/detail-sofa.jpg',
        detailLabel: 'NATURAL FLAX UPHOLSTERY'
      },
      items: [
        {
          id: 'hamilton-wingback',
          name: '해밀턴 터프티드 레더 윙백 암체어',
          desc: '시간이 흐를수록 멋스러운 천연 풀그레인 레더와 깊은 버튼 터프팅으로 완성한 포터리반 대표 윙백 체어입니다.',
          discount: '15%',
          price: 2890000,
          priceText: '2,890,000원',
          origPrice: '3,400,000원',
          primaryImg: './assets/cat-furniture.jpg',
          detailImg: './assets/detail-armchair.jpg',
          detailLabel: 'HAND-TUFTED DETAIL'
        },
        {
          id: 'summerville-nightstand',
          name: '써머빌 클래식 베드사이드 협탁(오크)',
          desc: '수작업으로 마감한 따뜻한 토스카나 오크 피니시와 앤틱 브라스 손잡이가 돋보이는 클래식 협탁입니다.',
          price: 1450000,
          priceText: '1,450,000원',
          primaryImg: './assets/collection-summerville.jpg',
          detailImg: './assets/detail-table.jpg',
          detailLabel: 'HAND-RUBBED OAK FINISH'
        },
        {
          id: 'belgian-linen-duvet',
          name: '벨기에 플랙스 린넨 듀벳 커버 세트_Q',
          desc: '유럽산 최상급 플랙스 원사로 직조해 사계절 내내 쾌적하고 자연스러운 주름의 멋을 즐길 수 있습니다.',
          price: 640000,
          priceText: '640,000원',
          primaryImg: './assets/cat-bedding.jpg',
          detailImg: './assets/detail-sofa.jpg',
          detailLabel: '100% BELGIAN FLAX LINEN'
        },
        {
          id: 'antique-brass-lamp',
          name: '앤틱 브라스 플리츠 아치 플로어 램프',
          desc: '따뜻한 플리츠 쉐이드와 우아한 브라스 아치 실루엣이 공간에 부드러운 간접 조명을 더합니다.',
          price: 720000,
          priceText: '720,000원',
          primaryImg: './assets/cat-lighting.jpg',
          detailImg: './assets/cat-decor.jpg',
          detailLabel: 'PLEATED SHADE & BRASS'
        }
      ]
    }
  };

  const LOOKS_DATA = [
    {
      id: 'bedroom',
      eyebrow: '01 · A COZY BEDROOM · 침실 스타일링',
      title: '하퍼 업홀스터드 베드 & 스칼렛 협탁',
      thumbTitle: '침실 스타일링',
      thumbDesc: '하퍼 침대 · 스칼렛 협탁 · 퀼트 침구',
      thumbImg: './assets/look-bedroom-thumb.jpg',
      mainImg: './assets/hero-3.jpg',
      pins: [
        {
          id: 'pin-bed-harper',
          x: 48,
          y: 52,
          tag: 'SELECTED PIN · BED',
          name: '하퍼 침대_Q(러스틱 리넨 파치먼트)',
          desc: '월넛 원목 프레임과 따뜻한 오트밀 리넨 헤드보드가 포근한 안식처를 완성하는 시그니처 베드입니다.',
          discount: '20%',
          price: 5056000,
          priceText: '5,056,000원',
          origPrice: '6,320,000원',
          thumb: './assets/collection-scarlett.jpg',
          detailImg: './assets/detail-sofa.jpg'
        },
        {
          id: 'pin-bed-nightstand',
          x: 24,
          y: 66,
          tag: 'SELECTED PIN · TABLE',
          name: '스칼렛 월넛 베드사이드 협탁',
          desc: '깊이 있는 월넛 우드 톤과 섬세한 몰딩 디테일로 침대 곁에 품격 있는 수납을 제공합니다.',
          price: 1180000,
          priceText: '1,180,000원',
          thumb: './assets/product-new-2.jpg',
          detailImg: './assets/detail-table.jpg'
        },
        {
          id: 'pin-bed-sconce',
          x: 72,
          y: 37,
          tag: 'SELECTED PIN · LIGHTING',
          name: '앤틱 브라스 월 스콘스 조명',
          desc: '은은하게 퍼지는 웜 화이트 빛으로 저녁 시간 침실의 아늑함을 극대화합니다.',
          price: 390000,
          priceText: '390,000원',
          thumb: './assets/cat-lighting.jpg',
          detailImg: './assets/cat-lighting.jpg'
        }
      ]
    },
    {
      id: 'dining',
      eyebrow: '02 · DINING & TABLE · 다이닝 & 테이블',
      title: '토스카나 원목 테이블 & 홀리데이 스타일링',
      thumbTitle: '다이닝 & 테이블',
      thumbDesc: '식탁 · 윈슬렛 다이닝 체어 · 테이블웨어',
      thumbImg: './assets/look-dining-thumb.jpg',
      mainImg: './assets/hero-2.jpg',
      pins: [
        {
          id: 'pin-dining-table',
          x: 50,
          y: 72,
          tag: 'SELECTED PIN · TABLE',
          name: '토스카나 리클레임드 오크 테이블',
          desc: '세월의 결이 살아있는 고재 오크 원목 상판으로 가족과 손님이 모이는 공간의 중심이 됩니다.',
          discount: '10%',
          price: 2610000,
          priceText: '2,610,000원',
          origPrice: '2,900,000원',
          thumb: './assets/product-new-2.jpg',
          detailImg: './assets/detail-table.jpg'
        },
        {
          id: 'pin-dining-sofa',
          x: 47,
          y: 44,
          tag: 'SELECTED PIN · LIVING',
          name: 'PB 컴포트 오트밀 린넨 모듈 소파',
          desc: '넉넉한 좌방석과 타탄 쿠션 레이어링으로 격식과 편안함을 동시에 갖춘 아메리칸 클래식 소파입니다.',
          price: 6800000,
          priceText: '6,800,000원',
          thumb: './assets/product-new-featured.jpg',
          detailImg: './assets/detail-sofa.jpg'
        },
        {
          id: 'pin-dining-lamp',
          x: 78,
          y: 50,
          tag: 'SELECTED PIN · LIGHTING',
          name: '클래식 린넨 쉐이드 테이블 램프',
          desc: '따뜻한 린넨 갓을 투과하는 빛이 저녁 다이닝과 거실 공간에 깊이감을 더해줍니다.',
          price: 420000,
          priceText: '420,000원',
          thumb: './assets/cat-lighting.jpg',
          detailImg: './assets/cat-decor.jpg'
        }
      ]
    },
    {
      id: 'living',
      eyebrow: '03 · A COZY LIVING · 거실 스타일링',
      title: '해밀턴 레더 소파 & 앤틱 브라스 캔들',
      thumbTitle: '거실 스타일링',
      thumbDesc: '레더 소파 · 테이퍼 캔들 · 라탄 트레이',
      thumbImg: './assets/look-living.jpg',
      mainImg: './assets/look-living.jpg',
      pins: [
        {
          id: 'pin-living-sofa',
          x: 60,
          y: 56,
          tag: 'SELECTED PIN · SOFA',
          name: '해밀턴 레더 3인 소파(토스카나)',
          desc: '깊고 부드러운 천연 가죽 질감과 안정적인 실루엣으로 거실의 중심을 잡아주는 포터리반 클래식 소파입니다.',
          discount: '20%',
          price: 5056000,
          priceText: '5,056,000원',
          origPrice: '6,320,000원',
          thumb: './assets/cat-furniture.jpg',
          detailImg: './assets/detail-armchair.jpg'
        },
        {
          id: 'pin-living-candles',
          x: 24,
          y: 68,
          tag: 'SELECTED PIN · DECOR',
          name: '앤틱 브론즈 테이퍼 캔들 홀더 3P',
          desc: '높낮이가 다른 세 개의 슬림한 실루엣으로 테이블 위에 우아한 저녁 무드를 연출합니다.',
          price: 148000,
          priceText: '148,000원',
          thumb: './assets/cat-decor.jpg',
          detailImg: './assets/cat-tableware.jpg'
        },
        {
          id: 'pin-living-tray',
          x: 44,
          y: 77,
          tag: 'SELECTED PIN · TABLETOP',
          name: '우븐 라탄 트레이 & 스톤웨어 볼',
          desc: '내추럴 라탄 위빙과 핸드메이드 스톤웨어 질감이 커피 테이블 위에 따뜻한 레이어를 더합니다.',
          price: 210000,
          priceText: '210,000원',
          thumb: './assets/cat-rugs.jpg',
          detailImg: './assets/detail-table.jpg'
        },
        {
          id: 'pin-living-lamp',
          x: 86,
          y: 32,
          tag: 'SELECTED PIN · LIGHTING',
          name: '매트 블랙 태스크 플로어 램프',
          desc: '절제된 라인과 부드러운 스포트 조명으로 독서 코너와 라운지 공간을 품격 있게 밝혀줍니다.',
          price: 680000,
          priceText: '680,000원',
          thumb: './assets/cat-lighting.jpg',
          detailImg: './assets/cat-lighting.jpg'
        }
      ]
    }
  ];

  const INFO_MODALS = {
    'design-crew': {
      eyebrow: 'DESIGN CREW SERVICE',
      title: '무료 1:1 인테리어 자문 서비스',
      body: '포터리반의 전문 디자인 크루가 고객님의 주거 공간 구조와 라이프스타일에 맞춘 가구 배치, 패브릭 컬러 매칭, 시즌 테이블 스타일링을 무료로 제안해 드립니다.',
      points: [
        '• 매장 방문 · 온라인 화상 · 홈 방문 맞춤형 1:1 컨설팅 무료 제공',
        '• 평면도 기반 3D 공간 배치 및 패브릭/원목 스와치 매칭 제안',
        '• 신혼 · 이사 · 리모델링 고객 전용 스타일링 패키지 상담'
      ]
    },
    b2b: {
      eyebrow: 'BUSINESS TO BUSINESS',
      title: 'B2B 기업회원 전용 혜택 안내',
      body: '부티크 호텔, 프리미엄 카페, 라운지 오피스, 모델하우스 등 비즈니스 공간을 완성하는 파트너에게 전용 할인과 프로젝트 맞춤 컨설팅을 제공합니다.',
      points: [
        '• 사업자 등록 기업회원 전용 상시 우대 할인 및 대량 발주 혜택',
        '• 전담 B2B 어카운트 매니저의 납기 관리 및 현장 설치 지원',
        '• 상업 공간 내구성에 최적화된 Contract Grade 가구·패브릭 큐레이션'
      ]
    },
    'brand-story': {
      eyebrow: 'OUR ESSENCE · SINCE 1949',
      title: '살아갈수록 깊어지는 공간을 디자인합니다',
      body: '1949년 뉴욕에서 시작된 포터리반은 유행을 쫓기보다 세대를 거쳐 사랑받는 아메리칸 클래식 홈퍼니싱을 선보여 왔습니다. 천연 원목의 따뜻한 결, 손끝에 닿는 벨기에 린넨과 코튼 벨벳, 정교한 장인정신이 담긴 가구로 일상의 순간을 더욱 풍요롭게 완성합니다.',
      points: [
        '• FSC 인증 원목 및 책임감 있는 천연 소재(Fair Trade & OEKO-TEX) 사용',
        '• 공간과 쇼핑이 자연스럽게 연결되는 Connected Living Experience',
        '• 현대리바트와 함께하는 포터리반 코리아 공식 스토어 및 디자인 크루 서비스'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     STATE (Wishlist, Cart, Active Tab, Expanded Look, Quick-View)
  ------------------------------------------------------------------------ */
  const state = {
    activeTab: 'new',
    expandedLookIdx: 2, // Starts with right panel expanded matching 6.jpg (-1 = all collapsed)
    wishlist: new Set(),
    cart: [
      {
        id: 'ashford-armchair',
        name: '애쉬포드 업홀스터드 암체어(샌드)',
        price: 1980000,
        priceText: '1,980,000원',
        img: './assets/product-new-1.jpg'
      },
      {
        id: 'confetti-flute',
        name: '컨페티 셀러브레이션 스템드 플룻(골드)',
        price: 48000,
        priceText: '48,000원',
        img: './assets/product-new-4.jpg'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     UTILITY: Toast & Format Currency
  ------------------------------------------------------------------------ */
  let toastTimer = null;
  const toastEl = document.getElementById('toast');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-shown');
    }, 2600);
  }

  function formatKRW(num) {
    return num.toLocaleString('ko-KR') + '원';
  }

  /* ------------------------------------------------------------------------
     00. HEADER — Scroll-Responsive Transition & Mobile Drawer
  ------------------------------------------------------------------------ */
  function initHeader() {
    const headerWrap = document.getElementById('headerWrap');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (!headerWrap) return;

    let ticking = false;
    function updateHeader() {
      const scrolled = window.scrollY > 42;
      headerWrap.classList.toggle('is-scrolled', scrolled);
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });

    updateHeader();

    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        const open = !mobileDrawer.classList.contains('is-open');
        mobileDrawer.classList.toggle('is-open', open);
        mobileDrawer.setAttribute('aria-hidden', String(!open));
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('is-open');
          mobileDrawer.setAttribute('aria-hidden', 'true');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     01. MAIN VISUAL — Cinematic Ken Burns Zoom & Crossfade Carousel
  ------------------------------------------------------------------------ */
  function initHeroSlider() {
    const slides = Array.from(document.querySelectorAll('.hero__slide'));
    const currentNumEl = document.getElementById('heroCurrent');
    const progressBar = document.getElementById('heroProgressBar');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    if (!slides.length) return;

    const DURATION = 6800;
    let current = 0;
    let timer = null;

    function restartProgress() {
      if (!progressBar) return;
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
      void progressBar.offsetWidth;
      if (!prefersReducedMotion) {
        progressBar.style.transition = `width ${DURATION}ms linear`;
        progressBar.style.width = '100%';
      } else {
        progressBar.style.width = '100%';
      }
    }

    function goToSlide(nextIdx) {
      const targetIdx = (nextIdx + slides.length) % slides.length;
      if (targetIdx === current) return;

      const prevSlide = slides[current];
      const nextSlide = slides[targetIdx];

      prevSlide.classList.remove('is-active');
      prevSlide.classList.add('is-leaving');

      // Re-trigger Ken Burns animation cleanly on incoming slide
      const nextImg = nextSlide.querySelector('.hero__img');
      if (nextImg) {
        nextImg.style.animation = 'none';
        void nextImg.offsetWidth;
        nextImg.style.animation = '';
      }

      nextSlide.classList.remove('is-leaving');
      nextSlide.classList.add('is-active');

      setTimeout(() => {
        prevSlide.classList.remove('is-leaving');
      }, 1300);

      current = targetIdx;
      if (currentNumEl) {
        currentNumEl.textContent = String(current + 1).padStart(2, '0');
      }
      restartProgress();
      resetTimer();
    }

    function resetTimer() {
      clearInterval(timer);
      if (!prefersReducedMotion) {
        timer = setInterval(() => goToSlide(current + 1), DURATION);
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(current + 1));

    restartProgress();
    resetTimer();
  }

  /* ------------------------------------------------------------------------
     02. SHOP BY CATEGORY — Drag-to-Scroll (No Arrow Buttons)
  ------------------------------------------------------------------------ */
  function initCategorySlider() {
    const track = document.getElementById('categoryTrack');
    if (!track) return;

    // Smooth mouse drag support
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let moved = false;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      moved = false;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.classList.add('is-dragging');
    });

    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.15;
      if (Math.abs(walk) > 6) moved = true;
      track.scrollLeft = scrollLeft - walk;
    });

    track.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        moved = false;
      }
    }, true);
  }

  /* ------------------------------------------------------------------------
     03. NEW ARRIVALS & BEST SELLERS — Sliding Tab Underline + Material Hover
  ------------------------------------------------------------------------ */
  function heartSvg() {
    return `
      <svg width="20" height="20" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
        <path d="M12 20.2C12 20.2 4.2 15.1 4.2 9.3C4.2 6.7 6.2 4.7 8.7 4.7C10.3 4.7 11.4 5.5 12 6.6C12.6 5.5 13.7 4.7 15.3 4.7C17.8 4.7 19.8 6.7 19.8 9.3C19.8 15.1 12 20.2 12 20.2Z" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function renderProducts(tabKey, animate = false) {
    const grid = document.getElementById('productsGrid');
    const data = PRODUCTS_DATA[tabKey];
    if (!grid || !data) return;

    const buildMarkup = () => {
      const f = data.featured;
      const fWished = state.wishlist.has(f.id) ? 'is-wished' : '';

      const subCardsHtml = data.items.map((item) => {
        const wished = state.wishlist.has(item.id) ? 'is-wished' : '';
        const lightClass = item.lightHeart ? 'product-card--light-heart' : '';
        return `
          <article class="product-card ${lightClass}" data-product-id="${item.id}">
            <div class="product-card__media">
              <div class="product-media-stack">
                <img src="${item.primaryImg}" alt="${item.name}" class="product-img product-img--primary" />
                <img src="${item.detailImg}" alt="${item.name} 소재 디테일" class="product-img product-img--detail" />
              </div>
              <button type="button" class="wishlist-heart ${wished}" data-wish-id="${item.id}" aria-label="${item.name} 위시리스트">
                ${heartSvg()}
              </button>
            </div>
            <div class="product-card__info">
              <h3 class="product-card__name">${item.name}</h3>
              <div class="product-card__prices">
                ${item.discount ? `<span class="product-card__discount">${item.discount}</span>` : ''}
                <span class="product-card__price">${item.priceText}</span>
                ${item.origPrice ? `<span class="product-card__orig">${item.origPrice}</span>` : ''}
              </div>
            </div>
          </article>
        `;
      }).join('');

      grid.innerHTML = `
        <article class="product-featured" data-product-id="${f.id}">
          <div class="product-media-stack">
            <img src="${f.primaryImg}" alt="${f.name}" class="product-img product-img--primary" />
            <img src="${f.detailImg}" alt="${f.name} 스타일링 뷰" class="product-img product-img--detail" />
            <div class="product-featured__hover-scrim" aria-hidden="true"></div>
          </div>
          <div class="product-featured__top">
            <p class="product-featured__eyebrow">${f.eyebrow}</p>
            <h3 class="product-featured__title">${f.name}</h3>
            <p class="product-featured__desc">${f.desc.replace(/\n/g, '<br />')}</p>
            <p class="product-featured__price">${f.priceText}</p>
          </div>
          <div class="product-featured__bottom">
            <span class="product-featured__cta">VIEW PRODUCT <span class="arrow" aria-hidden="true">→</span></span>
            <button type="button" class="wishlist-heart ${fWished}" data-wish-id="${f.id}" aria-label="${f.name} 위시리스트" style="position:static;">
              ${heartSvg()}
            </button>
          </div>
        </article>
        <div class="products-subgrid">
          ${subCardsHtml}
        </div>
      `;

      // Bind wishlist heart clicks only (no popup modal on card click)
      grid.querySelectorAll('[data-wish-id]').forEach((wishBtn) => {
        wishBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleWishlist(wishBtn.dataset.wishId, wishBtn);
        });
      });
    };

    if (!animate) {
      buildMarkup();
      grid.classList.add('is-visible');
      return;
    }

    grid.classList.remove('is-visible');
    setTimeout(() => {
      buildMarkup();
      requestAnimationFrame(() => {
        grid.classList.add('is-visible');
      });
    }, 240);
  }

  function initProductTabs() {
    const tabs = Array.from(document.querySelectorAll('.products-tab'));
    const underline = document.getElementById('productsTabUnderline');
    if (!tabs.length || !underline) return;

    function moveUnderline(activeBtn) {
      const rect = activeBtn.getBoundingClientRect();
      const parentRect = activeBtn.parentElement.getBoundingClientRect();
      underline.style.width = `${rect.width}px`;
      underline.style.transform = `translateX(${rect.left - parentRect.left}px)`;
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.tab;
        if (key === state.activeTab) return;
        state.activeTab = key;

        tabs.forEach((t) => {
          const active = t === btn;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        moveUnderline(btn);
        renderProducts(key, true);
      });
    });

    // Initial render & underline position (re-measure after fonts settle)
    renderProducts('new', false);
    const activeTabBtn = tabs[0];
    moveUnderline(activeTabBtn);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const cur = document.querySelector('.products-tab.is-active');
        if (cur) moveUnderline(cur);
      });
    }
    window.addEventListener('resize', () => {
      const cur = document.querySelector('.products-tab.is-active');
      if (cur) moveUnderline(cur);
    });
  }

  /* ------------------------------------------------------------------------
     04. THE CHRISTMAS SHOP — Scroll Depth Parallax
  ------------------------------------------------------------------------ */
  function initChristmasParallax() {
    if (prefersReducedMotion) return;
    const section = document.getElementById('christmas-shop');
    const bg = document.getElementById('christmasParallax');
    if (!section || !bg) return;

    let ticking = false;
    function updateParallax() {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom >= 0 && rect.top <= vh) {
        // Progress from -1 (entering bottom) to +1 (leaving top)
        const progress = (vh - rect.top) / (vh + rect.height);
        const offset = (progress - 0.5) * 140; // Smooth vertical parallax lag
        bg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });

    updateParallax();
  }

  /* ------------------------------------------------------------------------
     05. SHOP THE LOOK — Expand (->) & Collapse (<-) Accordion + Pan & Pins
  ------------------------------------------------------------------------ */
  function arrowSvg(direction) {
    if (direction === 'left') {
      return `
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M16 10H4M4 10L8.5 5.5M4 10L8.5 14.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    }
    return `
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 10H16M16 10L11.5 5.5M16 10L11.5 14.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function initShopTheLook() {
    const accordion = document.getElementById('lookAccordion');
    if (!accordion) return;

    accordion.innerHTML = LOOKS_DATA.map((look, idx) => {
      const firstPin = look.pins[0];
      const pinsHtml = look.pins.map((pin, pIdx) => `
        <button
          type="button"
          class="look-pin ${pIdx === 0 ? 'is-active' : ''}"
          style="left: ${pin.x}%; top: ${pin.y}%;"
          data-pin-idx="${pIdx}"
          aria-label="${pin.name} 정보 보기"
        >
          <span class="look-pin__plus" aria-hidden="true">+</span>
        </button>
      `).join('');

      return `
        <article class="look-panel ${idx === state.expandedLookIdx ? 'is-expanded' : ''}" data-look-idx="${idx}">
          <div class="look-pan-stage">
            <img src="${look.thumbImg}" alt="${look.thumbTitle}" class="look-panel__img look-panel__img--thumb" />
            <img src="${look.mainImg}" alt="${look.title}" class="look-panel__img look-panel__img--full" />
            <div class="look-panel__scrim"></div>
            <div class="look-pins" aria-label="${look.thumbTitle} 상품 핀">
              ${pinsHtml}
            </div>
          </div>

          <div class="look-panel__compact">
            <p class="look-thumb__title">${look.thumbTitle}</p>
            <p class="look-thumb__desc">${look.thumbDesc}</p>
          </div>

          <div class="look-caption">
            <p class="look-caption__eyebrow">${look.eyebrow}</p>
            <h3 class="look-caption__title">${look.title}</h3>
          </div>

          <div class="look-pin-card is-open ${firstPin.x > 52 ? 'look-pin-card--left' : 'look-pin-card--right'}" style="left: ${firstPin.x}%; top: clamp(76px, ${firstPin.y}%, calc(100% - 148px));" role="region" aria-live="polite">
            <div class="look-pin-card__thumb">
              <img src="${firstPin.thumb}" alt="${firstPin.name}" data-pin-img />
            </div>
            <div class="look-pin-card__info">
              <span class="look-pin-card__tag" data-pin-tag>${firstPin.tag}</span>
              <p class="look-pin-card__name" data-pin-name>${firstPin.name}</p>
              <div class="look-pin-card__price-row">
                <span class="look-pin-card__discount" data-pin-discount style="${firstPin.discount ? '' : 'display:none;'}">${firstPin.discount || ''}</span>
                <strong class="look-pin-card__price" data-pin-price>${firstPin.priceText}</strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="look-panel__toggle"
            data-look-toggle="${idx}"
            aria-expanded="${idx === state.expandedLookIdx}"
            aria-label="${idx === state.expandedLookIdx ? `${look.thumbTitle} 접기` : `${look.thumbTitle} 펼치기`}"
          >
            ${arrowSvg(idx === state.expandedLookIdx ? 'left' : 'right')}
          </button>
        </article>
      `;
    }).join('');

    const panels = Array.from(accordion.querySelectorAll('.look-panel'));

    function syncAccordionState() {
      panels.forEach((panel, idx) => {
        const expanded = idx === state.expandedLookIdx;
        const look = LOOKS_DATA[idx];
        panel.classList.toggle('is-expanded', expanded);

        const toggleBtn = panel.querySelector('.look-panel__toggle');
        if (toggleBtn) {
          toggleBtn.innerHTML = arrowSvg(expanded ? 'left' : 'right');
          toggleBtn.setAttribute('aria-expanded', String(expanded));
          toggleBtn.setAttribute('aria-label', expanded ? `${look.thumbTitle} 접기` : `${look.thumbTitle} 펼치기`);
        }
      });
    }

    panels.forEach((panel, idx) => {
      const look = LOOKS_DATA[idx];
      const pinCard = panel.querySelector('.look-pin-card');
      const pinImg = panel.querySelector('[data-pin-img]');
      const pinTag = panel.querySelector('[data-pin-tag]');
      const pinName = panel.querySelector('[data-pin-name]');
      const pinDiscount = panel.querySelector('[data-pin-discount]');
      const pinPrice = panel.querySelector('[data-pin-price]');
      const toggleBtn = panel.querySelector('.look-panel__toggle');
      const pinBtns = Array.from(panel.querySelectorAll('.look-pin'));

      let activePinIndex = 0;

      function positionPinCard(pin) {
        const placeLeft = pin.x > 52;
        pinCard.classList.toggle('look-pin-card--left', placeLeft);
        pinCard.classList.toggle('look-pin-card--right', !placeLeft);
        pinCard.style.left = `${pin.x}%`;
        pinCard.style.top = `clamp(76px, ${pin.y}%, calc(100% - 148px))`;
      }

      // Toggle button: -> expands & brightens cleanly, <- collapses back
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.expandedLookIdx = state.expandedLookIdx === idx ? -1 : idx;
        syncAccordionState();
      });

      // Clicking anywhere on a collapsed panel also expands it cleanly
      panel.addEventListener('click', (e) => {
        if (!panel.classList.contains('is-expanded')) {
          if (e.target.closest('.look-panel__toggle')) return;
          state.expandedLookIdx = idx;
          syncAccordionState();
        }
      });

      // Product + pins inside expanded panel: always shows card right beside the clicked + pin
      pinBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const pIdx = Number(btn.dataset.pinIdx);
          const pin = look.pins[pIdx];
          if (!pin) return;

          // Clicking the same active pin toggles its info card closed/open
          if (activePinIndex === pIdx && pinCard.classList.contains('is-open')) {
            pinCard.classList.remove('is-open');
            btn.classList.remove('is-active');
            activePinIndex = -1;
            return;
          }

          activePinIndex = pIdx;
          pinBtns.forEach((b, i) => b.classList.toggle('is-active', i === pIdx));
          pinCard.classList.add('is-updating');
          pinCard.classList.add('is-open');
          setTimeout(() => {
            positionPinCard(pin);
            pinImg.src = pin.thumb;
            pinImg.alt = pin.name;
            pinTag.textContent = pin.tag;
            pinName.textContent = pin.name;
            if (pin.discount) {
              pinDiscount.style.display = 'inline';
              pinDiscount.textContent = pin.discount;
            } else {
              pinDiscount.style.display = 'none';
            }
            pinPrice.textContent = pin.priceText;
            requestAnimationFrame(() => pinCard.classList.remove('is-updating'));
          }, 120);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     07. BEDDING COLLECTION — Comparison Hover Class Fallback
  ------------------------------------------------------------------------ */
  function initBeddingComparison() {
    const panels = Array.from(document.querySelectorAll('.bedding-panel'));
    if (panels.length < 2) return;

    panels.forEach((panel) => {
      panel.addEventListener('mouseenter', () => {
        panels.forEach((p) => {
          p.classList.toggle('is-focused', p === panel);
          p.classList.toggle('is-dimmed', p !== panel);
        });
      });

      panel.addEventListener('mouseleave', () => {
        panels.forEach((p) => {
          p.classList.remove('is-focused', 'is-dimmed');
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     08. OUR ESSENCE & SCROLL REVEALS — Sequential Brand Typography
  ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const reveals = document.querySelectorAll('[data-reveal]');
    const essenceSection = document.getElementById('our-essence');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-revealed'));
      if (essenceSection) essenceSection.classList.add('is-inview');
      return;
    }

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach((el) => revealObserver.observe(el));

    if (essenceSection) {
      const essenceObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            essenceSection.classList.add('is-inview');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });

      essenceObserver.observe(essenceSection);
    }
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE FEATURES: Wishlist, Quick-View, Cart, Search, Info Modals
  ------------------------------------------------------------------------ */
  function getAllProducts() {
    const list = [];
    ['new', 'best'].forEach((tab) => {
      list.push(PRODUCTS_DATA[tab].featured);
      PRODUCTS_DATA[tab].items.forEach((item) => list.push(item));
    });
    return list;
  }

  function findProductById(id) {
    return getAllProducts().find((p) => p.id === id);
  }

  function updateWishlistUI() {
    const countEl = document.getElementById('wishlistCount');
    if (countEl) {
      countEl.textContent = state.wishlist.size > 0 ? `(${state.wishlist.size})` : '';
    }
  }

  function toggleWishlist(productId, btnEl) {
    if (state.wishlist.has(productId)) {
      state.wishlist.delete(productId);
      if (btnEl) btnEl.classList.remove('is-wished');
      showToast('위시리스트에서 제거되었습니다.');
    } else {
      state.wishlist.add(productId);
      if (btnEl) btnEl.classList.add('is-wished');
      showToast('위시리스트에 저장되었습니다.');
    }
    updateWishlistUI();
  }

  function openOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderCart() {
    const listEl = document.getElementById('cartItemsList');
    const countEl = document.getElementById('cartCount');
    const totalEl = document.getElementById('cartTotalPrice');
    if (!listEl) return;

    if (countEl) countEl.textContent = String(state.cart.length);

    if (!state.cart.length) {
      listEl.innerHTML = `<p style="color:var(--color-muted); font-size:14px; padding:40px 0; text-align:center;">장바구니에 담긴 상품이 없습니다.</p>`;
      if (totalEl) totalEl.textContent = '0원';
      return;
    }

    const total = state.cart.reduce((sum, item) => sum + item.price, 0);
    if (totalEl) totalEl.textContent = formatKRW(total);

    listEl.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item__body">
          <p class="cart-item__name">${item.name}</p>
          <p class="cart-item__price">${item.priceText}</p>
          <button type="button" class="cart-item__remove" data-remove-cart="${idx}">삭제</button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-remove-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeCart);
        state.cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  function initOverlays() {
    // Generic close triggers & backdrop click
    document.querySelectorAll('[data-close-overlay]').forEach((btn) => {
      btn.addEventListener('click', () => closeOverlay(btn.dataset.closeOverlay));
    });

    document.querySelectorAll('.overlay-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeOverlay(backdrop.id);
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.overlay-backdrop.is-open').forEach((b) => closeOverlay(b.id));
      }
    });

    // Header utility triggers
    const openSearchBtn = document.getElementById('openSearchBtn');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    function runSearch(query) {
      const q = query.trim().toLowerCase();
      const all = getAllProducts();
      const matches = q
        ? all.filter((p) => p.name.toLowerCase().includes(q) || (p.desc || '').toLowerCase().includes(q))
        : all.slice(0, 4);

      if (!matches.length) {
        searchResults.innerHTML = `<p style="font-size:13px; color:var(--color-muted);">일치하는 상품이 없습니다.</p>`;
        return;
      }

      searchResults.innerHTML = matches.map((p) => `
        <button type="button" class="search-result-item" data-search-id="${p.id}">
          <img src="${p.primaryImg}" alt="${p.name}" />
          <div>
            <p class="search-result-item__name">${p.name}</p>
            <p class="search-result-item__price">${p.priceText}</p>
          </div>
        </button>
      `).join('');

      searchResults.querySelectorAll('[data-search-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          closeOverlay('searchOverlay');
          const sec = document.getElementById('new-arrivals');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    if (openSearchBtn) {
      openSearchBtn.addEventListener('click', () => {
        openOverlay('searchOverlay');
        runSearch(searchInput ? searchInput.value : '');
        setTimeout(() => searchInput && searchInput.focus(), 120);
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => runSearch(searchInput.value));
    }

    document.querySelectorAll('.search-tag').forEach((tag) => {
      tag.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = tag.textContent;
          runSearch(tag.textContent);
        }
      });
    });

    const openWishlistBtn = document.getElementById('openWishlistBtn');
    if (openWishlistBtn) {
      openWishlistBtn.addEventListener('click', () => {
        if (state.wishlist.size === 0) {
          showToast('하트 버튼을 눌러 마음에 드는 제품을 위시리스트에 담아보세요.');
        } else {
          showToast(`현재 ${state.wishlist.size}개의 제품이 위시리스트에 저장되어 있습니다.`);
        }
      });
    }

    const openCartBtn = document.getElementById('openCartBtn');
    if (openCartBtn) {
      openCartBtn.addEventListener('click', () => {
        renderCart();
        openOverlay('cartDrawer');
      });
    }

    const cartCheckoutBtn = document.getElementById('cartCheckoutBtn');
    if (cartCheckoutBtn) {
      cartCheckoutBtn.addEventListener('click', () => {
        if (!state.cart.length) {
          showToast('장바구니가 비어 있습니다.');
          return;
        }
        closeOverlay('cartDrawer');
        showToast('주문서 페이지로 이동 준비가 완료되었습니다.');
      });
    }

    // Design Crew / B2B / Brand Story Info Modals
    document.querySelectorAll('[data-modal-trigger]').forEach((el) => {
      el.addEventListener('click', () => {
        const key = el.dataset.modalTrigger;
        const info = INFO_MODALS[key];
        if (!info) return;
        document.getElementById('infoModalEyebrow').textContent = info.eyebrow;
        document.getElementById('infoModalTitle').textContent = info.title;
        document.getElementById('infoModalBody').textContent = info.body;
        document.getElementById('infoModalPoints').innerHTML = info.points.map((pt) => `<p>${pt}</p>`).join('');
        openOverlay('infoModal');
      });
    });

    renderCart();
  }

  /* ------------------------------------------------------------------------
     BOOT
  ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initHeroSlider();
    initCategorySlider();
    initProductTabs();
    initChristmasParallax();
    initShopTheLook();
    initBeddingComparison();
    initScrollReveals();
    initOverlays();
  });
})();
