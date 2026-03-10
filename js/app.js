    let qnt = 0

function alterarStatus(id){
    let  jogoClicado = document.getElementById(`game-${id}`);
    let imagem = jogoClicado.querySelector('.dashboard__item__img');
    let botao = jogoClicado.querySelector('.dashboard__item__button');
    
    

    if(imagem.classList.contains('dashboard__item__img--rented')){
        imagem.classList.remove('dashboard__item__img--rented');
    }else{
        imagem.classList.add('dashboard__item__img--rented');
    }

    if(botao.classList.contains('dashboard__item__button--return')){
        let confirmação = prompt('Você tem certeza que quer devolver este jogo?, responda com Sim ou Nao');
        confirmação = confirmação.toLowerCase().trim();
     if (confirmação === 'sim'){
                botao.classList.remove('dashboard__item__button--return');
             botao.textContent = ('Alugar');
     }
    }else{
         botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
        qnt++
        console.log(qnt)
    
    }

}

console.log('testando o git desktop')
