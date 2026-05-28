const alphabetData = {
A:"https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300",
B:"https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=300",
C:"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300",
D:"https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300",
E:"https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300",
F:"https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=300",
G:"https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300",
H:"https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300",
I:"https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300",
J:"https://wallpapercave.com/dwp2x/wp4659509.jpg",
K:"https://wallpapercave.com/wp/E7X7wIv.jpg",
L:"https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=300",
M:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=300",
N:"https://wallpapercave.com/wp/wp13422746.jpg",
O:"https://images.unsplash.com/photo-1547514701-42782101795e?w=300",
P:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=300",
Q:"https://wallpapercave.com/wp/wp13705973.jpg",
R:"https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=300",
S:"https://wallpapercave.com/wp/wp14860788.webp",
T:"https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=300",
U:"https://wallpapercave.com/wp/wp14112735.jpg",
V:"https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=300",
W:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
X:"https://wallpapercave.com/dwp2x/j1xG7JA.jpg",
Y:"https://wallpapercave.com/dwp2x/wp15454623.jpg",
Z:"https://images.unsplash.com/photo-1501706362039-c06b2d715385?w=300"
};

const letters = Object.keys(alphabetData);
let currentLetter = "A";

function generateLetter(event){
    createMagic(event);

    const randomIndex = Math.floor(Math.random()*letters.length);
    currentLetter = letters[randomIndex];

    document.getElementById("letter").innerText = currentLetter;

    document.getElementById("imageBox").classList.remove("show");
    document.getElementById("imageBox").style.display = "none";
}

function showImage(event){
    createMagic(event);

    const image = document.getElementById("letterImage");
    const box = document.getElementById("imageBox");

    image.src = alphabetData[currentLetter];

    box.style.display = "block";

    setTimeout(()=>{
        box.classList.add("show");
    },50);
}

function createMagic(event){
    for(let i=0;i<25;i++){
        const spark=document.createElement("div");
        spark.classList.add("spark");
        document.body.appendChild(spark);

        const rect=event.target.getBoundingClientRect();

        spark.style.left=rect.left+rect.width/2+"px";
        spark.style.top=rect.top+rect.height/2+"px";

        spark.style.setProperty("--x",(Math.random()-0.5)*400+"px");
        spark.style.setProperty("--y",(Math.random()-0.5)*400+"px");

        setTimeout(()=>spark.remove(),1000);
    }
}