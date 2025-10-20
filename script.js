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

        /**
         * [
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000001110001110000000000000000000000000000000000000000000000000',
            '00000001110101110000000000111100000000000000000011111100000000000', 
            '00000001110101110011111000011100001111100111110010110110011111000',
            '00000001110101110110001100011100011000001100011010110110110001100',
            '00000001111111110111111100011100011000001100011010110110111111100',
            '00000001111011110110000000011100011000001100011010110110110000000',
            '00000000100000100011111001111111001111100111110010110110011111000',
        ]
         */ 
function addWelcomePixels() { 
    const pixels =
        [
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000000000000000000000000000000000000000000000000000000000000000',
            '00000001110001110000000000000000000000000000000000000000000000000',
            '00000001110101110000000000111100000000000000000011111100000000000', 
            '00000001110101110011111000011100001111100111110010110110011111000',
            '00000001110101110110001100011100011000001100011010110110110001100',
            '00000001111111110111111100011100011000001100011010110110111111100',
            '00000001111011110110000000011100011000001100011010110110110000000',
            '00000000100000100011111001111111001111100111110010110110011111000',
            
        ]
        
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
        let ball = document.createElement('div');
        ball.style.width = '10px';
        ball.style.height = '10px';
        ball.id = 'ball';
        document.body.appendChild(ball);
}

function moveBall(){
    let ball = document.getElementById('ball');
    const container = document.getElementById('container');
    const container2 = document.getElementById('aboutWindow');
    let upDown = 5;
    let rightLeft = 5;
    //ball.style.top = '0px';
    //ball.style.left = '0px';
    //if (!ball.style.top) ball.style.top = '110px';
    //if (!ball.style.left) ball.style.left = '110px';
    ball.style.top = '300px';
    ball.style.left = '300px';
    function move(){
        let top = parseInt(ball.style.top);
        let left = parseInt(ball.style.left);
        if (top + ball.offsetHeight >=  container.offsetTop+container.offsetHeight|| top <= container.offsetTop) {
            upDown *= -1;
        }
        if ((left + ball.offsetWidth >= container2.offsetLeft && window.innerWidth > 1080 ) ||left + ball.offsetWidth >= container.offsetLeft+container.offsetWidth+60 || left <= container.offsetLeft +60) {
            rightLeft *= -1;
        }
 
        ball.style.top = top + upDown + 'px';
        ball.style.left = left + rightLeft + 'px';
        const pixels = document.querySelectorAll(".pixel")
        pixels.forEach(px =>{
            const pxL = parseInt(px.offsetLeft)+60; 
            const pxT = parseInt(px.offsetTop);
                if(left +11 >= pxL && left <= pxL+11 && top+11 >= pxT && top <= pxT+11 ){
                    upDown *= -1;
                    rightLeft *= -1;
                    px.className = '';
            }
            
        })
    
    requestAnimationFrame(move)
    }
    move();
}

moveBall();


myProjects()
function myProjects(){
     
    projects =
    [ 
        {
            name:'tic tac toe',
            icon:'https://a0.anyrgb.com/pngimg/1104/1804/tic-tac-toe-tic-tac-tic-8bit-black-m-games-recreation-video-game-point-game.png',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/tic-tac-./'
        },
        {
            name:'tetris',
            icon:'https://i.pinimg.com/736x/e4/93/9b/e4939beb308fb5edf4d939551f14722f.jpg',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/tetris-./'
        },
        {
            name:'moonGame',
            icon:'https://github.com/zein56/moon-game-./blob/main/GameTitle.gif?raw=true',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/moon-game-./'
        },
        {
            name:'tetris',
            icon:'https://i.pinimg.com/736x/e4/93/9b/e4939beb308fb5edf4d939551f14722f.jpg',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/tetris-./'
        },
        {
            name:'tetris',
            icon:'https://i.pinimg.com/736x/e4/93/9b/e4939beb308fb5edf4d939551f14722f.jpg',
            description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia dolores soluta veritatis accusantium facere nobis ea, iste, quos repudiandae alias nemo sint pariatur nam nisi ratione praesentium voluptatum incidunt magnam rem. Hic exercitationem, dolores impedit iste magnam quidem, ad iure voluptatum fugit fuga corrupti similique ab beatae est. Fuga, culpa quos. At quis, ullam eum officia quasi, impedit maxime similique, voluptas ducimus alias architecto repellat veniam ad. Doloribus ipsa modi quisquam quia velit error fugit rem deserunt cumque minus dolores minima distinctio recusandae earum sit deleniti, veniam corporis vel nihil sapiente odit labore illo! Numquam repellendus omnis aut consequatur. Nisi.',
            link:'https://zein56.github.io/tetris-./'
        }

    ]
    const container = document.getElementById('projects');
    projects.forEach((projectInfo,index)=>{
        const project = document.createElement('div');
        project.classList.add('windowCover','project')
        project.innerHTML = `
        
            <div class="windowTitle" onclick='Zindex(this)'>
                <div class="title">`+projectInfo.name+`</div> 
                <div class="titleButtons">
                    <button>!</button>
                    <button>?</button>
                    <button>x</button>

                </div> 
            </div>
            <div class="windowBorder"></div>
            <div class="windowContent">
                <img class="projectImg" src="`+projectInfo.icon+`" alt="">
                <div class="description">`+projectInfo.description+`</div>
                
            </div> <button class="openButton"  onclick="window.location.href='`+projectInfo.link+`';">Open</button>
        `
        const closeBtn = project.querySelector('.titleButtons button:last-child');
        closeBtn.addEventListener('click', (event) => {
            event.stopPropagation(); // bubbling'i durdur
            close(index); // pencereyi kapat
        });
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
function Zindex(project) {
    //console.log(project)
    let allProjects = document.getElementById('projects').querySelectorAll('.project')
    allProjects.forEach(p=>{
        p.style.zIndex = p.id;
    })
    project.style.zIndex = 100;

}
function close(id){
    //console.log(id)
    document.getElementById(id).style.zIndex = id;
}