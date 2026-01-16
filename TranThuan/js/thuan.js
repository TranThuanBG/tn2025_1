const img = document.getElementById("img");
const btn = document.getElementById("fsBtn");

let scale = 1;
let posX = 0, posY = 0;
let isDrag = false;
let startX = 0, startY = 0;

btn.onclick = () => {
    // Reset về trạng thái ban đầu
    scale = 1;
    posX = 0;
    posY = 0;
    update();

    // Bật / tắt fullscreen
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }

    
};

/* Theo dõi trạng thái fullscreen để đổi chữ */
document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
        btn.textContent = "⤢"; // hoặc chữ: "Thoát"
        btn.title = "Thoát toàn màn hình";
    } else {
        btn.textContent = "⛶";
        btn.title = "Toàn màn hình";
    }
});

// /* Zoom bằng con lăn */ TO NHỎ TÙY Ý
// window.addEventListener("wheel", e=>{
//     e.preventDefault();
//     let delta = e.deltaY > 0 ? -0.1 : 0.1;
//     scale += delta;
//     scale = Math.min(Math.max(scale, 0.5), 3);
//     update();
// },{passive:false});

/* Zoom bằng con lăn : MIN LÀ KÍCH THƯỚC BAN ĐẦU */ 
window.addEventListener("wheel", e=>{
    e.preventDefault();

    let delta = e.deltaY > 0 ? -0.1 : 0.1; // lăn lên: to, lăn xuống: nhỏ
    scale += delta;

    if(scale < 1) scale = 1;   // MIN = kích thước gốc
    if(scale > 3) scale = 3;   // MAX tùy bạn (ví dụ 300%)

    update();
},{passive:false});

/* Kéo ảnh */
img.addEventListener("mousedown", e=>{
    isDrag = true;
    img.style.cursor = "grabbing";
    startX = e.clientX - posX;
    startY = e.clientY - posY;
});
window.addEventListener("mouseup", ()=>{
    isDrag = false;
    img.style.cursor = "grab";
});
window.addEventListener("mousemove", e=>{
    if(!isDrag) return;
    posX = e.clientX - startX;
    posY = e.clientY - startY;
    update();
});

function update(){
    img.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
}



//hiệu ứng 
