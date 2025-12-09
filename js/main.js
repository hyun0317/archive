// 메인화면

const ccc = document.querySelector("#ccc");

const slogan = ["Clean", "Creative", "Clever"];

let index = 0;

function updateWord() {
  const currentWord = slogan[index];

  ccc.textContent = currentWord;

  index = (index + 1) % slogan.length;

  setTimeout(() => {
    requestAnimationFrame(updateWord);
  }, 2000);
}

updateWord();

// toy list ani

gsap.registerPlugin(ScrollTrigger);

let tl = gsap.timeline({
  scrollTrigger: {
    startTrigger: ".main02",
    start: "30% 100%",
    endTrigger: ".ani-stop",
    end: "top bottom",
    scrub: 1,
    markers: false,
  },
  duration: 1,
});

tl.to(".toy .card", { x: "-36vw", y: "-22vh" });
tl.to(".toy .croissant", { x: "24vw", y: "-10vh" }, "<");
tl.to(".toy .ticket", { x: "-42vw", y: "16vh" }, "<");
tl.to(".toy .cup", { x: "37vw", y: "30vh" }, "<");
tl.to(".toy .kill", { x: "-24vw", y: "-8vh" }, "<");

const items = document.querySelectorAll(".toy > *");

// 영수증
const modal = document.querySelector(".modal");
const modalContent = document.querySelector(".modal-content");
const modalName = document.querySelector(".modal-name");
const modalNo = document.querySelector(".modal-no");
const modalSkill = document.querySelector(".modal-skill");
const modalPrice = document.querySelector(".modal-price");
const modalSatisfaction = document.querySelector(".modal-satisfaction");
const siteLink = document.querySelector(".site-link");
const webSite = document.querySelector(".website");

// 영수증 End

// 프로젝트

let modalData = {};

fetch("./modal.json")
  .then((Response) => Response.json())
  .then((data) => {
    modalData = data;
  });

items.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    gsap.to(item, {
      rotate: 15,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  item.addEventListener("mouseleave", () => {
    gsap.to(item, {
      rotate: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  // 모달

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const key = item.classList[0];

      const data = modalData[key];

      modalName.textContent = data.name;
      modalNo.textContent = data.no;
      modalSkill.innerHTML = data.skill
        .map((skill) => `<p class="skill">${skill}</p>`)
        .join("");
      modalPrice.innerHTML = data.price
        .map((price) => `<p class="price">${price}</p>`)
        .join("");
      modalSatisfaction.textContent = data.satisfaction;
      siteLink.href = data.site;
      webSite.textContent = data.site;

      modal.classList.add("active");
    });
  });
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});
