const grid = document.getElementById('grid');
const movesSpan = document.getElementById('moves');
const restartBtn = document.getElementById('restartBtn');

let cards = ['🍎','🍎','🍌','🍌','🍇','🍇','🍓','🍓','🍒','🍒','🥝','🥝','🍍','🍍','🥭','🥭'];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;


function shuffle(array){
    return array.sort(()=> 0.5 - Math.random());
}


function createBoard(){
    grid.innerHTML = '';
    shuffle(cards).forEach((symbol,index)=>{
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">${symbol}</div>
                <div class="card-back"></div>
            </div>
        `;
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
    moves = 0;
    movesSpan.textContent = moves;
}


function flipCard(){
    if(lockBoard) return;
    if(this === firstCard) return;

    this.classList.add('flipped');

    if(!firstCard){
        firstCard = this;
        return;
    }

    secondCard = this;
    moves++;
    movesSpan.textContent = moves;

    checkMatch();
}


function checkMatch(){
    let isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
    isMatch ? disableCards() : unflipCards();
}

function disableCards(){
    firstCard.removeEventListener('click',flipCard);
    secondCard.removeEventListener('click',flipCard);
    resetBoard();
}

function unflipCards(){
    lockBoard = true;
    setTimeout(()=>{
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
    }, 1000);
}

function resetBoard(){
    [firstCard, secondCard] = [null,null];
    lockBoard = false;
}


restartBtn.addEventListener('click', createBoard);

createBoard();
