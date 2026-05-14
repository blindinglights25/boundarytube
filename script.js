const sidebar =
  document.getElementById("sidebar");

const mainTitle =
  document.getElementById("mainTitle");

const mainThumbnail =
  document.getElementById("mainThumbnail");

const channelName =
  document.getElementById("channelName");

const searchBtn =
  document.getElementById("searchBtn");

const searchInput =
  document.getElementById("searchInput");

const subscribeBtn =
  document.getElementById("subscribeBtn");

const mainCommentBtn =
  document.getElementById("mainCommentBtn");

const mainComments =
  document.getElementById("mainComments");


// 메인 댓글 버튼

mainCommentBtn.addEventListener("click", () => {

  mainComments.classList.toggle("hidden");

});


// 구독 버튼

let subscribed = false;

subscribeBtn.addEventListener("click", () => {

  subscribed = !subscribed;

  if (subscribed) {

    subscribeBtn.innerText = "구독됨";

    subscribeBtn.style.background =
      "gray";

    subscribeBtn.style.color =
      "white";

  }

  else {

    subscribeBtn.innerText = "구독";

    subscribeBtn.style.background =
      "white";

    subscribeBtn.style.color =
      "black";

  }

});


// 데이터

const contents = {

  environment: {

    title:
      "환경 보호 정책의 필요성",

    channel:
      "환경 이슈 연구소",

    image:
      "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=1200&auto=format&fit=crop",

    same: [

      {
        title: "친환경 기술의 발전",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "탄소중립 사회의 필요성",
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "재생에너지 확대 정책",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop"
      }

    ],

    different: [

      {
        title: "탄소세가 자영업자에게 미치는 영향",
        image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "친환경 정책 실패 사례",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
      }

    ]

  },


  politics: {

    title:
      "ㅇㅇ정당 정책 분석",

    channel:
      "정치 토론 채널",

    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=1200&auto=format&fit=crop",

    same: [

      {
        title: "ㅇㅇ정당 경제 정책 긍정 평가",
        image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "청년층이 지지하는 이유",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "ㅇㅇ정당 복지 정책 분석",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
      }

    ],

    different: [

      {
        title: "ㅇㅇ정당 정책 비판",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "반대 정당 시각에서 본 문제점",
        image: "https://images.unsplash.com/photo-1575320181282-9afab399332c?q=80&w=1200&auto=format&fit=crop"
      }

    ]

  },


  product: {

    title:
      "ㅁㅁ기업 이어폰 리뷰",

    channel:
      "전자제품 리뷰 채널",

    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",

    same: [

      {
        title: "ㅁㅁ기업 이어폰 장점 분석",
        image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "가성비 최고의 무선 이어폰",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "음질 리뷰 및 추천",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop"
      }

    ],

    different: [

      {
        title: "배터리 문제점 리뷰",
        image: "https://images.unsplash.com/photo-1516321310764-8d4a5f7f1d8f?q=80&w=1200&auto=format&fit=crop"
      },

      {
        title: "타 브랜드와 비교한 단점",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1200&auto=format&fit=crop"
      }

    ]

  }

};


// 댓글 토글

function toggleComments(id) {

  document
    .getElementById(id)
    .classList.toggle("hidden");

}

window.toggleComments =
  toggleComments;


// 렌더링

function renderVideos(type) {

  const data = contents[type];

  mainTitle.innerText =
    data.title;

  mainThumbnail.src =
    data.image;

  channelName.innerText =
    data.channel;

  sidebar.innerHTML = "";


  // 같은 의견 3개

  data.same.forEach((video, index) => {

    sidebar.innerHTML += `

      <div class="side-video">

        <img src="${video.image}">

        <div>

          <h3>${video.title}</h3>

          <p>같은 관점 추천</p>

          <p class="reason">
            사용자의 관심사와 유사한 콘텐츠입니다.
          </p>

          <button
            class="comment-btn"
            onclick="toggleComments('same${index}')"
          >
            추천 이유 
          </button>

          <div
            id="same${index}"
            class="comments hidden"
          >

            <div class="comment">
              같은 관심사를 가진 사용자들에게 인기 있는 영상입니다.
            </div>

            <div class="comment">
              관련 주제를 더 깊게 탐구할 수 있습니다.
            </div>

            <div class="comment">
              유사한 사회적 시각을 가진 콘텐츠입니다.
            </div>

          </div>

        </div>

      </div>

    `;

  });


  // 다른 의견 2개

  data.different.forEach((video, index) => {

    sidebar.innerHTML += `

      <div class="side-video different">

        <img src="${video.image}">

        <div>

          <h3>${video.title}</h3>

          <p>다른 관점 추천</p>

          <p class="reason">
            다양한 사회적 시각을 함께 탐색할 수 있도록 추천되었습니다.
          </p>

          <button
            class="comment-btn"
            onclick="toggleComments('diff${index}')"
          >
            추천 이유
          </button>

          <div
            id="diff${index}"
            class="comments hidden"
          >

            <div class="comment">
              반대 시각도 함께 고려하면 균형 있게 볼 수 있어요.
            </div>

            <div class="comment">
              알고리즘 편향을 줄이기 위한 추천입니다.
            </div>

            <div class="comment">
              다양한 의견 탐색을 위한 콘텐츠입니다.
            </div>

          </div>

        </div>

      </div>

    `;

  });

}


// 검색 기능

searchBtn.addEventListener(
  "click",
  searchFunction
);

searchInput.addEventListener(
  "keydown",
  (e) => {

    if (e.key === "Enter") {

      searchFunction();

    }

  }
);


function searchFunction() {

  const keyword =
    searchInput.value.trim();


  if (
    keyword.includes("환경")
  ) {

    renderVideos("environment");

  }

  else if (
    keyword.includes("정당") ||
    keyword.includes("정치") ||
    keyword.includes("ㅇㅇ정당")
  ) {

    renderVideos("politics");

  }

  else if (
    keyword.includes("기업") ||
    keyword.includes("이어폰") ||
    keyword.includes("ㅁㅁ기업")
  ) {

    renderVideos("product");

  }

  else {

    alert(
      "환경 / ㅇㅇ정당 / ㅁㅁ기업 검색 가능"
    );

  }

}


// 기본 실행

renderVideos("environment");


