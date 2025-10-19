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
        
        pixels.forEach((row ,rowIndex)=> {
          row.split('').forEach((bit ,colIndex)=> {
            const pixel = document.createElement('div');
            pixel.style.width = '10px';
            pixel.style.height = '10px';
            //pixel.style.background = bit === '1' ? 'black' : 'white';
            if (bit == 1) {
                pixel.className = 'pixel'
                pixel.id = `px_${rowIndex}_${colIndex}`;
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

