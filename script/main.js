// Helper: wrap char - giữ khoảng trắng
const wrapChar = (c) => {
  const content = c === " " ? "\u00A0" : c;
  return `<span class="typewriter-char">${content}</span>`;
};

// Bọc từng TỪ trong span nowrap để không bị cắt giữa chữ (vd: "anh" không thành "a" + "nh")
const wrapCharsByWord = (text) => {
  const words = text.split(/(\s+)/);
  return words
    .map((word) => {
      if (/^\s+$/.test(word)) {
        return word.replace(/ /g, "\u00A0");
      }
      return `<span class="typewriter-word">${word.split("").map(wrapChar).join("")}</span>`;
    })
    .join("");
};

const wrapCharsForTypewriter = (el) => {
  let result = "";
  for (const node of el.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      result += wrapCharsByWord(node.textContent);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName.toLowerCase();
      const cls = node.className ? ` class="${node.className}"` : "";
      const inner = wrapCharsForTypewriter(node);
      result += `<${tag}${cls}>${inner}</${tag}>`;
    }
  }
  return result;
};


// Animation Timeline
const animationTimeline = () => {
  // Chatbox - từng chữ
  const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];

  textBoxChars.innerHTML = wrapCharsByWord(
    textBoxChars.textContent || textBoxChars.innerText
  );

  hbd.innerHTML = wrapCharsByWord(hbd.textContent || hbd.innerText);

  // Ideas - từng chữ (giữ strong, span)
  document.querySelectorAll(".idea-1, .idea-2, .idea-3, .idea-4, .idea-5").forEach((el) => {
    el.innerHTML = wrapCharsForTypewriter(el);
  });

  const ideaTextTrans = {
    opacity: 0,
    y: -20,
    rotationX: 5,
    skewX: "15deg",
  };

  const ideaTextTransLeave = {
    opacity: 0,
    y: 20,
    rotationY: 5,
    skewX: "-15deg",
  };

  const tl = new TimelineMax();

  tl.to(".container", 0.1, {
    visibility: "visible",
  })
    .from(".one", 0.7, {
      opacity: 0,
      y: 10,
    })
    .from(".two", 0.4, {
      opacity: 0,
      y: 10,
    })
    .to(
      ".one",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "+=2.5"
    )
    .to(
      ".two",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "-=1"
    )
    .from(".three", 0.7, {
      opacity: 0,
      y: 10,
      // scale: 0.7
    })
    .to(
      ".three",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "+=2"
    )
    .from(".four", 0.7, {
      scale: 0.2,
      opacity: 0,
    })
    .from(".fake-btn", 0.3, {
      scale: 0.2,
      opacity: 0,
    })
    .staggerTo(
      ".hbd-chatbox .typewriter-char",
      0.02,
      {
        visibility: "visible",
      },
      0.08
    )
    .to(".fake-btn", 0.1, {
      backgroundColor: "rgb(127, 206, 248)",
    })
    .to(
      ".four",
      0.5,
      {
        scale: 0.2,
        opacity: 0,
        y: -150,
      },
      "+=0.7"
    )
    .from(".idea-1", 0.7, ideaTextTrans)
    .staggerTo(".idea-1 .typewriter-char", 0.02, { visibility: "visible" }, 0.065, "+=0.2")
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=1")
    .from(".idea-2", 0.7, ideaTextTrans)
    .staggerTo(".idea-2 .typewriter-char", 0.02, { visibility: "visible" }, 0.065, "+=0.2")
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=1")
    .from(".idea-3", 0.7, ideaTextTrans)
    .staggerTo(".idea-3 .typewriter-char", 0.02, { visibility: "visible" }, 0.065, "+=0.2")
    .to(".idea-3 strong", 0.5, {
      scale: 1.2,
      x: 10,
      color: "#e85d75",
      fontWeight: 700,
    })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=1")
    .from(".idea-4", 0.7, ideaTextTrans)
    .staggerTo(".idea-4 .typewriter-char", 0.02, { visibility: "visible" }, 0.065, "+=0.2")
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=1")
    .from(
      ".idea-5",
      0.7,
      {
        rotationX: 15,
        rotationZ: -10,
        skewY: "-5deg",
        y: 50,
        z: 10,
        opacity: 0,
      },
      "+=0.5"
    )
    .staggerTo(".idea-5 .typewriter-char", 0.02, { visibility: "visible" }, 0.065, "+=0.2")
    .to(
      ".idea-5 .idea-smiley",
      0.7,
      {
        rotation: 90,
        x: 8,
      },
      "+=0.4"
    )
    .to(
      ".idea-5",
      0.7,
      {
        scale: 0.2,
        opacity: 0,
      },
      "+=2"
    )
    .staggerFrom(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: 15,
        ease: Expo.easeOut,
      },
      0.2
    )
    .staggerTo(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: -15,
        ease: Expo.easeOut,
      },
      0.2,
      "+=1"
    )
    .to(".six", 0.01, {
      visibility: "visible",
      opacity: 1,
      pointerEvents: "auto",
    })
    .from(
      ".girl-dp",
      0.5,
      {
        scale: 3.5,
        opacity: 0,
        x: 25,
        y: -25,
        rotationZ: -45,
      },
      "-=0.01"
    )
    .staggerFrom(
      ".wish-hbd span",
      0.7,
      {
        opacity: 0,
        y: -50,
        rotation: 150,
        skewX: "30deg",
        ease: Elastic.easeOut.config(1, 0.5),
      },
      0.1
    )
    .staggerFromTo(
      ".wish-hbd span",
      0.7,
      {
        scale: 1.4,
        rotationY: 150,
      },
      {
        scale: 1,
        rotationY: 0,
        color: "#ff69b4",
        ease: Expo.easeOut,
      },
      0.1,
      "party"
    )
    .from(
      ".wish h5",
      0.5,
      {
        opacity: 0,
        y: 10,
        skewX: "-15deg",
      },
      "party"
    )
    .staggerTo(
      ".eight svg",
      1.5,
      {
        visibility: "visible",
        opacity: 0,
        scale: 80,
        repeat: 3,
        repeatDelay: 1.4,
      },
      0.3
    )
    .to(".six", 0.5, {
      opacity: 0,
      y: 30,
      zIndex: "-1",
    })
    .from(".gallery-slideshow", 0.8, {
      opacity: 0,
      y: 30,
    })
    .staggerFrom(".nine p", 0.8, ideaTextTrans, 0.8)
    .to(
      ".last-smile",
      0.5,
      {
        rotation: 90,
      },
      "+=1"
    );

  // tl.seek("currentStep");
  // tl.timeScale(2);

  // Restart Animation on click
  const replyBtn = document.getElementById("replay");
  replyBtn.addEventListener("click", () => {
    tl.restart();
  });
};

// Default data - used when fetch fails (e.g. opening file:// directly)
const DEFAULT_DATA = {
  name: "Bé iuuu",
  greetingText: "Có chuyện muốn kể em nghe...",
  wishText: "Cảm ơn em đã ở bên anh. Anh mong em luôn vui, luôn khỏe, luôn hạnh phúc. Valentine vui vẻ nha, người anh yêu thương nhất. — btd",
  imagePath: "img/2333352091746750574.jpg",
  images: [
    "img/1353723024110392927.jpg",
    "img/1353723024110392927 (1).jpg",
    "img/2333352091746750574.jpg",
    "img/2748239466335841641.jpg",
    "img/3474854350938739855.jpg",
    "img/835853783227262791.jpg",
    "img/22f9fe9678baf6e4afab.jpg",
    "img/394aaa382c14a24afb05.jpg",
    "img/4303089791926282769.jpg",
    "img/4488970086375438305.jpg",
    "img/549920419_1931785900722104_7670527569300751496_n.jpg",
    "img/7767f116773af964a02b.jpg",
    "img/803f352e-a610-4d03-b6a9-6d289b4a6d3b.jpeg",
    "img/8b564839ce15404b1904.jpg",
    "img/90021173975f1901404e.jpg",
    "img/9d825deddbc1559f0cd0.jpg",
    "img/9e73441cc2304c6e1521.jpg",
    "img/ab7f7910ff3c7162282d.jpg",
    "img/bc3b394abf6631386877.jpg",
    "img/c89921eba7c7299970d6.jpg",
  ],
};

const startSlideshow = (gallery) => {
  if (!gallery) return;
  const images = gallery.querySelectorAll("img");
  if (images.length === 0) return;
  let idx = 0;
  setInterval(() => {
    images[idx].classList.remove("active");
    idx = (idx + 1) % images.length;
    images[idx].classList.add("active");
  }, 3500);
};

const applyCustomData = (data) => {
  if (data.musicPath) {
    const audio = document.getElementById("bgMusic");
    if (audio) {
      const source = audio.querySelector("source");
      if (source) source.src = data.musicPath;
      audio.load();
    }
  }
  Object.keys(data).forEach((key) => {
    if (key === "images") {
      const gallery = document.getElementById("imageGallery");
      if (gallery && Array.isArray(data.images) && data.images.length > 0) {
        gallery.innerHTML = data.images
          .map(
            (src, i) =>
              `<img src="${src.replace(/ /g, "%20")}" alt="" class="gallery-img ${i === 0 ? "active" : ""}" loading="lazy" onerror="this.style.display='none'" />`
          )
          .join("");
        startSlideshow(gallery);
      }
    } else if (data[key] !== "" && data[key] != null) {
      const el = document.getElementById(key);
      if (el) {
        if (key === "imagePath") {
          el.setAttribute("src", data[key]);
        } else {
          el.innerText = data[key];
        }
      }
    }
  });
};

const fetchData = () => {
  fetch("customize.json")
    .then((res) => res.json())
    .then(applyCustomData)
    .catch(() => applyCustomData(DEFAULT_DATA));
};

// Add floating hearts - trái tim bay rõ ràng
const addFloatingHearts = () => {
  const container = document.querySelector(".floating-hearts");
  if (!container) return;
  const hearts = "♥♡";
  for (let i = 0; i < 30; i++) {
    const span = document.createElement("span");
    span.textContent = hearts[i % 2];
    span.className = "floating-heart";
    span.style.cssText = `
      position:absolute;
      font-size:${18 + Math.random() * 22}px;
      color:rgba(232,93,117,${0.35 + Math.random() * 0.25});
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      animation:floatHeart ${4 + Math.random() * 6}s ease-in-out infinite;
      animation-delay:${-Math.random() * 5}s;
    `;
    container.appendChild(span);
  }
  // Trái tim 4 góc màn hình
  ["top-left", "top-right", "bottom-left", "bottom-right"].forEach((pos) => {
    const div = document.createElement("div");
    div.className = `heart-corner ${pos}`;
    document.body.insertBefore(div, document.body.firstChild);
  });
};

// Music + Animation - chỉ chạy khi click phát nhạc
const initMusic = () => {
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");
  const overlay = document.getElementById("musicOverlay");
  if (!audio || !btn) return;

  let animationStarted = false;

  const startApp = () => {
    audio.muted = false;
    audio.play().then(() => btn.classList.add("playing")).catch(() => {});
    if (overlay) overlay.classList.add("hidden");
    if (!animationStarted) {
      animationStarted = true;
      animationTimeline();
    }
  };

  const toggleMusic = (e) => {
    e.stopPropagation();
    if (audio.paused) {
      startApp();
    } else {
      audio.pause();
      btn.classList.remove("playing");
    }
  };

  btn.addEventListener("click", toggleMusic);

  if (overlay) {
    overlay.addEventListener("click", startApp, { once: true });
    overlay.addEventListener("touchstart", startApp, { once: true, passive: true });
  }
  document.addEventListener("click", startApp, { once: true });
  document.addEventListener("touchstart", startApp, { once: true, passive: true });
};

// Run
addFloatingHearts();
fetchData();
initMusic();
