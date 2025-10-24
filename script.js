function reload(){
    window.scrollTo({ top: 0, behavior: 'smooth' })
}
addWelcomePixels()
/**const pixels = [
        "10001011111010000001111001110010001011111",
        "10001010000010000010000010001011011010000",
        "10001010000010000010000010001010101010000",
        "10101011110010000010000010001010101011110",
        "10101010000010000010000010001010001010000",
        "11011010000010000010000010001010001010000",
        "10001011111011111001111001110010001011111"
        ]; */

function addWelcomePixels() { 
    let pixels = [
        '0000000000000000000000000000000000000000000000000000000000',
        '0000000000000000000000000000000000000000000000000000000000',
        '0000000000000000000000000000000000000000000000000000000000',
        '0000000000000000000000000000000000000000000000000000000000',
        '0000000000000000000000000000000000000000000000000000000000',
        '1110001110000000000000000000000000000000000000000000000000',
        '1110101110000000000111100000000000000000011111100000000000', 
        '1110101110011111000011100001111100111110010110110011111000',
        '1110101110110001100011100011000001100011010110110110001100',
        '1111111110111111100011100011000001100011010110110111111100',
        '1111011110110000000011100011000001100011010110110110000000',
        '0100000100011111001111111001111100111110010110110011111000',
        
    ]
    if (window.innerWidth < 1410) {
        pixels = [
            '00000000000000000000000000000000000',
            "10001011110100001110011001000101111",
            "10001010000100010000100101101101000",
            "10001010000100010000100101010101000",
            "10101011110100010000100101010101111",
            "10101010000100010000100101000101000",
            "11011010000100010000100101000101000",
            "10001011110111001110011001000101111"
            ];
    }      
        
        const container = document.getElementById('pixelArt');
        container.style.display = 'grid';
        container.style.gridTemplateColumns = `repeat(${pixels[0].length}, 10px)`;
        container.style.gap = '1px';
        
        pixels.forEach(row => {
          row.split('').forEach(bit=> {
            const pixel = document.createElement('div');
            pixel.style.width = '10px';
            pixel.style.height = '10px';
            //pixel.style.background = bit === '1' ? 'black' : 'white';
            if (bit == 1) {
                pixel.className = 'pixel'
            }
            container.appendChild(pixel);
          });
        });
        
}

function moveBall() {
    const ball = document.createElement('div');
    ball.style.width = '15px';
    ball.style.height = '15px';
    ball.style.position = 'absolute';
    ball.style.background = 'red';
    ball.style.borderRadius = '50%';
    ball.id = 'ball';
    document.getElementById('headerCover').appendChild(ball);

    const container = document.getElementById('container');
    const rect = container.getBoundingClientRect();
    const parentRect = container.parentElement.getBoundingClientRect();

    let dx = 5;
    let dy = 5;

    ball.style.left = (rect.left - parentRect.left + 20) + 'px';
    ball.style.top = (rect.top - parentRect.top + 20) + 'px';

    function move() {
        let top = parseInt(ball.style.top); 
        let left = parseInt(ball.style.left);
        const containerRect = container.getBoundingClientRect();
        const parentRect = container.parentElement.getBoundingClientRect();

        const topLimit = containerRect.top - parentRect.top;
        const bottomLimit = containerRect.bottom - parentRect.top - ball.offsetHeight;
        const leftLimit = containerRect.left - parentRect.left;
        const rightLimit = containerRect.right - parentRect.left - ball.offsetWidth;

        if (top <= topLimit || top >= bottomLimit) dy *= -1;
        if (left <= leftLimit || left >= rightLimit) dx *= -1;

        ball.style.top = top + dy + 'px';
        ball.style.left = left + dx + 'px';

        const pixels = document.querySelectorAll(".pixel");
        pixels.forEach(px => {
            const pxL = px.offsetLeft; 
            const pxT = px.offsetTop;
            const pxW = px.offsetWidth;
            const pxH = px.offsetHeight;

            if (left + ball.offsetWidth > pxL &&
                left < pxL + pxW &&
                top + ball.offsetHeight > pxT &&
                top < pxT + pxH) {

                const overlapLeft = left + ball.offsetWidth - pxL;
                const overlapRight = pxL + pxW - left;
                const overlapTop = top + ball.offsetHeight - pxT;
                const overlapBottom = pxT + pxH - top;

                const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);
                if (minOverlap === overlapLeft || minOverlap === overlapRight) dx *= -1;
                if (minOverlap === overlapTop || minOverlap === overlapBottom) dy *= -1;

                px.className ='';
            }
        });

        requestAnimationFrame(move);
    }

    move();
}


moveBall();


myProjects()
function myProjects(){
    let projects =
    [ 
        {
            id:'ticTacToe',
            name:'tic tac toe',
            icon:'https://img.icons8.com/?size=100&id=D5v6Faacs6m5&format=png&color=000000',
            img:'https://a0.anyrgb.com/pngimg/1104/1804/tic-tac-toe-tic-tac-tic-8bit-black-m-games-recreation-video-game-point-game.png',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/tic-tac-./'
        },
        {
            id:'tetris',
            name:'tetris',
            icon:'https://img.icons8.com/?size=100&id=UIyvnunKH4yM&format=png&color=000000',
            img:'https://i.pinimg.com/736x/e4/93/9b/e4939beb308fb5edf4d939551f14722f.jpg',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/tetris-./'
        },
        { 
            id:'moonGame',
            name:'moon Game',
            icon:'https://img.icons8.com/?size=100&id=ML5Ax8n0slsb&format=png&color=000000',
            img:'https://github.com/zein56/moon-game-./blob/main/GameTitle.gif?raw=true',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/moon-game-./'
        }
        ,
        { 
            id:'carShop',
            name:'car selling platform',
            icon:'https://img.pikbest.com/png-images/20241029/vintage-mountain-sunset-car-icon_11022586.png!w700wp',
            img:'https://static.overfuel.com/dealers/bumble-auto/image/1937-mercedes-benz.jpg',
            description:`Multi User Car Selling Platform

Multi User Car Selling Platform is a modern car trading web application built with Node.js, MySQL, and React.
It allows multiple users to create accounts, log in securely, and post their own car listings for sale.

Features

User Authentication:
Secure sign up and login pages let each user manage their own listings with personalized access.

Car Listing Management:
After logging in, users can add cars for sale by uploading images and entering details such as make, model, price, and year.

Home Page with Listings:
All car listings are displayed on the home page with a clean, user-friendly interface.

Filtering & Sorting:
Users can easily filter cars by brand, price, model year, and other attributes, or sort listings by newest or lowest price.

Search Functionality:
A dynamic search bar allows users to quickly find specific cars from all active listings.

Technical Stack

Frontend: React.js

Backend: Node.js (with Express.js framework)

Database: MySQL

API Design: RESTful APIs

Authentication: Secure session management with JSON Web Tokens (JWT)

Purpose

This platform aims to make car buying and selling easy, fast, and secure.
It’s ideal for both individual users looking to sell their own vehicles and dealers managing multiple listings.`,
            link:'https://shopfrontend-production-da7c.up.railway.app/'
        }

    ]
    const projectsApps = document.getElementById('projectsNav');
    


    const container = document.getElementById('projects');
    projects.forEach((projectInfo,index)=>{
        const project = document.createElement('div');
        project.id = projectInfo.id;
        project.classList.add('windowCover','project')
        project.innerHTML = `
        
            <div class="windowTitle"'>
                <div class="title">`+projectInfo.name+`</div> 
                <div class="titleButtons">
                    <button>!</button>
                    <button>?</button>
                    <button class='closeBtn'>x</button>

                </div> 
            </div>
            <div class="windowBorder"></div>
            <div class="windowContent">
                <img class="projectImg" src="`+projectInfo.img+`" alt="">
                <div class="description">`+projectInfo.description+`</div>
                
            </div> <button class="openButton"  onclick="window.location.href='`+projectInfo.link+`';">Open</button>
        `
        const projectApp = document.createElement('div');
        projectApp.classList.add('app');//onclick="" 
        projectApp.addEventListener('click', () => {
            Zindex(project);
        });  
        projectApp.innerHTML = `
            <img src="`+projectInfo.icon+`" alt="">
            <div class="appName">`+projectInfo.name+`</div>`
        projectsApps.appendChild(projectApp);
        container.appendChild(project);
        project.style.left = index*50 +'px'
        project.id = index;
        project.setAttribute('onclick', 'Zindex(this)');

        project.style.zIndex = index;
        if (index != 0) {
            project.style.top = index*30 -400*index +'px'
        }
        //projectLen++;
    })
}
        
//var projectLen = 0;
function Zindex(window) {
    //console.log(window)
    let allwindow = document.body.querySelectorAll('.windowCover')
    allwindow.forEach(p=>{
        p.style.zIndex = 1;
        //p.style.transform = 'scale(0.99)'

    })
    window.style.zIndex = 2;
    window.style.transform = 'scale(1.005)'
    setTimeout(() => {
        window.style.transform = 'scale(1)'
    }, 200);
}
let closeBtn = document.body.querySelectorAll('.closeBtn');
closeBtn.forEach(btn=>{
    //console.log(btn)
    btn.addEventListener('click', (event) => {
    event.stopPropagation();
    close(btn);
});
})

function close(btn){
    let allwindow = document.body.querySelectorAll('.windowCover')
    allwindow.forEach(p=>{
        p.style.zIndex = 1;
        //p.style.transform = 'scale(0.99)'

    })
    let window = btn.closest('.windowCover');
    
    window.style.zIndex = 0;
    //window.style.transform = 'scale(0.99)'
    setTimeout(() => {
        //window.style.transform = 'scale(1)'
    }, 200);
    console.log(window) 
}