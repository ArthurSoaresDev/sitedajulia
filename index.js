function evento(opcao){
    if(opcao === 'x'){
        const div2 =  document.getElementById('div2');
        const div1 = document.getElementById('div1');
        div2.style.display = 'flex'
        div1.style.display = 'none'
    } else {
        if(opcao === 'y'){
            const div1 = document.getElementById('div1');
            const coracao = document.getElementById('coracao');
            div1.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento02(opcao){
    if(opcao === 'x'){
        const div3 =  document.getElementById('div3');
        const div2 = document.getElementById('div2');
        div3.style.display = 'flex'
        div2.style.display = 'none'
    } else{
        if(opcao === 'y'){
            const div2 = document.getElementById('div2');
            const coracao = document.getElementById('coracao');
            div2.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento03(opcao){
    if(opcao === 'x'){
        const div4 =  document.getElementById('div4');
        const div3 = document.getElementById('div3');
        div4.style.display = 'flex'
        div3.style.display = 'none'
    } else {
        if(opcao === 'y'){
            const div3 = document.getElementById('div3');
            const coracao = document.getElementById('coracao');
            div3.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento04(opcao){
    if(opcao === 'x'){
        const div5 =  document.getElementById('div5');
        const div4 = document.getElementById('div4');
        div5.style.display = 'flex'
        div4.style.display = 'none'
    } else{
        if(opcao === 'y'){
            const div4 = document.getElementById('div4');
            const coracao = document.getElementById('coracao');
            div4.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento05(opcao){
    if(opcao === 'x'){
        const div6 =  document.getElementById('div6');
        const div5 = document.getElementById('div5');
        div6.style.display = 'flex'
        div5.style.display = 'none'
    } 
    else {
        if(opcao === 'y'){
            const div5 = document.getElementById('div5');
            const coracao = document.getElementById('coracao');
            div5.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento06(opcao){
    if(opcao === 'x'){
        const div7 =  document.getElementById('div7');
        const div6 = document.getElementById('div6');
        div7.style.display = 'flex'
        div6.style.display = 'none'
    } else {
        if(opcao === 'y'){
            const div6 = document.getElementById('div6');
            const coracao = document.getElementById('coracao');
            div6.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento07(opcao){
    if(opcao === 'x'){
        const div8 =  document.getElementById('div8');
        const div7 = document.getElementById('div7');
        div8.style.display = 'flex'
        div7.style.display = 'none'
    } else {
        if(opcao === 'y'){
            const div7 = document.getElementById('div7');
            const coracao = document.getElementById('coracao');
            div7.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento08(opcao){
    if(opcao === 'x'){
        const div9 =  document.getElementById('div9');
        const div8 = document.getElementById('div8');
        div9.style.display = 'flex'
        div8.style.display = 'none'
    } else {
        if(opcao === 'y'){
            const div8 = document.getElementById('div8');
            const coracao = document.getElementById('coracao');
            div8.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento09(opcao){
    if(opcao === 'x'){
        const div10 =  document.getElementById('div10');
        const div9 = document.getElementById('div9');
        div10.style.display = 'flex'
        div9.style.display = 'none'
    } else {
        if(opcao === 'y'){
            const div9 = document.getElementById('div9');
            const coracao = document.getElementById('coracao');
            div9.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}

function evento10(opcao){
    if(opcao === 'x'){
        const div10 =  document.getElementById('div10');
        const div1 = document.getElementById('div1');
        div10.style.display = 'none'
        div1.style.display = 'flex'
    } else {
        if(opcao === 'y'){
            const div10 = document.getElementById('div10');
            const coracao = document.getElementById('coracao');
            div10.style.display = 'none';
            coracao.style.display = 'flex';
        }
    }
}


//-----------------------------

function criarCoracao() {
  const container = document.querySelector('.hearts-container');
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '❤️';

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = Math.random() * 20 + 10 + 'px';

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000); // remove após a animação
}

// Cria corações a cada 500ms
setInterval(criarCoracao, 500);